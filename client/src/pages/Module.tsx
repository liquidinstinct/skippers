import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, ChevronRight, BookOpen, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useRoute } from "wouter";

/**
 * Design Philosophy: Maritime Heritage Modernism
 * - Deep navy and cream palette with brass gold accents
 * - Playfair Display for headings, Lato for body text
 * - Subtle nautical elements and generous whitespace
 */

interface Section {
  id: number;
  title: string;
  content: string;
  subsections: string[];
  completed: boolean;
}

interface ModuleData {
  id: number;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedHours: number;
  sections: Section[];
  learningObjectives: string[];
  resources: string[];
}

const moduleData: Record<number, ModuleData> = {
  1: {
    id: 1,
    title: "Nautical Fundamentals",
    description: "Master basic nautical terminology, boat anatomy, and maritime measurements essential for all skippers.",
    difficulty: "Beginner",
    estimatedHours: 3,
    learningObjectives: [
      "Understand basic nautical terminology and boat anatomy",
      "Master fundamental maritime concepts and measurements",
      "Apply nautical mathematics to navigation problems",
    ],
    sections: [
      {
        id: 1,
        title: "Parts of a Boat and Hull",
        content: "Learn the fundamental components of a vessel including hull types, bow and stern, port and starboard, keel, rudder, and deck structures.",
        subsections: [
          "Hull types and characteristics",
          "Bow, stern, port, starboard terminology",
          "Keel and rudder functions",
          "Deck structures and superstructure",
          "Rigging systems for sailing vessels",
        ],
        completed: false,
      },
      {
        id: 2,
        title: "General Nautical Terminology",
        content: "Master the language of the sea with essential nautical terms used in navigation and seamanship.",
        subsections: [
          "Fore and aft terminology",
          "Windward and leeward concepts",
          "Tacking and gybing maneuvers",
          "Points of sail and sailing angles",
          "Mooring and anchoring terminology",
        ],
        completed: false,
      },
      {
        id: 3,
        title: "Measurements and Units",
        content: "Understand the unique measurement systems used in maritime navigation and operations.",
        subsections: [
          "Nautical mile definition and conversion",
          "Knots as speed measurement",
          "Fathoms and depth measurements",
          "Bearings and compass directions",
          "Chart scale and distance calculations",
        ],
        completed: false,
      },
    ],
    resources: [
      "RYA Navigation Handbook - Chapter 1",
      "International Maritime Organization (IMO) Publications",
      "Nautical Almanac",
    ],
  },
};

export default function Module() {
  const [match, params] = useRoute("/module/:id");
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [completedSections, setCompletedSections] = useState<number[]>([]);

  if (!match) {
    return <div>Module not found</div>;
  }

  const moduleId = parseInt(params?.id || "1");
  const module = moduleData[moduleId];

  if (!module) {
    return <div>Module not found</div>;
  }

  const currentSection = module.sections[currentSectionIndex];
  const progress = (completedSections.length / module.sections.length) * 100;

  const handleSectionComplete = () => {
    if (!completedSections.includes(currentSection.id)) {
      setCompletedSections([...completedSections, currentSection.id]);
    }
  };

  const handleNextSection = () => {
    if (currentSectionIndex < module.sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1);
    }
  };

  const handlePreviousSection = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1);
    }
  };

  const difficultyColors = {
    Beginner: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    Intermediate: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    Advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="gap-2">
              <ChevronLeft className="w-4 h-4" />
              Back to Modules
            </Button>
          </div>
          <div className="text-right">
            <h1 className="text-xl font-bold text-foreground">{module.title}</h1>
            <p className="text-sm text-muted-foreground">Module {module.id}</p>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Progress Bar */}
            <Card className="card-maritime p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-foreground">Your Progress</h3>
                  <span className="text-sm font-medium text-accent">{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-primary to-accent h-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {completedSections.length} of {module.sections.length} sections completed
                </p>
              </div>
            </Card>

            {/* Current Section */}
            <Card className="card-maritime p-8">
              <div className="space-y-6">
                {/* Section Header */}
                <div className="border-b border-border pb-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h2 className="text-3xl font-bold text-foreground mb-2">
                        {currentSection.title}
                      </h2>
                      <p className="text-muted-foreground">
                        Section {currentSectionIndex + 1} of {module.sections.length}
                      </p>
                    </div>
                    {completedSections.includes(currentSection.id) && (
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Completed
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Section Content */}
                <div className="space-y-6">
                  <p className="text-lg text-foreground leading-relaxed">
                    {currentSection.content}
                  </p>

                  {/* Subsections */}
                  <div className="space-y-3">
                    <h3 className="font-bold text-foreground text-lg">Topics Covered:</h3>
                    <ul className="space-y-2">
                      {currentSection.subsections.map((subsection, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
                          <span className="text-foreground">{subsection}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key Takeaways */}
                  <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                    <div className="flex gap-3">
                      <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-foreground mb-2">Key Takeaways</h4>
                        <ul className="space-y-1 text-sm text-foreground">
                          <li>• Master the fundamental terminology used in maritime operations</li>
                          <li>• Understand vessel anatomy and component functions</li>
                          <li>• Apply nautical measurements in practical navigation scenarios</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section Navigation */}
                <div className="flex gap-4 pt-6 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={handlePreviousSection}
                    disabled={currentSectionIndex === 0}
                    className="gap-2"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </Button>

                  <Button
                    onClick={handleSectionComplete}
                    className={`flex-1 ${
                      completedSections.includes(currentSection.id)
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-accent hover:bg-accent/90"
                    } text-white`}
                  >
                    {completedSections.includes(currentSection.id) ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Section Completed
                      </>
                    ) : (
                      "Mark as Complete"
                    )}
                  </Button>

                  <Button
                    variant="outline"
                    onClick={handleNextSection}
                    disabled={currentSectionIndex === module.sections.length - 1}
                    className="gap-2"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Quiz Section */}
            <Card className="card-maritime p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">Test Your Knowledge</h3>
              <p className="text-muted-foreground mb-4">
                Complete the quiz for this section to reinforce your learning and prepare for the examination.
              </p>
              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                Start Quiz <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Module Overview */}
            <Card className="card-maritime p-6">
              <h3 className="font-bold text-foreground mb-4">Module Overview</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Difficulty</p>
                  <Badge className={difficultyColors[module.difficulty]}>
                    {module.difficulty}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Estimated Time</p>
                  <div className="flex items-center gap-2 text-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{module.estimatedHours} hours</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Total Sections</p>
                  <p className="text-lg font-bold text-foreground">{module.sections.length}</p>
                </div>
              </div>
            </Card>

            {/* Learning Objectives */}
            <Card className="card-maritime p-6">
              <h3 className="font-bold text-foreground mb-4">Learning Objectives</h3>
              <ul className="space-y-3">
                {module.learningObjectives.map((objective, index) => (
                  <li key={index} className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{objective}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Sections List */}
            <Card className="card-maritime p-6">
              <h3 className="font-bold text-foreground mb-4">Sections</h3>
              <div className="space-y-2">
                {module.sections.map((section, index) => (
                  <button
                    key={section.id}
                    onClick={() => setCurrentSectionIndex(index)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      currentSectionIndex === index
                        ? "bg-accent/10 border border-accent text-foreground"
                        : "hover:bg-muted text-foreground"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {completedSections.includes(section.id) ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-muted-foreground flex-shrink-0 mt-0.5"></div>
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-sm">{section.title}</p>
                        <p className="text-xs text-muted-foreground">Section {index + 1}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </Card>

            {/* Resources */}
            <Card className="card-maritime p-6">
              <h3 className="font-bold text-foreground mb-4">Resources</h3>
              <ul className="space-y-2">
                {module.resources.map((resource, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <BookOpen className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <a href="#" className="text-sm text-accent hover:underline">
                      {resource}
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
