import React from 'react';
import type {
  StoryArchetype,
  SpatialSceneState,
  EscalationMeterState,
  DecisionGateState,
  StatutoryTimelineState,
} from '../../data/story-animations';

interface StorySvgStageProps {
  archetype: StoryArchetype;
  spatial?: SpatialSceneState;
  escalation?: EscalationMeterState;
  decision?: DecisionGateState;
  timeline?: StatutoryTimelineState;
  verdictStamp?: { label: string; tone: 'emerald' | 'rose' | 'amber' } | null;
}

const TONE_HEX: Record<string, { fill: string; stroke: string; text: string }> = {
  blue: { fill: '#EFF6FF', stroke: '#1D4ED8', text: '#1E3A8A' },
  rose: { fill: '#FFF1F2', stroke: '#E11D48', text: '#9F1239' },
  emerald: { fill: '#ECFDF5', stroke: '#059669', text: '#065F46' },
  amber: { fill: '#FEF7E0', stroke: '#D97706', text: '#92400E' },
  orange: { fill: '#FFF7ED', stroke: '#EA580C', text: '#9A3412' },
  slate: { fill: '#F8FAFC', stroke: '#64748B', text: '#334155' },
  neutral: { fill: '#F8FAFC', stroke: '#94A3B8', text: '#334155' },
};

export const StorySvgStage: React.FC<StorySvgStageProps> = ({
  archetype,
  spatial,
  escalation,
  decision,
  timeline,
  verdictStamp,
}) => {
  return (
    <div className="w-full rounded-xl border border-[#E8E2DA] bg-[#FAF8F5] overflow-hidden relative">
      <svg
        viewBox="0 0 640 320"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Interactive legal story diagram"
      >
        <defs>
          <pattern id="story-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E7EB" strokeWidth="0.6" />
          </pattern>
          <marker id="arrow-rose" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#E11D48" />
          </marker>
          <marker id="arrow-emerald" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#059669" />
          </marker>
          <marker id="arrow-amber" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#D97706" />
          </marker>
          <marker id="arrow-blue" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#1D4ED8" />
          </marker>
        </defs>

        <rect x="0" y="0" width="640" height="320" fill="url(#story-grid)" />

        {/* ═══ ARCHETYPE A: SPATIAL SCENE ═══════════════════════════════════ */}
        {archetype === 'spatial-scene' && spatial && (
          <g>
            {/* Zone Banner */}
            {spatial.zoneLabel && (
              <g>
                <rect
                  x="24"
                  y="16"
                  width="592"
                  height="32"
                  rx="8"
                  fill={
                    spatial.zoneTone === 'danger'
                      ? '#FFF1F2'
                      : spatial.zoneTone === 'safe'
                      ? '#ECFDF5'
                      : '#EFF6FF'
                  }
                  stroke={
                    spatial.zoneTone === 'danger'
                      ? '#E11D48'
                      : spatial.zoneTone === 'safe'
                      ? '#059669'
                      : '#1D4ED8'
                  }
                  strokeWidth="1.5"
                />
                <text
                  x="320"
                  y="37"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="ui-monospace, monospace"
                  fill={
                    spatial.zoneTone === 'danger'
                      ? '#9F1239'
                      : spatial.zoneTone === 'safe'
                      ? '#065F46'
                      : '#1E3A8A'
                  }
                >
                  {spatial.zoneLabel}
                </text>
              </g>
            )}

            {/* Barriers / Walls */}
            {spatial.barriers?.map((b, i) => (
              <g key={i}>
                <line
                  x1={b.x1}
                  y1={b.y1}
                  x2={b.x2}
                  y2={b.y2}
                  stroke={b.blocked ? '#E11D48' : '#059669'}
                  strokeWidth="6"
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
                {b.label && (
                  <text
                    x={(b.x1 + b.x2) / 2}
                    y={Math.min(b.y1, b.y2) - 10}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#9F1239"
                  >
                    {b.label}
                  </text>
                )}
              </g>
            ))}

            {/* Motion Arrows */}
            {spatial.arrows?.map((ar, i) => {
              const t = ar.tone || 'blue';
              const stroke = TONE_HEX[t]?.stroke || '#1D4ED8';
              return (
                <g key={i}>
                  <line
                    x1={ar.x1}
                    y1={ar.y1}
                    x2={ar.x2}
                    y2={ar.y2}
                    stroke={stroke}
                    strokeWidth="3"
                    strokeDasharray={ar.dashed ? '6 4' : undefined}
                    markerEnd={`url(#arrow-${t})`}
                    className="transition-all duration-500"
                  />
                  {ar.label && (
                    <text
                      x={(ar.x1 + ar.x2) / 2}
                      y={(ar.y1 + ar.y2) / 2 - 10}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill={TONE_HEX[t]?.text || '#1E3A8A'}
                    >
                      {ar.label}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Actors */}
            {spatial.actors.map(actor => {
              const palette = TONE_HEX[actor.tone] || TONE_HEX.blue;
              return (
                <g
                  key={actor.id}
                  style={{
                    transform: `translate(${actor.x}px, ${actor.y}px)`,
                    transition: 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {actor.pulse && (
                    <circle
                      cx="0"
                      cy="0"
                      r="44"
                      fill={palette.stroke}
                      opacity="0.14"
                      className="animate-ping"
                    />
                  )}
                  {actor.shape === 'prop' ? (
                    <rect
                      x="-54"
                      y="-32"
                      width="108"
                      height="64"
                      rx="14"
                      fill={palette.fill}
                      stroke={palette.stroke}
                      strokeWidth="2.5"
                    />
                  ) : (
                    <circle
                      cx="0"
                      cy="0"
                      r="36"
                      fill={palette.fill}
                      stroke={palette.stroke}
                      strokeWidth="2.5"
                    />
                  )}
                  <text
                    x="0"
                    y="-4"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="700"
                    fill={palette.text}
                  >
                    {actor.label}
                  </text>
                  {actor.sublabel && (
                    <text
                      x="0"
                      y="15"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill={palette.stroke}
                    >
                      {actor.sublabel}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Callout Pill */}
            {spatial.callout && (
              <g>
                <rect
                  x={Math.max(24, spatial.callout.x - 165)}
                  y={spatial.callout.y - 18}
                  width="330"
                  height="30"
                  rx="15"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                  strokeWidth="1.2"
                />
                <text
                  x={spatial.callout.x}
                  y={spatial.callout.y + 1}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="#1E3A8A"
                >
                  {spatial.callout.text}
                </text>
              </g>
            )}
          </g>
        )}

        {/* ═══ ARCHETYPE B: ESCALATION METER ════════════════════════════════ */}
        {archetype === 'escalation-meter' && escalation && (
          <g>
            <text
              x="320"
              y="34"
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill="#1E3A8A"
            >
              {escalation.title}
            </text>

            {/* Metric Badge */}
            {escalation.metricValue && (
              <g>
                <rect
                  x="200"
                  y="46"
                  width="240"
                  height="30"
                  rx="15"
                  fill="#FEF7E0"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                />
                <text
                  x="320"
                  y="66"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="ui-monospace, monospace"
                  fill="#92400E"
                >
                  {escalation.metricLabel ? `${escalation.metricLabel}: ` : ''}
                  {escalation.metricValue}
                </text>
              </g>
            )}

            {/* Ladder Stages */}
            {(() => {
              const count = escalation.stages.length;
              const gap = 14;
              const totalW = 584;
              const cardW = (totalW - gap * (count - 1)) / count;
              const startX = 28;
              return escalation.stages.map((st, idx) => {
                const x = startX + idx * (cardW + gap);
                const isActive = idx === escalation.activeIndex;
                const isPassed = idx < escalation.activeIndex;
                const palette = TONE_HEX[st.tone] || TONE_HEX.blue;
                const barH = 74 + idx * 18;
                const y = 248 - barH;
                return (
                  <g key={st.label} className="transition-all duration-500">
                    <rect
                      x={x}
                      y={y}
                      width={cardW}
                      height={barH}
                      rx="12"
                      fill={isActive ? palette.fill : isPassed ? '#F1F5F9' : '#FFFFFF'}
                      stroke={isActive ? palette.stroke : '#CBD5E1'}
                      strokeWidth={isActive ? '3' : '1.5'}
                    />
                    <text
                      x={x + cardW / 2}
                      y={y + 24}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill={isActive ? palette.text : '#475569'}
                    >
                      {st.label}
                    </text>
                    <text
                      x={x + cardW / 2}
                      y={y + 44}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="ui-monospace, monospace"
                      fill={isActive ? palette.stroke : '#64748B'}
                    >
                      {st.section}
                    </text>
                    <text
                      x={x + cardW / 2}
                      y={y + 64}
                      textAnchor="middle"
                      fontSize="10.5"
                      fill="#475569"
                    >
                      {st.detail}
                    </text>
                  </g>
                );
              });
            })()}

            {escalation.thresholdNote && (
              <g>
                <rect x="44" y="268" width="552" height="32" rx="8" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.2" />
                <text x="320" y="288" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9F1239">
                  {escalation.thresholdNote}
                </text>
              </g>
            )}
          </g>
        )}

        {/* ═══ ARCHETYPE C: DECISION GATE ═══════════════════════════════════ */}
        {archetype === 'decision-gate' && decision && (
          <g>
            {/* Input Pill */}
            <rect x="130" y="18" width="380" height="36" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
            <text x="320" y="41" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">
              {decision.inputLabel}
            </text>
            <line x1="320" y1="54" x2="320" y2="86" stroke="#1D4ED8" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />

            {/* Statutory Filter Gates */}
            {(() => {
              const count = decision.gates.length;
              const gap = 16;
              const totalW = 584;
              const cardW = (totalW - gap * (count - 1)) / count;
              const startX = 28;
              return decision.gates.map((gate, i) => {
                const x = startX + i * (cardW + gap);
                const palette =
                  gate.status === 'pass'
                    ? TONE_HEX.emerald
                    : gate.status === 'fail'
                    ? TONE_HEX.rose
                    : TONE_HEX.amber;
                const badge = gate.status === 'pass' ? '✓ PASS' : gate.status === 'fail' ? '✗ FAIL' : '… CHECK';
                return (
                  <g key={gate.label} className="transition-all duration-500">
                    <rect
                      x={x}
                      y="92"
                      width={cardW}
                      height="112"
                      rx="12"
                      fill={palette.fill}
                      stroke={palette.stroke}
                      strokeWidth="2.2"
                    />
                    <text x={x + cardW / 2} y="118" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace" fill={palette.stroke}>
                      {badge}
                    </text>
                    <text x={x + cardW / 2} y="144" textAnchor="middle" fontSize="13" fontWeight="700" fill={palette.text}>
                      {gate.label}
                    </text>
                    <text x={x + cardW / 2} y="168" textAnchor="middle" fontSize="11.5" fill="#475569">
                      {gate.sublabel}
                    </text>
                  </g>
                );
              });
            })()}

            {/* Output Verdict Box */}
            <line x1="320" y1="204" x2="320" y2="238" stroke="#64748B" strokeWidth="2.5" />
            {(() => {
              const outPalette = TONE_HEX[decision.outputTone] || TONE_HEX.neutral;
              return (
                <g>
                  <rect
                    x="110"
                    y="242"
                    width="420"
                    height="46"
                    rx="12"
                    fill={outPalette.fill}
                    stroke={outPalette.stroke}
                    strokeWidth="2.5"
                  />
                  <text
                    x="320"
                    y="270"
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="800"
                    fontFamily="ui-monospace, monospace"
                    fill={outPalette.text}
                  >
                    {decision.outputLabel}
                  </text>
                </g>
              );
            })()}
          </g>
        )}

        {/* ═══ ARCHETYPE D: STATUTORY TIMELINE ══════════════════════════════ */}
        {archetype === 'statutory-timeline' && timeline && (
          <g>
            <text x="320" y="38" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E3A8A">
              {timeline.title}
            </text>
            <line x1="56" y1="160" x2="584" y2="160" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
            {timeline.nodes.map((node, idx) => {
              const spacing = timeline.nodes.length > 1 ? 528 / (timeline.nodes.length - 1) : 0;
              const cx = 56 + idx * spacing;
              const palette =
                node.status === 'done'
                  ? TONE_HEX.emerald
                  : node.status === 'active'
                  ? TONE_HEX.amber
                  : node.status === 'blocked'
                  ? TONE_HEX.rose
                  : TONE_HEX.slate;
              return (
                <g key={node.label}>
                  <circle cx={cx} cy="160" r="18" fill={palette.fill} stroke={palette.stroke} strokeWidth="3" />
                  <text x={cx} y="165" textAnchor="middle" fontSize="12" fontWeight="800" fill={palette.text}>
                    {idx + 1}
                  </text>
                  <text x={cx} y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill={palette.text}>
                    {node.label}
                  </text>
                  <text x={cx} y="200" textAnchor="middle" fontSize="11" fill="#475569">
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
            {timeline.highlightBadge && (
              <g>
                <rect x="110" y="246" width="420" height="36" rx="10" fill="#FEF7E0" stroke="#F59E0B" strokeWidth="1.5" />
                <text x="320" y="269" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#92400E">
                  {timeline.highlightBadge}
                </text>
              </g>
            )}
          </g>
        )}
      </svg>

      {/* Court Verdict Stamp Overlay on Step 4 */}
      {verdictStamp && (
        <div className="px-3 py-2 border-t border-[#E8E2DA] bg-white flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-mono font-extrabold border ${
              verdictStamp.tone === 'emerald'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : verdictStamp.tone === 'rose'
                ? 'bg-[#FFF1F2] text-[#9F1239] border-[#E11D48]/40'
                : 'bg-[#FEF7E0] text-[#92400E] border-[#F59E0B]/50'
            }`}
          >
            ⚖️ {verdictStamp.label}
          </span>
        </div>
      )}
    </div>
  );
};
