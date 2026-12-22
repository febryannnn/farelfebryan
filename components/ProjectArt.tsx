import { useId, type ReactNode } from "react";

/* Night-scene illustrations (black with blue accents) used as project thumbnails. */

const INK = "#050505";
const DIM = "#17245c";
const MID = "#4a66c4";
const SOFT = "#8ea6f5";
const LIT = "#efefef";

type Pt = [number, number];
const dots = (pts: Pt[], r: number, fill: string) =>
    pts.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} />);

const bubble = (x: number, y: number, w: number, fill: string, line: string) => (
    <g>
        <path d={`M${x} ${y}h${w}v24h-${w - 14}l-8 7v-7h-6z`} fill={fill} stroke={MID} />
        <path d={`M${x + 8} ${y + 9}h${w - 18}M${x + 8} ${y + 16}h${w - 30}`} stroke={line} strokeWidth="2" />
    </g>
);

const scenes: Record<string, ReactNode> = {
    /* About page: a late night at the desk */
    about: (
        <g transform="translate(0 -16)">
            <rect x="34" y="20" width="84" height="74" rx="4" fill={INK} stroke={MID} />
            <path d="M76 20v74M34 57h84" stroke={MID} />
            <circle cx="97" cy="38" r="9" fill={LIT} />
            {dots([[48, 32], [62, 46], [90, 72], [50, 78]], 1.5, SOFT)}
            <path d="M20 142h360" stroke={LIT} strokeWidth="3" />
            <rect x="140" y="42" width="128" height="80" rx="5" fill={INK} stroke={LIT} strokeWidth="1.5" />
            <path d="M154 58h38M166 70h52M166 82h30M154 94h46" stroke={MID} strokeWidth="4" />
            <path d="M198 58h28M202 82h44M206 94h20" stroke={SOFT} strokeWidth="4" />
            <path d="M196 122l-6 18h28l-6-18" fill={DIM} stroke={LIT} />
            <rect x="286" y="78" width="66" height="44" rx="4" fill={INK} stroke={SOFT} />
            <path d="M292 112l14-16l12 8l14-20l12 10" fill="none" stroke={LIT} strokeWidth="2" />
            <path d="M319 122v19" stroke={SOFT} strokeWidth="3" />
            <path d="M58 124h22v10a8 8 0 0 1-8 8h-6a8 8 0 0 1-8-8z" fill={LIT} />
            <path d="M80 127a6 6 0 0 1 0 11" fill="none" stroke={LIT} strokeWidth="2" />
            <path d="M65 117q-6-7 0-13M74 117q-6-7 0-13" fill="none" stroke={SOFT} />
            <rect x="94" y="132" width="34" height="9" rx="2" fill={DIM} stroke={SOFT} />
            <rect x="98" y="122" width="28" height="9" rx="2" fill={MID} />
        </g>
    ),

    /* Side project covers */
    software: (
        <g>
            <rect x="60" y="24" width="220" height="112" rx="7" fill={INK} stroke={LIT} strokeWidth="1.5" />
            <path d="M60 42h220" stroke={MID} />
            {dots([[71, 33], [81, 33], [91, 33]], 2.5, SOFT)}
            <path d="M78 60h60M92 74h90M92 88h64M106 102h80M78 116h40" stroke={MID} strokeWidth="4" />
            <path d="M146 60h34M164 88h48M126 116h30" stroke={LIT} strokeWidth="4" />
            <rect x="288" y="52" width="54" height="88" rx="8" fill={DIM} stroke={LIT} strokeWidth="1.5" />
            <path d="M297 68h36M297 80h26" stroke={SOFT} strokeWidth="3" />
            <rect x="297" y="92" width="36" height="24" rx="3" fill={LIT} />
        </g>
    ),
    data: (
        <g>
            {[[90, 44, 150, 30], [90, 44, 150, 80], [90, 92, 150, 30], [90, 92, 150, 80], [90, 92, 150, 126], [150, 30, 208, 56], [150, 80, 208, 56], [150, 80, 208, 106], [150, 126, 208, 106]].map(([a, b, c, d]) => (
                <path key={`${a}-${b}-${c}-${d}`} d={`M${a} ${b}L${c} ${d}`} stroke={MID} />
            ))}
            {dots([[90, 44], [90, 92], [150, 30], [150, 80], [150, 126]], 7, LIT)}
            {dots([[208, 56], [208, 106]], 7, SOFT)}
            <rect x="244" y="30" width="112" height="98" rx="5" fill={INK} stroke={SOFT} />
            <path d="M254 46C270 96 296 108 346 114" fill="none" stroke={LIT} strokeWidth="2" />
            {dots([[268, 66], [290, 52], [312, 78], [332, 58], [344, 90], [300, 92]], 3, MID)}
        </g>
    ),
    /* DermaDiff: lesion under a lens with heatmap rings */
    "08": (
        <g>
            <circle cx="158" cy="80" r="62" fill={DIM} stroke={LIT} strokeWidth="3" />
            {[46, 32, 20].map((r, i) => <circle key={r} cx="166" cy="76" r={r} fill="#fff" opacity={[0.08, 0.14, 0.24][i]} />)}
            <path d="M152 66q22-12 30 8t-14 24t-24-8t8-24z" fill={INK} />
            <path d="M203 124l34 24" stroke={SOFT} strokeWidth="9" strokeLinecap="round" />
            {[30, 68, 106].map((y, i) => (
                <g key={y}>
                    <rect x="268" y={y} width="78" height="26" rx="4" fill={INK} stroke={SOFT} />
                    <path d={`M278 ${y + 13}h${[52, 34, 18][i]}`} stroke={[LIT, SOFT, MID][i]} strokeWidth="6" />
                </g>
            ))}
            <path d="M222 70Q246 60 266 43M224 84H266M218 104L266 118" fill="none" stroke={MID} strokeDasharray="2 4" />
        </g>
    ),
    /* SafeFirst: CCTV watching a worker with a helmet */
    "22": (
        <g>
            <path d="M52 140V26h24" fill="none" stroke={SOFT} strokeWidth="3" />
            <path d="M72 18l40 14l-7 18l-40-14z" fill={LIT} />
            <path d="M108 42L198 30V140L108 50z" fill="#fff" opacity="0.07" />
            <rect x="196" y="24" width="88" height="112" fill="none" stroke={LIT} strokeDasharray="14 8" />
            <path d="M218 58a22 22 0 0 1 44 0z" fill={LIT} />
            <path d="M213 59h54" stroke={LIT} strokeWidth="4" />
            <circle cx="240" cy="72" r="13" fill={MID} />
            <path d="M214 136v-28q26-30 52 0v28z" fill={DIM} stroke={SOFT} />
            <path d="M228 98l-4 38M252 98l4 38M218 118h44" stroke={LIT} strokeWidth="4" />
            <circle cx="326" cy="52" r="20" fill={LIT} />
            <path d="M317 52l7 7l13-14" fill="none" stroke={INK} strokeWidth="4" />
            <path d="M300 92h56M300 106h40" stroke={MID} strokeWidth="4" />
        </g>
    ),
    /* Drone fault diagnosis: drone and sensor graph */
    "19": (
        <g>
            <path d="M82 60h116M140 60v16" stroke={SOFT} strokeWidth="4" />
            <rect x="118" y="70" width="44" height="22" rx="9" fill={INK} stroke={LIT} strokeWidth="2" />
            <circle cx="140" cy="81" r="5" fill={LIT} />
            {[82, 198].map(x => (
                <g key={x}>
                    <ellipse cx={x} cy="50" rx="34" ry="5" fill={MID} />
                    <path d={`M${x} 50v12`} stroke={LIT} strokeWidth="3" />
                </g>
            ))}
            <path d="M126 92l-10 18M154 92l10 18" stroke={SOFT} strokeWidth="2" />
            <path d="M162 84Q220 110 262 82" fill="none" stroke={MID} strokeDasharray="2 4" />
            <path d="M262 82L306 40L352 66L334 116L280 126L262 82L334 116M306 40L334 116" fill="none" stroke={MID} />
            {dots([[306, 40], [352, 66], [334, 116], [280, 126]], 7, SOFT)}
            <circle cx="262" cy="82" r="9" fill={LIT} />
            <circle cx="262" cy="82" r="17" fill="none" stroke={LIT} strokeDasharray="3 4" />
        </g>
    ),
    /* NexWave: warehouse racks and picker route */
    "20": (
        <g>
            {[60, 140, 220, 300].map(x => (
                <g key={x}>
                    <rect x={x} y="28" width="40" height="100" fill={INK} stroke={MID} />
                    {[52, 76, 100].map(y => <path key={y} d={`M${x} ${y}h40`} stroke={MID} />)}
                    {[34, 58, 82, 106].map((y, i) => <rect key={y} x={x + (i % 2 ? 20 : 6)} y={y} width="14" height="16" fill={(x + y) % 3 ? DIM : SOFT} />)}
                </g>
            ))}
            <path d="M34 138H120V16H200V138H280V16H366" fill="none" stroke={LIT} strokeWidth="2" strokeDasharray="7 5" />
            {dots([[34, 138], [120, 70], [200, 92], [280, 48]], 5, LIT)}
            <path d="M366 8l8 8l-8 8l-8-8z" fill={LIT} />
        </g>
    ),
    /* Pothole segmentation */
    "05": (
        <g>
            <path d="M172 20h56l120 130H52z" fill={DIM} />
            <path d="M172 20L52 150M228 20l120 130" stroke={SOFT} strokeWidth="2" />
            <path d="M200 26v14M200 56v20M200 96v30" stroke={LIT} strokeWidth="4" />
            {[[132, 100, 30, 13], [254, 76, 20, 9], [262, 122, 34, 14]].map(([x, y, rx, ry]) => (
                <g key={x}>
                    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={INK} stroke={LIT} strokeWidth="1.5" />
                    <rect x={x - rx - 5} y={y - ry - 5} width={rx * 2 + 10} height={ry * 2 + 10} fill="none" stroke={SOFT} strokeDasharray="4 4" />
                </g>
            ))}
            <circle cx="62" cy="36" r="13" fill={LIT} />
        </g>
    ),
    /* myPelindo: port, ship and crane with assistant */
    "11": (
        <g>
            <path d="M58 140V30h96M58 30l30-16l66 16M134 30v34" fill="none" stroke={SOFT} strokeWidth="2.5" />
            <rect x="118" y="64" width="32" height="18" fill={LIT} />
            <path d="M136 108h196l-22 30H158z" fill={INK} stroke={LIT} strokeWidth="1.5" />
            {[[174, DIM], [204, MID], [234, SOFT], [264, DIM]].map(([x, fill]) => <rect key={x as number} x={x as number} y="90" width="26" height="18" fill={fill as string} stroke={SOFT} />)}
            {[[204, LIT], [234, DIM]].map(([x, fill]) => <rect key={x as number} x={x as number} y="72" width="26" height="18" fill={fill as string} stroke={SOFT} />)}
            {bubble(276, 22, 80, LIT, INK)}
            {dots([[266, 36], [256, 44], [248, 54]], 2.5, SOFT)}
        </g>
    ),
    /* Datavidia: four tasks around a trophy */
    "12": (
        <g>
            <path d="M174 46h52v24a26 26 0 0 1-52 0zM200 96v18M180 124h40l-6-10h-28z" fill={LIT} />
            <path d="M174 52h-16q0 24 22 28M226 52h16q0 24-22 28" fill="none" stroke={LIT} strokeWidth="3" />
            {[[52, 24], [52, 88], [284, 24], [284, 88]].map(([x, y]) => (
                <g key={`${x}-${y}`}>
                    <rect x={x} y={y} width="64" height="44" rx="5" fill={INK} stroke={SOFT} />
                    <path d={`M${x < 200 ? x + 64 : x} ${y + 22}L${x < 200 ? 170 : 230} 72`} stroke={MID} strokeDasharray="2 4" />
                </g>
            ))}
            <path d="M62 36h44M62 46h44M62 56h44M76 30v32M92 30v32" stroke={MID} />
            <path d="M60 124l16-20l12 12l10-8l12 16z" fill={SOFT} />
            <path d="M296 36h12M314 36h20M296 46h24M326 46h10M296 56h8M310 56h24" stroke={LIT} strokeWidth="4" />
            <path d="M294 96h20v28h-20zM318 96h20v12h-20z" fill={MID} />
            <path d="M318 112h20v12h-20z" fill={LIT} />
        </g>
    ),
    /* TCancy: job board */
    "21": (
        <g>
            <path d="M150 140V46h100v94M162 46V34h76v12M200 34V18" fill={INK} stroke={MID} />
            {[58, 76, 94, 112].map(y => [162, 184, 206, 228].map(x => (
                <rect key={`${x}-${y}`} x={x} y={y} width="10" height="10" fill={(x + y) % 3 ? DIM : SOFT} />
            )))}
            {[[56, 40], [70, 88], [286, 34], [300, 92]].map(([x, y]) => (
                <g key={x}>
                    <rect x={x} y={y} width="50" height="34" rx="3" fill={LIT} />
                    <circle cx={x + 11} cy={y + 11} r="5" fill={INK} />
                    <path d={`M${x + 22} ${y + 9}h20M${x + 22} ${y + 15}h14M${x + 7} ${y + 25}h36`} stroke={MID} strokeWidth="2" />
                    <path d={`M${x < 200 ? x + 50 : x} ${y + 17}Q200 ${y - 10} 200 76`} fill="none" stroke={MID} strokeDasharray="2 4" />
                </g>
            ))}
        </g>
    ),
    /* Victoria Property */
    "10": (
        <g>
            <circle cx="330" cy="36" r="14" fill={LIT} />
            <circle cx="323" cy="31" r="13" fill={INK} />
            {[[54, 96, 70], [142, 66, 108], [272, 90, 74]].map(([x, y, w]) => (
                <g key={x}>
                    <path d={`M${x} 140V${y}l${w / 2} -28l${w / 2} 28V140`} fill={INK} stroke={SOFT} strokeWidth="1.5" />
                    <rect x={x + 12} y={y + 8} width="14" height="14" fill={LIT} />
                    <rect x={x + w - 26} y={y + 8} width="14" height="14" fill={DIM} />
                    <rect x={x + w / 2 - 8} y="116" width="16" height="24" fill={DIM} />
                </g>
            ))}
            <path d="M196 10a13 13 0 0 1 13 13c0 9-13 20-13 20s-13-11-13-20a13 13 0 0 1 13-13z" fill={LIT} />
            <circle cx="196" cy="23" r="5" fill={INK} />
        </g>
    ),
    /* TCanteen */
    "02": (
        <g>
            <path d="M70 140V62h150v78" fill={INK} stroke={MID} />
            <path d="M60 62l14-26h142l14 26z" fill={DIM} stroke={SOFT} />
            {[60, 94, 128, 162, 196].map(x => <path key={x} d={`M${x} 62a17 12 0 0 0 34 0z`} fill={x % 68 === 60 ? LIT : MID} />)}
            <path d="M70 108h150" stroke={SOFT} strokeWidth="3" />
            <path d="M96 108a22 16 0 0 1 44 0zM160 90h20l-3 18h-14z" fill={LIT} />
            <path d="M110 84q-7-7 0-14M124 84q-7-7 0-14" fill="none" stroke={SOFT} />
            <rect x="272" y="30" width="62" height="108" rx="9" fill={INK} stroke={LIT} strokeWidth="1.5" />
            {[46, 68, 90].map(y => (
                <g key={y}>
                    <rect x="280" y={y} width="14" height="14" rx="3" fill={SOFT} />
                    <path d={`M300 ${y + 4}h24M300 ${y + 10}h16`} stroke={MID} strokeWidth="2" />
                </g>
            ))}
            <rect x="282" y="114" width="42" height="12" rx="6" fill={LIT} />
            <path d="M222 80q26-22 48-6" fill="none" stroke={MID} strokeDasharray="2 4" />
        </g>
    ),
    /* Lucretia fashion */
    "04": (
        <g>
            <path d="M60 140V34h200v106" fill="none" stroke={SOFT} strokeWidth="2" />
            {[[92, LIT], [134, MID], [176, DIM], [218, SOFT]].map(([x, fill]) => (
                <g key={x as number}>
                    <path d={`M${x} 34v12`} stroke={SOFT} />
                    <path d={`M${x} 46l-17 13l5 9l5-4l-7 56h28l-7-56l5 4l5-9z`} fill={fill as string} stroke={MID} />
                </g>
            ))}
            <circle cx="320" cy="42" r="10" fill={LIT} />
            <path d="M306 56h28l-7 30l12 34h-38l12-34zM320 120v20M304 140h32" fill={DIM} stroke={SOFT} />
        </g>
    ),
    /* Route optimizer */
    "03": (
        <g>
            {[40, 80, 120].map(y => <path key={y} d={`M24 ${y}H376`} stroke={DIM} />)}
            {[80, 140, 200, 260, 320].map(x => <path key={x} d={`M${x} 16V140`} stroke={DIM} />)}
            <path d="M200 88L130 40L66 62L96 118L200 88" fill="none" stroke={LIT} strokeWidth="1.5" />
            <path d="M200 88L262 30L338 56L296 104L200 88" fill="none" stroke={SOFT} strokeWidth="1.5" strokeDasharray="6 4" />
            <path d="M200 88L164 128L248 132L200 88" fill="none" stroke={MID} strokeWidth="1.5" strokeDasharray="2 4" />
            {dots([[130, 40], [66, 62], [96, 118], [262, 30], [338, 56], [296, 104], [164, 128], [248, 132]], 5, LIT)}
            <rect x="188" y="76" width="24" height="24" fill={INK} stroke={LIT} strokeWidth="2" />
            <path d="M194 92v-8l6-4l6 4v8z" fill={LIT} />
        </g>
    ),
    /* Game identity from reviews */
    "01": (
        <g>
            {bubble(34, 26, 78, INK, SOFT)}
            {bubble(60, 66, 78, DIM, LIT)}
            {bubble(30, 106, 78, INK, MID)}
            <path d="M118 38Q200 40 244 72M146 78H232M116 118Q190 120 244 96" fill="none" stroke={MID} strokeDasharray="2 4" />
            {dots([[176, 45], [190, 78], [184, 115]], 3, LIT)}
            <path d="M262 60h66c24 0 36 58 18 62c-12 3-18-20-30-20h-42c-12 0-18 23-30 20c-18-4-6-62 18-62z" fill={INK} stroke={LIT} strokeWidth="2" />
            <path d="M260 80h20M270 70v20" stroke={LIT} strokeWidth="5" />
            {dots([[322, 72], [334, 82], [310, 82], [322, 92]], 4, SOFT)}
        </g>
    ),
    /* Toxic comment classification */
    "09": (
        <g>
            {bubble(40, 24, 90, INK, MID)}
            {bubble(66, 64, 90, LIT, INK)}
            {bubble(34, 104, 90, INK, MID)}
            <path d="M206 34h70l-25 40v34l-20 12V74z" fill={DIM} stroke={SOFT} />
            <path d="M164 76h42" stroke={SOFT} strokeDasharray="2 4" />
            <path d="M262 76Q290 72 300 50M242 122Q262 130 296 112" fill="none" stroke={MID} strokeDasharray="2 4" />
            <circle cx="322" cy="44" r="22" fill={INK} stroke={LIT} strokeWidth="2" />
            <path d="M313 35l18 18M331 35l-18 18" stroke={LIT} strokeWidth="3" />
            <circle cx="322" cy="108" r="22" fill={INK} stroke={MID} strokeWidth="2" />
            <path d="M311 108l8 8l15-16" fill="none" stroke={SOFT} strokeWidth="3" />
        </g>
    ),
    /* Customer segmentation */
    "06": (
        <g>
            <path d="M46 16V138H356" fill="none" stroke={MID} />
            <ellipse cx="112" cy="94" rx="46" ry="34" fill="none" stroke={SOFT} strokeDasharray="3 4" />
            <ellipse cx="208" cy="46" rx="48" ry="28" fill="none" stroke={SOFT} strokeDasharray="3 4" />
            <ellipse cx="292" cy="98" rx="50" ry="32" fill="none" stroke={SOFT} strokeDasharray="3 4" />
            {dots([[88, 84], [104, 104], [122, 80], [132, 100], [96, 112], [114, 92], [80, 98]], 4, LIT)}
            {dots([[180, 40], [198, 56], [216, 34], [234, 50], [206, 44], [190, 30], [224, 62]], 4, SOFT)}
            {dots([[264, 94], [284, 114], [304, 86], [322, 102], [292, 98], [270, 112], [316, 118]], 4, MID)}
            <path d="M107 94h10M112 89v10M203 46h10M208 41v10M287 98h10M292 93v10" stroke={LIT} strokeWidth="2" />
        </g>
    ),
    /* TV network stacking ensemble */
    "07": (
        <g>
            <path d="M66 34l24 18l24-18" fill="none" stroke={SOFT} />
            <rect x="46" y="52" width="88" height="66" rx="6" fill={INK} stroke={LIT} strokeWidth="2" />
            <path d="M58 96l18-20l16 12l28-24" fill="none" stroke={SOFT} strokeWidth="2" />
            <path d="M68 118l-8 16M112 118l8 16" stroke={SOFT} />
            {[30, 68, 106].map((y, i) => (
                <g key={y}>
                    <path d={`M136 84Q166 ${y + 12} 190 ${y + 12}M244 ${y + 12}Q270 ${y + 12} 292 78`} fill="none" stroke={MID} />
                    <rect x="190" y={y} width="54" height="24" rx="4" fill={[DIM, INK, DIM][i]} stroke={SOFT} />
                    <path d={`M200 ${y + 12}h34`} stroke={[LIT, SOFT, MID][i]} strokeWidth="3" />
                </g>
            ))}
            <circle cx="318" cy="78" r="26" fill={LIT} />
            <path d="M306 78l9 9l16-18" fill="none" stroke={INK} strokeWidth="4" />
        </g>
    ),
    /* Real time analytics pipeline */
    "17": (
        <g>
            {[104, 80, 56].map(y => (
                <g key={y}>
                    <path d={`M40 ${y}v22a32 9 0 0 0 64 0v-22`} fill={INK} stroke={SOFT} />
                    <ellipse cx="72" cy={y} rx="32" ry="9" fill={DIM} stroke={SOFT} />
                </g>
            ))}
            <path d="M108 90C150 50 180 130 226 90" fill="none" stroke={MID} strokeDasharray="3 4" />
            {dots([[128, 79], [160, 88], [194, 100], [218, 95]], 3.5, LIT)}
            <rect x="228" y="30" width="140" height="102" rx="6" fill={INK} stroke={LIT} strokeWidth="1.5" />
            <path d="M228 46h140" stroke={MID} />
            {dots([[238, 38], [247, 38], [256, 38]], 2.5, SOFT)}
            {[[244, 26], [262, 40], [280, 32], [298, 56]].map(([x, h]) => (
                <rect key={x} x={x} y={118 - h} width="10" height={h} fill={h > 40 ? LIT : MID} />
            ))}
            <path d="M318 102l10-14l10 6l18-32" fill="none" stroke={SOFT} strokeWidth="2" />
        </g>
    ),
    /* Internship scam detection */
    "18": (
        <g>
            <rect x="94" y="18" width="128" height="122" rx="5" fill={LIT} />
            <path d="M110 38h60M110 56h96M110 68h88M110 80h96M110 92h70M110 112h54" stroke={MID} strokeWidth="3" />
            <path d="M46 46h30M46 82h30M46 118h30" stroke={DIM} strokeWidth="6" />
            <circle cx="232" cy="82" r="40" fill={INK} stroke={SOFT} strokeWidth="5" />
            <path d="M261 111l34 30" stroke={SOFT} strokeWidth="9" strokeLinecap="round" />
            <path d="M232 60l22 38h-44z" fill={LIT} />
            <path d="M232 73v12M232 90v3" stroke={INK} strokeWidth="4" />
            {dots([[318, 40], [344, 64], [326, 92]], 4, MID)}
            <path d="M272 74L318 40L344 64L326 92L272 90" fill="none" stroke={DIM} />
        </g>
    ),
};

export default function ProjectArt({ id, className }: { id: string; className?: string }) {
    const uid = useId().replace(/:/g, "");
    return (
        <svg viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
            <defs>
                <pattern id={`${uid}g`} width="7" height="7" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="2" r="0.8" fill="#cdd8ff" opacity="0.6" />
                    <circle cx="4.5" cy="5" r="0.6" fill="#cdd8ff" opacity="0.35" />
                </pattern>
                <linearGradient id={`${uid}r`} x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stopColor="#3d6bff" stopOpacity="0.28" />
                    <stop offset="1" stopColor="#3d6bff" stopOpacity="0" />
                </linearGradient>
            </defs>
            <rect width="400" height="180" fill={INK} />
            {[-30, 60, 150, 250, 340, 430].map(x => (
                <path key={x} d={`M200 200L${x - 22} -10H${x + 22}Z`} fill={`url(#${uid}r)`} />
            ))}
            {dots([[18, 22], [52, 12], [120, 30], [156, 8], [254, 16], [288, 58], [366, 20], [386, 74], [14, 76]], 0.9, SOFT)}
            {scenes[id]}
            {[
                ["M0 142Q70 126 150 140T300 136T400 140V180H0Z", "#0c1650"],
                ["M0 162Q90 144 190 158T400 152V180H0Z", "#14248a"],
            ].map(([d, fill]) => (
                <g key={d}>
                    <path d={d} fill={fill} />
                    <path d={d} fill={`url(#${uid}g)`} />
                </g>
            ))}
        </svg>
    );
}
