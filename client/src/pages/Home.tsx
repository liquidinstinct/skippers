import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  BookOpen,
  Anchor,
  Compass,
  Zap,
  AlertCircle,
  CheckCircle2,
  Clock,
  Users,
  Award,
  ChevronRight,
  MapPin,
  Waves,
  Download,
  BarChart3,
} from "lucide-react";
import { Link } from "wouter";

/**
 * Design Philosophy: Maritime Heritage Modernism
 * - Deep navy (001f3f) and cream (f5f5dc) palette with brass gold (#b8860b) accents
 * - Playfair Display for headings, Lato for body text
 * - Subtle nautical elements (compass roses, rope textures)
 * - Generous whitespace and professional maritime aesthetic
 */

interface Module {
  id: number;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedHours: number;
  sections: number;
  progress: number;
  icon: React.ReactNode;
  realWorldFocus: string;
}

const modules: Module[] = [
  {
    id: 1,
    title: "Nautical Fundamentals",
    description: "Master basic nautical terminology, boat anatomy, and maritime measurements essential for all skippers.",
    difficulty: "Beginner",
    estimatedHours: 3,
    sections: 3,
    progress: 0,
    icon: <Anchor className="w-6 h-6" />,
    realWorldFocus: "Vessel types & terminology",
  },
  {
    id: 2,
    title: "Navigation and Chart Work",
    description: "Learn chart interpretation, position fixing, and navigation in New Zealand waters with real chart examples.",
    difficulty: "Intermediate",
    estimatedHours: 6,
    sections: 5,
    progress: 0,
    icon: <Compass className="w-6 h-6" />,
    realWorldFocus: "Cook Strait & Bay of Islands",
  },
  {
    id: 3,
    title: "Tidal Calculations and Streams",
    description: "Master tidal height calculations and tidal stream applications for New Zealand coastal waters.",
    difficulty: "Intermediate",
    estimatedHours: 4,
    sections: 4,
    progress: 0,
    icon: <Waves className="w-6 h-6" />,
    realWorldFocus: "NZ tidal ranges & streams",
  },
  {
    id: 4,
    title: "Seamanship and Vessel Handling",
    description: "Develop practical seamanship skills including anchoring, maneuvering, and emergency procedures.",
    difficulty: "Intermediate",
    estimatedHours: 5,
    sections: 4,
    progress: 0,
    icon: <Zap className="w-6 h-6" />,
    realWorldFocus: "Real vessel operations",
  },
  {
    id: 5,
    title: "COLREGS and Collision Avoidance",
    description: "Understand International Regulations for Preventing Collisions at Sea with real-world scenarios.",
    difficulty: "Intermediate",
    estimatedHours: 4,
    sections: 4,
    progress: 0,
    icon: <AlertCircle className="w-6 h-6" />,
    realWorldFocus: "NZ shipping lanes",
  },
  {
    id: 6,
    title: "Maritime Rules and Regulations",
    description: "Learn New Zealand Maritime Transport Act and Maritime Rules Part 22 and Part 91.",
    difficulty: "Beginner",
    estimatedHours: 3,
    sections: 3,
    progress: 0,
    icon: <BookOpen className="w-6 h-6" />,
    realWorldFocus: "NZ legal requirements",
  },
  {
    id: 7,
    title: "Engineering and Engine Systems",
    description: "Master marine diesel engine operation, maintenance, and troubleshooting for typical fishing and workboats.",
    difficulty: "Intermediate",
    estimatedHours: 5,
    sections: 4,
    progress: 0,
    icon: <Zap className="w-6 h-6" />,
    realWorldFocus: "100-150 HP diesel engines",
  },
  {
    id: 8,
    title: "Electrical Systems and Safety",
    description: "Understand 24V electrical systems, battery management, and marine safety equipment.",
    difficulty: "Beginner",
    estimatedHours: 3,
    sections: 3,
    progress: 0,
    icon: <Zap className="w-6 h-6" />,
    realWorldFocus: "Marine electrical systems",
  },
  {
    id: 9,
    title: "Safety and Emergency Procedures",
    description: "Learn fire prevention, man overboard recovery, distress procedures, and emergency communication.",
    difficulty: "Intermediate",
    estimatedHours: 4,
    sections: 4,
    progress: 0,
    icon: <AlertCircle className="w-6 h-6" />,
    realWorldFocus: "Real emergency scenarios",
  },
  {
    id: 10,
    title: "Meteorology and Weather",
    description: "Understand weather patterns, forecasting, and decision-making in changing conditions.",
    difficulty: "Beginner",
    estimatedHours: 3,
    sections: 3,
    progress: 0,
    icon: <Waves className="w-6 h-6" />,
    realWorldFocus: "NZ weather patterns",
  },
  {
    id: 11,
    title: "Maritime Signal Flags and Symbols",
    description: "Master all 26 maritime signal flags and chart symbols used in international maritime communication.",
    difficulty: "Beginner",
    estimatedHours: 2,
    sections: 2,
    progress: 0,
    icon: <BookOpen className="w-6 h-6" />,
    realWorldFocus: "International standards",
  },
  {
    id: 12,
    title: "Passage Planning and Decision Making",
    description: "Develop comprehensive passage planning skills with real New Zealand navigation scenarios.",
    difficulty: "Advanced",
    estimatedHours: 6,
    sections: 5,
    progress: 0,
    icon: <Compass className="w-6 h-6" />,
    realWorldFocus: "Real NZ passages",
  },
  {
    id: 13,
    title: "Vessel Types and Specifications",
    description: "Study real New Zealand vessel types: Beneteau 40, Mina Campbell tug, Pacific Eagle, fishing vessels.",
    difficulty: "Beginner",
    estimatedHours: 3,
    sections: 4,
    progress: 0,
    icon: <Users className="w-6 h-6" />,
    realWorldFocus: "Real vessel operations",
  },
  {
    id: 14,
    title: "Assessment Preparation",
    description: "Practice comprehensive assessment questions and real-world scenarios from Maritime New Zealand.",
    difficulty: "Advanced",
    estimatedHours: 8,
    sections: 6,
    progress: 0,
    icon: <Award className="w-6 h-6" />,
    realWorldFocus: "SRL examination prep",
  },
  {
    id: 15,
    title: "Final Examination Simulation",
    description: "Complete full-length practice examinations simulating the actual SRL certification test.",
    difficulty: "Advanced",
    estimatedHours: 4,
    sections: 3,
    progress: 0,
    icon: <CheckCircle2 className="w-6 h-6" />,
    realWorldFocus: "Exam simulation",
  },
];

const difficultyColors = {
  Beginner: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Intermediate: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export default function Home() {
  const totalModules = modules.length;
  const totalHours = modules.reduce((sum, m) => sum + m.estimatedHours, 0);
  const totalSections = modules.reduce((sum, m) => sum + m.sections, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-2">
                <Badge className="w-fit bg-accent text-accent-foreground">New Zealand Maritime Authority</Badge>
                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                  Skipper Restricted Limits Course
                </h1>
              </div>
              <p className="text-lg opacity-90">
                Master navigation, engineering, and seamanship with authentic New Zealand maritime curriculum. Prepare for your SRL certification with real vessel types, actual NZ waters scenarios, and comprehensive assessments.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/module/1">
                  <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
                    Start Learning <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/resources">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                    View Resources
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-primary-foreground/10 rounded-lg p-8 backdrop-blur-sm border border-primary-foreground/20">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5" />
                    <span>{totalHours} hours of comprehensive study</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-5 h-5" />
                    <span>{totalModules} specialized modules</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5" />
                    <span>NZ waters specific content</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5" />
                    <span>SRL examination aligned</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="container py-12 md:py-16">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Course Structure</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive curriculum aligned with Maritime New Zealand Skipper Restricted Limits competency framework
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="card-maritime p-6 text-center">
              <div className="text-4xl font-bold text-accent mb-2">{totalModules}</div>
              <p className="text-muted-foreground">Specialized Modules</p>
            </Card>
            <Card className="card-maritime p-6 text-center">
              <div className="text-4xl font-bold text-accent mb-2">{totalHours}+</div>
              <p className="text-muted-foreground">Hours of Study</p>
            </Card>
            <Card className="card-maritime p-6 text-center">
              <div className="text-4xl font-bold text-accent mb-2">{totalSections}</div>
              <p className="text-muted-foreground">Learning Sections</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Learning Modules</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Each module includes real-world scenarios, authentic vessel specifications, and comprehensive assessments
              </p>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="beginner">Beginner</TabsTrigger>
                <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
                <TabsTrigger value="advanced">Advanced</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {modules.map((module) => (
                    <ModuleCard key={module.id} module={module} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="beginner" className="space-y-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {modules.filter((m) => m.difficulty === "Beginner").map((module) => (
                    <ModuleCard key={module.id} module={module} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="intermediate" className="space-y-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {modules.filter((m) => m.difficulty === "Intermediate").map((module) => (
                    <ModuleCard key={module.id} module={module} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="advanced" className="space-y-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {modules.filter((m) => m.difficulty === "Advanced").map((module) => (
                    <ModuleCard key={module.id} module={module} />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Real-World Focus */}
      <section className="container py-12 md:py-16">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Authentic Content</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              All course content is based on real New Zealand Maritime Authority standards and actual vessel specifications
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="card-maritime p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">Real Vessel Types</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Beneteau 40 (12.1m Charter Yacht)</p>
                    <p className="text-sm text-muted-foreground">Used for bareboat charter operations in Auckland</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Mina Campbell (17.5m Workboat/Tug)</p>
                    <p className="text-sm text-muted-foreground">7.5 ton bollard pull for harbor operations</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Pacific Eagle (31m Expedition Yacht)</p>
                    <p className="text-sm text-muted-foreground">107 GT for extended passages</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Fishing Vessels (12-15m Tuna Longline)</p>
                    <p className="text-sm text-muted-foreground">Commercial operations in NZ EEZ</p>
                  </div>
                </li>
              </ul>
            </Card>

            <Card className="card-maritime p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">New Zealand Waters</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Cook Strait Passage</p>
                    <p className="text-sm text-muted-foreground">2.5 knot tidal streams, commercial traffic</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Bay of Islands Navigation</p>
                    <p className="text-sm text-muted-foreground">Complex channels, numerous hazards</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Actual Tidal Data</p>
                    <p className="text-sm text-muted-foreground">Wellington, Auckland, Lyttelton, Dunedin</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">IALA Region A Buoyage</p>
                    <p className="text-sm text-muted-foreground">Used in all New Zealand waters</p>
                  </div>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="container">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Comprehensive Learning Features</h2>
              <p className="text-lg opacity-90 max-w-2xl mx-auto">
                Everything you need to master the SRL certification
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <FeatureCard
                icon={<Compass className="w-6 h-6" />}
                title="Navigation Mastery"
                description="Chart work, position fixing, tidal calculations with real NZ waters examples"
              />
              <FeatureCard
                icon={<Zap className="w-6 h-6" />}
                title="Engine Systems"
                description="Marine diesel engines, electrical systems, troubleshooting procedures"
              />
              <FeatureCard
                icon={<AlertCircle className="w-6 h-6" />}
                title="Safety Procedures"
                description="Emergency procedures, man overboard recovery, distress communication"
              />
              <FeatureCard
                icon={<BookOpen className="w-6 h-6" />}
                title="Regulations"
                description="Maritime Transport Act, COLREGS, Maritime Rules Part 22 & 91"
              />
              <FeatureCard
                icon={<Users className="w-6 h-6" />}
                title="Real Scenarios"
                description="Authentic assessment questions with real vessel types and NZ passages"
              />
              <FeatureCard
                icon={<Award className="w-6 h-6" />}
                title="Exam Preparation"
                description="Full-length practice examinations aligned with SRL certification test"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Learning Resources Section */}
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Complete Learning Ecosystem</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Access comprehensive learning resources including interactive quizzes, video tutorials, and downloadable study guides
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Link href="/quiz/1">
                <Card className="card-maritime p-6 hover:shadow-lg transition-all cursor-pointer h-full">
                  <div className="p-3 bg-accent/10 rounded-lg w-fit text-accent mb-4">
                    <Award className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Interactive Quizzes</h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    Test your knowledge with comprehensive quizzes for each module. Get immediate feedback and detailed explanations.
                  </p>
                  <Button variant="outline" className="w-full gap-2">
                    Start Quiz <ChevronRight className="w-4 h-4" />
                  </Button>
                </Card>
              </Link>

              <Link href="/videos">
                <Card className="card-maritime p-6 hover:shadow-lg transition-all cursor-pointer h-full">
                  <div className="p-3 bg-accent/10 rounded-lg w-fit text-accent mb-4">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Video Tutorials</h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    Learn from professional video tutorials covering all course topics with detailed transcripts and learning points.
                  </p>
                  <Button variant="outline" className="w-full gap-2">
                    Watch Videos <ChevronRight className="w-4 h-4" />
                  </Button>
                </Card>
              </Link>

              <Link href="/study-guides">
                <Card className="card-maritime p-6 hover:shadow-lg transition-all cursor-pointer h-full">
                  <div className="p-3 bg-accent/10 rounded-lg w-fit text-accent mb-4">
                    <Download className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Study Guides</h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    Download comprehensive PDF study guides for offline learning with summaries, formulas, and reference materials.
                  </p>
                  <Button variant="outline" className="w-full gap-2">
                    Download <ChevronRight className="w-4 h-4" />
                  </Button>
                </Card>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-12 md:py-16">
        <Card className="card-maritime p-8 md:p-12 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Ready to Begin Your Journey?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start with Module 1 and progress through the comprehensive curriculum at your own pace. Each module builds on previous knowledge to ensure mastery of all SRL competencies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/module/1">
              <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
                Start Module 1 <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/resources">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                View Resources & FAQ
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}

function ModuleCard({ module }: { module: Module }) {
  return (
    <Link href={`/module/${module.id}`}>
      <Card className="card-maritime p-6 hover:shadow-lg transition-all cursor-pointer h-full flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="p-3 bg-accent/10 rounded-lg text-accent">{module.icon}</div>
          <Badge className={difficultyColors[module.difficulty]}>{module.difficulty}</Badge>
        </div>

        <h3 className="text-lg font-bold text-foreground mb-2">{module.title}</h3>
        <p className="text-sm text-muted-foreground mb-4 flex-1">{module.description}</p>

        <div className="space-y-3 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium text-foreground">{module.progress}%</span>
          </div>
          <Progress value={module.progress} className="h-2" />

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="text-muted-foreground">Duration</p>
              <p className="font-medium text-foreground flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {module.estimatedHours}h
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Sections</p>
              <p className="font-medium text-foreground flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                {module.sections}
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-border">
            <p className="text-xs text-accent font-medium">{module.realWorldFocus}</p>
          </div>
        </div>
      </Card>
    </Link>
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
      <div className="p-3 bg-primary-foreground/10 rounded-lg w-fit">{icon}</div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-sm opacity-90">{description}</p>
    </div>
  );
}
