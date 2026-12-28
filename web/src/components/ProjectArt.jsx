// Full-colour illustrations of each project. These colours are fixed on purpose:
// the card shows them tinted, and hovering reveals the real ones.
const Text = ({ x, y, size = 9, fill = '#fff', weight = 700, children }) => (
  <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} fontFamily="Archivo Variable, sans-serif">{children}</text>
);
const Bar = ({ x, y, w, fill = '#ffffff55', h = 4 }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />;

function Novato() {
  return (
    <>
      <rect width="320" height="180" fill="#101b3d" />
      <circle cx="285" cy="20" r="70" fill="#5b3df5" opacity=".55" />
      <circle cx="20" cy="175" r="60" fill="#00c2a8" opacity=".45" />
      <Text x="24" y="34" size="20">NOVATO</Text>
      <Bar x="24" y="44" w="90" />
      <rect x="24" y="62" width="150" height="94" rx="8" fill="#fff" />
      <Text x="34" y="78" fill="#101b3d">Your cart</Text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="34" y={86 + i * 21} width="16" height="16" rx="3" fill={['#ff6b6b', '#ffc145', '#4dd4ac'][i]} />
          <Bar x="56" y={90 + i * 21} w={70 - i * 12} fill="#c7cbe0" />
          <Bar x="140" y={90 + i * 21} w="24" fill="#101b3d" />
        </g>
      ))}
      <rect x="190" y="38" width="106" height="124" rx="10" fill="#1c2a5e" stroke="#7d8bd6" />
      <Text x="202" y="58">Checkout</Text>
      <rect x="202" y="68" width="82" height="18" rx="4" fill="#0b1330" />
      <Text x="209" y="80" size="8" fill="#9fb0ff">+91 ••••• •••••</Text>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={202 + i * 21.5} y="94" width="17" height="18" rx="4" fill="#0b1330" stroke="#4dd4ac" />)}
      <rect x="202" y="128" width="82" height="22" rx="11" fill="#4dd4ac" />
      <Text x="227" y="143" fill="#062a22">Pay now</Text>
    </>
  );
}

function Cerberus() {
  return (
    <>
      <rect width="320" height="180" fill="#160f1f" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${i * 46} 0L${i * 46 - 60} 180`} stroke="#ffffff10" strokeWidth="12" />)}
      <Text x="20" y="30" size="18">CERBERUS</Text>
      <path d="M160 42l52 18v36c0 34-22 56-52 68-30-12-52-34-52-68V60z" fill="#e63946" stroke="#ffd166" strokeWidth="4" />
      <circle cx="160" cy="92" r="16" fill="#160f1f" />
      <path d="M155 100h10l5 30h-20z" fill="#160f1f" />
      {[['Request', 20, '#3a86ff'], ['Review', 238, '#ff9f1c']].map(([label, x, color]) => (
        <g key={label}>
          <rect x={x} y="78" width="62" height="28" rx="7" fill={color} />
          <Text x={x + 11} y="96">{label}</Text>
        </g>
      ))}
      <path d="M82 92h26M212 92h26" stroke="#ffd166" strokeWidth="3" strokeDasharray="5 4" />
      <rect x="20" y="128" width="62" height="24" rx="12" fill="#06d6a0" />
      <Text x="32" y="144" fill="#06281f">Allow ✓</Text>
      <rect x="238" y="128" width="62" height="24" rx="12" fill="#2b2038" stroke="#e63946" />
      <Text x="253" y="144" fill="#ff8b93">Deny ✕</Text>
    </>
  );
}

function Helix() {
  return (
    <>
      <rect width="320" height="180" fill="#062b33" />
      <circle cx="270" cy="150" r="90" fill="#0f7c8c" opacity=".5" />
      <g transform="rotate(-6 80 100)">
        <rect x="28" y="30" width="110" height="138" rx="6" fill="#cfe8ea" />
        <rect x="42" y="42" width="110" height="138" rx="6" fill="#fff" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <Bar key={i} x="52" y={56 + i * 13} w={[86, 74, 90, 60, 82, 88, 52, 78, 66][i]} fill="#b9c8cc" />)}
        <rect x="50" y="78" width="94" height="10" rx="3" fill="#ffd60a" opacity=".75" />
        <rect x="50" y="117" width="92" height="10" rx="3" fill="#ff5d8f" opacity=".65" />
      </g>
      <Text x="176" y="34" size="20">HELIX</Text>
      {[['Due date', '#ffd60a'], ['Bid number', '#ff5d8f'], ['Product spec', '#4cc9f0']].map(([label, color], i) => (
        <g key={label}>
          <rect x="176" y={50 + i * 34} width="124" height="27" rx="7" fill="#0c4450" />
          <rect x="176" y={50 + i * 34} width="5" height="27" rx="2" fill={color} />
          <Text x="190" y={62 + i * 34} size="8">{label}</Text>
          <Bar x="190" y={67 + i * 34} w={88 - i * 18} fill={color} />
        </g>
      ))}
      <circle cx="262" cy="158" r="13" fill="none" stroke="#fff" strokeWidth="4" />
      <path d="M272 168l12 9" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

function Aceso() {
  return (
    <>
      <rect width="320" height="180" fill="#f4f1ff" />
      <circle cx="260" cy="20" r="90" fill="#c9b8ff" />
      <circle cx="30" cy="180" r="70" fill="#9ff0d0" />
      <Text x="22" y="32" size="20" fill="#3a1d8a">ACESO</Text>
      <rect x="22" y="48" width="150" height="30" rx="15" fill="#fff" />
      <Text x="36" y="66" fill="#2b2250" weight={500}>What is bothering you?</Text>
      <rect x="116" y="86" width="182" height="30" rx="15" fill="#6c3df4" />
      <Text x="130" y="104" weight={500}>My knee hurts when I climb</Text>
      <rect x="22" y="124" width="132" height="30" rx="15" fill="#fff" />
      <Text x="36" y="142" fill="#2b2250">Orthopaedics · book?</Text>
      <path d="M160 160h34l8-20 12 34 10-24 6 10h72" fill="none" stroke="#ff4d6d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="270" cy="52" r="22" fill="#00b894" />
      <path d="M270 41v22M259 52h22" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    </>
  );
}

function InboxClust() {
  const clusters = [[70, 80, '#ff595e'], [164, 122, '#ffca3a'], [252, 70, '#8ac926']];
  return (
    <>
      <rect width="320" height="180" fill="#0d1b2a" />
      {clusters.map(([x, y, color]) => (
        <g key={color}>
          <circle cx={x} cy={y} r="42" fill={color} opacity=".2" />
          {Array.from({ length: 11 }, (_, i) => (
            <circle key={i} cx={x + Math.cos(i * 2.4) * (8 + i * 2.8)} cy={y + Math.sin(i * 2.4) * (8 + i * 2.8)} r="4.5" fill={color} />
          ))}
          <rect x={x - 17} y={y - 11} width="34" height="23" rx="3" fill="#fff" />
          <path d={`M${x - 17} ${y - 9}l17 13 17-13`} fill="none" stroke={color} strokeWidth="3" />
        </g>
      ))}
      <Text x="20" y="30" size="18">INBOXCLUST</Text>
      <rect x="212" y="132" width="90" height="32" rx="16" fill="#1982c4" />
      <path d="M224 148l18-8-4 17-5-4-4 4v-6z" fill="#fff" />
      <Text x="247" y="152">Alert sent</Text>
    </>
  );
}

const SCENES = { Novato, Cerberus, Helix, Aceso, InboxClust };

export default function ProjectArt({ name }) {
  const Scene = SCENES[name];
  return (
    <svg className="art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Scene />
    </svg>
  );
}
