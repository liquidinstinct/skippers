import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, BookOpen, GraduationCap, Lightbulb, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "wouter";
import { moduleContents, getModuleById } from "@/data/modules";
import Header from "@/components/Header";

// Detailed study content for each module
const studyContent: Record<number, {
    introduction: string;
    keyConceptsSummary: string[];
    detailedContent: {
        title: string;
        content: string;
        keyPoints: string[];
        examples?: string[];
        warnings?: string[];
        tips?: string[];
    }[];
    practiceQuestions: string[];
    summary: string;
}> = {
    1: {
        introduction: `Welcome to the first module of your Skipper's Course. Understanding nautical fundamentals is the foundation upon which all maritime knowledge is built. Before you can navigate safely, plot courses, or communicate with other vessels, you must speak the language of the sea.

This module will transform you from a landlubber into someone who can confidently discuss any part of a vessel, understand maritime measurements, and communicate using proper nautical terminology.`,
        keyConceptsSummary: [
            "Every boat has specific parts with unique names - bow, stern, port, starboard",
            "Nautical measurements differ from land-based systems",
            "Understanding hull types affects how you operate the vessel",
            "Proper terminology prevents dangerous miscommunication at sea"
        ],
        detailedContent: [
            {
                title: "Parts of a Boat",
                content: `Understanding boat anatomy is essential for every skipper. When someone shouts an instruction during an emergency, you need to react instantly without confusion.

**The Hull** is the main body of the boat, the watertight vessel that floats. There are two main types:
- **Displacement hulls** push through the water and are limited in speed. They're stable and fuel-efficient, commonly found on sailboats and trawlers.
- **Planing hulls** rise up and skim across the water surface at higher speeds. Most powerboats use planing hulls.

**Bow and Stern**: The bow is the front (pointed end) of the vessel. The stern is the rear. When moving toward the bow, you're going "forward" or "fore." When moving toward the stern, you're going "aft."

**Port and Starboard**: Standing at the stern looking forward, port is the left side and starboard is the right side. An easy memory trick: "port" and "left" both have four letters. At night, port shows a red light and starboard shows a green light.`,
                keyPoints: [
                    "Bow = front, Stern = rear",
                    "Port = left (4 letters, red light)",
                    "Starboard = right (green light)",
                    "Displacement hulls push through water; planing hulls skim on top"
                ],
                examples: [
                    "\"Secure the fenders on the port side\" means put bumpers on the left",
                    "\"There's a vessel approaching off the starboard bow\" means to the right of straight ahead"
                ],
                tips: [
                    "Practice using port and starboard instead of left and right in everyday conversation",
                    "Remember: 'Port wine is red and left in the bottle'"
                ]
            },
            {
                title: "Nautical Measurements",
                content: `Maritime navigation uses different measurement systems than land-based travel. Understanding these is crucial for safe navigation.

**Nautical Mile**: Unlike a statute mile (1,609 meters), a nautical mile equals 1,852 meters (approximately 1.15 statute miles). This measurement is based on the Earth's geography - one nautical mile equals one minute of latitude. This makes it incredibly useful for navigation on charts.

**Knots**: Speed at sea is measured in knots, not miles per hour. One knot equals one nautical mile per hour. If your vessel travels at 10 knots, you're covering 10 nautical miles each hour.

**Fathoms**: Traditionally, depth was measured in fathoms. One fathom equals 6 feet (1.83 meters). While modern charts often show depths in meters, you'll still encounter fathoms in many publications and older equipment.

**Cable**: A cable is one-tenth of a nautical mile, approximately 185 meters or 200 yards. Useful for short-distance measurements.`,
                keyPoints: [
                    "1 nautical mile = 1,852 meters = 1 minute of latitude",
                    "1 knot = 1 nautical mile per hour",
                    "1 fathom = 6 feet = 1.83 meters",
                    "1 cable = 0.1 nautical mile ≈ 185 meters"
                ],
                warnings: [
                    "Never confuse nautical miles with statute miles when calculating fuel or time",
                    "Charts may use different depth units - always check the chart notes"
                ]
            },
            {
                title: "General Nautical Terminology",
                content: `Maritime terminology has evolved over centuries and is used worldwide, regardless of local language. Learning these terms is essential for clear communication.

**Windward and Leeward**: Windward is the direction from which the wind is blowing; leeward is the direction toward which the wind blows. Being on the "lee side" of an island means you're sheltered from the wind.

**Fore and Aft**: Fore refers to anything toward the front of the vessel; aft refers to anything toward the rear. A "fore and aft" rig has sails aligned with the vessel's centerline (as opposed to square-rigged).

**Amidships**: The middle of the vessel, both in terms of length and width.

**Beam**: The width of the vessel at its widest point. "Abeam" means perpendicular to the vessel's centerline.

**Draft**: How deep the vessel sits in the water, measured from the waterline to the keel. Essential knowledge to avoid running aground.

**Freeboard**: The distance from the waterline to the deck. Higher freeboard means a drier boat in rough conditions.`,
                keyPoints: [
                    "Windward = where wind comes from; Leeward = where wind goes",
                    "Draft = depth below waterline; Freeboard = height above waterline",
                    "Beam = vessel width; Abeam = at right angles to the vessel",
                    "Amidships = the middle of the vessel"
                ],
                tips: [
                    "Listen to weather forecasts - they often use windward/leeward when describing conditions",
                    "Always know your vessel's draft before entering shallow waters"
                ]
            }
        ],
        practiceQuestions: [
            "If you're standing at the stern facing the bow, which side is port?",
            "Convert 15 nautical miles to kilometers (approximately).",
            "Your depth sounder shows 3 fathoms. How many feet is that?",
            "A vessel traveling at 12 knots covers how many nautical miles in 2.5 hours?",
            "Why is using nautical miles convenient for navigation on charts?"
        ],
        summary: `You now understand the fundamental language of the sea. You can identify any part of a vessel, use proper navigation measurements, and communicate clearly using nautical terminology. This foundation will serve you throughout your maritime career. Remember: at sea, clear communication can save lives.`
    },
    2: {
        introduction: `Navigation is the art and science of determining a vessel's position and directing its course safely from one point to another. Before GPS, mariners crossed oceans using the techniques you'll learn in this module - techniques that remain essential today as backup methods and for understanding how electronic navigation works.

This module covers the fundamental principles that underpin all navigation: understanding position, using charts, and working with the magnetic compass.`,
        keyConceptsSummary: [
            "Position is defined by latitude and longitude coordinates",
            "Charts are your road maps of the sea, full of critical information",
            "The compass points to magnetic north, not true north",
            "Understanding variation and deviation keeps you on course"
        ],
        detailedContent: [
            {
                title: "Position, Course, and Speed",
                content: `Your position at sea is defined by two coordinates: latitude and longitude. Understanding this system is fundamental to all navigation.

**Latitude** is your position north or south of the Equator, measured in degrees from 0° at the Equator to 90° at the poles. Latitude lines (parallels) run east-west around the Earth. New Zealand lies between approximately 34°S and 47°S.

**Longitude** is your position east or west of the Prime Meridian (Greenwich, England), measured from 0° to 180° east or west. Longitude lines (meridians) run north-south and converge at the poles. New Zealand is around 166°E to 178°E.

**Notation**: Positions are written as degrees (°), minutes ('), and sometimes seconds (") or decimal minutes. For example: 41°17.5'S, 174°46.3'E (Wellington).

**Course vs Heading**: Your course is the intended direction of travel. Your heading is the direction the bow is pointing. These may differ due to wind, current, or deliberate offset.

**Speed Made Good**: The actual speed over the ground, which may differ from your speed through the water due to current.`,
                keyPoints: [
                    "Latitude = north/south position (0° to 90° N or S)",
                    "Longitude = east/west position (0° to 180° E or W)",
                    "1 minute of latitude = 1 nautical mile",
                    "Course = intended direction; Heading = where bow points"
                ],
                examples: [
                    "Auckland: 36°51'S, 174°46'E",
                    "If steering 045°T but set by current, your track might be 050°T"
                ]
            },
            {
                title: "Nautical Charts",
                content: `Charts are detailed maps designed specifically for marine navigation. They contain vastly more information than road maps and are essential for safe passage.

**Chart Datum**: The reference level for depth measurements, usually the lowest astronomical tide (LAT). This means depths shown are generally the minimum you'll encounter.

**Depth Information**: Depths are shown as numbers (soundings) indicating depth in meters or fathoms. Depth contours connect points of equal depth.

**Symbols and Abbreviations**: Chart No. 1 (INT 1) is your reference for the hundreds of symbols used on charts. Common ones include:
- Rocks (✱ for underwater, + for awash, ⊕ for above water)
- Wrecks (various symbols indicating danger level)
- Lights (showing characteristics)
- Buoys (with color and shape)

**Scale**: A large-scale chart (e.g., 1:25,000) shows a small area in detail, ideal for harbor approaches. A small-scale chart (e.g., 1:500,000) shows a large area with less detail, good for passage planning.

**Chart Corrections**: Charts must be kept corrected using Notices to Mariners. An out-of-date chart can be dangerous.`,
                keyPoints: [
                    "Large scale = more detail = smaller area",
                    "Small scale = less detail = larger area",
                    "Chart datum is usually LAT - the lowest expected tide",
                    "Always check chart date and keep corrected"
                ],
                warnings: [
                    "Never rely on an uncorrected chart - conditions change",
                    "Some hazards may not be charted - always maintain a lookout"
                ]
            },
            {
                title: "The Magnetic Compass",
                content: `The magnetic compass has guided mariners for centuries and remains a reliable backup when electronics fail. Understanding its principles is essential.

**True North vs Magnetic North**: True north is the geographic North Pole - where lines of longitude converge. Magnetic north is where compass needles point, located in northern Canada and constantly moving.

**Variation**: The angular difference between true and magnetic north at any location. Variation changes depending on where you are in the world. In New Zealand, variation is currently around 20-23°E and decreasing slowly.

**Deviation**: Error in the compass caused by metal objects and electrical equipment on your vessel. Each vessel has its own deviation, and it changes with heading. A deviation card should be prepared for your vessel.

**Applying Corrections**: To convert between compass and true bearings:
- True = Magnetic + Variation (East is +, West is -)
- Magnetic = Compass + Deviation (East is +, West is -)

The memory aid "TVMDC" (True, Variation, Magnetic, Deviation, Compass) helps remember the order. "Add East" or "Cadbury's Dairy Milk Very Tasty" (CDMVT going the other way).`,
                keyPoints: [
                    "Variation = difference between true and magnetic north",
                    "Deviation = compass error caused by your vessel",
                    "TVMDC: True, Variation, Magnetic, Deviation, Compass",
                    "East variation/deviation is added; West is subtracted"
                ],
                examples: [
                    "If True bearing is 045°, variation is 20°E, and deviation is 3°W: Magnetic = 045° - 20° = 025°; Compass = 025° + 3° = 028°"
                ],
                tips: [
                    "Create a deviation card for your vessel by swinging the compass",
                    "Keep metal and electronics away from the compass"
                ]
            }
        ],
        practiceQuestions: [
            "What is the latitude and longitude format for a position 41 degrees 17.5 minutes South, 174 degrees 46.3 minutes East?",
            "Why is chart datum important when planning a passage through shallow water?",
            "If the variation is 22°E and deviation is 2°W, convert a true course of 090° to a compass course.",
            "What's the difference between a 1:25,000 and 1:500,000 scale chart?",
            "Why should you never store magnets near the ship's compass?"
        ],
        summary: `You now understand how position is defined, what information charts contain, and how the magnetic compass works. These fundamentals underpin all navigation - electronic or traditional. Always remember: electronics can fail, but your knowledge of these principles cannot.`
    },
    // Continue with more modules...
    6: {
        introduction: `The International Regulations for Preventing Collisions at Sea (COLREGS) are the "rules of the road" at sea. These regulations are internationally agreed and legally binding. Every mariner must know and apply them to prevent collisions and save lives.

Unlike road traffic, there are no lanes at sea (except in Traffic Separation Schemes). The COLREGS provide a framework for vessels to safely pass each other in any situation.`,
        keyConceptsSummary: [
            "COLREGS apply to all vessels on international waters",
            "Rule 5: Maintain a proper lookout at all times",
            "Vessels have give-way (burdened) and stand-on (privileged) roles",
            "When in doubt, both vessels should take action to avoid collision"
        ],
        detailedContent: [
            {
                title: "The Fundamental Rules",
                content: `The first three rules establish the scope and fundamental requirements that apply to every situation.

**Rule 1 - Application**: These rules apply to all vessels on the high seas and connected waters navigable by seagoing vessels. Nothing in these rules exempts any vessel from the consequences of neglecting proper seamanship.

**Rule 2 - Responsibility**: Every vessel must comply with the rules AND take any action required by the ordinary practice of seamen. If the rules would put vessels in danger, you must depart from them to avoid immediate danger.

**Rule 3 - Definitions**: Defines key terms like "vessel," "power-driven vessel," "sailing vessel," "vessel engaged in fishing," etc. Understanding these definitions is essential for knowing which rules apply.

**Rule 5 - Lookout**: Every vessel shall at all times maintain a proper look-out by sight and hearing as well as by all available means appropriate to the prevailing circumstances, to make a full appraisal of the situation and risk of collision.

This is perhaps the most important rule. Many collisions occur because mariners fail to keep a proper lookout.`,
                keyPoints: [
                    "Rules apply to all vessels on navigable waters",
                    "Good seamanship overrides the rules if necessary for safety",
                    "ALWAYS maintain a proper lookout - by sight, sound, and radar",
                    "Nothing in the rules exempts you from negligence consequences"
                ],
                warnings: [
                    "Most collisions involve a failure of lookout",
                    "Being 'stand-on' doesn't mean being complacent - you may still need to act"
                ]
            },
            {
                title: "Steering and Sailing Rules",
                content: `These rules (13-18) describe which vessel must give way in different encounter situations.

**Rule 13 - Overtaking**: Any vessel overtaking another shall keep out of the way of the vessel being overtaken. An overtaking vessel is one coming from more than 22.5° abaft the beam of the other vessel.

**Rule 14 - Head-on**: When two power-driven vessels are meeting head-on, each shall alter course to starboard so they pass port-to-port.

**Rule 15 - Crossing**: When two power-driven vessels are crossing, the vessel with the other on her starboard side shall give way. The giving-way vessel should, if possible, avoid crossing ahead of the other.

**Rule 16 - Action by Give-Way Vessel**: The give-way vessel shall take early and substantial action to keep well clear.

**Rule 17 - Action by Stand-On Vessel**: The stand-on vessel shall maintain course and speed. However, if the give-way vessel doesn't act, the stand-on vessel may take action to avoid collision. When collision cannot be avoided by give-way alone, the stand-on MUST take action.

**Rule 18 - Responsibilities Between Vessels**: Establishes the hierarchy of who gives way to whom based on maneuverability.`,
                keyPoints: [
                    "Overtaking vessel ALWAYS gives way",
                    "Head-on: both alter to starboard, pass port-to-port",
                    "Crossing: vessel with other on starboard gives way",
                    "Give-way vessel MUST take early and substantial action"
                ],
                examples: [
                    "Vessel A sees Vessel B off her starboard bow crossing from right to left - A is the give-way vessel",
                    "If overtaking another vessel, you are burdened even if you're a sailing vessel"
                ],
                tips: [
                    "When giving way, make your action obvious - small course changes cause confusion",
                    "When in doubt, assume you're the give-way vessel and take early action"
                ]
            },
            {
                title: "Vessel Hierarchy",
                content: `Rule 18 establishes which types of vessels give way to others based on their ability to maneuver:

**Power-driven vessels underway** give way to all others (except overtaking situations).

**Sailing vessels** give way to:
- Vessel not under command
- Vessel restricted in ability to maneuver
- Vessel engaged in fishing

**Vessel engaged in fishing** gives way to:
- Vessel not under command
- Vessel restricted in ability to maneuver

**Vessel not under command (NUC)**: A vessel unable to keep out of the way due to exceptional circumstances (engine failure, steering failure, etc.).

**Vessel restricted in ability to maneuver (RAM)**: A vessel whose work restricts her ability to maneuver (dredging, cable laying, minesweeping, etc.).

**Vessel constrained by draft**: A power-driven vessel severely restricted by her draft in relation to available depth. Gives way to seaplanes only.

**Memory Aid (from most to least burdened)**:
"New Reels Catch Fish, So Purchase Heavier Prawns"
- Not under command
- Restricted in ability to maneuver
- Constrained by draft
- Fishing
- Sailing
- Power-driven
- Hovercraft
- Seaplane`,
                keyPoints: [
                    "Power vessels give way to almost everything",
                    "NUC and RAM vessels have priority over most others",
                    "Fishing vessels have more rights than sailing vessels",
                    "The hierarchy is about ability to maneuver, not size"
                ],
                warnings: [
                    "A large tanker cannot stop or turn quickly - give them space even if you have right of way",
                    "Commercial vessels in shipping channels may have limited room to maneuver"
                ]
            }
        ],
        practiceQuestions: [
            "You're on a sailing vessel and see a fishing vessel with nets out approaching. Who gives way?",
            "Two power vessels are crossing. Vessel A has Vessel B on her port side. Which vessel gives way?",
            "You're overtaking another sailing vessel while under power. Who has right of way?",
            "What should a stand-on vessel do if the give-way vessel isn't taking action?",
            "Name three types of vessels that a sailing vessel must give way to."
        ],
        summary: `COLREGS exist to prevent collisions and save lives. Always maintain a proper lookout, understand your role as give-way or stand-on, and take early, substantial action when required. Remember: being technically "right" won't help if there's a collision. Good seamanship and caution always prevail.`
    }
};

// Add placeholder content for remaining modules
for (let i = 3; i <= 15; i++) {
    if (!studyContent[i]) {
        const module = getModuleById(i);
        if (module) {
            studyContent[i] = {
                introduction: `Welcome to Module ${i}: ${module.title}. This comprehensive study guide will take you through all the essential knowledge required to master ${module.title.toLowerCase()}.

${module.description}`,
                keyConceptsSummary: module.learningObjectives,
                detailedContent: module.sections.map(section => ({
                    title: section.title,
                    content: `This section covers ${section.title.toLowerCase()} in depth. Study the following key topics carefully:

${section.content.map((item, idx) => `**${idx + 1}. ${item}**`).join('\n\n')}`,
                    keyPoints: section.content.slice(0, 5),
                    tips: [
                        `Practice applying ${section.title.toLowerCase()} concepts regularly`,
                        "Review this section before your examination"
                    ]
                })),
                practiceQuestions: [
                    `Explain the importance of ${module.sections[0]?.title.toLowerCase() || 'this topic'} in maritime operations.`,
                    `What are the key considerations when applying ${module.title.toLowerCase()}?`,
                    `Describe a scenario where understanding ${module.title.toLowerCase()} would prevent a dangerous situation.`
                ],
                summary: `You have completed Module ${i}: ${module.title}. Review the key concepts regularly and practice applying them in real-world scenarios. Understanding ${module.title.toLowerCase()} is essential for safe maritime operations.`
            };
        }
    }
}

export default function StudyBook() {
    const params = useParams<{ moduleId?: string }>();
    const moduleId = params.moduleId ? parseInt(params.moduleId) : 1;
    const [currentSection, setCurrentSection] = useState(0);

    const module = getModuleById(moduleId);
    const content = studyContent[moduleId];

    if (!module || !content) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="container py-12 text-center">
                    <h1 className="text-2xl font-bold mb-4">Module Not Found</h1>
                    <Link href="/study">
                        <Button>Back to Study Guide</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const prevModule = moduleId > 1 ? getModuleById(moduleId - 1) : null;
    const nextModule = moduleId < moduleContents.length ? getModuleById(moduleId + 1) : null;

    type ContentItem =
        | { type: 'intro'; title: string }
        | { type: 'content'; title: string; index: number }
        | { type: 'practice'; title: string }
        | { type: 'summary'; title: string };

    const allContent: ContentItem[] = [
        { type: 'intro', title: 'Introduction' },
        ...content.detailedContent.map((c, i) => ({ type: 'content' as const, title: c.title, index: i })),
        { type: 'practice', title: 'Practice Questions' },
        { type: 'summary', title: 'Summary' }
    ];

    const currentItem = allContent[currentSection];
    const contentIndex = currentItem.type === 'content' ? currentItem.index : 0;

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Module Header */}
            <div className="bg-primary/5 border-b border-border py-6">
                <div className="container">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Link href="/study" className="hover:text-accent">Study Guide</Link>
                        <ChevronRight className="w-4 h-4" />
                        <span>Module {moduleId}</span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold mb-2">
                        {module.title}
                    </h1>
                    <div className="flex flex-wrap gap-3">
                        <Badge variant="outline">{module.difficulty}</Badge>
                        <Badge variant="outline">{module.estimatedHours} hours study time</Badge>
                        <Badge variant="outline">{content.detailedContent.length} chapters</Badge>
                    </div>
                </div>
            </div>

            <div className="container py-8">
                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <Card className="p-4 sticky top-24">
                            <h3 className="font-bold mb-4">Contents</h3>
                            <div className="space-y-1">
                                {allContent.map((item, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentSection(index)}
                                        className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${currentSection === index
                                            ? 'bg-accent text-accent-foreground'
                                            : 'hover:bg-muted'
                                            }`}
                                    >
                                        {item.title}
                                    </button>
                                ))}
                            </div>

                            {/* Module Navigation */}
                            <div className="mt-6 pt-4 border-t border-border space-y-2">
                                {prevModule && (
                                    <Link href={`/study/${prevModule.id}`}>
                                        <Button variant="outline" className="w-full justify-start" size="sm">
                                            <ChevronLeft className="mr-2 w-4 h-4" />
                                            <span className="truncate">Prev: {prevModule.title}</span>
                                        </Button>
                                    </Link>
                                )}
                                {nextModule && (
                                    <Link href={`/study/${nextModule.id}`}>
                                        <Button className="w-full justify-start bg-accent hover:bg-accent/90 text-accent-foreground" size="sm">
                                            <span className="truncate">Next: {nextModule.title}</span>
                                            <ChevronRight className="ml-auto w-4 h-4" />
                                        </Button>
                                    </Link>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="mt-4 pt-4 border-t border-border space-y-2">
                                <Link href={`/quiz/${moduleId}`}>
                                    <Button variant="outline" className="w-full" size="sm">
                                        <GraduationCap className="mr-2 w-4 h-4" />
                                        Take Quiz
                                    </Button>
                                </Link>
                                <Link href={`/module/${moduleId}`}>
                                    <Button variant="outline" className="w-full" size="sm">
                                        <BookOpen className="mr-2 w-4 h-4" />
                                        Quick Reference
                                    </Button>
                                </Link>
                            </div>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        <Card className="p-6 md:p-8">
                            {/* Introduction */}
                            {currentItem.type === 'intro' && (
                                <div className="prose dark:prose-invert max-w-none">
                                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                        <BookOpen className="w-6 h-6 text-accent" />
                                        Introduction
                                    </h2>
                                    <div className="whitespace-pre-line text-foreground/90 leading-relaxed mb-8">
                                        {content.introduction}
                                    </div>

                                    <h3 className="text-xl font-bold mb-4">Key Concepts in This Module</h3>
                                    <ul className="space-y-2">
                                        {content.keyConceptsSummary.map((concept, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                                                <span>{concept}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {currentItem.type === 'content' && (
                                <div className="prose dark:prose-invert max-w-none">
                                    <h2 className="text-2xl font-bold mb-6">
                                        {content.detailedContent[contentIndex].title}
                                    </h2>

                                    <div className="whitespace-pre-line text-foreground/90 leading-relaxed mb-8">
                                        {content.detailedContent[contentIndex].content}
                                    </div>

                                    {/* Key Points */}
                                    <div className="bg-accent/10 rounded-lg p-6 mb-6">
                                        <h3 className="font-bold mb-4 flex items-center gap-2">
                                            <Lightbulb className="w-5 h-5 text-accent" />
                                            Key Points to Remember
                                        </h3>
                                        <ul className="space-y-2">
                                            {content.detailedContent[contentIndex].keyPoints.map((point, i) => (
                                                <li key={i} className="flex items-start gap-3">
                                                    <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                                                    <span className="text-sm">{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Examples */}
                                    {content.detailedContent[contentIndex].examples && (
                                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 mb-6">
                                            <h3 className="font-bold mb-4 flex items-center gap-2">
                                                <BookOpen className="w-5 h-5 text-blue-600" />
                                                Examples
                                            </h3>
                                            <ul className="space-y-2">
                                                {content.detailedContent[contentIndex].examples?.map((example, i) => (
                                                    <li key={i} className="text-sm italic">• {example}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Warnings */}
                                    {content.detailedContent[contentIndex].warnings && (
                                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 mb-6">
                                            <h3 className="font-bold mb-4 flex items-center gap-2 text-red-700 dark:text-red-400">
                                                <AlertTriangle className="w-5 h-5" />
                                                Important Warnings
                                            </h3>
                                            <ul className="space-y-2">
                                                {content.detailedContent[contentIndex].warnings?.map((warning, i) => (
                                                    <li key={i} className="text-sm text-red-700 dark:text-red-300">⚠️ {warning}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Tips */}
                                    {content.detailedContent[contentIndex].tips && (
                                        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
                                            <h3 className="font-bold mb-4 flex items-center gap-2 text-green-700 dark:text-green-400">
                                                <Lightbulb className="w-5 h-5" />
                                                Pro Tips
                                            </h3>
                                            <ul className="space-y-2">
                                                {content.detailedContent[contentIndex].tips?.map((tip, i) => (
                                                    <li key={i} className="text-sm text-green-700 dark:text-green-300">💡 {tip}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Practice Questions */}
                            {currentItem.type === 'practice' && (
                                <div className="prose dark:prose-invert max-w-none">
                                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                        <GraduationCap className="w-6 h-6 text-accent" />
                                        Practice Questions
                                    </h2>
                                    <p className="text-muted-foreground mb-6">
                                        Test your understanding with these practice questions. Try to answer them before checking the module content.
                                    </p>
                                    <ol className="space-y-4">
                                        {content.practiceQuestions.map((question, i) => (
                                            <li key={i} className="bg-muted/30 p-4 rounded-lg">
                                                <span className="font-bold text-accent mr-2">{i + 1}.</span>
                                                {question}
                                            </li>
                                        ))}
                                    </ol>

                                    <div className="mt-8">
                                        <Link href={`/quiz/${moduleId}`}>
                                            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                                                Take the Full Quiz <ChevronRight className="ml-2 w-4 h-4" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            )}

                            {/* Summary */}
                            {currentItem.type === 'summary' && (
                                <div className="prose dark:prose-invert max-w-none">
                                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                        <CheckCircle2 className="w-6 h-6 text-accent" />
                                        Module Summary
                                    </h2>
                                    <div className="whitespace-pre-line text-foreground/90 leading-relaxed mb-8">
                                        {content.summary}
                                    </div>

                                    <div className="bg-accent/10 rounded-lg p-6">
                                        <h3 className="font-bold mb-4">Next Steps</h3>
                                        <div className="flex flex-wrap gap-3">
                                            <Link href={`/quiz/${moduleId}`}>
                                                <Button>Take the Quiz</Button>
                                            </Link>
                                            {nextModule && (
                                                <Link href={`/study/${nextModule.id}`}>
                                                    <Button variant="outline">
                                                        Next Module: {nextModule.title}
                                                        <ChevronRight className="ml-2 w-4 h-4" />
                                                    </Button>
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Navigation */}
                            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                                <Button
                                    variant="outline"
                                    onClick={() => setCurrentSection(prev => Math.max(0, prev - 1))}
                                    disabled={currentSection === 0}
                                >
                                    <ChevronLeft className="mr-2 w-4 h-4" /> Previous
                                </Button>
                                <span className="text-sm text-muted-foreground">
                                    {currentSection + 1} of {allContent.length}
                                </span>
                                <Button
                                    onClick={() => setCurrentSection(prev => Math.min(allContent.length - 1, prev + 1))}
                                    disabled={currentSection === allContent.length - 1}
                                    className="bg-accent hover:bg-accent/90 text-accent-foreground"
                                >
                                    Next <ChevronRight className="ml-2 w-4 h-4" />
                                </Button>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
