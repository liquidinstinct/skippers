import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Play,
  Clock,
  BookOpen,
  Download,
  ChevronRight,
  Compass,
  Zap,
  AlertCircle,
  Waves,
} from "lucide-react";
import { Link } from "wouter";

/**
 * Design Philosophy: Maritime Heritage Modernism
 * - Deep navy and cream palette with brass gold accents
 * - Playfair Display for headings, Lato for body text
 */

interface VideoTutorial {
  id: number;
  title: string;
  description: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  videoUrl: string;
  transcript: string;
  learningPoints: string[];
  moduleId: number;
}

const videoTutorials: VideoTutorial[] = [
  {
    id: 1,
    title: "Chart Interpretation Fundamentals",
    description:
      "Learn how to read nautical charts, interpret symbols, and understand chart scales used in New Zealand waters.",
    duration: "12:45",
    difficulty: "Beginner",
    category: "Navigation",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    transcript: `In this tutorial, we'll explore the fundamentals of chart interpretation. Nautical charts are the foundation of safe navigation. Understanding how to read them is essential for all skippers.

First, let's discuss chart scales. Large-scale charts (1:10,000 to 1:50,000) show detailed information suitable for coastal navigation. Medium-scale charts (1:50,000 to 1:200,000) cover larger coastal areas. Small-scale charts (1:200,000 and smaller) show entire regions.

Next, we'll examine chart symbols. The red cylinder with a light indicates a port hand buoy. The green cone indicates a starboard hand buoy. Black and yellow diamonds are cardinal marks. Red and white stripes indicate safe water marks.

Understanding these symbols allows you to navigate safely and identify hazards before they become problems.`,
    learningPoints: [
      "Identify chart scales and their applications",
      "Interpret navigation symbols and abbreviations",
      "Understand buoyage systems (IALA Region A)",
      "Read depth contours and hazard markings",
      "Use chart symbols for safe passage planning",
    ],
    moduleId: 2,
  },
  {
    id: 2,
    title: "Position Fixing with Bearing Lines",
    description:
      "Master the bearing fix method for accurate position determination using visible landmarks.",
    duration: "15:30",
    difficulty: "Intermediate",
    category: "Navigation",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    transcript: `Position fixing is one of the most important skills for safe navigation. In this tutorial, we'll learn how to determine your vessel's position using bearing lines.

A bearing is the direction from your vessel to a fixed object, measured from north in a clockwise direction. To obtain a bearing fix, take bearings to at least two visible landmarks, preferably three.

First, convert compass bearings to true bearings by accounting for variation and deviation. True bearing equals compass bearing plus variation plus deviation.

Next, plot the bearing lines on your chart. Remember to plot in the opposite direction (reciprocal bearings). The intersection of the bearing lines indicates your position.

Three bearing lines provide a more reliable fix. Ideally, the three lines should intersect at angles of approximately 90 degrees to each other.

Always verify your fix makes sense with your expected position and recent course changes.`,
    learningPoints: [
      "Convert compass bearings to true bearings",
      "Take accurate bearings to landmarks",
      "Plot bearing lines on nautical charts",
      "Identify position from bearing intersections",
      "Verify position accuracy and reliability",
    ],
    moduleId: 2,
  },
  {
    id: 3,
    title: "Tidal Height Calculations Using Rule of Twelfths",
    description:
      "Learn the Rule of Twelfths method for quick and accurate tidal height calculations.",
    duration: "10:20",
    difficulty: "Intermediate",
    category: "Tides",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    transcript: `The Rule of Twelfths is a practical method for estimating water depth at any time between high and low water. This is essential for safe passage planning, especially over shallow areas.

The method works by dividing the tidal range into twelve equal parts. The water level changes by 1/12 of the range in the first hour, 2/12 in the second hour, 3/12 in the third hour, and so on.

Let's work through an example. High water is 1.2 meters at 0900 hours. Low water is 0.2 meters at 1500 hours. The tidal range is 1.0 meter.

At 1100 hours (two hours after high water), the water level drops by 1/12 plus 2/12 of the range, which equals 0.25 meters. The water level is therefore 1.2 minus 0.25 equals 0.95 meters.

This method is quick and requires no calculator. Practice it until you can perform calculations mentally.`,
    learningPoints: [
      "Understand the Rule of Twelfths concept",
      "Calculate tidal height at any time",
      "Determine safe passage over shallow areas",
      "Plan passages considering tidal changes",
      "Perform mental calculations quickly",
    ],
    moduleId: 3,
  },
  {
    id: 4,
    title: "Tidal Stream Vector Calculations",
    description:
      "Master vector diagram method for accounting for tidal streams in passage planning.",
    duration: "18:15",
    difficulty: "Advanced",
    category: "Tides",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    transcript: `Tidal streams are horizontal water movements that significantly affect vessel track. In confined areas like Cook Strait, streams can reach 2.5 knots. Proper calculation is essential for safe navigation.

The vector diagram method combines three vectors: vessel vector (speed and course), tidal stream vector (set and rate), and resultant vector (actual track made good).

Let's work through a Cook Strait example. You want to maintain a true course of 020 degrees. Your vessel's speed through water is 8 knots. The tidal stream is setting at 200 degrees with a rate of 2.0 knots.

First, draw the vessel vector: 8 knots at 020 degrees. Next, draw the tidal stream vector: 2.0 knots at 200 degrees. Complete the parallelogram to find the resultant vector.

The resultant vector shows your actual track made good. To maintain your desired 020-degree track, steer approximately 035 degrees, accounting for the tidal set.

This calculation ensures safe passage despite tidal forces pushing your vessel off course.`,
    learningPoints: [
      "Understand vector diagram method",
      "Draw vessel, stream, and resultant vectors",
      "Calculate course to steer accounting for tidal streams",
      "Verify track made good matches desired course",
      "Apply calculations to Cook Strait and other areas",
    ],
    moduleId: 3,
  },
  {
    id: 5,
    title: "Safe Anchoring Procedures",
    description:
      "Learn proper anchoring techniques including scope calculation and anchor watch procedures.",
    duration: "14:00",
    difficulty: "Intermediate",
    category: "Seamanship",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    transcript: `Proper anchoring is essential for safe vessel operations. In this tutorial, we'll learn the complete anchoring procedure.

First, assess anchorage suitability. Examine the chart for holding ground type (sand, mud, or rock), water depth, shelter from wind and waves, and distance from hazards. Sand and mud provide good holding; rock provides poor holding.

Next, calculate anchor scope. Scope is the ratio of anchor chain length to water depth. For normal conditions, use 5:1 scope. For exposed anchorages or poor holding ground, use 7:1 or 8:1 scope.

Approach the anchorage into the wind or tidal stream, whichever is stronger. Reduce speed gradually and position the vessel where you want to anchor. Lower the anchor while drifting back, paying out chain smoothly.

Once sufficient chain is deployed, secure it and take bearings on fixed objects to verify the anchor is holding. If the anchor begins to drag, restart the engine immediately and move to a safer anchorage.

Maintain an anchor watch throughout your stay. Set a GPS alarm with a 50-meter radius around your anchored position. Monitor wind and weather forecasts continuously.`,
    learningPoints: [
      "Assess anchorage suitability",
      "Calculate proper anchor scope",
      "Execute safe anchoring approach",
      "Deploy anchor correctly",
      "Maintain anchor watch and detect dragging",
    ],
    moduleId: 4,
  },
  {
    id: 6,
    title: "Man Overboard Recovery Procedures",
    description:
      "Critical emergency procedure for recovering a person from the water safely.",
    duration: "16:45",
    difficulty: "Advanced",
    category: "Safety",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    transcript: `Man overboard situations require immediate, coordinated action. Every second counts. In this tutorial, we'll learn the complete recovery procedure.

The first 30 seconds are critical. Shout "Man Overboard" to alert the crew. Throw the life buoy toward the person. Mark the position on GPS. Maintain visual contact with the person. Reduce speed and execute a controlled turn.

Execute the Williamson Turn: turn 180 degrees, then turn back to reverse course. This brings you back along your original track. Approach from downwind or downcurrent to prevent drifting over the person.

Position the vessel to leeward of the person. Deploy the boarding ladder. Have crew ready with a life ring and safety line. Assist the person aboard carefully, supporting their weight.

If recovery is not successful within 15 minutes, broadcast "Pan Pan" on VHF Channel 16. Provide vessel position, description, and number of persons on board. Contact Maritime Rescue Coordination Centre for assistance.

Practice this procedure regularly with your crew so everyone knows their role.`,
    learningPoints: [
      "Immediate response procedures",
      "Execute Williamson Turn correctly",
      "Approach person safely",
      "Deploy boarding ladder",
      "Assist person aboard",
      "Initiate distress procedures if needed",
    ],
    moduleId: 9,
  },
  {
    id: 7,
    title: "COLREGS Collision Avoidance Rules",
    description:
      "Master International Regulations for Preventing Collisions at Sea with real scenarios.",
    duration: "19:30",
    difficulty: "Advanced",
    category: "Rules",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    transcript: `The International Regulations for Preventing Collisions at Sea (COLREGS) establish rules for vessel interactions to prevent collisions. Understanding and applying these rules is essential for safe navigation.

In a crossing situation, one vessel approaches the other from the side. The vessel on the left (port side) of the other vessel is the give-way vessel. The vessel on the right (starboard side) is the stand-on vessel.

The give-way vessel must take action to avoid collision. Alter course to starboard (right) to increase the bearing to the other vessel. Reduce speed if necessary to ensure safe passing distance (minimum 1 nautical mile).

In a head-on situation, two vessels are on collision courses. Both vessels must alter course to starboard (right) to pass safely on opposite sides.

In an overtaking situation, the overtaking vessel must keep clear of the vessel being overtaken. Alter course significantly to pass safely, maintaining a minimum distance of 1 nautical mile.

Always maintain proper lookout and monitor other vessels continuously. If collision risk exists, take early action to avoid it.`,
    learningPoints: [
      "Identify crossing situations",
      "Determine give-way and stand-on vessels",
      "Execute proper course alterations",
      "Apply head-on situation rules",
      "Understand overtaking rules",
      "Maintain safe passing distances",
    ],
    moduleId: 5,
  },
  {
    id: 8,
    title: "Marine Diesel Engine Operation and Maintenance",
    description:
      "Learn operation, maintenance, and troubleshooting of typical marine diesel engines.",
    duration: "22:10",
    difficulty: "Intermediate",
    category: "Engineering",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    transcript: `Marine diesel engines are the heart of most fishing and workboats. Understanding their operation and maintenance is essential for skippers.

The typical marine diesel engine operates on the four-stroke cycle: intake, compression, combustion, and exhaust. Fuel is injected into the cylinder at high pressure, igniting spontaneously from the heat of compression.

Key components include the fuel system (tank, filters, injectors), cooling system (water pump, heat exchanger, thermostat), lubrication system (oil pump, filters, galleries), and starting system (batteries, starter motor).

Daily maintenance includes checking oil level, coolant level, fuel level, and battery condition. Check for any leaks or unusual sounds. Run the engine at operating temperature and listen for abnormalities.

Weekly maintenance includes changing the fuel filter and checking the fuel system for water contamination. Monthly maintenance includes changing the oil and oil filter.

Common problems include fuel contamination (water in fuel), overheating (cooling system failure), and low oil pressure (lubrication failure). Always troubleshoot systematically and never ignore warning signs.`,
    learningPoints: [
      "Understand four-stroke diesel cycle",
      "Identify engine components and systems",
      "Perform daily maintenance checks",
      "Execute proper engine startup procedures",
      "Troubleshoot common engine problems",
      "Maintain engine logbook records",
    ],
    moduleId: 7,
  },
];

const categories = ["All", "Navigation", "Tides", "Seamanship", "Safety", "Rules", "Engineering"];

const difficultyColors = {
  Beginner: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Intermediate: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export default function VideoTutorials() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-12 md:py-16">
        <div className="container">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Video Tutorials</h1>
            <p className="text-lg opacity-90 max-w-2xl">
              Comprehensive video lessons covering all aspects of the SRL curriculum. Each tutorial includes detailed transcripts and learning points.
            </p>
          </div>
        </div>
      </section>

      {/* Tutorials Section */}
      <section className="container py-12 md:py-16">
        <Tabs defaultValue="All" className="w-full">
          <TabsList className="grid w-full grid-cols-4 md:grid-cols-7 mb-8">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {(category === "All"
                  ? videoTutorials
                  : videoTutorials.filter((v) => v.category === category)
                ).map((tutorial) => (
                  <TutorialCard key={tutorial.id} tutorial={tutorial} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* Learning Resources */}
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Learning Resources</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Supplement your video learning with downloadable study guides and reference materials
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <ResourceCard
                icon={<BookOpen className="w-6 h-6" />}
                title="Study Guides"
                description="Comprehensive PDF guides for each module with summaries and key formulas"
              />
              <ResourceCard
                icon={<Download className="w-6 h-6" />}
                title="Video Transcripts"
                description="Full transcripts of all video tutorials for reference and offline study"
              />
              <ResourceCard
                icon={<Compass className="w-6 h-6" />}
                title="Reference Materials"
                description="Links to official Maritime New Zealand publications and COLREGS"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function TutorialCard({ tutorial }: { tutorial: VideoTutorial }) {
  return (
    <Card className="card-maritime overflow-hidden hover:shadow-lg transition-all">
      {/* Video Thumbnail */}
      <div className="relative bg-black aspect-video flex items-center justify-center group cursor-pointer">
        <iframe
          width="100%"
          height="100%"
          src={tutorial.videoUrl}
          title={tutorial.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
          <Play className="w-16 h-16 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-foreground mb-2">{tutorial.title}</h3>
            <p className="text-sm text-muted-foreground">{tutorial.description}</p>
          </div>
          <Badge className={difficultyColors[tutorial.difficulty]}>{tutorial.difficulty}</Badge>
        </div>

        {/* Metadata */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground border-t border-border pt-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {tutorial.duration}
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            {tutorial.learningPoints.length} points
          </div>
        </div>

        {/* Learning Points */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">Learning Points:</p>
          <ul className="text-sm text-muted-foreground space-y-1">
            {tutorial.learningPoints.slice(0, 3).map((point, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>{point}</span>
              </li>
            ))}
            {tutorial.learningPoints.length > 3 && (
              <li className="text-accent font-medium">+{tutorial.learningPoints.length - 3} more</li>
            )}
          </ul>
        </div>

        {/* CTA */}
        <Link href={`/quiz/${tutorial.moduleId}`}>
          <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
            Take Quiz <ChevronRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </Card>
  );
}

function ResourceCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="card-maritime p-6 space-y-4">
      <div className="p-3 bg-accent/10 rounded-lg w-fit text-accent">{icon}</div>
      <div>
        <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Button variant="outline" className="w-full gap-2">
        <Download className="w-4 h-4" />
        Download
      </Button>
    </Card>
  );
}
