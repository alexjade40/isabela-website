// Original illustrations in the brand palette. Each stands in until a photograph is supplied.
export type SceneName = 'dawn' | 'water' | 'garden' | 'kitchen' | 'music' | 'talk' | 'tea' | 'house' | 'studio'
const C = { ivory: '#F5F0E6', forest: '#314D3B', sage: '#A8B69A', terra: '#B97555', gold: '#D6B979', ink: '#292D29', pale: '#DDE1D1', clay: '#E9D9C8', deep: '#253B2D' }
const n = (i: number, m: number) => ((Math.sin(i * 91.7) + 1) * 10000 % 1) * m
const leaf = 'M0 0C12-22 34-26 50-22C44-4 22 4 0 0Z'

function Plant({ x, y, s = 1, c = C.forest, k = 7 }: { x: number; y: number; s?: number; c?: string; k?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 0Q-8 ${-k * 14} 0 ${-k * 27}`} stroke={c} strokeWidth="2.5" fill="none" />
    {Array.from({ length: k }, (_, i) => <path key={i} d={leaf} fill={c} transform={`translate(-3 ${-22 - i * 24}) scale(${(i % 2 ? 1 : -1) * (1 - i / 14)} ${1 - i / 14})`} />)}
    <path d={leaf} fill={c} transform={`translate(0 ${-k * 27}) rotate(-70) scale(.7)`} /></g>
}
const Grass = ({ y, c, count = 70 }: { y: number; c: string; count?: number }) =>
  <g stroke={c} strokeWidth="2" fill="none" strokeLinecap="round">{Array.from({ length: count }, (_, i) => <path key={i} d={`M${i * 800 / count} ${y + n(i, 20)}q${n(i + 3, 18) - 9} -20 ${n(i + 7, 26) - 13} -${18 + n(i + 1, 34)}`} />)}</g>
const Sky = ({ c }: { c: string }) => <rect width="800" height="800" fill={c} />

const art: Record<SceneName, React.ReactNode> = {
  dawn: <><Sky c={C.clay} /><circle cx="520" cy="270" r="120" fill={C.gold} />{[160, 200, 245].map(r => <circle key={r} cx="520" cy="270" r={r} fill="none" stroke={C.terra} opacity=".3" />)}
    <path d="M0 470Q180 340 380 450T800 390V800H0Z" fill={C.sage} /><path d="M0 560Q230 440 470 560T800 510V800H0Z" fill="#6E846A" /><path d="M0 660Q300 560 800 660V800H0Z" fill={C.forest} />
    <path d="M430 800C390 700 500 660 440 600S470 540 480 525" stroke={C.ivory} strokeWidth="14" fill="none" opacity=".75" />
    <Plant x={80} y={810} s={1.5} c={C.deep} /><Plant x={180} y={820} s={.9} c={C.sage} /><Plant x={720} y={810} s={1.3} c={C.deep} /><Grass y={790} c={C.gold} /></>,
  water: <><Sky c={C.pale} /><circle cx="180" cy="180" r="70" fill={C.ivory} /><path d="M0 330Q200 260 420 320T800 290V800H0Z" fill={C.sage} />
    <path d="M0 420H800V800H0Z" fill={C.forest} />{[60, 110, 170, 240, 320].map((r, i) => <ellipse key={r} cx="410" cy="600" rx={r} ry={r * .32} fill="none" stroke={C.pale} strokeWidth="2.5" opacity={.9 - i * .15} />)}
    <path d="M410 440C440 490 455 515 455 540a45 45 0 0 1-90 0c0-25 15-50 45-100Z" fill={C.ivory} />
    {[90, 150, 690, 740].map((x, i) => <g key={x}><path d={`M${x} 800Q${x - 10} 560 ${x + (i % 2 ? 30 : -30)} 390`} stroke={C.gold} strokeWidth="4" fill="none" /><ellipse cx={x + (i % 2 ? 24 : -24)} cy="420" rx="9" ry="34" fill={C.terra} /></g>)}</>,
  garden: <><Sky c={C.ivory} /><circle cx="640" cy="170" r="75" fill={C.gold} /><path d="M0 360Q400 270 800 360V800H0Z" fill={C.sage} /><path d="M0 430H800V800H0Z" fill="#8A5A40" />
    {[-500, -250, 0, 250, 500].map(d => <path key={d} d={`M400 420L${400 + d * 1.5} 800`} stroke={C.terra} strokeWidth="38" />)}
    {[-1, 0, 1].flatMap(col => [0, 1, 2, 3].map(r => <Plant key={`${col}${r}`} x={400 + col * (60 + r * 85)} y={490 + r * 90} s={.3 + r * .18} c={r % 2 ? C.forest : C.deep} k={5} />))}</>,
  kitchen: <><Sky c={C.clay} /><rect x="470" y="90" width="230" height="300" rx="115" fill={C.pale} stroke={C.forest} strokeWidth="6" /><path d="M585 90V390M470 250H700" stroke={C.forest} strokeWidth="4" />
    <rect y="560" width="800" height="240" fill={C.terra} /><rect y="560" width="800" height="18" fill="#8A5A40" />
    <path d="M150 440H390Q380 570 270 570T150 440Z" fill={C.forest} />{[[210, 425, C.gold], [270, 405, C.terra], [330, 425, C.sage]].map(([x, y, c]) => <circle key={x} cx={x} cy={y} r="42" fill={c as string} />)}
    <path d="M520 420H620L605 560H535Z" fill={C.ivory} /><Plant x={570} y={425} s={1} k={6} /><ellipse cx="410" cy="650" rx="90" ry="24" fill={C.ivory} /></>,
  music: <><Sky c={C.forest} /><circle cx="400" cy="380" r="150" fill={C.terra} />{Array.from({ length: 9 }, (_, i) => <circle key={i} cx="400" cy="380" r={175 + i * 34} fill="none" stroke={C.gold} opacity={.65 - i * .065} strokeWidth="2" />)}
    {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M0 ${350 + i * 22}C200 ${200 + i * 30} 300 ${560 - i * 10} 460 ${390 + i * 18}S700 ${260 + i * 25} 800 ${330 + i * 22}`} fill="none" stroke={C.ivory} strokeWidth="2.5" />)}
    <Plant x={90} y={820} s={1.4} c={C.sage} /><Plant x={730} y={820} s={1.7} c={C.sage} /></>,
  talk: <><Sky c={C.clay} /><path d="M120 150H470Q520 150 520 200V380Q520 430 470 430H260L170 510V430H120Q70 430 70 380V200Q70 150 120 150Z" fill={C.forest} />
    <path d="M370 340H680Q730 340 730 390V560Q730 610 680 610H650V690L560 610H370Q320 610 320 560V390Q320 340 370 340Z" fill={C.terra} opacity=".92" />
    <Plant x={190} y={400} s={.75} c={C.gold} /><path d="M400 475q30-35 60 0t60 0t60 0t60 0" fill="none" stroke={C.ivory} strokeWidth="6" strokeLinecap="round" /><Grass y={795} c={C.forest} /></>,
  tea: <><Sky c={C.deep} /><circle cx="400" cy="330" r="230" fill={C.forest} /><path d="M250 420H550Q540 590 400 590T250 420Z" fill={C.ivory} /><path d="M548 445q85 0 60 60t-85 40" fill="none" stroke={C.ivory} strokeWidth="18" /><ellipse cx="400" cy="420" rx="150" ry="26" fill={C.terra} /><ellipse cx="400" cy="610" rx="220" ry="30" fill={C.sage} />
    {[350, 410, 470].map((x, i) => <path key={x} d={`M${x} 385c-45-50 45-80 0-135s30-80 ${i * 6} -115`} fill="none" stroke={C.gold} strokeWidth="5" strokeLinecap="round" />)}
    <Plant x={110} y={820} s={1.6} c={C.sage} /><Plant x={690} y={820} s={1.2} c={C.sage} /></>,
  house: <><Sky c={C.pale} /><circle cx="400" cy="300" r="250" fill={C.ivory} /><path d="M0 610Q400 500 800 610V800H0Z" fill={C.forest} />
    <path d="M250 370L400 250L550 370V590H250Z" fill={C.terra} /><path d="M220 385L400 235L580 385" stroke={C.deep} strokeWidth="22" fill="none" /><path d="M360 590V480a40 40 0 0 1 80 0V590Z" fill={C.gold} /><circle cx="400" cy="360" r="34" fill={C.ivory} />
    <Plant x={160} y={640} s={1.5} /><Plant x={650} y={630} s={1.8} c={C.deep} /><Plant x={715} y={660} s={1} c={C.sage} /><Grass y={780} c={C.sage} /></>,
  studio: <><Sky c={C.pale} /><rect x="130" y="130" width="330" height="430" fill={C.ivory} stroke={C.forest} strokeWidth="10" /><circle cx="300" cy="270" r="75" fill={C.gold} /><path d="M135 470Q260 340 455 450V555H135Z" fill={C.sage} /><Plant x={230} y={545} s={.9} />
    <path d="M180 560L120 800M410 560L470 800M295 560V760" stroke="#8A5A40" strokeWidth="14" /><path d="M540 560H660L640 700H560Z" fill={C.terra} />{[-22, 0, 22].map(a => <g key={a} transform={`rotate(${a} 600 560)`}><path d="M600 560V360" stroke={C.ink} strokeWidth="8" /><path d="M590 362Q600 300 610 362Z" fill={a ? C.forest : C.terra} /></g>)}
    <path d="M0 740H800V800H0Z" fill={C.sage} /></>,
}
export function Scene({ name }: { name: SceneName }) {
  return <svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>{art[name]}</svg>
}
