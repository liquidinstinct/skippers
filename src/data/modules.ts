export interface ModuleSection {
    title: string;
    content: string[];
}

export interface ModuleContent {
    id: number;
    title: string;
    description: string;
    difficulty: "Beginner" | "Intermediate" | "Advanced";
    estimatedHours: number;
    learningObjectives: string[];
    sections: ModuleSection[];
}

export const moduleContents: ModuleContent[] = [
    {
        id: 1,
        title: "Nautical Fundamentals",
        description: "Master basic nautical terminology, boat anatomy, and maritime measurements essential for all skippers.",
        difficulty: "Beginner",
        estimatedHours: 3,
        learningObjectives: [
            "Understand basic nautical terminology and boat anatomy",
            "Master fundamental maritime concepts and measurements",
            "Apply nautical mathematics to navigation problems"
        ],
        sections: [
            {
                title: "Parts of a Boat and Hull",
                content: [
                    "Hull types and characteristics (displacement, planing)",
                    "Bow, stern, port, starboard terminology",
                    "Keel, rudder, and underwater appendages",
                    "Deck structures and superstructure",
                    "Rigging systems for sailing vessels"
                ]
            },
            {
                title: "General Nautical Terminology",
                content: [
                    "Fore and aft terminology",
                    "Windward and leeward concepts",
                    "Tacking and gybing maneuvers",
                    "Points of sail and sailing angles",
                    "Mooring and anchoring terminology"
                ]
            },
            {
                title: "Measurements and Units",
                content: [
                    "Nautical mile definition and conversion",
                    "Knots as speed measurement",
                    "Fathoms and depth measurements",
                    "Bearings and compass directions",
                    "Chart scale and distance calculations"
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Navigation Fundamentals",
        description: "Learn chart reading, position fixing, and course calculations using traditional and modern methods.",
        difficulty: "Intermediate",
        estimatedHours: 5,
        learningObjectives: [
            "Master chart reading and interpretation",
            "Understand position fixing and course calculations",
            "Apply dead reckoning and estimated position techniques"
        ],
        sections: [
            {
                title: "Definition of Position, Course, and Speed",
                content: [
                    "Latitude and longitude coordinate system",
                    "Degrees, minutes, and seconds notation",
                    "True bearings versus magnetic bearings",
                    "Course versus heading distinctions",
                    "Speed calculations and time-distance problems"
                ]
            },
            {
                title: "Navigational Charts and Publications",
                content: [
                    "Chart symbols and abbreviations (Chart No. 1)",
                    "Depth contours and soundings",
                    "Navigational hazards representation",
                    "Light characteristics and beacon information",
                    "Chart correction and updates",
                    "Navigational publications: pilot books, sailing directions"
                ]
            },
            {
                title: "Navigational Drawing Instruments",
                content: [
                    "Parallel rulers and their proper use",
                    "Dividers for distance measurement",
                    "Proprietary plotting instruments",
                    "Chart protractors and compass roses",
                    "Accuracy and precision in chart work"
                ]
            },
            {
                title: "Compass Theory and Application",
                content: [
                    "Magnetic compass principles",
                    "True north versus magnetic north",
                    "Variation and its application",
                    "Deviation and its causes",
                    "Compass correction tables",
                    "Hand-bearing compass techniques",
                    "Compass swing and calibration"
                ]
            }
        ]
    },
    {
        id: 3,
        title: "Chartwork and Position Fixing",
        description: "Execute accurate chartwork procedures and determine vessel position using multiple techniques.",
        difficulty: "Intermediate",
        estimatedHours: 6,
        learningObjectives: [
            "Execute accurate chartwork procedures",
            "Determine vessel position using multiple methods",
            "Calculate courses and predict vessel movements"
        ],
        sections: [
            {
                title: "Dead Reckoning and Estimated Position",
                content: [
                    "Dead reckoning (DR) principles",
                    "Leeway calculation and application",
                    "Set and drift of tidal streams",
                    "Estimated position (EP) determination",
                    "Plotting procedures on charts",
                    "Error analysis and position uncertainty"
                ]
            },
            {
                title: "Visual Fixing Techniques",
                content: [
                    "Bearing fixes using landmarks",
                    "Cross-bearing method",
                    "Bearing and distance fixes",
                    "Transit and leading line identification",
                    "Clearing lines and danger bearings",
                    "Fix accuracy assessment"
                ]
            },
            {
                title: "Satellite-Derived Positions",
                content: [
                    "GPS principles and accuracy",
                    "DGPS and correction services",
                    "Waypoint creation and use",
                    "GPS error sources and mitigation",
                    "Integration with traditional navigation",
                    "Plotter operation and interpretation"
                ]
            },
            {
                title: "Course to Steer Calculations",
                content: [
                    "Tidal stream vector calculations",
                    "Leeway compensation",
                    "Magnetic variation application",
                    "Compass deviation correction",
                    "Course plotting procedures",
                    "Speed made good calculations"
                ]
            }
        ]
    },
    {
        id: 4,
        title: "Tides and Tidal Streams",
        description: "Understand tidal mechanics, calculate heights and streams, and apply to passage planning.",
        difficulty: "Intermediate",
        estimatedHours: 4,
        learningObjectives: [
            "Understand tidal mechanics and predictions",
            "Calculate tidal heights and stream rates",
            "Apply tidal information to passage planning"
        ],
        sections: [
            {
                title: "Tidal Definitions and Levels",
                content: [
                    "Spring and neap tide characteristics",
                    "High water and low water definitions",
                    "Mean sea level and chart datum",
                    "Tidal range calculations",
                    "Tidal curve interpretation",
                    "Secondary port corrections"
                ]
            },
            {
                title: "Tide Tables and Predictions",
                content: [
                    "Admiralty tide tables structure",
                    "Standard port information",
                    "Secondary port calculations",
                    "Tidal curve method",
                    "Rule of twelfths application",
                    "Height of tide at any time calculations"
                ]
            },
            {
                title: "Tidal Streams and Diamonds",
                content: [
                    "Tidal stream definition and causes",
                    "Set and drift terminology",
                    "Tidal diamond symbols on charts",
                    "Tidal stream atlas interpretation",
                    "Time-dependent stream calculations",
                    "Stream rate variations"
                ]
            },
            {
                title: "Passage Planning with Tides",
                content: [
                    "Tidal window identification",
                    "Slack water planning",
                    "Stream-assisted passage planning",
                    "Adverse tide avoidance",
                    "Tidal gate calculations",
                    "Safe water depth maintenance"
                ]
            }
        ]
    },
    {
        id: 5,
        title: "Visual Aids to Navigation",
        description: "Identify and interpret navigation lights, beacons, and buoys for safe passage.",
        difficulty: "Beginner",
        estimatedHours: 3,
        learningObjectives: [
            "Identify and interpret navigation lights and beacons",
            "Understand light characteristics and ranges",
            "Apply visual navigation aids to safe passage"
        ],
        sections: [
            {
                title: "Lighthouses and Beacons",
                content: [
                    "Light structure and components",
                    "Lamp types and power sources",
                    "Lens systems and optics",
                    "Light characteristics (fixed, flashing, occulting)",
                    "Color coding (red, green, white)",
                    "Sector lights and restricted visibility"
                ]
            },
            {
                title: "Light Characteristics and Identification",
                content: [
                    "Flashing period and rhythm",
                    "Light range calculations",
                    "Nominal range versus geographic range",
                    "Light identification procedures",
                    "Light lists and publications",
                    "Light sector interpretation"
                ]
            },
            {
                title: "Buoys and Sea Marks",
                content: [
                    "Buoy types and shapes",
                    "Buoy color coding",
                    "Buoy light characteristics",
                    "Buoy numbering systems",
                    "Mooring buoys and special marks",
                    "Wreck markers and danger buoys"
                ]
            }
        ]
    },
    {
        id: 6,
        title: "COLREGS and Collision Avoidance",
        description: "Master International Regulations for Preventing Collisions at Sea and right-of-way rules.",
        difficulty: "Advanced",
        estimatedHours: 5,
        learningObjectives: [
            "Master steering and sailing rules",
            "Understand collision avoidance principles",
            "Apply right-of-way rules in various scenarios"
        ],
        sections: [
            {
                title: "Steering and Sailing Rules (Rules 4-19)",
                content: [
                    "Lookout requirements and procedures",
                    "Safe speed determination",
                    "Risk of collision assessment",
                    "Action to avoid collision",
                    "Narrow channel navigation",
                    "Traffic separation schemes",
                    "Overtaking rules and procedures",
                    "Head-on situation procedures",
                    "Crossing situation procedures",
                    "Sailing vessel rules",
                    "Fishing vessel rules",
                    "Vessel restricted in ability to maneuver",
                    "Vessel constrained by draft"
                ]
            },
            {
                title: "Lights and Shapes (Rules 20-31)",
                content: [
                    "Power-driven vessel lights",
                    "Sailing vessel lights",
                    "Fishing vessel lights",
                    "Vessel engaged in dredging lights",
                    "Vessel at anchor lights",
                    "Vessel aground lights",
                    "Day shapes for various vessel types",
                    "Light positioning and visibility requirements",
                    "Masthead light geometry",
                    "Sidelights and sternlight specifications"
                ]
            },
            {
                title: "Sound and Light Signals (Rules 32-37)",
                content: [
                    "Whistle signals and meanings",
                    "Bell and gong signals",
                    "Light signals for communication",
                    "Distress signals",
                    "Maneuvering signals",
                    "Warning signals",
                    "Restricted visibility procedures"
                ]
            },
            {
                title: "General Rules (Rules 1-3, 38-42)",
                content: [
                    "Application of regulations",
                    "Responsibility of vessels",
                    "Distress situations",
                    "Exemptions and special circumstances",
                    "Lights and shapes in restricted visibility",
                    "Inland rules variations"
                ]
            }
        ]
    },
    {
        id: 7,
        title: "Pilotage and Buoyage Systems",
        description: "Navigate safely through restricted waters using IALA buoyage system and pilotage procedures.",
        difficulty: "Intermediate",
        estimatedHours: 4,
        learningObjectives: [
            "Master harbor entry and pilotage procedures",
            "Understand IALA buoyage system",
            "Navigate safely through restricted waters"
        ],
        sections: [
            {
                title: "IALA Buoyage System - Region A",
                content: [
                    "Port lateral marks (red, left-hand)",
                    "Starboard lateral marks (green, right-hand)",
                    "Preferred channel marks",
                    "Cardinal marks (North, South, East, West)",
                    "Isolated danger marks",
                    "Safe water marks",
                    "Special marks (yellow)",
                    "Light characteristics for each mark type",
                    "Buoy numbering conventions"
                ]
            },
            {
                title: "Pilotage Planning",
                content: [
                    "Pilotage plan preparation",
                    "Chart annotation procedures",
                    "Transits and leading lines",
                    "Clearing lines and danger bearings",
                    "Turning points and waypoints",
                    "Depth profile analysis",
                    "Tide and weather considerations"
                ]
            },
            {
                title: "Harbor Entry Procedures",
                content: [
                    "Approach planning",
                    "Pilot boarding procedures",
                    "Vessel traffic service communication",
                    "Narrow channel navigation",
                    "Anchorage selection",
                    "Mooring procedures",
                    "Departure procedures"
                ]
            },
            {
                title: "Sailing Directions and Publications",
                content: [
                    "Pilot book structure and content",
                    "Sailing directions interpretation",
                    "Port information and facilities",
                    "Local regulations and restrictions",
                    "Weather and sea state information",
                    "Emergency procedures and contacts"
                ]
            }
        ]
    },
    {
        id: 8,
        title: "Meteorology for Skippers",
        description: "Interpret weather forecasts, understand weather systems, and apply to passage planning.",
        difficulty: "Intermediate",
        estimatedHours: 4,
        learningObjectives: [
            "Interpret weather forecasts and data",
            "Understand weather systems affecting small craft",
            "Apply meteorological knowledge to passage planning"
        ],
        sections: [
            {
                title: "Atmospheric Pressure Systems",
                content: [
                    "High-pressure systems (anticyclones)",
                    "Low-pressure systems (depressions)",
                    "Pressure gradient and wind strength",
                    "Isobars and weather prediction",
                    "Weather front types and characteristics",
                    "Warm fronts and associated weather",
                    "Cold fronts and associated weather",
                    "Occluded fronts"
                ]
            },
            {
                title: "Wind and Weather",
                content: [
                    "Wind generation and direction",
                    "Beaufort scale and sea state",
                    "Gust and squall identification",
                    "Thermal winds and local effects",
                    "Sea breeze and land breeze",
                    "Katabatic winds",
                    "Wind shear and wind shift"
                ]
            },
            {
                title: "Shipping Forecast and Weather Information",
                content: [
                    "Shipping forecast areas and structure",
                    "Forecast terminology and meanings",
                    "Wind direction and force notation",
                    "Weather and visibility descriptions",
                    "Sea state and swell information",
                    "Trend information interpretation",
                    "Forecast reliability and limitations"
                ]
            },
            {
                title: "Passage Planning with Meteorology",
                content: [
                    "Weather window identification",
                    "Gale avoidance strategies",
                    "Fog and restricted visibility planning",
                    "Seasonal weather patterns",
                    "Storm tactics and heavy weather preparation",
                    "Barometric pressure trends",
                    "Cloud formation and weather prediction"
                ]
            }
        ]
    },
    {
        id: 9,
        title: "Passage Planning",
        description: "Create comprehensive passage plans integrating navigation, weather, and tidal information.",
        difficulty: "Advanced",
        estimatedHours: 5,
        learningObjectives: [
            "Create comprehensive passage plans",
            "Integrate navigation, weather, and tidal information",
            "Maintain safe navigation during passage"
        ],
        sections: [
            {
                title: "Passage Plan Preparation",
                content: [
                    "Chart selection and preparation",
                    "Route planning and waypoint selection",
                    "Tidal stream analysis",
                    "Weather forecast review",
                    "Hazard identification",
                    "Alternative route planning",
                    "Contingency planning"
                ]
            },
            {
                title: "Navigational Watch Keeping",
                content: [
                    "Watch schedule and crew briefing",
                    "Navigation log maintenance",
                    "Position fixing frequency",
                    "Course and speed monitoring",
                    "Weather observation and recording",
                    "Equipment checks and maintenance",
                    "Communication procedures"
                ]
            },
            {
                title: "Waypoint Navigation",
                content: [
                    "Waypoint selection criteria",
                    "Waypoint positioning accuracy",
                    "Route optimization",
                    "Waypoint sequencing",
                    "Approach procedures",
                    "Waypoint confirmation methods",
                    "GPS plotter waypoint management"
                ]
            },
            {
                title: "Passage Execution and Monitoring",
                content: [
                    "Course steering and monitoring",
                    "Speed calculation and adjustment",
                    "Position fixing and updating",
                    "Estimated time of arrival (ETA) calculations",
                    "Course corrections",
                    "Contingency activation procedures",
                    "Passage completion procedures"
                ]
            }
        ]
    },
    {
        id: 10,
        title: "Navigation in Restricted Visibility",
        description: "Navigate safely in fog using radar, electronic aids, and collision avoidance procedures.",
        difficulty: "Advanced",
        estimatedHours: 4,
        learningObjectives: [
            "Navigate safely in fog and low visibility",
            "Apply collision avoidance in restricted visibility",
            "Understand radar and electronic aids in fog"
        ],
        sections: [
            {
                title: "Fog Characteristics and Precautions",
                content: [
                    "Fog formation and types",
                    "Visibility assessment",
                    "Sound signal procedures",
                    "Speed reduction requirements",
                    "Lookout enhancement procedures",
                    "Radar reflector deployment",
                    "Navigation light activation"
                ]
            },
            {
                title: "Radar Navigation",
                content: [
                    "Radar principles and operation",
                    "Radar range and bearing measurement",
                    "Target identification",
                    "Radar plotting techniques",
                    "Collision avoidance using radar",
                    "Radar limitations and false echoes",
                    "Radar maintenance and checks"
                ]
            },
            {
                title: "Electronic Navigation Aids",
                content: [
                    "GPS accuracy in fog",
                    "Electronic chart display systems (ECDIS)",
                    "Automatic Identification System (AIS)",
                    "Integrated navigation systems",
                    "Backup systems and redundancy",
                    "Electronic aid limitations"
                ]
            },
            {
                title: "Restricted Visibility Procedures",
                content: [
                    "Fog signal requirements",
                    "Sound signal meanings and procedures",
                    "Reduced speed navigation",
                    "Increased lookout procedures",
                    "Radar watch procedures",
                    "Navigation log procedures",
                    "Contingency procedures"
                ]
            }
        ]
    },
    {
        id: 11,
        title: "Safety Equipment and Procedures",
        description: "Understand safety equipment requirements and master emergency response procedures.",
        difficulty: "Beginner",
        estimatedHours: 3,
        learningObjectives: [
            "Understand safety equipment requirements",
            "Apply emergency procedures",
            "Maintain vessel and crew safety"
        ],
        sections: [
            {
                title: "Safety Equipment",
                content: [
                    "Life jackets and personal flotation devices",
                    "Life rafts and lifeboat requirements",
                    "Safety harnesses and tethers",
                    "Fire extinguishers and firefighting equipment",
                    "First aid kits and medical supplies",
                    "Flares and signaling equipment",
                    "Sea anchors and drogues"
                ]
            },
            {
                title: "Fire Prevention and Fighting",
                content: [
                    "Fire triangle and combustion principles",
                    "Fire prevention procedures",
                    "Fire detection and alarm systems",
                    "Fire extinguisher types and use",
                    "Fire fighting procedures",
                    "Evacuation procedures",
                    "Post-fire procedures"
                ]
            },
            {
                title: "Distress Procedures",
                content: [
                    "Distress signal types (MAYDAY, PAN PAN, SECURITE)",
                    "VHF radio distress procedures",
                    "EPIRB and PLB operation",
                    "Flare deployment procedures",
                    "Rescue procedures",
                    "Helicopter rescue procedures",
                    "Lifeboat procedures"
                ]
            },
            {
                title: "Safety Culture",
                content: [
                    "Risk assessment procedures",
                    "Hazard identification",
                    "Safety briefings and training",
                    "Incident reporting",
                    "Near-miss analysis",
                    "Continuous safety improvement",
                    "Crew welfare and fatigue management"
                ]
            }
        ]
    },
    {
        id: 12,
        title: "Basic Marine Engineering",
        description: "Understand diesel engines, electrical systems, and troubleshoot common problems.",
        difficulty: "Intermediate",
        estimatedHours: 5,
        learningObjectives: [
            "Understand marine diesel engine principles",
            "Maintain vessel electrical systems",
            "Troubleshoot common engine problems"
        ],
        sections: [
            {
                title: "Marine Diesel Engine Principles",
                content: [
                    "Four-stroke cycle operation",
                    "Fuel injection systems",
                    "Compression ignition principles",
                    "Engine cooling systems (freshwater and seawater)",
                    "Lubrication systems and oil management",
                    "Fuel systems and filters",
                    "Engine starting procedures",
                    "Engine monitoring and alarms"
                ]
            },
            {
                title: "Engine Components and Systems",
                content: [
                    "Cylinders, pistons, and crankshaft",
                    "Fuel injectors and nozzles",
                    "Turbochargers and superchargers",
                    "Exhaust systems and manifolds",
                    "Cooling water circulation",
                    "Oil sump and filtration",
                    "Air intake and filters",
                    "Gearbox and transmission"
                ]
            },
            {
                title: "Electrical Systems",
                content: [
                    "12-volt and 24-volt systems",
                    "Battery selection and maintenance",
                    "Alternator operation and charging",
                    "Starter motor operation",
                    "Electrical panel and circuit breakers",
                    "Navigation light circuits",
                    "VHF radio power supply",
                    "Engine instrumentation and gauges"
                ]
            },
            {
                title: "Engine Maintenance and Troubleshooting",
                content: [
                    "Daily engine checks",
                    "Oil level and quality monitoring",
                    "Fuel filter maintenance",
                    "Cooling system maintenance",
                    "Belt and hose inspection",
                    "Engine starting procedures",
                    "Common engine problems and solutions",
                    "Engine shutdown procedures",
                    "Winter layup procedures"
                ]
            }
        ]
    },
    {
        id: 13,
        title: "Maritime Signal Flags",
        description: "Identify all 26 maritime signal flags and understand their meanings and applications.",
        difficulty: "Beginner",
        estimatedHours: 2,
        learningObjectives: [
            "Identify all 26 maritime signal flags",
            "Understand flag meanings and applications",
            "Apply flag communication in maritime context"
        ],
        sections: [
            {
                title: "Individual Flag Meanings (A-Z)",
                content: [
                    "Alpha: Diver below; undergoing speed trial",
                    "Bravo: Discharging, taking on explosives",
                    "Charlie: Affirmative (yes)",
                    "Delta: Keep clear; dangerous goods",
                    "Echo: Altering course to starboard",
                    "Foxtrot: Disabled; request assistance",
                    "Golf: Request pilot",
                    "Hotel: Pilot on board",
                    "India: Altering course to port",
                    "Juliett: On fire; keep clear",
                    "Kilo: Wish to communicate",
                    "Lima: Stop instantly",
                    "Mike: My vessel is stopped",
                    "November: Negative (no)",
                    "Oscar: Man overboard",
                    "Papa: All persons should report on board",
                    "Quebec: Request pratique",
                    "Romeo: Reverse engines",
                    "Sierra: Reversing",
                    "Tango: Keep clear; trawling",
                    "Uniform: You are running into danger",
                    "Victor: Request assistance",
                    "Whiskey: Request medical assistance",
                    "X-ray: Stop your intentions",
                    "Yankee: Dragging anchor",
                    "Zulu: Require a tug"
                ]
            },
            {
                title: "Multi-Flag Signals",
                content: [
                    "Two-flag signals for common situations",
                    "Three-flag signals for specific messages",
                    "Numeral pennants for numbers",
                    "Substitutes and repeaters",
                    "Flag hoisting procedures",
                    "Flag etiquette and protocol"
                ]
            },
            {
                title: "Flag Communication",
                content: [
                    "When to use flag signals",
                    "Radio silence situations",
                    "International communication",
                    "Flag signal interpretation",
                    "Signal acknowledgment procedures",
                    "Emergency signal combinations"
                ]
            }
        ]
    },
    {
        id: 14,
        title: "Chart Symbols and Abbreviations",
        description: "Interpret all standard nautical chart symbols and abbreviations for safe navigation.",
        difficulty: "Beginner",
        estimatedHours: 3,
        learningObjectives: [
            "Interpret all standard chart symbols",
            "Understand chart abbreviations",
            "Apply symbol knowledge to safe navigation"
        ],
        sections: [
            {
                title: "Water Features and Hazards",
                content: [
                    "Depth contours and soundings",
                    "Rock and wreck symbols",
                    "Shoal and shallow water indicators",
                    "Underwater cables and pipelines",
                    "Submarine features",
                    "Restricted areas and exclusions",
                    "Traffic separation schemes",
                    "Anchorage areas"
                ]
            },
            {
                title: "Land Features and Landmarks",
                content: [
                    "Coastline types and representations",
                    "Cliffs and steep terrain",
                    "Sandy beaches and dunes",
                    "Vegetation and forest symbols",
                    "Buildings and structures",
                    "Towers and chimneys",
                    "Church spires and distinctive landmarks",
                    "Latitude and longitude grid"
                ]
            },
            {
                title: "Navigation Aids and Lights",
                content: [
                    "Lighthouse symbols and characteristics",
                    "Beacon symbols",
                    "Buoy symbols and colors",
                    "Light characteristics notation",
                    "Fog signal symbols",
                    "Radar reflector symbols",
                    "Leading light symbols",
                    "Sector light notation"
                ]
            },
            {
                title: "Chart Abbreviations",
                content: [
                    "Depth measurement abbreviations",
                    "Seabed type abbreviations",
                    "Light characteristic abbreviations",
                    "Tidal abbreviations",
                    "Distance and speed abbreviations",
                    "Direction abbreviations",
                    "Equipment abbreviations",
                    "Special notation and warnings"
                ]
            }
        ]
    },
    {
        id: 15,
        title: "Seamanship and Boat Handling",
        description: "Master essential seamanship skills and execute boat handling maneuvers safely.",
        difficulty: "Intermediate",
        estimatedHours: 5,
        learningObjectives: [
            "Master essential seamanship skills",
            "Execute boat handling maneuvers safely",
            "Apply seamanship knowledge to various conditions"
        ],
        sections: [
            {
                title: "Ropework and Knots",
                content: [
                    "Rope types and properties",
                    "Knot selection and application",
                    "Bowline and its uses",
                    "Clove hitch and variations",
                    "Figure-eight knot",
                    "Reef knot and square knot",
                    "Rolling hitch",
                    "Taut-line hitch",
                    "Splicing techniques",
                    "Rope care and maintenance"
                ]
            },
            {
                title: "Anchorwork",
                content: [
                    "Anchor types and characteristics",
                    "Anchor sizing and selection",
                    "Anchor deployment procedures",
                    "Scope calculation",
                    "Holding ground assessment",
                    "Anchor watch procedures",
                    "Dragging anchor procedures",
                    "Anchor retrieval procedures",
                    "Mooring buoy procedures"
                ]
            },
            {
                title: "Boat Handling Maneuvers",
                content: [
                    "Turning and course changes",
                    "Docking and mooring procedures",
                    "Anchoring procedures",
                    "Man overboard procedures",
                    "Emergency maneuvering",
                    "Heavy weather tactics",
                    "Towing procedures",
                    "Collision avoidance maneuvers"
                ]
            },
            {
                title: "Crew Management",
                content: [
                    "Crew briefing procedures",
                    "Task assignment and supervision",
                    "Safety briefing",
                    "Emergency procedures training",
                    "Fatigue management",
                    "Communication procedures",
                    "Incident response procedures"
                ]
            }
        ]
    }
];

export function getModuleById(id: number): ModuleContent | undefined {
    return moduleContents.find(m => m.id === id);
}

export function getModulesByDifficulty(difficulty: "Beginner" | "Intermediate" | "Advanced"): ModuleContent[] {
    return moduleContents.filter(m => m.difficulty === difficulty);
}
