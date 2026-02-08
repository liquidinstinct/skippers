// Boat parts diagram data
export const boatParts = {
    hull: {
        name: "Hull",
        description: "The main body of the boat - the watertight shell that floats",
        position: { x: 50, y: 60 },
    },
    bow: {
        name: "Bow",
        description: "The front (forward) end of the boat",
        position: { x: 85, y: 45 },
    },
    stern: {
        name: "Stern",
        description: "The rear (aft) end of the boat",
        position: { x: 15, y: 50 },
    },
    port: {
        name: "Port",
        description: "The left side when facing forward (red light)",
        position: { x: 50, y: 75 },
    },
    starboard: {
        name: "Starboard",
        description: "The right side when facing forward (green light)",
        position: { x: 50, y: 25 },
    },
    keel: {
        name: "Keel",
        description: "The central structural member running along the bottom",
        position: { x: 50, y: 85 },
    },
    rudder: {
        name: "Rudder",
        description: "The moveable blade at the stern for steering",
        position: { x: 10, y: 70 },
    },
    deck: {
        name: "Deck",
        description: "The horizontal surface covering the hull",
        position: { x: 50, y: 40 },
    },
    cabin: {
        name: "Cabin/Wheelhouse",
        description: "Enclosed space for accommodation or steering",
        position: { x: 35, y: 35 },
    },
    freeboard: {
        name: "Freeboard",
        description: "Height from waterline to deck edge",
        position: { x: 70, y: 55 },
    },
    draft: {
        name: "Draft",
        description: "Depth from waterline to keel bottom",
        position: { x: 30, y: 75 },
    },
    beam: {
        name: "Beam",
        description: "Maximum width of the boat",
        position: { x: 50, y: 50 },
    },
};

// Boat Parts SVG Component
export function BoatDiagram({ size = 400, showLabels = true }: { size?: number; showLabels?: boolean }) {
    const height = size * 0.6;

    return (
        <svg width={size} height={height} viewBox={`0 0 ${size} ${height}`} className="bg-blue-50 rounded-lg">
            {/* Water */}
            <rect x="0" y={height * 0.6} width={size} height={height * 0.4} fill="#3b82f6" opacity="0.2" />
            <line x1="0" y1={height * 0.6} x2={size} y2={height * 0.6} stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />

            {/* Hull */}
            <path
                d={`M ${size * 0.1} ${height * 0.5} 
            Q ${size * 0.05} ${height * 0.7} ${size * 0.15} ${height * 0.75}
            L ${size * 0.85} ${height * 0.75}
            Q ${size * 0.95} ${height * 0.7} ${size * 0.95} ${height * 0.5}
            L ${size * 0.1} ${height * 0.5}`}
                fill="#8b5cf6"
                stroke="#6d28d9"
                strokeWidth="2"
            />

            {/* Deck */}
            <rect x={size * 0.1} y={height * 0.4} width={size * 0.85} height={height * 0.1} fill="#a78bfa" stroke="#6d28d9" strokeWidth="2" />

            {/* Cabin/Wheelhouse */}
            <rect x={size * 0.3} y={height * 0.25} width={size * 0.25} height={height * 0.15} fill="#c4b5fd" stroke="#6d28d9" strokeWidth="2" rx="3" />
            <rect x={size * 0.32} y={height * 0.27} width={size * 0.08} height={height * 0.08} fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
            <rect x={size * 0.45} y={height * 0.27} width={size * 0.08} height={height * 0.08} fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />

            {/* Bow point */}
            <polygon
                points={`${size * 0.95} ${height * 0.4}, ${size * 0.95} ${height * 0.5}, ${size * 0.98} ${height * 0.45}`}
                fill="#8b5cf6"
                stroke="#6d28d9"
                strokeWidth="2"
            />

            {/* Rudder */}
            <rect x={size * 0.08} y={height * 0.55} width={size * 0.02} height={height * 0.2} fill="#1f2937" />

            {/* Keel */}
            <rect x={size * 0.4} y={height * 0.75} width={size * 0.1} height={height * 0.15} fill="#1f2937" />

            {/* Navigation lights */}
            <circle cx={size * 0.12} cy={height * 0.42} r={size * 0.015} fill="#dc2626" /> {/* Port - Red */}
            <circle cx={size * 0.97} cy={height * 0.42} r={size * 0.015} fill="#16a34a" /> {/* Starboard - Green */}

            {showLabels && (
                <>
                    {/* Labels */}
                    <text x={size * 0.96} y={height * 0.35} fontSize="12" fill="#1f2937" fontWeight="bold">Bow</text>
                    <text x={size * 0.02} y={height * 0.45} fontSize="12" fill="#1f2937" fontWeight="bold">Stern</text>
                    <text x={size * 0.30} y={height * 0.22} fontSize="12" fill="#1f2937" fontWeight="bold">Wheelhouse</text>
                    <text x={size * 0.60} y={height * 0.38} fontSize="12" fill="#1f2937" fontWeight="bold">Deck</text>
                    <text x={size * 0.60} y={height * 0.65} fontSize="12" fill="#1f2937" fontWeight="bold">Hull</text>
                    <text x={size * 0.38} y={height * 0.95} fontSize="12" fill="#1f2937" fontWeight="bold">Keel</text>
                    <text x={size * 0.02} y={height * 0.80} fontSize="12" fill="#1f2937" fontWeight="bold">Rudder</text>
                    <text x={size * 0.05} y={height * 0.38} fontSize="10" fill="#dc2626" fontWeight="bold">Port (Red)</text>
                    <text x={size * 0.82} y={height * 0.32} fontSize="10" fill="#16a34a" fontWeight="bold">Stbd (Green)</text>

                    {/* Waterline label */}
                    <text x={size * 0.70} y={height * 0.58} fontSize="10" fill="#3b82f6" fontStyle="italic">Waterline</text>
                </>
            )}
        </svg>
    );
}

// Engine Components
export const engineComponents = {
    block: { name: "Engine Block", description: "Main body housing cylinders and pistons" },
    head: { name: "Cylinder Head", description: "Top of engine containing valves and combustion chambers" },
    sump: { name: "Oil Sump/Pan", description: "Bottom reservoir holding engine oil" },
    coolant: { name: "Cooling System", description: "Raw water or freshwater cooling circuit" },
    exhaust: { name: "Exhaust Manifold", description: "Collects exhaust gases from cylinders" },
    alternator: { name: "Alternator", description: "Generates electrical power when engine runs" },
    starter: { name: "Starter Motor", description: "Electric motor to crank engine" },
    fuel: { name: "Fuel System", description: "Tank, lines, filters, injectors or carburetor" },
    gearbox: { name: "Gearbox", description: "Transmission for forward, neutral, reverse" },
    propshaft: { name: "Propeller Shaft", description: "Transmits power from gearbox to propeller" },
};

// Engine Diagram SVG Component
export function EngineDiagram({ size = 350 }: { size?: number }) {
    const height = size * 0.8;

    return (
        <svg width={size} height={height} viewBox={`0 0 ${size} ${height}`} className="bg-gray-50 rounded-lg p-2">
            {/* Engine Block */}
            <rect x={size * 0.2} y={height * 0.2} width={size * 0.5} height={height * 0.5} fill="#4b5563" stroke="#1f2937" strokeWidth="3" rx="5" />

            {/* Cylinder Head */}
            <rect x={size * 0.2} y={height * 0.1} width={size * 0.5} height={height * 0.12} fill="#6b7280" stroke="#1f2937" strokeWidth="2" rx="3" />

            {/* Oil Sump */}
            <path
                d={`M ${size * 0.22} ${height * 0.7} 
            L ${size * 0.22} ${height * 0.8}
            Q ${size * 0.22} ${height * 0.85} ${size * 0.27} ${height * 0.85}
            L ${size * 0.63} ${height * 0.85}
            Q ${size * 0.68} ${height * 0.85} ${size * 0.68} ${height * 0.8}
            L ${size * 0.68} ${height * 0.7}`}
                fill="#374151"
                stroke="#1f2937"
                strokeWidth="2"
            />

            {/* Alternator */}
            <circle cx={size * 0.1} cy={height * 0.35} r={size * 0.07} fill="#059669" stroke="#047857" strokeWidth="2" />
            <line x1={size * 0.17} y1={height * 0.35} x2={size * 0.2} y2={height * 0.35} stroke="#1f2937" strokeWidth="3" />

            {/* Exhaust Manifold */}
            <rect x={size * 0.7} y={height * 0.15} width={size * 0.15} height={height * 0.2} fill="#dc2626" stroke="#b91c1c" strokeWidth="2" rx="3" />
            <rect x={size * 0.82} y={height * 0.2} width={size * 0.12} height={height * 0.05} fill="#7f1d1d" />

            {/* Gearbox */}
            <rect x={size * 0.25} y={height * 0.85} width={size * 0.3} height={height * 0.1} fill="#1e40af" stroke="#1e3a8a" strokeWidth="2" rx="3" />

            {/* Prop Shaft */}
            <rect x={size * 0.55} y={height * 0.88} width={size * 0.35} height={height * 0.04} fill="#6b7280" stroke="#4b5563" strokeWidth="2" />

            {/* Propeller */}
            <ellipse cx={size * 0.95} cy={height * 0.9} rx={size * 0.04} ry={height * 0.08} fill="#374151" />

            {/* Starter Motor */}
            <rect x={size * 0.05} y={height * 0.55} width={size * 0.12} height={height * 0.1} fill="#eab308" stroke="#ca8a04" strokeWidth="2" rx="3" />
            <line x1={size * 0.17} y1={height * 0.6} x2={size * 0.2} y2={height * 0.6} stroke="#1f2937" strokeWidth="3" />

            {/* Labels */}
            <text x={size * 0.32} y={height * 0.07} fontSize="10" fill="#1f2937" fontWeight="bold">Cylinder Head</text>
            <text x={size * 0.35} y={height * 0.45} fontSize="11" fill="#f3f4f6" fontWeight="bold">ENGINE</text>
            <text x={size * 0.37} y={height * 0.55} fontSize="11" fill="#f3f4f6" fontWeight="bold">BLOCK</text>
            <text x={size * 0.35} y={height * 0.82} fontSize="9" fill="#1f2937">Oil Sump</text>
            <text x={size * 0.01} y={height * 0.3} fontSize="9" fill="#1f2937">Alternator</text>
            <text x={size * 0.72} y={height * 0.12} fontSize="9" fill="#1f2937">Exhaust</text>
            <text x={size * 0.28} y={height * 0.98} fontSize="9" fill="#bfdbfe">Gearbox</text>
            <text x={size * 0.60} y={height * 0.85} fontSize="9" fill="#1f2937">Prop Shaft</text>
            <text x={size * 0.01} y={height * 0.52} fontSize="9" fill="#1f2937">Starter</text>
        </svg>
    );
}

// Compass Rose SVG
export function CompassRose({ size = 200 }: { size?: number }) {
    const center = size / 2;
    const outerRadius = size * 0.45;
    const innerRadius = size * 0.3;
    const labelRadius = size * 0.38;

    const directions = [
        { angle: 0, label: "N", major: true },
        { angle: 45, label: "NE", major: false },
        { angle: 90, label: "E", major: true },
        { angle: 135, label: "SE", major: false },
        { angle: 180, label: "S", major: true },
        { angle: 225, label: "SW", major: false },
        { angle: 270, label: "W", major: true },
        { angle: 315, label: "NW", major: false },
    ];

    return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            {/* Outer circle */}
            <circle cx={center} cy={center} r={outerRadius} fill="none" stroke="#1f2937" strokeWidth="2" />
            <circle cx={center} cy={center} r={innerRadius * 0.3} fill="#1f2937" />

            {/* Direction points */}
            {directions.map(({ angle, label, major }) => {
                const rad = (angle - 90) * (Math.PI / 180);
                const x1 = center + Math.cos(rad) * (major ? innerRadius * 0.4 : innerRadius * 0.5);
                const y1 = center + Math.sin(rad) * (major ? innerRadius * 0.4 : innerRadius * 0.5);
                const x2 = center + Math.cos(rad) * outerRadius;
                const y2 = center + Math.sin(rad) * outerRadius;
                const labelX = center + Math.cos(rad) * labelRadius;
                const labelY = center + Math.sin(rad) * labelRadius;

                return (
                    <g key={angle}>
                        <line
                            x1={x1} y1={y1} x2={x2} y2={y2}
                            stroke={angle === 0 ? "#dc2626" : "#1f2937"}
                            strokeWidth={major ? 3 : 1.5}
                        />
                        <text
                            x={labelX}
                            y={labelY}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize={major ? 16 : 12}
                            fontWeight={major ? "bold" : "normal"}
                            fill={angle === 0 ? "#dc2626" : "#1f2937"}
                        >
                            {label}
                        </text>
                    </g>
                );
            })}

            {/* Degree markers */}
            {[...Array(36)].map((_, i) => {
                const angle = i * 10;
                const rad = (angle - 90) * (Math.PI / 180);
                const x1 = center + Math.cos(rad) * (outerRadius - 5);
                const y1 = center + Math.sin(rad) * (outerRadius - 5);
                const x2 = center + Math.cos(rad) * outerRadius;
                const y2 = center + Math.sin(rad) * outerRadius;

                return (
                    <line
                        key={angle}
                        x1={x1} y1={y1} x2={x2} y2={y2}
                        stroke="#6b7280"
                        strokeWidth={angle % 30 === 0 ? 2 : 1}
                    />
                );
            })}
        </svg>
    );
}
