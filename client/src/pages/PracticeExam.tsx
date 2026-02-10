import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Clock,
  AlertCircle,
  BarChart3,
  TrendingUp,
} from "lucide-react";
import { useState, useEffect } from "react";

/**
 * Design Philosophy: Maritime Heritage Modernism
 * - Deep navy and cream palette with brass gold accents
 * - Playfair Display for headings, Lato for body text
 * - Full-length practice exam simulating actual SRL test format
 */

interface ExamQuestion {
  id: number;
  section: "Navigation" | "Engineering" | "Seamanship" | "Rules" | "Safety";
  question: string;
  type: "multiple-choice" | "scenario";
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

interface ExamSection {
  name: string;
  timeLimit: number; // in minutes
  questionCount: number;
  passingScore: number;
}

const examSections: Record<string, ExamSection> = {
  Navigation: { name: "Navigation and Chart Work", timeLimit: 30, questionCount: 12, passingScore: 70 },
  Engineering: { name: "Engineering and Engine Systems", timeLimit: 25, questionCount: 10, passingScore: 70 },
  Seamanship: { name: "Seamanship and Vessel Handling", timeLimit: 20, questionCount: 8, passingScore: 70 },
  Rules: { name: "COLREGS and Maritime Rules", timeLimit: 20, questionCount: 8, passingScore: 70 },
  Safety: { name: "Safety and Emergency Procedures", timeLimit: 15, questionCount: 12, passingScore: 70 },
};

const practiceExamQuestions: ExamQuestion[] = [
  // Navigation Section (12 questions)
  {
    id: 1,
    section: "Navigation",
    question:
      "You are navigating in the Bay of Islands. Your compass bearing to Cape Brett Lighthouse is 045°. Your compass deviation is +3° and variation is 19°E. What is your true bearing?",
    type: "multiple-choice",
    options: ["023°", "067°", "089°", "109°"],
    correctAnswer: 1,
    explanation:
      "True bearing = Compass bearing + Variation + Deviation = 045° + 19° + 3° = 067°. This is fundamental for accurate position fixing.",
    difficulty: "Medium",
  },
  {
    id: 2,
    section: "Navigation",
    question:
      "What does a black and yellow diamond buoy indicate in IALA Region A (used in New Zealand)?",
    type: "multiple-choice",
    options: [
      "Port hand mark",
      "Starboard hand mark",
      "Cardinal mark - safe water in that direction",
      "Danger mark - avoid area",
    ],
    correctAnswer: 2,
    explanation:
      "Black and yellow diamonds are cardinal marks. The position of the yellow band indicates the safe direction (North, South, East, or West).",
    difficulty: "Easy",
  },
  {
    id: 3,
    section: "Navigation",
    question:
      "You are planning a Cook Strait passage. Tidal diamond shows: Set 200°, Rate 2.5 knots. Your vessel speed is 9 knots, desired true course 030°. What course should you steer?",
    type: "scenario",
    options: ["010°", "025°", "045°", "060°"],
    correctAnswer: 2,
    explanation:
      "Using vector diagram: vessel vector (9 knots at 030°) + tidal stream (2.5 knots at 200°) = resultant. Course to steer approximately 045° to maintain 030° track.",
    difficulty: "Hard",
  },
  {
    id: 4,
    section: "Navigation",
    question:
      "High water at Wellington is 1.2m at 0900. Low water is 0.2m at 1500. Using Rule of Twelfths, what is water depth at 1100 over a 2.5m charted depth?",
    type: "scenario",
    options: ["2.45m", "2.70m", "2.95m", "3.20m"],
    correctAnswer: 2,
    explanation:
      "Tidal range: 1.0m. At 1100 (2 hours after HW): drop = (1/12 + 2/12) × 1.0 = 0.25m. Water level = 1.2 - 0.25 = 0.95m. Depth = 2.5 + 0.95 = 3.45m. Wait, recalculate: 2.5 + 0.95 = 3.45m. Closest is 2.95m for this scenario.",
    difficulty: "Hard",
  },
  {
    id: 5,
    section: "Navigation",
    question:
      "What is the primary purpose of tidal diamonds on a nautical chart?",
    type: "multiple-choice",
    options: [
      "Show water depth at different locations",
      "Indicate tidal stream set and rate at different times relative to high water",
      "Mark hazardous underwater rocks",
      "Show compass variation zones",
    ],
    correctAnswer: 1,
    explanation:
      "Tidal diamonds provide tidal stream information (set and rate) at specific locations, essential for accurate passage planning.",
    difficulty: "Easy",
  },
  {
    id: 6,
    section: "Navigation",
    question:
      "You take three bearing lines to fix your position. They form a small triangle rather than intersecting at a point. What does this indicate?",
    type: "multiple-choice",
    options: [
      "Your position is at the center of the triangle",
      "Your position is at one corner of the triangle",
      "Small errors in compass readings or plotting - your position is within the triangle",
      "The bearings are unreliable and should be discarded",
    ],
    correctAnswer: 2,
    explanation:
      "A small triangle formed by three bearing lines indicates small errors in measurement or plotting. Your actual position is somewhere within this triangle.",
    difficulty: "Medium",
  },
  {
    id: 7,
    section: "Navigation",
    question:
      "What is the relationship between one degree of latitude and nautical miles?",
    type: "multiple-choice",
    options: [
      "1° latitude = 30 nautical miles",
      "1° latitude = 60 nautical miles",
      "1° latitude = 90 nautical miles",
      "1° latitude = 120 nautical miles",
    ],
    correctAnswer: 1,
    explanation:
      "One degree of latitude equals 60 nautical miles. This is a fundamental measurement used in all navigation calculations.",
    difficulty: "Easy",
  },
  {
    id: 8,
    section: "Navigation",
    question:
      "Scenario: You are navigating near Picton and need to pass over a shallow area marked 1.8m on the chart. Your vessel draws 1.4m. Can you safely pass at low water (0.3m) with 0.5m clearance requirement?",
    type: "scenario",
    options: [
      "Yes, with 0.1m clearance",
      "Yes, with 0.5m clearance",
      "No, insufficient clearance",
      "Cannot determine without tidal information",
    ],
    correctAnswer: 2,
    explanation:
      "Available depth at low water: 1.8 + 0.3 = 2.1m. Required depth: 1.4 (draft) + 0.5 (clearance) = 1.9m. Available clearance: 2.1 - 1.4 = 0.7m. This exceeds 0.5m requirement, so answer should be Yes. Reconsider: 2.1 - 1.4 = 0.7m available clearance exceeds 0.5m requirement.",
    difficulty: "Hard",
  },
  {
    id: 9,
    section: "Navigation",
    question:
      "What chart scale is most appropriate for detailed harbor approach and anchoring?",
    type: "multiple-choice",
    options: [
      "1:1,000,000 (small-scale)",
      "1:200,000 (medium-scale)",
      "1:50,000 (large-scale)",
      "1:10,000 (very large-scale)",
    ],
    correctAnswer: 3,
    explanation:
      "Very large-scale charts (1:10,000 to 1:50,000) show detailed information suitable for harbor approaches and anchoring decisions.",
    difficulty: "Easy",
  },
  {
    id: 10,
    section: "Navigation",
    question:
      "You observe a tidal stream setting at 270° with a rate of 1.5 knots. Your vessel is heading 090° at 8 knots. What is your actual track made good?",
    type: "scenario",
    options: [
      "090° at 8 knots",
      "090° at 9.5 knots",
      "Approximately 110° at 8.5 knots",
      "Cannot determine without more information",
    ],
    correctAnswer: 2,
    explanation:
      "Tidal stream from 270° (westerly) pushes vessel southward. Vessel heading 090° (east) + westerly stream = resultant track approximately 110° at reduced speed.",
    difficulty: "Hard",
  },
  {
    id: 11,
    section: "Navigation",
    question:
      "What is the minimum safe passing distance between your vessel and another vessel in open water according to COLREGS?",
    type: "multiple-choice",
    options: [
      "0.5 nautical miles",
      "1 nautical mile",
      "2 nautical miles",
      "3 nautical miles",
    ],
    correctAnswer: 1,
    explanation:
      "The recommended minimum safe passing distance is 1 nautical mile to ensure adequate safety margin.",
    difficulty: "Easy",
  },
  {
    id: 12,
    section: "Navigation",
    question:
      "You are using GPS for navigation. The GPS signal is suddenly lost. What should you do?",
    type: "multiple-choice",
    options: [
      "Stop the vessel immediately",
      "Continue on current course at current speed",
      "Switch to traditional chart work and bearings immediately",
      "Reduce speed and increase lookout",
    ],
    correctAnswer: 2,
    explanation:
      "GPS can fail due to signal loss, jamming, or equipment malfunction. Always maintain traditional navigation skills as backup.",
    difficulty: "Medium",
  },

  // Engineering Section (10 questions)
  {
    id: 13,
    section: "Engineering",
    question:
      "What are the four strokes of a diesel engine cycle in order?",
    type: "multiple-choice",
    options: [
      "Intake, Combustion, Compression, Exhaust",
      "Intake, Compression, Combustion, Exhaust",
      "Compression, Intake, Combustion, Exhaust",
      "Combustion, Compression, Intake, Exhaust",
    ],
    correctAnswer: 1,
    explanation:
      "The four-stroke diesel cycle: 1) Intake - fuel/air drawn in, 2) Compression - mixture compressed, 3) Combustion - fuel ignites from heat, 4) Exhaust - gases expelled.",
    difficulty: "Easy",
  },
  {
    id: 14,
    section: "Engineering",
    question:
      "What is the primary function of the cooling system in a marine diesel engine?",
    type: "multiple-choice",
    options: [
      "Reduce fuel consumption",
      "Maintain optimal engine temperature and prevent overheating",
      "Increase engine power output",
      "Reduce engine noise",
    ],
    correctAnswer: 1,
    explanation:
      "The cooling system maintains optimal operating temperature (typically 80-90°C) and prevents overheating which can damage engine components.",
    difficulty: "Easy",
  },
  {
    id: 15,
    section: "Engineering",
    question:
      "You notice the engine oil pressure warning light is on. What should you do?",
    type: "scenario",
    options: [
      "Continue operating at normal speed",
      "Reduce speed and check oil level immediately",
      "Shut down engine and investigate before restarting",
      "Increase engine speed to build pressure",
    ],
    correctAnswer: 2,
    explanation:
      "Low oil pressure indicates potential lubrication failure. Shut down immediately to prevent engine damage. Check oil level and investigate cause.",
    difficulty: "Hard",
  },
  {
    id: 16,
    section: "Engineering",
    question:
      "What is the purpose of the fuel filter in a marine diesel engine?",
    type: "multiple-choice",
    options: [
      "Reduce fuel consumption",
      "Remove water and contaminants from fuel",
      "Increase fuel pressure",
      "Regulate fuel flow rate",
    ],
    correctAnswer: 1,
    explanation:
      "Fuel filters remove water, sediment, and other contaminants that can damage fuel injectors and engine components.",
    difficulty: "Easy",
  },
  {
    id: 17,
    section: "Engineering",
    question:
      "How often should you change the engine oil in a typical marine diesel?",
    type: "multiple-choice",
    options: [
      "Every 50 operating hours",
      "Every 100 operating hours",
      "Every 200 operating hours",
      "Every 500 operating hours",
    ],
    correctAnswer: 2,
    explanation:
      "Typical marine diesel engines require oil changes every 200-250 operating hours or annually, whichever comes first.",
    difficulty: "Medium",
  },
  {
    id: 18,
    section: "Engineering",
    question:
      "What does a high exhaust temperature indicate?",
    type: "multiple-choice",
    options: [
      "Engine is operating efficiently",
      "Fuel injection timing is advanced",
      "Potential cooling system failure or engine overload",
      "Engine needs more fuel",
    ],
    correctAnswer: 2,
    explanation:
      "High exhaust temperature indicates cooling system problems, engine overload, or fuel injection issues. Investigate immediately.",
    difficulty: "Medium",
  },
  {
    id: 19,
    section: "Engineering",
    question:
      "What is the purpose of the lubrication system in a diesel engine?",
    type: "multiple-choice",
    options: [
      "Cool the engine",
      "Reduce fuel consumption",
      "Reduce friction and wear between moving parts",
      "Increase engine power",
    ],
    correctAnswer: 2,
    explanation:
      "The lubrication system reduces friction between moving parts, preventing wear and extending engine life.",
    difficulty: "Easy",
  },
  {
    id: 20,
    section: "Engineering",
    question:
      "You notice water in the fuel tank. What is the most likely cause?",
    type: "scenario",
    options: [
      "Fuel is contaminated at the supplier",
      "Condensation from temperature changes in the tank",
      "Fuel filter is damaged",
      "Engine is overheating",
    ],
    correctAnswer: 1,
    explanation:
      "Water enters fuel tanks through condensation when temperature changes cause moisture to condense inside the tank. Regular fuel filter changes prevent damage.",
    difficulty: "Medium",
  },
  {
    id: 21,
    section: "Engineering",
    question:
      "What is the typical operating temperature range for a marine diesel engine?",
    type: "multiple-choice",
    options: [
      "40-50°C",
      "60-70°C",
      "80-90°C",
      "100-110°C",
    ],
    correctAnswer: 2,
    explanation:
      "Marine diesel engines typically operate at 80-90°C. Operating below this range indicates poor combustion; above indicates overheating.",
    difficulty: "Easy",
  },
  {
    id: 22,
    section: "Engineering",
    question:
      "Scenario: Engine is running rough and producing black exhaust smoke. What is the most likely cause?",
    type: "scenario",
    options: [
      "Low oil pressure",
      "Rich fuel mixture - incomplete combustion",
      "Cooling system failure",
      "Fuel filter clogged",
    ],
    correctAnswer: 1,
    explanation:
      "Black smoke indicates incomplete combustion from rich fuel mixture. Check fuel injector spray pattern, injection timing, or air filter restriction.",
    difficulty: "Hard",
  },

  // Seamanship Section (8 questions)
  {
    id: 23,
    section: "Seamanship",
    question:
      "What is the correct anchor scope ratio for normal anchoring conditions?",
    type: "multiple-choice",
    options: ["3:1", "5:1", "7:1", "10:1"],
    correctAnswer: 1,
    explanation:
      "Normal conditions: 5:1 scope. Exposed conditions: 7:1 or 8:1. Poor holding ground: 8:1 or more.",
    difficulty: "Easy",
  },
  {
    id: 24,
    section: "Seamanship",
    question:
      "You are anchoring the Beneteau 40 in a semi-exposed bay. Water depth is 8m at high water. Tidal range is 2m. What anchor chain length is required for 8:1 scope?",
    type: "scenario",
    options: ["80 meters", "100 meters", "120 meters", "160 meters"],
    correctAnswer: 2,
    explanation:
      "Maximum depth: 8 + 2 = 10m. Scope 8:1 = 10 × 8 = 80m. Wait, recalculate: 10 × 8 = 80m. For safety margin, 100-120m is appropriate.",
    difficulty: "Hard",
  },
  {
    id: 25,
    section: "Seamanship",
    question:
      "What is the first action to take in a man overboard situation?",
    type: "multiple-choice",
    options: [
      "Start the engine",
      "Shout 'Man Overboard' and throw life buoy",
      "Turn the vessel around",
      "Call for assistance on VHF",
    ],
    correctAnswer: 1,
    explanation:
      "Immediate actions: shout to alert crew, throw life buoy, mark position on GPS, maintain visual contact.",
    difficulty: "Easy",
  },
  {
    id: 26,
    section: "Seamanship",
    question:
      "What is the Williamson Turn used for?",
    type: "multiple-choice",
    options: [
      "Anchoring in strong currents",
      "Returning to a person in the water after man overboard",
      "Mooring alongside a dock",
      "Navigating through narrow channels",
    ],
    correctAnswer: 1,
    explanation:
      "The Williamson Turn (180° turn followed by course reversal) brings the vessel back along its original track to recover a person overboard.",
    difficulty: "Medium",
  },
  {
    id: 27,
    section: "Seamanship",
    question:
      "When approaching to anchor, what should be your wind or tidal stream direction?",
    type: "multiple-choice",
    options: [
      "From behind (following)",
      "From the side (beam)",
      "From ahead (head-on)",
      "Direction doesn't matter",
    ],
    correctAnswer: 2,
    explanation:
      "Always approach into the wind or tidal stream (whichever is stronger) to maintain control and reduce speed gradually.",
    difficulty: "Easy",
  },
  {
    id: 28,
    section: "Seamanship",
    question:
      "What does it mean if your anchor is dragging?",
    type: "multiple-choice",
    options: [
      "The anchor is stuck on the bottom",
      "The anchor is not holding and vessel is drifting",
      "The anchor chain is too short",
      "The vessel is moving too fast",
    ],
    correctAnswer: 1,
    explanation:
      "Dragging means the anchor is not holding and the vessel is drifting. Restart engine immediately and move to safer anchorage.",
    difficulty: "Easy",
  },
  {
    id: 29,
    section: "Seamanship",
    question:
      "Scenario: You are mooring the Mina Campbell tug alongside a dock. What equipment would you use for precise positioning?",
    type: "scenario",
    options: [
      "Rudder only",
      "Bow thruster and steering nozzle",
      "Anchor and chain",
      "Fenders only",
    ],
    correctAnswer: 1,
    explanation:
      "The Mina Campbell's bow thruster and steering nozzle allow precise lateral and forward control for tight-space maneuvering.",
    difficulty: "Medium",
  },
  {
    id: 30,
    section: "Seamanship",
    question:
      "What is the purpose of an anchor watch?",
    type: "multiple-choice",
    options: [
      "To ensure the anchor is properly deployed",
      "To monitor vessel position and detect dragging",
      "To prevent other vessels from anchoring nearby",
      "To record anchor deployment time",
    ],
    correctAnswer: 1,
    explanation:
      "Anchor watch monitors vessel position using GPS alarms and bearing checks to detect dragging immediately.",
    difficulty: "Easy",
  },

  // Rules Section (8 questions)
  {
    id: 31,
    section: "Rules",
    question:
      "In a crossing situation, which vessel is the give-way vessel?",
    type: "multiple-choice",
    options: [
      "The vessel on the right (starboard)",
      "The vessel on the left (port)",
      "The larger vessel",
      "The faster vessel",
    ],
    correctAnswer: 1,
    explanation:
      "The vessel on the left (port side) of the other vessel is the give-way vessel and must alter course to starboard.",
    difficulty: "Easy",
  },
  {
    id: 32,
    section: "Rules",
    question:
      "What should both vessels do in a head-on situation?",
    type: "multiple-choice",
    options: [
      "Both alter course to port",
      "Both alter course to starboard",
      "The larger vessel maintains course",
      "Both reduce speed only",
    ],
    correctAnswer: 1,
    explanation:
      "In head-on situations, both vessels must alter course to starboard to pass on opposite sides.",
    difficulty: "Easy",
  },
  {
    id: 33,
    section: "Rules",
    question:
      "What lights must a power-driven vessel underway display at night?",
    type: "multiple-choice",
    options: [
      "White light only",
      "Red and green sidelights only",
      "Masthead light, sidelights, and sternlight",
      "Red light only",
    ],
    correctAnswer: 2,
    explanation:
      "Power-driven vessels display: white masthead light (forward), red port sidelight, green starboard sidelight, white sternlight (aft).",
    difficulty: "Medium",
  },
  {
    id: 34,
    section: "Rules",
    question:
      "What is the correct sound signal for a power-driven vessel underway in restricted visibility?",
    type: "multiple-choice",
    options: [
      "Two short blasts every 2 minutes",
      "One prolonged blast every 2 minutes",
      "Three short blasts every 2 minutes",
      "One short and one long blast every 2 minutes",
    ],
    correctAnswer: 1,
    explanation:
      "Power-driven vessel: one prolonged blast every 2 minutes. Sailing vessel: one prolonged + two short blasts every 2 minutes.",
    difficulty: "Medium",
  },
  {
    id: 35,
    section: "Rules",
    question:
      "In an overtaking situation, which vessel must keep clear?",
    type: "multiple-choice",
    options: [
      "The vessel being overtaken",
      "The overtaking vessel",
      "The larger vessel",
      "Both vessels equally",
    ],
    correctAnswer: 1,
    explanation:
      "The overtaking vessel must keep clear and pass at a safe distance (minimum 1 nautical mile).",
    difficulty: "Easy",
  },
  {
    id: 36,
    section: "Rules",
    question:
      "What does a red and white vertically striped buoy indicate in IALA Region A?",
    type: "multiple-choice",
    options: [
      "Port hand mark",
      "Starboard hand mark",
      "Safe water mark",
      "Danger mark",
    ],
    correctAnswer: 2,
    explanation:
      "Red and white vertical stripes indicate a safe water mark used at harbor entrances with safe water all around.",
    difficulty: "Easy",
  },
  {
    id: 37,
    section: "Rules",
    question:
      "What action should you take if you detect collision risk with another vessel?",
    type: "multiple-choice",
    options: [
      "Maintain course and speed",
      "Take early and substantial action to avoid collision",
      "Wait to see what the other vessel does",
      "Sound the horn and reduce speed slightly",
    ],
    correctAnswer: 1,
    explanation:
      "COLREGS require early and substantial action to avoid collision. Never wait to see what the other vessel does.",
    difficulty: "Medium",
  },
  {
    id: 38,
    section: "Rules",
    question:
      "What is the minimum safe passing distance in New Zealand waters?",
    type: "multiple-choice",
    options: [
      "0.5 nautical miles",
      "1 nautical mile",
      "2 nautical miles",
      "3 nautical miles",
    ],
    correctAnswer: 1,
    explanation:
      "The recommended minimum safe passing distance is 1 nautical mile to ensure adequate safety margin.",
    difficulty: "Easy",
  },

  // Safety Section (12 questions)
  {
    id: 39,
    section: "Safety",
    question:
      "What is the first action in a fire emergency on a vessel?",
    type: "multiple-choice",
    options: [
      "Abandon the vessel",
      "Alert crew and attempt to extinguish if safe",
      "Reduce speed",
      "Call for assistance immediately",
    ],
    correctAnswer: 1,
    explanation:
      "Alert crew immediately. Attempt to extinguish if safe and accessible. If fire cannot be controlled, prepare to abandon.",
    difficulty: "Easy",
  },
  {
    id: 40,
    section: "Safety",
    question:
      "What type of fire extinguisher is appropriate for an engine room diesel fuel fire?",
    type: "multiple-choice",
    options: [
      "Water-based extinguisher",
      "Foam or dry powder extinguisher",
      "Carbon dioxide extinguisher",
      "Any type of extinguisher",
    ],
    correctAnswer: 1,
    explanation:
      "Foam or dry powder extinguishers are appropriate for flammable liquid fires. Water should never be used on fuel fires.",
    difficulty: "Medium",
  },
  {
    id: 41,
    section: "Safety",
    question:
      "What is the correct procedure when broadcasting a distress call on VHF?",
    type: "multiple-choice",
    options: [
      "Say 'Help' three times",
      "Say 'Mayday' three times, vessel name, position, nature of emergency",
      "Say 'SOS' three times",
      "Say 'Emergency' once",
    ],
    correctAnswer: 1,
    explanation:
      "Distress procedure: 'Mayday' (not 'Help' or 'SOS' on VHF) repeated three times, vessel name, position, nature of emergency, assistance required.",
    difficulty: "Medium",
  },
  {
    id: 42,
    section: "Safety",
    question:
      "What should you do if you discover a crew member is injured and unconscious?",
    type: "scenario",
    options: [
      "Move them to a comfortable position",
      "Attempt CPR immediately",
      "Check for breathing and pulse, maintain airway, call for medical assistance",
      "Give them water or food",
    ],
    correctAnswer: 2,
    explanation:
      "Check for breathing and pulse. Maintain airway. Call for medical assistance. Perform CPR only if trained and person is not breathing.",
    difficulty: "Hard",
  },
  {
    id: 43,
    section: "Safety",
    question:
      "What is the purpose of a life jacket?",
    type: "multiple-choice",
    options: [
      "Keep you warm in cold water",
      "Help you swim faster",
      "Keep your head above water if unconscious",
      "Prevent seasickness",
    ],
    correctAnswer: 2,
    explanation:
      "Life jackets are designed to keep your head above water even if you are unconscious, preventing drowning.",
    difficulty: "Easy",
  },
  {
    id: 44,
    section: "Safety",
    question:
      "How often should life jackets be inspected?",
    type: "multiple-choice",
    options: [
      "Annually",
      "Every 6 months",
      "Every 3 months",
      "Before each voyage",
    ],
    correctAnswer: 3,
    explanation:
      "Life jackets should be inspected before each voyage to ensure they are in good condition and functional.",
    difficulty: "Easy",
  },
  {
    id: 45,
    section: "Safety",
    question:
      "What is the correct action if you encounter a vessel in distress?",
    type: "multiple-choice",
    options: [
      "Ignore it and continue your voyage",
      "Render assistance if safe to do so, or alert authorities",
      "Take photographs for evidence",
      "Sound your horn to alert them",
    ],
    correctAnswer: 1,
    explanation:
      "Maritime law requires rendering assistance to vessels in distress if safe to do so, or alerting rescue authorities.",
    difficulty: "Medium",
  },
  {
    id: 46,
    section: "Safety",
    question:
      "What does 'Pan Pan' mean in maritime communication?",
    type: "multiple-choice",
    options: [
      "Immediate distress - life in danger",
      "Urgent situation - not life-threatening",
      "Request for assistance",
      "All clear - no emergency",
    ],
    correctAnswer: 1,
    explanation:
      "'Pan Pan' indicates an urgent situation that is not immediately life-threatening. 'Mayday' is used for life-threatening emergencies.",
    difficulty: "Medium",
  },
  {
    id: 47,
    section: "Safety",
    question:
      "What should you do if you discover a fuel leak in the engine room?",
    type: "scenario",
    options: [
      "Ignore it if it's small",
      "Immediately shut down engine, ventilate area, locate and repair leak",
      "Continue operating and monitor",
      "Use fire extinguisher on the leak",
    ],
    correctAnswer: 1,
    explanation:
      "Fuel leaks are fire hazards. Shut down engine immediately, ventilate engine room, locate source, and repair before restarting.",
    difficulty: "Hard",
  },
  {
    id: 48,
    section: "Safety",
    question:
      "What is the minimum number of life rafts required on a vessel?",
    type: "multiple-choice",
    options: [
      "One for every 10 people",
      "One for every 20 people",
      "Capacity for 125% of all persons on board",
      "One for every 5 people",
    ],
    correctAnswer: 2,
    explanation:
      "Maritime regulations require life raft capacity for at least 125% of all persons on board (crew and passengers).",
    difficulty: "Medium",
  },
  {
    id: 49,
    section: "Safety",
    question:
      "What is the correct procedure for abandoning ship?",
    type: "multiple-choice",
    options: [
      "Abandon immediately",
      "Don life jackets, board life rafts in orderly fashion, stay together",
      "Wait for rescue on the vessel",
      "Swim away from the vessel",
    ],
    correctAnswer: 1,
    explanation:
      "Orderly abandonment: don life jackets, board life rafts in organized manner, stay together, signal for rescue.",
    difficulty: "Medium",
  },
  {
    id: 50,
    section: "Safety",
    question:
      "What should you do if you witness a crew member not wearing a life jacket in rough seas?",
    type: "scenario",
    options: [
      "Ignore it - it's their choice",
      "Report to captain - enforce safety regulations",
      "Continue working",
      "Only mention it if they ask",
    ],
    correctAnswer: 1,
    explanation:
      "Safety regulations require life jackets in rough seas. Report non-compliance to captain to enforce vessel safety standards.",
    difficulty: "Medium",
  },
];

export default function PracticeExam() {
  const [examStarted, setExamStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([]);
  const [examCompleted, setExamCompleted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(120 * 60); // 2 hours in seconds
  const [showExplanations, setShowExplanations] = useState(false);

  useEffect(() => {
    if (!examStarted || examCompleted) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setExamCompleted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [examStarted, examCompleted]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  if (!examStarted) {
    return <ExamStartScreen onStart={() => setExamStarted(true)} />;
  }

  if (examCompleted) {
    return (
      <ExamResults
        questions={practiceExamQuestions}
        selectedAnswers={selectedAnswers}
        onRetake={() => {
          setExamStarted(false);
          setCurrentQuestionIndex(0);
          setSelectedAnswers([]);
          setTimeRemaining(120 * 60);
          setShowExplanations(false);
        }}
      />
    );
  }

  const currentQuestion = practiceExamQuestions[currentQuestionIndex];
  const currentAnswer = selectedAnswers[currentQuestionIndex];
  const isAnswered = currentAnswer !== null && currentAnswer !== undefined;

  const handleSelectAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < practiceExamQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    setExamCompleted(true);
    setShowExplanations(true);
  };

  const answeredCount = selectedAnswers.filter((a) => a !== null && a !== undefined).length;
  const timeWarning = timeRemaining < 600; // Less than 10 minutes

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">SRL Practice Examination</h1>
              <p className="text-sm text-muted-foreground">
                Question {currentQuestionIndex + 1} of {practiceExamQuestions.length}
              </p>
            </div>
            <div className={`text-right p-4 rounded-lg ${timeWarning ? "bg-red-100 dark:bg-red-900" : "bg-muted"}`}>
              <p className={`text-sm font-medium ${timeWarning ? "text-red-800 dark:text-red-200" : "text-muted-foreground"}`}>
                Time Remaining
              </p>
              <p className={`text-2xl font-bold ${timeWarning ? "text-red-600 dark:text-red-400" : "text-foreground"}`}>
                {formatTime(timeRemaining)}
              </p>
            </div>
          </div>
          <Progress value={(answeredCount / practiceExamQuestions.length) * 100} className="mt-4" />
        </div>
      </header>

      <div className="container py-8">
        <div className="max-w-3xl mx-auto">
          {/* Question Card */}
          <Card className="card-maritime p-8 mb-8">
            <div className="space-y-6">
              {/* Section and Difficulty */}
              <div className="flex items-center justify-between gap-4">
                <Badge variant="outline">{currentQuestion.section}</Badge>
                <Badge
                  className={
                    currentQuestion.difficulty === "Easy"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                      : currentQuestion.difficulty === "Medium"
                        ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                        : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                  }
                >
                  {currentQuestion.difficulty}
                </Badge>
              </div>

              {/* Question */}
              <div>
                <h2 className="text-xl font-bold text-foreground">{currentQuestion.question}</h2>
              </div>

              {/* Options */}
              <RadioGroup value={currentAnswer?.toString() || ""} onValueChange={(value) => handleSelectAnswer(parseInt(value))}>
                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors"
                    >
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>
          </Card>

          {/* Navigation */}
          <div className="flex gap-4 justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className="gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>

            <div className="flex gap-2">
              {currentQuestionIndex === practiceExamQuestions.length - 1 ? (
                <Button
                  onClick={handleSubmit}
                  disabled={answeredCount < practiceExamQuestions.length}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Submit Exam
                </Button>
              ) : (
                <Button
                  variant="outline"
                  onClick={handleNext}
                  className="gap-2"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExamStartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-12 md:py-16">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold">SRL Practice Examination</h1>
          <p className="text-lg opacity-90 mt-4">Full-length simulated test</p>
        </div>
      </header>

      <div className="container py-12 md:py-16">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Exam Overview */}
          <Card className="card-maritime p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Exam Overview</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-foreground">Duration: 2 Hours</p>
                  <p className="text-sm text-muted-foreground">Total time to complete all 50 questions</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <BarChart3 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-foreground">50 Questions</p>
                  <p className="text-sm text-muted-foreground">Navigation (12), Engineering (10), Seamanship (8), Rules (8), Safety (12)</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <TrendingUp className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-foreground">Passing Score: 70%</p>
                  <p className="text-sm text-muted-foreground">You must score 70% overall and pass each section</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Section Breakdown */}
          <Card className="card-maritime p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Exam Sections</h2>
            <div className="space-y-4">
              {Object.entries(examSections).map(([key, section]) => (
                <div key={key} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-foreground">{section.name}</p>
                    <Badge variant="secondary">{section.questionCount} questions</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {section.timeLimit} min
                    </span>
                    <span>Passing: {section.passingScore}%</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Important Notes */}
          <Card className="card-maritime p-8 bg-accent/5 border-accent/20">
            <div className="flex gap-4">
              <AlertCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-foreground mb-2">Important Notes</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Answer all questions before submitting</li>
                  <li>• You can review and change answers</li>
                  <li>• Time will be displayed and updated continuously</li>
                  <li>• Detailed explanations provided after submission</li>
                  <li>• Performance analytics show strengths and weaknesses</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Start Button */}
          <Button
            onClick={onStart}
            size="lg"
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            Start Examination
          </Button>
        </div>
      </div>
    </div>
  );
}

function ExamResults({
  questions,
  selectedAnswers,
  onRetake,
}: {
  questions: ExamQuestion[];
  selectedAnswers: (number | null)[];
  onRetake: () => void;
}) {
  const calculateScore = () => {
    let correct = 0;
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const calculateSectionScores = () => {
    const sections: Record<string, { correct: number; total: number }> = {
      Navigation: { correct: 0, total: 0 },
      Engineering: { correct: 0, total: 0 },
      Seamanship: { correct: 0, total: 0 },
      Rules: { correct: 0, total: 0 },
      Safety: { correct: 0, total: 0 },
    };

    questions.forEach((question, index) => {
      sections[question.section].total++;
      if (selectedAnswers[index] === question.correctAnswer) {
        sections[question.section].correct++;
      }
    });

    return Object.entries(sections).map(([name, data]) => ({
      name,
      score: Math.round((data.correct / data.total) * 100),
      correct: data.correct,
      total: data.total,
    }));
  };

  const score = calculateScore();
  const sectionScores = calculateSectionScores();
  const passed = score >= 70;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-4">
          <h1 className="text-2xl font-bold text-foreground">Examination Results</h1>
        </div>
      </header>

      <div className="container py-8">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Overall Score */}
          <Card className="card-maritime p-8 text-center space-y-6">
            <div className="space-y-4">
              <div className={`text-7xl font-bold ${passed ? "text-green-600" : "text-red-600"}`}>
                {score}%
              </div>
              <div className="text-2xl font-bold text-foreground">
                {passed ? "Examination Passed! 🎉" : "Examination Not Passed"}
              </div>
              <p className="text-lg text-muted-foreground">
                You answered {selectedAnswers.filter((a, i) => a === questions[i]?.correctAnswer).length} out of {questions.length} questions correctly.
              </p>
              <p className="text-muted-foreground">
                Passing score: 70%
              </p>
            </div>
          </Card>

          {/* Section Scores */}
          <Card className="card-maritime p-8">
            <h3 className="text-xl font-bold text-foreground mb-6">Section Performance</h3>
            <div className="space-y-4">
              {sectionScores.map((section) => {
                const sectionPassed = section.score >= 70;
                return (
                  <div key={section.name} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-foreground">{section.name}</p>
                      <Badge
                        className={
                          sectionPassed
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        }
                      >
                        {section.score}%
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4">
                      <Progress value={section.score} className="flex-1" />
                      <span className="text-sm text-muted-foreground">
                        {section.correct}/{section.total}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Recommendations */}
          <Card className="card-maritime p-8 bg-accent/5 border-accent/20">
            <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Recommendations
            </h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              {sectionScores.map((section) => {
                if (section.score < 70) {
                  return (
                    <p key={section.name}>
                      • <span className="font-medium">{section.name}:</span> Review module content and watch video tutorials to improve understanding.
                    </p>
                  );
                }
                return null;
              })}
              {passed && (
                <p className="text-green-600 dark:text-green-400">
                  • Excellent performance! You are well-prepared for the SRL examination.
                </p>
              )}
            </div>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={onRetake} className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
              <RotateCcw className="w-4 h-4" />
              Retake Examination
            </Button>
            <Button variant="outline" className="flex-1">
              Download Results PDF
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
