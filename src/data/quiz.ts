export interface QuizQuestion {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
    moduleId: number;
}

export const quizQuestions: QuizQuestion[] = [
    // Module 1: Nautical Fundamentals
    {
        id: 1,
        question: "What is the term for the left side of a vessel when facing forward?",
        options: ["Starboard", "Port", "Bow", "Stern"],
        correctAnswer: 1,
        explanation: "Port is the left side of a vessel when facing forward. An easy way to remember: 'port' and 'left' both have 4 letters.",
        moduleId: 1,
    },
    {
        id: 2,
        question: "How many meters are in one nautical mile?",
        options: ["1,000 meters", "1,609 meters", "1,852 meters", "2,000 meters"],
        correctAnswer: 2,
        explanation: "One nautical mile equals 1,852 meters. It's defined as one minute of latitude.",
        moduleId: 1,
    },
    {
        id: 3,
        question: "What unit measures speed at sea?",
        options: ["Miles per hour", "Kilometers per hour", "Knots", "Fathoms"],
        correctAnswer: 2,
        explanation: "Knots is the unit of speed at sea, equal to one nautical mile per hour.",
        moduleId: 1,
    },

    // Module 2: Navigation Fundamentals
    {
        id: 4,
        question: "What is the difference between True North and Magnetic North called?",
        options: ["Deviation", "Variation", "Declination", "Correction"],
        correctAnswer: 1,
        explanation: "Variation is the difference between True North and Magnetic North. It changes based on your location.",
        moduleId: 2,
    },
    {
        id: 5,
        question: "What publication contains information about chart symbols?",
        options: ["Tide Tables", "Chart No. 1", "Pilot Book", "Sailing Directions"],
        correctAnswer: 1,
        explanation: "Chart No. 1 is the definitive guide to all nautical chart symbols and abbreviations.",
        moduleId: 2,
    },

    // Module 3: Chartwork
    {
        id: 6,
        question: "What does 'DR' stand for in navigation?",
        options: ["Direct Route", "Dead Reckoning", "Distance Ratio", "Deviation Reading"],
        correctAnswer: 1,
        explanation: "DR stands for Dead Reckoning - the process of estimating position based on course and speed from a known position.",
        moduleId: 3,
    },
    {
        id: 7,
        question: "How many position lines are needed for a reliable fix?",
        options: ["One", "Two", "Three", "Four"],
        correctAnswer: 2,
        explanation: "Three position lines provide a reliable fix, creating a 'cocked hat' that indicates your likely position.",
        moduleId: 3,
    },

    // Module 4: Tides
    {
        id: 8,
        question: "Spring tides occur during which lunar phase?",
        options: ["First quarter", "Full moon and new moon", "Last quarter", "Waning crescent"],
        correctAnswer: 1,
        explanation: "Spring tides occur during full moon and new moon when the sun and moon's gravitational forces align.",
        moduleId: 4,
    },
    {
        id: 9,
        question: "What is the Rule of Twelfths used for?",
        options: ["Calculating distance", "Estimating tidal height changes", "Measuring depth", "Plotting courses"],
        correctAnswer: 1,
        explanation: "The Rule of Twelfths estimates how much the tide rises or falls in each hour of a tidal cycle.",
        moduleId: 4,
    },

    // Module 5: Visual Aids
    {
        id: 10,
        question: "A light showing Fl(3) 15s means:",
        options: ["3 flashes every 15 seconds", "15 flashes every 3 seconds", "Flash for 3 seconds, dark for 15", "3 second flash, 15 second interval"],
        correctAnswer: 0,
        explanation: "Fl(3) 15s indicates a group of 3 flashes with a total period of 15 seconds.",
        moduleId: 5,
    },

    // Module 6: COLREGS
    {
        id: 11,
        question: "In a crossing situation, which vessel must give way?",
        options: ["The vessel on the left", "The vessel on the right", "The faster vessel", "The larger vessel"],
        correctAnswer: 0,
        explanation: "The vessel with the other on her starboard (right) side must give way - or in other words, the vessel on the left gives way.",
        moduleId: 6,
    },
    {
        id: 12,
        question: "What is the minimum visibility required for navigation lights?",
        options: ["1 nautical mile", "2 nautical miles", "3 nautical miles", "Varies by vessel size"],
        correctAnswer: 3,
        explanation: "Navigation light visibility requirements vary based on vessel length, from 1nm for small craft to 6nm for large vessels.",
        moduleId: 6,
    },

    // Module 7: Buoyage
    {
        id: 13,
        question: "In IALA Region A, when entering a harbor, port-hand buoys are:",
        options: ["Green", "Red", "Yellow", "White"],
        correctAnswer: 1,
        explanation: "In IALA Region A (including NZ, Australia, Europe), port-hand buoys are red when entering from seaward.",
        moduleId: 7,
    },
    {
        id: 14,
        question: "A North Cardinal mark indicates safe water lies to the:",
        options: ["North of the mark", "South of the mark", "East of the mark", "West of the mark"],
        correctAnswer: 0,
        explanation: "A North Cardinal mark indicates safe water lies to the north of the mark. Pass north of it.",
        moduleId: 7,
    },

    // Module 8: Meteorology
    {
        id: 15,
        question: "A rapidly falling barometer indicates:",
        options: ["Improving weather", "Deteriorating weather", "Stable conditions", "Fog formation"],
        correctAnswer: 1,
        explanation: "A rapidly falling barometer indicates deteriorating weather, often an approaching low-pressure system or storm.",
        moduleId: 8,
    },
    {
        id: 16,
        question: "What causes a sea breeze?",
        options: ["Cold water", "Land heating faster than sea", "High pressure over land", "Ocean currents"],
        correctAnswer: 1,
        explanation: "A sea breeze forms when land heats faster than sea during the day, causing air to rise over land and draw in cooler air from the sea.",
        moduleId: 8,
    },

    // Module 9: Passage Planning
    {
        id: 17,
        question: "What are the four stages of passage planning?",
        options: ["Plan, Check, Execute, Review", "Appraisal, Planning, Execution, Monitoring", "Research, Route, Run, Record", "Prepare, Plot, Proceed, Post-voyage"],
        correctAnswer: 1,
        explanation: "The four stages are: Appraisal (gathering information), Planning (route and contingencies), Execution (voyage), and Monitoring (continuous assessment).",
        moduleId: 9,
    },

    // Module 10: Restricted Visibility
    {
        id: 18,
        question: "In fog, power-driven vessels must sound:",
        options: ["One short blast every minute", "One prolonged blast every 2 minutes", "Two short blasts every minute", "Three short blasts every 2 minutes"],
        correctAnswer: 1,
        explanation: "A power-driven vessel making way in fog must sound one prolonged blast every 2 minutes.",
        moduleId: 10,
    },

    // Module 11: Safety
    {
        id: 19,
        question: "What is the international distress call on VHF?",
        options: ["SOS", "MAYDAY", "PAN PAN", "SECURITE"],
        correctAnswer: 1,
        explanation: "MAYDAY is the international distress call for life-threatening emergencies. It should be spoken three times.",
        moduleId: 11,
    },
    {
        id: 20,
        question: "An EPIRB transmits on which frequencies?",
        options: ["VHF Channel 16", "406 MHz and 121.5 MHz", "2182 kHz", "156.8 MHz"],
        correctAnswer: 1,
        explanation: "EPIRBs transmit on 406 MHz (detected by satellites) and 121.5 MHz (homing signal for aircraft).",
        moduleId: 11,
    },

    // Module 12: Engineering
    {
        id: 21,
        question: "What is the correct order for starting a marine diesel engine?",
        options: ["Turn key, warm up, check oil", "Check oil, bleed fuel, preheat glow plugs, start", "Start engine, check gauges, let idle", "Prime fuel, turn key, engage gear"],
        correctAnswer: 1,
        explanation: "Always check oil level, ensure fuel system is bled, preheat glow plugs (if fitted), then start the engine.",
        moduleId: 12,
    },
    {
        id: 22,
        question: "What color is the positive terminal on a marine battery?",
        options: ["Black", "Red", "Yellow", "Blue"],
        correctAnswer: 1,
        explanation: "The positive terminal is red. Remember: Red for Positive, Black for Negative.",
        moduleId: 12,
    },

    // Module 13: Signal Flags
    {
        id: 23,
        question: "What does the 'Alpha' flag indicate?",
        options: ["Man overboard", "Diver below, keep clear", "Vessel on fire", "Request assistance"],
        correctAnswer: 1,
        explanation: "Alpha flag (white and blue swallow-tail) indicates 'I have a diver down; keep well clear at slow speed.'",
        moduleId: 13,
    },
    {
        id: 24,
        question: "What does the 'Oscar' flag mean?",
        options: ["All clear", "Man overboard", "Request pilot", "Stop instantly"],
        correctAnswer: 1,
        explanation: "Oscar flag (red and yellow diagonal) means 'Man overboard.'",
        moduleId: 13,
    },

    // Module 14: Chart Symbols
    {
        id: 25,
        question: "What does an anchor symbol inside a circle on a chart indicate?",
        options: ["Prohibited anchorage", "Recommended anchorage", "Mooring buoy", "Wreck"],
        correctAnswer: 1,
        explanation: "An anchor inside a circle indicates a recommended anchorage area.",
        moduleId: 14,
    },
    {
        id: 26,
        question: "Underlined numbers on a chart represent:",
        options: ["Depths at low water", "Drying heights above chart datum", "Heights above sea level", "Distances"],
        correctAnswer: 1,
        explanation: "Underlined numbers indicate drying heights - areas that are exposed (dry) at chart datum.",
        moduleId: 14,
    },

    // Module 15: Seamanship
    {
        id: 27,
        question: "What is the recommended scope for anchoring in normal conditions?",
        options: ["1:1", "3:1", "5:1 to 7:1", "10:1"],
        correctAnswer: 2,
        explanation: "A scope of 5:1 to 7:1 (anchor rode length to depth) is recommended for normal conditions. More in bad weather.",
        moduleId: 15,
    },
    {
        id: 28,
        question: "What knot is used to form a fixed loop that won't slip?",
        options: ["Clove hitch", "Bowline", "Figure eight", "Reef knot"],
        correctAnswer: 1,
        explanation: "The bowline creates a fixed loop that won't slip or jam - 'the king of knots.'",
        moduleId: 15,
    },
    {
        id: 29,
        question: "In the MOB procedure, what is the first action?",
        options: ["Radio for help", "Throw a lifebuoy", "Shout 'Man Overboard' and point", "Turn the boat around"],
        correctAnswer: 2,
        explanation: "First action is to shout 'Man Overboard' and designate someone to point continuously at the person in the water.",
        moduleId: 15,
    },
    {
        id: 30,
        question: "What is a 'bitter end'?",
        options: ["A failed rope", "The inboard end of anchor chain", "A type of knot", "The pointed end of a splice"],
        correctAnswer: 1,
        explanation: "The bitter end is the inboard end of the anchor cable, traditionally secured to the bitts.",
        moduleId: 15,
    },
];

export function getQuestionsByModule(moduleId: number): QuizQuestion[] {
    return quizQuestions.filter(q => q.moduleId === moduleId);
}

export function getRandomQuestions(count: number): QuizQuestion[] {
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}
