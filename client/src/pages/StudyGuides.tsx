import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Download,
  FileText,
  BookOpen,
  Clock,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

/**
 * Design Philosophy: Maritime Heritage Modernism
 * - Deep navy and cream palette with brass gold accents
 * - Playfair Display for headings, Lato for body text
 */

interface StudyGuide {
  id: number;
  moduleId: number;
  moduleName: string;
  title: string;
  description: string;
  fileSize: string;
  downloadUrl: string;
  keyTopics: string[];
  estimatedReadTime: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

const studyGuides: StudyGuide[] = [
  {
    id: 1,
    moduleId: 1,
    moduleName: "Nautical Fundamentals",
    title: "Nautical Fundamentals Study Guide",
    description:
      "Complete reference guide covering vessel terminology, measurements, and basic maritime concepts.",
    fileSize: "2.4 MB",
    downloadUrl: "#",
    keyTopics: [
      "Vessel anatomy and terminology",
      "Nautical measurements (knots, nautical miles)",
      "Vessel types and classifications",
      "Maritime safety equipment",
      "Vessel draft and displacement",
    ],
    estimatedReadTime: "45 minutes",
    difficulty: "Beginner",
  },
  {
    id: 2,
    moduleId: 2,
    moduleName: "Navigation and Chart Work",
    title: "Navigation and Chart Work Study Guide",
    description:
      "Comprehensive guide to chart interpretation, position fixing, and navigation in New Zealand waters.",
    fileSize: "4.8 MB",
    downloadUrl: "#",
    keyTopics: [
      "Chart scales and types",
      "Navigation symbols and abbreviations",
      "IALA buoyage system",
      "Bearing fixes and position determination",
      "Tidal diamonds and chart information",
      "Cook Strait and Bay of Islands examples",
    ],
    estimatedReadTime: "90 minutes",
    difficulty: "Intermediate",
  },
  {
    id: 3,
    moduleId: 3,
    moduleName: "Tidal Calculations and Streams",
    title: "Tidal Calculations Study Guide",
    description:
      "Detailed guide to tidal height calculations, Rule of Twelfths, and tidal stream vector calculations.",
    fileSize: "3.6 MB",
    downloadUrl: "#",
    keyTopics: [
      "Tidal cycles and ranges",
      "Rule of Twelfths method",
      "Tidal height calculations",
      "Tidal stream set and rate",
      "Vector diagram method",
      "NZ tidal data tables",
    ],
    estimatedReadTime: "75 minutes",
    difficulty: "Intermediate",
  },
  {
    id: 4,
    moduleId: 4,
    moduleName: "Seamanship and Vessel Handling",
    title: "Seamanship and Vessel Handling Study Guide",
    description:
      "Practical guide to anchoring, maneuvering, and emergency procedures for various vessel types.",
    fileSize: "5.2 MB",
    downloadUrl: "#",
    keyTopics: [
      "Anchoring procedures and scope calculation",
      "Vessel maneuvering in confined spaces",
      "Man overboard recovery procedures",
      "Mooring techniques",
      "Emergency procedures",
      "Bow thruster and steering nozzle operation",
    ],
    estimatedReadTime: "100 minutes",
    difficulty: "Intermediate",
  },
  {
    id: 5,
    moduleId: 5,
    moduleName: "COLREGS and Collision Avoidance",
    title: "COLREGS Study Guide",
    description:
      "Complete reference to International Regulations for Preventing Collisions at Sea with real scenarios.",
    fileSize: "3.9 MB",
    downloadUrl: "#",
    keyTopics: [
      "Crossing situations",
      "Head-on situations",
      "Overtaking situations",
      "Lights and shapes",
      "Restricted visibility procedures",
      "Sound signals",
      "NZ shipping lanes",
    ],
    estimatedReadTime: "85 minutes",
    difficulty: "Intermediate",
  },
  {
    id: 6,
    moduleId: 7,
    moduleName: "Engineering and Engine Systems",
    title: "Marine Diesel Engine Study Guide",
    description:
      "Comprehensive guide to marine diesel engine operation, maintenance, and troubleshooting.",
    fileSize: "4.1 MB",
    downloadUrl: "#",
    keyTopics: [
      "Four-stroke diesel cycle",
      "Engine components and systems",
      "Fuel system operation",
      "Cooling system maintenance",
      "Lubrication system",
      "Daily and weekly maintenance",
      "Engine troubleshooting",
    ],
    estimatedReadTime: "95 minutes",
    difficulty: "Intermediate",
  },
  {
    id: 7,
    moduleId: 9,
    moduleName: "Safety and Emergency Procedures",
    title: "Safety and Emergency Procedures Study Guide",
    description:
      "Critical guide to fire prevention, distress procedures, and emergency communication.",
    fileSize: "3.7 MB",
    downloadUrl: "#",
    keyTopics: [
      "Fire prevention and fighting",
      "Man overboard procedures",
      "Distress communication",
      "VHF radio procedures",
      "Emergency equipment",
      "First aid essentials",
      "Evacuation procedures",
    ],
    estimatedReadTime: "80 minutes",
    difficulty: "Intermediate",
  },
  {
    id: 8,
    moduleId: 12,
    moduleName: "Passage Planning and Decision Making",
    title: "Passage Planning Study Guide",
    description:
      "Advanced guide to comprehensive passage planning with real New Zealand navigation scenarios.",
    fileSize: "6.3 MB",
    downloadUrl: "#",
    keyTopics: [
      "Passage planning methodology",
      "Weather assessment",
      "Tidal planning",
      "Route optimization",
      "Risk assessment",
      "Cook Strait passages",
      "Decision-making frameworks",
    ],
    estimatedReadTime: "120 minutes",
    difficulty: "Advanced",
  },
];

const difficultyColors = {
  Beginner: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Intermediate: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export default function StudyGuides() {
  const handleDownload = (guide: StudyGuide) => {
    // In a real implementation, this would trigger a PDF download
    alert(`Downloading: ${guide.title}\n\nIn the full implementation, this would generate and download a PDF study guide with all content, formulas, diagrams, and reference materials for offline study.`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-12 md:py-16">
        <div className="container">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Downloadable Study Guides</h1>
            <p className="text-lg opacity-90 max-w-2xl">
              Comprehensive PDF study guides for each module. Download and study offline with summaries, key formulas, diagrams, and reference materials.
            </p>
          </div>
        </div>
      </section>

      {/* Study Guides Section */}
      <section className="container py-12 md:py-16">
        <div className="space-y-8">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="all">All Guides</TabsTrigger>
              <TabsTrigger value="beginner">Beginner</TabsTrigger>
              <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {studyGuides.map((guide) => (
                  <StudyGuideCard
                    key={guide.id}
                    guide={guide}
                    onDownload={handleDownload}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="beginner" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {studyGuides
                  .filter((g) => g.difficulty === "Beginner")
                  .map((guide) => (
                    <StudyGuideCard
                      key={guide.id}
                      guide={guide}
                      onDownload={handleDownload}
                    />
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="intermediate" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {studyGuides
                  .filter((g) => g.difficulty === "Intermediate")
                  .map((guide) => (
                    <StudyGuideCard
                      key={guide.id}
                      guide={guide}
                      onDownload={handleDownload}
                    />
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {studyGuides
                  .filter((g) => g.difficulty === "Advanced")
                  .map((guide) => (
                    <StudyGuideCard
                      key={guide.id}
                      guide={guide}
                      onDownload={handleDownload}
                    />
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">What's Included in Each Guide</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Each study guide is professionally formatted and includes comprehensive reference materials
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <FeatureCard
                icon={<BookOpen className="w-6 h-6" />}
                title="Complete Summaries"
                description="Detailed chapter summaries covering all key concepts and learning objectives"
              />
              <FeatureCard
                icon={<CheckCircle2 className="w-6 h-6" />}
                title="Key Formulas"
                description="All important formulas and calculations with worked examples"
              />
              <FeatureCard
                icon={<FileText className="w-6 h-6" />}
                title="Reference Tables"
                description="Quick-reference tables for tidal data, vessel specs, and procedures"
              />
              <FeatureCard
                icon={<Download className="w-6 h-6" />}
                title="Offline Access"
                description="Download and study anywhere without internet connection"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bulk Download */}
      <section className="container py-12 md:py-16">
        <Card className="card-maritime p-8 md:p-12 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Complete Study Package</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Download all study guides at once in a convenient package. Perfect for comprehensive offline study preparation.
          </p>
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
            <Download className="w-5 h-5" />
            Download All Guides (28.5 MB)
          </Button>
        </Card>
      </section>
    </div>
  );
}

function StudyGuideCard({
  guide,
  onDownload,
}: {
  guide: StudyGuide;
  onDownload: (guide: StudyGuide) => void;
}) {
  return (
    <Card className="card-maritime p-6 hover:shadow-lg transition-all flex flex-col">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="p-3 bg-accent/10 rounded-lg text-accent">
          <FileText className="w-6 h-6" />
        </div>
        <Badge className={difficultyColors[guide.difficulty]}>
          {guide.difficulty}
        </Badge>
      </div>

      <h3 className="text-lg font-bold text-foreground mb-2">{guide.title}</h3>
      <p className="text-sm text-muted-foreground mb-4 flex-1">{guide.description}</p>

      {/* Key Topics */}
      <div className="mb-4 space-y-2">
        <p className="text-sm font-medium text-foreground">Key Topics:</p>
        <div className="flex flex-wrap gap-2">
          {guide.keyTopics.slice(0, 3).map((topic, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {topic}
            </Badge>
          ))}
          {guide.keyTopics.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{guide.keyTopics.length - 3} more
            </Badge>
          )}
        </div>
      </div>

      {/* Metadata */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground border-t border-border pt-4 mb-4">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          {guide.estimatedReadTime}
        </div>
        <div className="flex items-center gap-1">
          <FileText className="w-4 h-4" />
          {guide.fileSize}
        </div>
      </div>

      {/* Download Button */}
      <Button
        onClick={() => onDownload(guide)}
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
      >
        <Download className="w-4 h-4" />
        Download PDF
      </Button>
    </Card>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-3">
      <div className="p-3 bg-accent/10 rounded-lg w-fit text-accent">{icon}</div>
      <h3 className="text-lg font-bold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
