// International Maritime Signal Flags as SVG components
export const signalFlags: Record<string, {
    name: string;
    meaning: string;
    phonetic: string;
    colors: string[];
    pattern: string;
}> = {
    A: { name: "Alpha", meaning: "Diver below - keep clear", phonetic: "Alfa", colors: ["white", "blue"], pattern: "swallowtail-bicolor" },
    B: { name: "Bravo", meaning: "Dangerous cargo", phonetic: "Bravo", colors: ["red"], pattern: "swallowtail-solid" },
    C: { name: "Charlie", meaning: "Yes / Affirmative", phonetic: "Charlie", colors: ["blue", "white", "red", "white", "blue"], pattern: "horizontal-5" },
    D: { name: "Delta", meaning: "Keep clear - maneuvering with difficulty", phonetic: "Delta", colors: ["yellow", "blue"], pattern: "horizontal-bars" },
    E: { name: "Echo", meaning: "Altering course to starboard", phonetic: "Echo", colors: ["blue", "red"], pattern: "horizontal-2" },
    F: { name: "Foxtrot", meaning: "Disabled - communicate with me", phonetic: "Foxtrot", colors: ["white", "red"], pattern: "diamond" },
    G: { name: "Golf", meaning: "I require a pilot", phonetic: "Golf", colors: ["yellow", "blue"], pattern: "vertical-6" },
    H: { name: "Hotel", meaning: "Pilot on board", phonetic: "Hotel", colors: ["white", "red"], pattern: "vertical-2" },
    I: { name: "India", meaning: "Altering course to port", phonetic: "India", colors: ["yellow", "black"], pattern: "circle" },
    J: { name: "Juliet", meaning: "On fire - keep clear", phonetic: "Juliett", colors: ["blue", "white", "blue"], pattern: "horizontal-3" },
    K: { name: "Kilo", meaning: "I wish to communicate", phonetic: "Kilo", colors: ["yellow", "blue"], pattern: "vertical-2" },
    L: { name: "Lima", meaning: "Stop instantly", phonetic: "Lima", colors: ["yellow", "black"], pattern: "quarters" },
    M: { name: "Mike", meaning: "I am stopped", phonetic: "Mike", colors: ["blue", "white"], pattern: "cross" },
    N: { name: "November", meaning: "No / Negative", phonetic: "November", colors: ["blue", "white"], pattern: "checkered" },
    O: { name: "Oscar", meaning: "Man overboard", phonetic: "Oscar", colors: ["red", "yellow"], pattern: "diagonal" },
    P: { name: "Papa", meaning: "About to sail (Blue Peter)", phonetic: "Papa", colors: ["blue", "white"], pattern: "center-rectangle" },
    Q: { name: "Quebec", meaning: "Request pratique", phonetic: "Quebec", colors: ["yellow"], pattern: "solid" },
    R: { name: "Romeo", meaning: "Received / Understood", phonetic: "Romeo", colors: ["red", "yellow"], pattern: "cross" },
    S: { name: "Sierra", meaning: "Engines going astern", phonetic: "Sierra", colors: ["white", "blue"], pattern: "center-rectangle" },
    T: { name: "Tango", meaning: "Keep clear - fishing", phonetic: "Tango", colors: ["red", "white", "blue"], pattern: "vertical-3" },
    U: { name: "Uniform", meaning: "You are heading into danger", phonetic: "Uniform", colors: ["red", "white"], pattern: "quarters" },
    V: { name: "Victor", meaning: "I require assistance", phonetic: "Victor", colors: ["white", "red"], pattern: "cross" },
    W: { name: "Whiskey", meaning: "I require medical assistance", phonetic: "Whiskey", colors: ["blue", "white", "red"], pattern: "center-square" },
    X: { name: "X-ray", meaning: "Stop and watch for my signals", phonetic: "Xray", colors: ["white", "blue"], pattern: "cross" },
    Y: { name: "Yankee", meaning: "I am dragging anchor", phonetic: "Yankee", colors: ["red", "yellow"], pattern: "diagonal-stripes" },
    Z: { name: "Zulu", meaning: "I require a tug", phonetic: "Zulu", colors: ["yellow", "blue", "red", "black"], pattern: "triangles" },
};

// Signal Flag SVG Component
export function SignalFlag({ letter, size = 80 }: { letter: string; size?: number }) {
    const flag = signalFlags[letter.toUpperCase()];
    if (!flag) return null;

    const renderPattern = () => {
        switch (flag.pattern) {
            case "swallowtail-bicolor":
                return (
                    <>
                        <polygon points={`0,0 ${size},0 ${size * 0.7},${size / 2} ${size},${size} 0,${size}`} fill={flag.colors[0]} />
                        <polygon points={`0,0 ${size * 0.5},0 ${size * 0.35},${size / 2} ${size * 0.5},${size} 0,${size}`} fill={flag.colors[1]} />
                    </>
                );
            case "horizontal-2":
                return (
                    <>
                        <rect x="0" y="0" width={size} height={size / 2} fill={flag.colors[0]} />
                        <rect x="0" y={size / 2} width={size} height={size / 2} fill={flag.colors[1]} />
                    </>
                );
            case "horizontal-3":
                return (
                    <>
                        <rect x="0" y="0" width={size} height={size / 3} fill={flag.colors[0]} />
                        <rect x="0" y={size / 3} width={size} height={size / 3} fill={flag.colors[1]} />
                        <rect x="0" y={(size / 3) * 2} width={size} height={size / 3} fill={flag.colors[2]} />
                    </>
                );
            case "vertical-2":
                return (
                    <>
                        <rect x="0" y="0" width={size / 2} height={size} fill={flag.colors[0]} />
                        <rect x={size / 2} y="0" width={size / 2} height={size} fill={flag.colors[1]} />
                    </>
                );
            case "vertical-3":
                return (
                    <>
                        <rect x="0" y="0" width={size / 3} height={size} fill={flag.colors[0]} />
                        <rect x={size / 3} y="0" width={size / 3} height={size} fill={flag.colors[1]} />
                        <rect x={(size / 3) * 2} y="0" width={size / 3} height={size} fill={flag.colors[2]} />
                    </>
                );
            case "quarters":
                return (
                    <>
                        <rect x="0" y="0" width={size / 2} height={size / 2} fill={flag.colors[0]} />
                        <rect x={size / 2} y="0" width={size / 2} height={size / 2} fill={flag.colors[1]} />
                        <rect x="0" y={size / 2} width={size / 2} height={size / 2} fill={flag.colors[1]} />
                        <rect x={size / 2} y={size / 2} width={size / 2} height={size / 2} fill={flag.colors[0]} />
                    </>
                );
            case "checkered":
                const cellSize = size / 4;
                return (
                    <>
                        {[...Array(16)].map((_, i) => {
                            const row = Math.floor(i / 4);
                            const col = i % 4;
                            return (
                                <rect
                                    key={i}
                                    x={col * cellSize}
                                    y={row * cellSize}
                                    width={cellSize}
                                    height={cellSize}
                                    fill={(row + col) % 2 === 0 ? flag.colors[0] : flag.colors[1]}
                                />
                            );
                        })}
                    </>
                );
            case "diagonal":
                return (
                    <>
                        <rect x="0" y="0" width={size} height={size} fill={flag.colors[0]} />
                        <polygon points={`0,0 ${size},0 0,${size}`} fill={flag.colors[1]} />
                    </>
                );
            case "cross":
                return (
                    <>
                        <rect x="0" y="0" width={size} height={size} fill={flag.colors[0]} />
                        <rect x={size * 0.35} y="0" width={size * 0.3} height={size} fill={flag.colors[1]} />
                        <rect x="0" y={size * 0.35} width={size} height={size * 0.3} fill={flag.colors[1]} />
                    </>
                );
            case "center-rectangle":
                return (
                    <>
                        <rect x="0" y="0" width={size} height={size} fill={flag.colors[0]} />
                        <rect x={size * 0.25} y={size * 0.25} width={size * 0.5} height={size * 0.5} fill={flag.colors[1]} />
                    </>
                );
            case "circle":
                return (
                    <>
                        <rect x="0" y="0" width={size} height={size} fill={flag.colors[1]} />
                        <circle cx={size / 2} cy={size / 2} r={size * 0.35} fill={flag.colors[0]} />
                    </>
                );
            case "solid":
                return <rect x="0" y="0" width={size} height={size} fill={flag.colors[0]} />;
            default:
                return <rect x="0" y="0" width={size} height={size} fill="#ccc" />;
        }
    };

    return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="border border-gray-300 shadow-sm">
            {renderPattern()}
        </svg>
    );
}

// Buoyage System Types
export const buoyTypes = {
    lateralPort: {
        name: "Port Lateral (IALA A)",
        color: "red",
        shape: "can (cylinder)",
        topmark: "Red can",
        light: "Red, any rhythm",
        meaning: "Keep to port when entering from sea",
    },
    lateralStarboard: {
        name: "Starboard Lateral (IALA A)",
        color: "green",
        shape: "conical",
        topmark: "Green cone point up",
        light: "Green, any rhythm",
        meaning: "Keep to starboard when entering from sea",
    },
    cardinalNorth: {
        name: "North Cardinal",
        color: "Black over yellow",
        shape: "pillar or spar",
        topmark: "2 black cones points up",
        light: "White VQ or Q",
        meaning: "Pass to NORTH of mark",
    },
    cardinalSouth: {
        name: "South Cardinal",
        color: "Yellow over black",
        shape: "pillar or spar",
        topmark: "2 black cones points down",
        light: "White VQ(6)+LFl or Q(6)+LFl",
        meaning: "Pass to SOUTH of mark",
    },
    cardinalEast: {
        name: "East Cardinal",
        color: "Black with yellow band",
        shape: "pillar or spar",
        topmark: "2 black cones base to base",
        light: "White VQ(3) or Q(3)",
        meaning: "Pass to EAST of mark",
    },
    cardinalWest: {
        name: "West Cardinal",
        color: "Yellow with black band",
        shape: "pillar or spar",
        topmark: "2 black cones point to point",
        light: "White VQ(9) or Q(9)",
        meaning: "Pass to WEST of mark",
    },
    isolatedDanger: {
        name: "Isolated Danger",
        color: "Black with red bands",
        shape: "pillar or spar",
        topmark: "2 black spheres",
        light: "White Fl(2)",
        meaning: "Danger with navigable water around",
    },
    safeWater: {
        name: "Safe Water",
        color: "Red and white vertical stripes",
        shape: "spherical or pillar",
        topmark: "Red sphere",
        light: "White Iso, Oc, or LFl 10s",
        meaning: "Safe water all around - mid-channel",
    },
    special: {
        name: "Special Mark",
        color: "Yellow",
        shape: "any (but distinct)",
        topmark: "Yellow X",
        light: "Yellow, any rhythm",
        meaning: "Special purpose (cables, outfalls, etc)",
    },
};

// Buoy SVG Component
export function BuoySVG({ type, size = 100 }: { type: keyof typeof buoyTypes; size?: number }) {

    const getColors = () => {
        switch (type) {
            case "lateralPort": return ["#dc2626"];
            case "lateralStarboard": return ["#16a34a"];
            case "cardinalNorth": return ["#1f2937", "#eab308"];
            case "cardinalSouth": return ["#eab308", "#1f2937"];
            case "cardinalEast": return ["#1f2937", "#eab308", "#1f2937"];
            case "cardinalWest": return ["#eab308", "#1f2937", "#eab308"];
            case "isolatedDanger": return ["#1f2937", "#dc2626", "#1f2937"];
            case "safeWater": return ["#dc2626", "#ffffff"];
            case "special": return ["#eab308"];
            default: return ["#6b7280"];
        }
    };

    const colors = getColors();
    const height = size * 1.5;

    return (
        <svg width={size} height={height} viewBox={`0 0 ${size} ${height}`}>
            {/* Water */}
            <ellipse cx={size / 2} cy={height - 10} rx={size * 0.45} ry={10} fill="#3b82f6" opacity="0.3" />

            {/* Buoy body */}
            {type === "lateralPort" && (
                <rect x={size * 0.25} y={height * 0.3} width={size * 0.5} height={height * 0.5} rx={5} fill={colors[0]} />
            )}
            {type === "lateralStarboard" && (
                <polygon points={`${size / 2},${height * 0.2} ${size * 0.75},${height * 0.8} ${size * 0.25},${height * 0.8}`} fill={colors[0]} />
            )}
            {(type.startsWith("cardinal") || type === "isolatedDanger" || type === "safeWater") && (
                <>
                    <rect x={size * 0.35} y={height * 0.2} width={size * 0.3} height={height * 0.6} fill={colors[0]} />
                    {colors[1] && (
                        <rect x={size * 0.35} y={height * 0.4} width={size * 0.3} height={height * 0.2} fill={colors[1]} />
                    )}
                    {colors[2] && (
                        <rect x={size * 0.35} y={height * 0.6} width={size * 0.3} height={height * 0.1} fill={colors[2]} />
                    )}
                </>
            )}
            {type === "special" && (
                <rect x={size * 0.25} y={height * 0.3} width={size * 0.5} height={height * 0.5} rx={5} fill={colors[0]} />
            )}

            {/* Topmark */}
            {type === "cardinalNorth" && (
                <>
                    <polygon points={`${size / 2},${height * 0.05} ${size * 0.4},${height * 0.15} ${size * 0.6},${height * 0.15}`} fill="#1f2937" />
                    <polygon points={`${size / 2},${height * 0.1} ${size * 0.4},${height * 0.2} ${size * 0.6},${height * 0.2}`} fill="#1f2937" />
                </>
            )}
            {type === "cardinalSouth" && (
                <>
                    <polygon points={`${size * 0.4},${height * 0.05} ${size * 0.6},${height * 0.05} ${size / 2},${height * 0.15}`} fill="#1f2937" />
                    <polygon points={`${size * 0.4},${height * 0.1} ${size * 0.6},${height * 0.1} ${size / 2},${height * 0.2}`} fill="#1f2937" />
                </>
            )}
        </svg>
    );
}

// Light characteristics
export const lightCharacteristics = {
    "F": { name: "Fixed", description: "Continuous steady light" },
    "Fl": { name: "Flashing", description: "Total darkness > total light" },
    "Q": { name: "Quick", description: "50-60 flashes per minute" },
    "VQ": { name: "Very Quick", description: "100-120 flashes per minute" },
    "Iso": { name: "Isophase", description: "Equal light and dark periods" },
    "Oc": { name: "Occulting", description: "Total light > total darkness" },
    "LFl": { name: "Long Flash", description: "Flash of 2+ seconds" },
    "Mo": { name: "Morse", description: "Morse code letter" },
    "Al": { name: "Alternating", description: "Alternating colors" },
};
