import type { WritingModule } from '../data/judiciary-writing';

export interface StructuredStep {
  id: string;
  stepNumber: number;
  label: string;
  kind: 'facts' | 'court-header' | 'section' | 'issues' | 'order' | 'rule' | 'qa-list';
  paragraphs: string[];
  bullets?: string[];
  keyValues?: { key: string; value: string }[];
  qaItems?: { num: string; prompt: string; answer?: string; details?: string[] }[];
}

/**
 * Reflows jagged PDF-wrapped lines into smooth readable paragraphs while keeping
 * intentional headings, numbered lists, and bullet points intact.
 */
function reflowLinesToParagraphs(lines: string[]): { paragraphs: string[]; bullets: string[] } {
  const paragraphs: string[] = [];
  const bullets: string[] = [];
  let buffer = '';

  const flush = () => {
    const text = buffer.replace(/\s+/g, ' ').trim();
    if (text) paragraphs.push(text);
    buffer = '';
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flush();
      continue;
    }

    // Bullet / numbered list item
    if (/^([●•➢○➔▪\-–—]|\d+\.\s)/.test(line)) {
      flush();
      const cleaned = line.replace(/^[●•➢○➔▪\-–—]\s*/, '').trim();
      if (cleaned) bullets.push(cleaned);
      continue;
    }

    // Append to current paragraph buffer
    if (!buffer) {
      buffer = line;
    } else if (/[.?!:"'”]$/.test(buffer) && /^[A-Z'"‘“(]/.test(line) && buffer.length > 260) {
      flush();
      buffer = line;
    } else {
      buffer += ' ' + line;
    }
  }
  flush();

  return { paragraphs, bullets };
}

const JUDGMENT_HEADING_RE =
  /^(Background|Facts of the Case|Facts|Brief Facts|Prosecution['’]?s?\s*(Case|Submissions|Arguments)?|Plaintiff['’]?s?\s*(Case|Submissions|Arguments)?|Defence['’]?s?\s*(Case|Submissions|Arguments)?|Defendant['’]?s?\s*(Case|Submissions|Arguments)?|Submissions|Arguments|Evidence(\s+Presented|\s+Analysis)?|Issues(\s+for\s+Determination)?|Points\s+for\s+Determination|Legal\s+Framework|Legal\s+Analysis|Analysis(\s+and\s+Findings)?|Discussion|Findings|Reasoning|Conclusion|Final\s+Order|Order|Relief|Decree|Disposition|Sentence|Delivered\s+by:?)$/i;

function parseJudgment(content: string): StructuredStep[] {
  const rawLines = content.split('\n').map(l => l.trim()).filter(Boolean);
  const steps: StructuredStep[] = [];

  const courtIdx = rawLines.findIndex(l => /^IN THE COURT OF/i.test(l));
  const judgmentWordIdx = rawLines.findIndex(
    (l, i) => i > courtIdx && /^(JUDGMENT|JUDGEMENT|ORDER)$/i.test(l)
  );

  let cursor = 0;

  // Step 1: Problem Statement / Case Facts
  if (courtIdx > 0) {
    const factLines = rawLines.slice(0, courtIdx).filter(l => !/^Judgement Writing\s*:/i.test(l));
    const { paragraphs, bullets } = reflowLinesToParagraphs(factLines);
    if (paragraphs.length > 0 || bullets.length > 0) {
      steps.push({
        id: 'step-facts',
        stepNumber: steps.length + 1,
        label: 'Case Problem & Facts',
        kind: 'facts',
        paragraphs,
        bullets
      });
    }
    cursor = courtIdx;
  }

  // Step 2: Court Cause Title & Header
  if (courtIdx >= 0) {
    const headerEnd = judgmentWordIdx > courtIdx ? judgmentWordIdx : Math.min(rawLines.length, courtIdx + 10);
    const headerLines = rawLines.slice(courtIdx, headerEnd);
    const keyValues: { key: string; value: string }[] = [];
    const titleLines: string[] = [];

    for (const ln of headerLines) {
      const kv = ln.match(/^([A-Za-z\s.'()/]+?):\s*(.+)$/);
      if (kv && kv[1].length <= 28) {
        keyValues.push({ key: kv[1].trim(), value: kv[2].trim() });
      } else {
        titleLines.push(ln);
      }
    }

    steps.push({
      id: 'step-court-header',
      stepNumber: steps.length + 1,
      label: 'Court Cause Title & Header',
      kind: 'court-header',
      paragraphs: titleLines,
      keyValues
    });
    cursor = judgmentWordIdx > courtIdx ? judgmentWordIdx + 1 : headerEnd;
  }

  // Remaining body split by judicial headings
  const bodyLines = rawLines.slice(cursor);
  let currentHeading = 'Opening Statement';
  let currentBuffer: string[] = [];

  const flushSection = () => {
    const { paragraphs, bullets } = reflowLinesToParagraphs(currentBuffer);
    if (paragraphs.length === 0 && bullets.length === 0) return;

    const lower = currentHeading.toLowerCase();
    let kind: StructuredStep['kind'] = 'section';
    if (lower.includes('issue') || lower.includes('point')) kind = 'issues';
    else if (
      lower.includes('order') ||
      lower.includes('conclusion') ||
      lower.includes('decree') ||
      lower.includes('relief') ||
      lower.includes('sentence') ||
      lower.includes('delivered')
    ) {
      kind = 'order';
    }

    steps.push({
      id: `step-${steps.length + 1}`,
      stepNumber: steps.length + 1,
      label: currentHeading.replace(/:$/, ''),
      kind,
      paragraphs,
      bullets
    });
    currentBuffer = [];
  };

  for (const ln of bodyLines) {
    if (JUDGMENT_HEADING_RE.test(ln)) {
      flushSection();
      currentHeading = ln;
    } else {
      currentBuffer.push(ln);
    }
  }
  flushSection();

  return steps;
}

function isEssayHeading(line: string, prevEndedSentence: boolean): boolean {
  if (line.length < 3 || line.length > 72) return false;
  if (/[.!?;,]$/.test(line)) return false;
  if (/^(\d+\.|[●•➢○➔])/.test(line)) return false;
  if (!prevEndedSentence) return false;
  const words = line.split(/\s+/);
  if (words.length > 10) return false;
  // Title-cased or known section keyword
  if (
    /^(Introduction|Conclusion|Way Forward|Challenges|Background|Historical|Evolution|Legislative|Judicial|Constitutional|Impact|Ethical|Critical|Legal|Role of|Future|Policy|Recommendations|Regulating|Protectionist)/i.test(
      line
    )
  ) {
    return true;
  }
  const capitalizedCount = words.filter(w => /^[A-Z]/.test(w)).length;
  return words.length >= 2 && capitalizedCount / words.length >= 0.7;
}

function parseEssay(content: string, moduleTitle: string): StructuredStep[] {
  const rawLines = content
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean);

  // Skip leading duplicate title line
  let start = 0;
  if (rawLines[0] && moduleTitle.toLowerCase().startsWith(rawLines[0].toLowerCase().slice(0, 12))) {
    start = 1;
  }

  const steps: StructuredStep[] = [];
  let currentLabel = 'Introduction';
  let currentLines: string[] = [];
  let prevEnded = true;

  const flush = () => {
    const { paragraphs, bullets } = reflowLinesToParagraphs(currentLines);
    if (paragraphs.length === 0 && bullets.length === 0) return;
    const isEnd = /conclusion|way forward|recommendations/i.test(currentLabel);
    steps.push({
      id: `essay-step-${steps.length + 1}`,
      stepNumber: steps.length + 1,
      label: currentLabel,
      kind: isEnd ? 'order' : steps.length === 0 ? 'facts' : 'section',
      paragraphs,
      bullets
    });
    currentLines = [];
  };

  for (let i = start; i < rawLines.length; i++) {
    const ln = rawLines[i];
    if (isEssayHeading(ln, prevEnded)) {
      flush();
      currentLabel = ln;
      prevEnded = true;
    } else {
      currentLines.push(ln);
      prevEnded = /[.?!:"'”]$/.test(ln);
    }
  }
  flush();

  return steps;
}

function parseEnglish(content: string): StructuredStep[] {
  const rawLines = content.split('\n').map(l => l.trim()).filter(Boolean);

  // Detect if mostly numbered Q&A / vocabulary practice bank (e.g., Idioms, One-word, Spellings, Antonyms, Synonyms)
  const numberedCount = rawLines.filter(l => /^\d+\.\s+/.test(l)).length;
  if (numberedCount >= 12) {
    const steps: StructuredStep[] = [];
    let baseSet = 'Practice Set';
    let chunkIndex = 1;
    let qaItems: { num: string; prompt: string; answer?: string; details?: string[] }[] = [];
    let activeItem: { num: string; prompt: string; answer?: string; details?: string[] } | null = null;

    const flushItem = () => {
      if (activeItem) {
        qaItems.push(activeItem);
        activeItem = null;
      }
    };

    const flushSet = (isChunkSplit = false) => {
      flushItem();
      if (qaItems.length > 0) {
        const labelBase = chunkIndex > 1 || isChunkSplit ? `${baseSet} · Part ${chunkIndex}` : baseSet;
        steps.push({
          id: `eng-set-${steps.length + 1}`,
          stepNumber: steps.length + 1,
          label: `${labelBase} (${qaItems.length} items)`,
          kind: 'qa-list',
          paragraphs: [],
          qaItems
        });
        qaItems = [];
      }
    };

    for (const ln of rawLines) {
      if (/^Set-[A-Z0-9]+/i.test(ln) || /^(Correctly Spelt|Incorrectly Spelt|Idioms and Phrases|Word Substitution|Antonyms|Synonyms)/i.test(ln)) {
        flushSet(false);
        baseSet = ln;
        chunkIndex = 1;
        continue;
      }

      const numMatch = ln.match(/^(\d+)\.\s+(.+)$/);
      if (numMatch) {
        if (qaItems.length >= 35) {
          flushSet(true);
          chunkIndex += 1;
        }
        flushItem();
        activeItem = { num: numMatch[1], prompt: numMatch[2].trim(), details: [] };
        continue;
      }

      const ansMatch = ln.match(/^Ans\.?\s*[:-]?\s*(.+)$/i);
      if (ansMatch && activeItem) {
        activeItem.answer = ansMatch[1].trim();
        continue;
      }

      if (activeItem) {
        if (activeItem.answer) {
          activeItem.answer += ' ' + ln;
        } else if (activeItem.details) {
          activeItem.details.push(ln);
        }
      }
    }
    flushSet(false);
    return steps;
  }

  // Otherwise Grammar / Rules module (Question Tags, Tenses, Verbs, Modals, Voices)
  const steps: StructuredStep[] = [];
  let currentLabel = 'Core Concept & Rules';
  let currentLines: string[] = [];

  const flushRule = () => {
    const { paragraphs, bullets } = reflowLinesToParagraphs(currentLines);
    if (paragraphs.length === 0 && bullets.length === 0) return;
    steps.push({
      id: `eng-rule-${steps.length + 1}`,
      stepNumber: steps.length + 1,
      label: currentLabel,
      kind: 'rule',
      paragraphs,
      bullets
    });
    currentLines = [];
  };

  for (const ln of rawLines) {
    const isRuleHeading =
      ln.length <= 65 &&
      !/[.?!]$/.test(ln) &&
      !/^[●•➢○➔\d]/.test(ln) &&
      /^(Definition|Types of|Positive|Negative|Structure|Rule\s+[IVX\d]+|Tenses|Present|Past|Future|Finite|Non-Finite|Gerund|Infinitive|Modals|Verbs|Active|Passive|Additional Uses|Miscellaneous|Note|Examples:?)/i.test(
        ln
      );

    if (isRuleHeading && ln.toLowerCase() !== 'examples:') {
      flushRule();
      currentLabel = ln.replace(/:$/, '');
    } else {
      currentLines.push(ln);
    }
  }
  flushRule();

  return steps;
}

export function formatWritingModule(mod: WritingModule): StructuredStep[] {
  if (mod.type === 'judgment-writing') return parseJudgment(mod.content);
  if (mod.type === 'essay') return parseEssay(mod.content, mod.title);
  return parseEnglish(mod.content);
}
