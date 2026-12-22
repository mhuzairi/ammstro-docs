import React from 'react';
import s from './styles.module.css';

// Original artwork for the home page. Colours come from CSS variables, so every piece follows light/dark mode.
// Decorative only: each SVG is hidden from screen readers; the card text carries the meaning.
const Svg = ({w, h, y = 0, children, className}) => (
  <svg className={className} viewBox={`0 ${y} ${w} ${h}`} aria-hidden="true" focusable="false">{children}</svg>
);

// Side view, nose to the right, about 144 x 70, origin at the tail
function Plane({gear}) {
  return (
    <g>
      {gear && (
        <g>
          <path d="M60 40V56M116 38V56" className={s.strut} />
          <circle cx="55" cy="58" r="5" className={s.tyre} /><circle cx="66" cy="58" r="5" className={s.tyre} />
          <circle cx="116" cy="58" r="5" className={s.tyre} />
        </g>
      )}
      <path d="M8 22 0-12H17L40 20Z" className={s.red} />
      <path d="M4 21 104 17C124 17 139 25 141 31 139 38 126 42 108 42H42C24 41 9 33 4 21Z" className={s.body} />
      <path d="M141 31C139 38 126 42 108 42H42C28 41 17 36 10 30Z" className={s.shade} />
      <path d="M118 20 130 24.5 117 26Z" className={s.ink} />
      {[46, 56, 66, 76, 86, 96, 106].map((x) => <rect key={x} x={x} y="21.5" width="4.5" height="5.5" rx="2" className={s.ink} />)}
      <path d="M-6 24H20L6 31H-10Z" className={s.redDeep} />
      <rect x="70" y="41" width="24" height="10" rx="5" className={s.redDeep} />
      <path d="M62 33H94L56 55H42Z" className={s.wing} />
    </g>
  );
}

const Cloud = ({x, y, k = 1}) => (
  <path transform={`translate(${x} ${y}) scale(${k})`} d="M10 22a10 10 0 0 1 1-20 14 14 0 0 1 26 3 9 9 0 0 1 3 17Z" className={s.cloud} />
);

export function OnboardScene() {
  return (
    <Svg w={360} h={170} className={s.scene}>
      <rect width="360" height="170" className={s.sky} />
      <Cloud x={28} y={22} /><Cloud x={118} y={44} k={0.7} />
      <path d="M206 142V74Q276 14 346 74V142Z" className={s.structure} />
      <path d="M220 142V82Q276 34 332 82V142Z" className={s.interior} />
      <path d="M248 60V142M276 56V142M304 60V142" className={s.faint} />
      <path d="M236 142 256 72H296L316 142Z" className={s.light} />
      <path d="M200 76Q276 6 352 76" className={s.roof} />
      <rect y="142" width="360" height="28" className={s.ground} />
      <path d="M0 157H360" className={s.centreline} />
      <g className={s.roll}><g transform="translate(40 80)"><Plane gear /></g></g>
    </Svg>
  );
}

export function DailyScene() {
  return (
    <Svg w={360} h={170} className={s.scene}>
      <rect width="360" height="170" className={s.sky} />
      <path d="M0 85H92M268 85H360" className={s.centreline} />
      <circle cx="180" cy="85" r="68" className={s.disc} />
      <g className={s.spin}>
        <path d="M121 51A68 68 0 0 1 239 51" className={s.arcOrange} />
        <path d="M239 119A68 68 0 0 1 121 119" className={s.arcRed} />
        <path d="M247 65 229 57 244 44Z" className={s.orange} />
        <path d="M113 105 131 113 116 126Z" className={s.red} />
      </g>
      <g transform="translate(131 66) scale(.72)"><Plane /></g>
      <g transform="translate(34 53)">
        <rect width="50" height="64" rx="6" className={s.paper} />
        <rect x="14" y="-6" width="22" height="12" rx="4" className={s.orange} />
        {[18, 34, 50].map((y) => (
          <g key={y}><path d={`M8 ${y}l4 4 7-8`} className={s.tick} /><path d={`M25 ${y}H42`} className={s.rule} /></g>
        ))}
      </g>
      <g transform="translate(300 85)"><g className={s.wrench}>
        <path d="M-7 40V-10A19 19 0 0 1-9-43V-26L0-20 9-26V-43A19 19 0 0 1 7-10V40A7 7 0 0 1-7 40Z" className={s.steel} />
        <circle cy="37" r="3" className={s.ink} />
      </g></g>
    </Svg>
  );
}

function Badge({x, y, tone}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="46" height="58" rx="7" className={s.paper} />
      <rect x="16" y="-4" width="14" height="8" rx="3" className={tone} />
      <circle cx="23" cy="20" r="8" className={tone} />
      <path d="M9 42A14 13 0 0 1 37 42Z" className={tone} />
      <path d="M12 50H34" className={s.rule} />
    </g>
  );
}

export function AdminScene() {
  return (
    <Svg w={360} h={170} className={s.scene}>
      <rect width="360" height="170" className={s.sky} />
      <Badge x={22} y={34} tone={s.blue} /><Badge x={48} y={76} tone={s.red} />
      <rect x="116" y="26" width="150" height="118" rx="10" className={s.structure} />
      <rect x="124" y="34" width="134" height="102" rx="6" className={s.interior} />
      {[50, 78].map((y, i) => (
        <g key={y}>
          <rect x="136" y={y} width="40" height="20" rx="10" className={i ? s.off : s.orange} />
          <circle cx={i ? 146 : 166} cy={y + 10} r="7.5" className={`${s.knob} ${i ? s.flip : ''}`} />
          <path d={`M188 ${y + 6}H244M188 ${y + 14}H224`} className={s.rule} />
        </g>
      ))}
      <path d="M138 118H244" className={s.rule} />
      <circle cx="206" cy="118" r="7" className={`${s.red} ${s.slide}`} />
      <g transform="translate(312 62)"><g className={s.key}>
        <path d="M-5 14H5V46H16V55H5V63H20V73H-5Z" className={s.steel} />
        <circle r="22" className={s.steel} /><circle r="9" className={s.skyFill} />
      </g></g>
    </Svg>
  );
}

const STAGES = [
  [52, 262, 'Phase-In', 'below'], [150, 214, 'AMP', 'below'], [252, 204, 'Plan', 'below'],
  [350, 152, 'Execute', 'below'], [426, 88, 'Records', 'below'],
];

export function HeroArt() {
  return (
    <Svg w={560} h={345} y={-36} className={s.hero}>
      <Cloud x={70} y={70} k={1.5} /><Cloud x={400} y={214} k={1.2} /><Cloud x={236} y={42} k={0.9} />
      <path d="M52 262C92 240 110 222 150 214S212 214 252 204 318 178 350 152 396 112 426 88L474 46" className={s.route} />
      {STAGES.map(([x, y, label], i) => (
        <g key={label} transform={`translate(${x} ${y})`}>
          <circle r="13" className={s.node} />
          <text y="4.5" textAnchor="middle" className={s.nodeNum}>{i + 1}</text>
          <text y="33" textAnchor="middle" className={s.nodeLabel}>{label}</text>
        </g>
      ))}
      <g className={s.flyer} transform="translate(474 46) rotate(-41)">
        <g transform="translate(-22 -20) scale(.7)"><Plane /></g>
      </g>
    </Svg>
  );
}

// ---- 48px reference icons ----
export function GlossaryIcon() {
  return (
    <span className={`${s.tile} ${s.tileBlue}`}>
      <Svg w={48} h={48}>
        <path d="M24 13C19 9 12 8 6 9V37C12 36 19 37 24 41Z" className={s.fillSoft} />
        <path d="M24 13C19 9 12 8 6 9V37C12 36 19 37 24 41 29 37 36 36 42 37V9C36 8 29 9 24 13ZM24 13V41" className={s.line} />
        <path d="M11 27 15 16 19 27M12.5 23.5H17.5M29 17H37L29 27H37" className={s.line} />
      </Svg>
    </span>
  );
}

export function ProblemsIcon() {
  return (
    <span className={`${s.tile} ${s.tileOrange}`}>
      <Svg w={48} h={48}>
        <path d="M20 7 3 36A3 3 0 0 0 5.600 40.500H27L31 26 23 8.500Z" className={s.fillSoft} />
        <path d="M27 40.500H6A3 3 0 0 1 3.400 36L18.400 8.500A3 3 0 0 1 23.600 8.500L31 22" className={s.line} />
        <path d="M21 18V27M21 33V33.500" className={s.lineBold} />
        <path d="M37 41V32A6.500 6.500 0 0 1 34 21V26.500L38.500 29 43 26.500V21A6.500 6.500 0 0 1 40 32V41A1.500 1.500 0 0 1 37 41Z" className={s.line} />
      </Svg>
    </span>
  );
}

export function EvidenceIcon() {
  return (
    <span className={`${s.tile} ${s.tileGreen}`}>
      <Svg w={48} h={48}>
        <path d="M8 5H26L35 14V24A11 11 0 0 0 24 42H8Z" className={s.fillSoft} />
        <path d="M22 42H10A2 2 0 0 1 8 40V7A2 2 0 0 1 10 5H26L35 14V21M26 5V14H35M14 20H27M14 27H21M14 34H19" className={s.line} />
        <circle cx="34" cy="34" r="9.500" className={s.line} />
        <path d="M29.500 34.500 33 38 39 30.500" className={s.lineBold} />
      </Svg>
    </span>
  );
}

// ---- 24px chapter-group icons, keyed by the titles in navigation/groups.json ----
const GROUP_PATHS = {
  Onboarding: 'M3 21V10Q12 1 21 10V21M7 21V13H17V21M12 13V21M1 21H23',
  'Daily operations and maintenance': 'M20 9A8.500 8.500 0 0 0 5 7.500M5 3V8H10M4 15A8.500 8.500 0 0 0 19 16.500M19 21V16H14M9 12 11 14 15 10',
  'Setup and administration': 'M4 6H11M17 6H20M4 12H6M12 12H20M4 18H13M19 18H20M14 3.500V8.500M9 9.500V14.500M16 15.500V20.500',
  'Specialist work and reporting': 'M10 17A7 7 0 1 0 10 3 7 7 0 0 0 10 17ZM15 15 21 21M7 12V10M10 12V7M13 12V9',
};

export function GroupIcon({title}) {
  const d = GROUP_PATHS[title] || 'M5 3H19V21H5ZM9 8H15M9 12H15M9 16H12';
  return <span className={s.groupIcon}><Svg w={24} h={24}><path d={d} /></Svg></span>;
}
