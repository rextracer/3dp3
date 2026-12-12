import type { ReactNode } from "react";
import type { DiagramId } from "@/data/catalog";
import { brand } from "@/lib/brand";

const ink = "#1c1a16";
const paper = "#e6e1d4";
const dim = "#9a4520";
const mute = "#5c564c";
const mono = "ui-monospace, monospace";

function Plate({
  sku,
  sheet,
  title,
  children,
}: {
  sku: string;
  sheet: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox="0 0 800 560" role="img" aria-label={title} className="h-full w-full">
      <rect width="800" height="560" fill={paper} />
      <g fill="none" stroke={ink} strokeWidth="1.25">
        <path d="M16 36H36M26 26V46" />
        <path d="M764 36H784M774 26V46" />
        <path d="M16 524H36M26 514V534" />
        <path d="M764 524H784M774 514V534" />
      </g>
      <rect x="48" y="48" width="704" height="424" fill="none" stroke="#cfc6b6" strokeWidth="1" />
      {children}
      <path d="M48 484H752" stroke={ink} strokeWidth="1.25" />
      <text x="56" y="522" fill={ink} fontSize="16" fontFamily={mono} letterSpacing="1.4">
        {brand.wordmark}
      </text>
      <text x="132" y="522" fill={ink} fontSize="16" fontFamily={mono}>
        {sku}
      </text>
      <text x="292" y="522" fill={mute} fontSize="14" fontFamily={mono}>
        {sheet}
      </text>
      <text x="744" y="522" textAnchor="end" fill={mute} fontSize="14" fontFamily={mono}>
        SCHEMATIC
      </text>
    </svg>
  );
}

function Label({ x, y, children, anchor = "start" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fill={ink} fontSize="15" fontFamily={mono} letterSpacing="0.6" textAnchor={anchor}>
      {children}
    </text>
  );
}

function Note({ x, y, children, anchor = "start" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fill={mute} fontSize="13" fontFamily={mono} textAnchor={anchor}>
      {children}
    </text>
  );
}

function Screw({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g stroke={ink} fill="none" strokeWidth="1.4">
      <circle cx={cx} cy={cy} r="6" />
      <path d={`M${cx - 3.5} ${cy} H${cx + 3.5}`} />
    </g>
  );
}

function HDim({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  const mid = (x1 + x2) / 2;
  return (
    <g stroke={dim} fill={dim} strokeWidth="1.15">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 6} x2={x1} y2={y + 6} />
      <line x1={x2} y1={y - 6} x2={x2} y2={y + 6} />
      <text x={mid} y={y - 8} textAnchor="middle" fontSize="14" fontFamily={mono} stroke="none">
        {label}
      </text>
    </g>
  );
}

function VDim({ y1, y2, x, label }: { y1: number; y2: number; x: number; label: string }) {
  const mid = (y1 + y2) / 2;
  return (
    <g stroke={dim} fill={dim} strokeWidth="1.15">
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <line x1={x - 6} y1={y1} x2={x + 6} y2={y1} />
      <line x1={x - 6} y1={y2} x2={x + 6} y2={y2} />
      <text
        x={x - 10}
        y={mid}
        textAnchor="middle"
        fontSize="14"
        fontFamily={mono}
        stroke="none"
        transform={`rotate(-90 ${x - 10} ${mid})`}
      >
        {label}
      </text>
    </g>
  );
}

function SteeringShroud({ sku, title }: { sku: string; title: string }) {
  return (
    <Plate sku={sku} sheet="COLUMN SHROUD · 2 HALVES" title={title}>
      <g fill="#f4f0e6" stroke={ink} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M92 168 H250 C292 168 318 198 318 236 V292 H118 V236 C118 198 138 168 92 168 Z" />
        <path d="M128 204 H236 C258 204 274 220 274 242 V268 H146 V242 C146 220 158 204 128 204 Z" fill={paper} />
      </g>
      <Screw cx={132} cy={184} />
      <Screw cx={286} cy={184} />
      <Screw cx={140} cy={276} />
      <Screw cx={292} cy={276} />
      <Label x={150} y={150}>
        UPPER
      </Label>
      <g fill="#f4f0e6" stroke={ink} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M430 150 H690 V340 H610 V230 H510 V340 H430 Z" />
      </g>
      <circle cx="560" cy="250" r="36" fill={paper} stroke={ink} strokeWidth="2" />
      <circle cx="560" cy="250" r="2" fill={ink} />
      <Screw cx={454} cy={168} />
      <Screw cx={668} cy={168} />
      <Screw cx={454} cy={322} />
      <Screw cx={668} cy={322} />
      <Label x={500} y={132}>
        LOWER
      </Label>
      <Note x={400} y={400} anchor="middle">
        SCREWED PAIR · US 48470-70F05
      </Note>
      <line x1="360" y1="230" x2="400" y2="230" stroke={mute} strokeWidth="1" />
    </Plate>
  );
}

function CupHolder({ sku, title }: { sku: string; title: string }) {
  return (
    <Plate sku={sku} sheet="CONSOLE INSERT · TOP" title={title}>
      <g fill="#f4f0e6" stroke={ink} strokeWidth="2.2">
        <rect x="168" y="118" width="464" height="300" rx="18" />
        <rect x="148" y="210" width="22" height="36" />
        <rect x="148" y="290" width="22" height="36" />
        <rect x="630" y="210" width="22" height="36" />
        <rect x="630" y="290" width="22" height="36" />
      </g>
      <circle cx="310" cy="268" r="78" fill={paper} stroke={ink} strokeWidth="2.2" />
      <circle cx="310" cy="268" r="62" fill="none" stroke={ink} strokeWidth="1.3" />
      <circle cx="490" cy="268" r="78" fill={paper} stroke={ink} strokeWidth="2.2" />
      <circle cx="490" cy="268" r="62" fill="none" stroke={ink} strokeWidth="1.3" />
      <path d="M400 150 V386" stroke={ink} strokeWidth="1.4" />
      <Label x={400} y={104} anchor="middle">
        ASHTRAY OPENING
      </Label>
      <Note x={400} y={450} anchor="middle">
        ZENKI · KOUKI · SAME CONSOLE
      </Note>
    </Plate>
  );
}

function FuseCover({ sku, title }: { sku: string; title: string }) {
  return (
    <Plate sku={sku} sheet="KICK PANEL · LHD" title={title}>
      <g fill="#f4f0e6" stroke={ink} strokeWidth="2.2" strokeLinejoin="round">
        <rect x="250" y="86" width="280" height="360" rx="8" />
        <rect x="228" y="140" width="24" height="28" />
        <rect x="228" y="230" width="24" height="28" />
        <rect x="228" y="320" width="24" height="28" />
      </g>
      <rect x="274" y="110" width="232" height="312" fill="none" stroke={ink} strokeWidth="1.2" />
      <rect x="390" y="300" width="92" height="46" rx="23" fill={paper} stroke={ink} strokeWidth="1.8" />
      <Label x={390} y={72}>
        LHD KICK
      </Label>
      <Note x={400} y={470} anchor="middle">
        COVER ONLY · RHD DIFFERS
      </Note>
      <g stroke={mute} fill="none" strokeWidth="1.1">
        <path d="M560 360 H640 V430 H560" />
        <path d="M560 360 C590 378 590 412 560 430" />
      </g>
      <Note x={648} y={400}>
        SNAP
      </Note>
    </Plate>
  );
}

function ClimateBezel({ sku, title }: { sku: string; title: string }) {
  return (
    <Plate sku={sku} sheet="VENT SURROUND · 68750-70F00" title={title}>
      <g fill="#f4f0e6" stroke={ink} strokeWidth="2.2" strokeLinejoin="round">
        <rect x="70" y="150" width="660" height="250" rx="12" />
        <rect x="150" y="138" width="28" height="14" />
        <rect x="300" y="138" width="28" height="14" />
        <rect x="470" y="138" width="28" height="14" />
        <rect x="620" y="138" width="28" height="14" />
      </g>
      <rect x="100" y="180" width="270" height="110" fill={paper} stroke={ink} strokeWidth="1.8" />
      <rect x="430" y="180" width="270" height="110" fill={paper} stroke={ink} strokeWidth="1.8" />
      {[0, 1, 2, 3, 4].map((index) => (
        <g key={index} stroke={ink} strokeWidth="1.3">
          <line x1="112" y1={198 + index * 18} x2="358" y2={198 + index * 18} />
          <line x1="442" y1={198 + index * 18} x2="688" y2={198 + index * 18} />
        </g>
      ))}
      <rect x="250" y="320" width="70" height="42" fill={paper} stroke={ink} strokeWidth="1.4" />
      <rect x="340" y="320" width="70" height="42" fill={paper} stroke={ink} strokeWidth="1.4" />
      <rect x="430" y="320" width="70" height="42" fill={paper} stroke={ink} strokeWidth="1.4" />
      <Label x={400} y={130} anchor="middle">
        CENTER STACK
      </Label>
      <Note x={400} y={430} anchor="middle">
        CLIPS ARE THE FAILURE · CONFIRM LHD / RHD
      </Note>
    </Plate>
  );
}

function PhoneHolder({ sku, title }: { sku: string; title: string }) {
  return (
    <Plate sku={sku} sheet="MOUNT · PETG-CF" title={title}>
      <path
        d="M230 186 H530 V420 H468 V268 H292 V420 H230 Z"
        fill="#f4f0e6"
        stroke={ink}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M250 360 H510 V392 H250 Z" fill="#ebe6da" stroke={ink} strokeWidth="1.6" />
      <path
        d="M330 112 H430 V186 H400 V148 H360 V186 H330 Z"
        fill="#f4f0e6"
        stroke={ink}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M360 148 L346 128 H372 Z" fill={ink} />
      <path d="M400 148 L414 128 H388 Z" fill={ink} />
      <line x1="430" y1="140" x2="500" y2="118" stroke={dim} strokeWidth="1.2" />
      <Label x={508} y={114}>
        SWITCH HOLE
      </Label>
      <Note x={380} y={456} anchor="middle">
        BEZEL INSERT · NOT A DASH SKIN
      </Note>
    </Plate>
  );
}

function WindowBezel({ sku, title }: { sku: string; title: string }) {
  return (
    <Plate sku={sku} sheet="ARMREST · 2-HOLE" title={title}>
      <rect x="56" y="190" width="620" height="160" rx="16" fill="#f4f0e6" stroke={ink} strokeWidth="2.2" />
      <rect x="96" y="222" width="230" height="96" rx="8" fill={paper} stroke={ink} strokeWidth="1.8" />
      <rect x="360" y="230" width="180" height="80" rx="8" fill={paper} stroke={ink} strokeWidth="1.8" />
      <Screw cx={630} cy={270} />
      <g fill="none" stroke={ink} strokeWidth="1.6">
        <path d="M700 210 H748 V330 H700" />
        <path d="M700 230 H732 V310 H700" />
      </g>
      <Label x={70} y={164}>
        US SPEC · 2-HOLE
      </Label>
      <Note x={748} y={360} anchor="end">
        LIP SECTION
      </Note>
      <Note x={360} y={400} anchor="middle">
        80961-70F00 LHD · 80960-70F00 RHD
      </Note>
    </Plate>
  );
}

function BlankCovers({ sku, title }: { sku: string; title: string }) {
  return (
    <Plate sku={sku} sheet="BLANKS · PAIR" title={title}>
      <g fill="#f4f0e6" stroke={ink} strokeWidth="2.2">
        <rect x="120" y="140" width="210" height="120" rx="6" />
        <rect x="460" y="140" width="230" height="120" rx="6" />
      </g>
      <g fill="#f4f0e6" stroke={ink} strokeWidth="1.8" strokeLinejoin="round">
        <path d="M175 260 V310 L160 332 H184 L176 314 V260 Z" />
        <path d="M275 260 V310 L260 332 H284 L276 314 V260 Z" />
        <path d="M530 260 V310 L515 332 H539 L531 314 V260 Z" />
        <path d="M640 260 V310 L625 332 H649 L641 314 V260 Z" />
      </g>
      <Label x={225} y={128} anchor="middle">
        COIN
      </Label>
      <Label x={575} y={128} anchor="middle">
        MIRROR
      </Label>
      <Note x={400} y={400} anchor="middle">
        SOLD AS A PAIR · 68960-64J10 HOLE
      </Note>
      <Note x={400} y={424} anchor="middle">
        CLIP LEGS SHOWN IN ELEVATION
      </Note>
    </Plate>
  );
}

function GaugePod({ sku, title }: { sku: string; title: string }) {
  return (
    <Plate sku={sku} sheet="SIDE VENT · 60 mm" title={title}>
      <path d="M90 150 H430 L460 390 H70 Z" fill="#f4f0e6" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="260" cy="270" r="86" fill={paper} stroke={ink} strokeWidth="2.4" />
      <circle cx="260" cy="270" r="70" fill="none" stroke={ink} strokeWidth="1.3" />
      <path d="M260 200 V340 M190 270 H330" stroke={ink} strokeWidth="1" />
      <g fill="none" stroke={ink} strokeWidth="1.5">
        <rect x="560" y="180" width="90" height="200" />
        <path d="M560 250 H650" strokeDasharray="5 4" />
        {[0, 1, 2, 3, 4].map((index) => (
          <line key={index} x1={568 + index * 8} y1="180" x2={548 + index * 8} y2="250" />
        ))}
      </g>
      <HDim x1={174} x2={346} y={420} label="Ø60" />
      <VDim y1={180} y2={380} x={700} label="~45 DEEP" />
      <Label x={100} y={128}>
        ONE VENT
      </Label>
      <Note x={250} y={460} anchor="middle">
        52 mm BORE ON REQUEST · NAME THE SIDE
      </Note>
    </Plate>
  );
}

function ShifterBezel({ sku, title }: { sku: string; title: string }) {
  return (
    <Plate sku={sku} sheet="MANUAL · LHD SHOWN" title={title}>
      <rect x="175" y="90" width="400" height="330" fill="#f4f0e6" stroke={ink} strokeWidth="2.2" />
      <rect x="300" y="130" width="160" height="230" rx="18" fill={paper} stroke={ink} strokeWidth="2" />
      <rect
        x="282"
        y="112"
        width="196"
        height="266"
        rx="24"
        fill="none"
        stroke={ink}
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <Screw cx={205} cy={118} />
      <Screw cx={545} cy={118} />
      <Screw cx={205} cy={392} />
      <Screw cx={545} cy={392} />
      <Label x={375} y={78} anchor="middle">
        96935-70F16 PATTERN
      </Label>
      <Note x={400} y={450} anchor="middle">
        BOOT NOT INCLUDED · RHD IS MIRRORED
      </Note>
    </Plate>
  );
}

function RadioDelete({ sku, title }: { sku: string; title: string }) {
  return (
    <Plate sku={sku} sheet="RADIO DELETE · DOUBLE DIN" title={title}>
      <g fill="#f4f0e6" stroke={ink} strokeWidth="2.2">
        <rect x="150" y="150" width="460" height="250" rx="6" />
        <rect x="128" y="230" width="24" height="40" />
        <rect x="128" y="290" width="24" height="40" />
        <rect x="608" y="230" width="24" height="40" />
        <rect x="608" y="290" width="24" height="40" />
      </g>
      <rect x="182" y="178" width="396" height="194" fill="none" stroke={ink} strokeWidth="1.4" />
      <HDim x1={150} x2={610} y={440} label="~180" />
      <VDim y1={150} y2={400} x={680} label="~100" />
      <Label x={400} y={128} anchor="middle">
        CENTER STACK · SAME LHD / RHD
      </Label>
    </Plate>
  );
}

export function HeroPlate() {
  return (
    <Plate sku="S14-REF" sheet="CENTER STACK · REFERENCE" title="S14 center stack reference, vent bezel and radio delete">
      <rect x="230" y="78" width="300" height="390" fill="#f4f0e6" stroke={ink} strokeWidth="2" />
      <rect x="252" y="98" width="256" height="92" fill={paper} stroke={ink} strokeWidth="1.8" />
      {[0, 1, 2, 3].map((index) => (
        <line key={index} x1="264" y1={116 + index * 16} x2="496" y2={116 + index * 16} stroke={ink} strokeWidth="1.2" />
      ))}
      <rect x="252" y="214" width="256" height="120" fill={paper} stroke={ink} strokeWidth="2.2" />
      <rect x="270" y="232" width="220" height="84" fill="none" stroke={ink} strokeWidth="1.2" />
      <g stroke="#8a8478" fill="none" strokeWidth="1.1">
        <rect x="252" y="356" width="256" height="90" />
        <circle cx="300" cy="400" r="16" />
        <circle cx="380" cy="400" r="16" />
        <circle cx="460" cy="400" r="16" />
      </g>
      <line x1="508" y1="144" x2="560" y2="120" stroke={dim} strokeWidth="1.2" />
      <line x1="508" y1="274" x2="560" y2="300" stroke={dim} strokeWidth="1.2" />
      <Label x={568} y={116}>
        S14-DSH-01
      </Label>
      <Note x={568} y={134}>
        VENT BEZEL
      </Note>
      <Label x={568} y={296}>
        S14-DSH-05
      </Label>
      <Note x={568} y={314}>
        RADIO DELETE
      </Note>
      <Note x={380} y={458} anchor="middle">
        CLIMATE UNIT STAYS OEM
      </Note>
    </Plate>
  );
}

function assertNever(value: never): never {
  throw new Error(`Unknown diagram ${String(value)}`);
}

export function PartDiagram({ id, sku, title }: { id: DiagramId; sku: string; title: string }) {
  switch (id) {
    case "steering-shroud":
      return <SteeringShroud sku={sku} title={title} />;
    case "cup-holder":
      return <CupHolder sku={sku} title={title} />;
    case "fuse-cover":
      return <FuseCover sku={sku} title={title} />;
    case "climate-bezel":
      return <ClimateBezel sku={sku} title={title} />;
    case "phone-holder":
      return <PhoneHolder sku={sku} title={title} />;
    case "window-bezel":
      return <WindowBezel sku={sku} title={title} />;
    case "blank-covers":
      return <BlankCovers sku={sku} title={title} />;
    case "gauge-pod":
      return <GaugePod sku={sku} title={title} />;
    case "shifter-bezel":
      return <ShifterBezel sku={sku} title={title} />;
    case "radio-delete":
      return <RadioDelete sku={sku} title={title} />;
    default:
      return assertNever(id);
  }
}
