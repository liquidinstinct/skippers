import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Anchor, Compass, Zap, Flag, BookOpen, Award, GraduationCap, Printer } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";

interface Module {
    id: number;
    title: string;
    description: string;
    icon: React.ReactNode;
    sections: number;
    difficulty: "Beginner" | "Intermediate" | "Advanced";
    estimatedHours: number;
}

const modules: Module[] = [
    {
        id: 1,
        title: "Nautical Fundamentals",
        description: "Master basic nautical terminology, boat anatomy, and maritime measurements essential for all skippers.",
        icon: <Anchor className="w-6 h-6" />,
        sections: 3,
        difficulty: "Beginner",
        estimatedHours: 3,
    },
    {
        id: 2,
        title: "Navigation Fundamentals",
        description: "Learn chart reading, position fixing, and course calculations using traditional and modern methods.",
        icon: <Compass className="w-6 h-6" />,
        sections: 4,
        difficulty: "Intermediate",
        estimatedHours: 5,
    },
    {
        id: 3,
        title: "Chartwork and Position Fixing",
        description: "Execute accurate chartwork procedures and determine vessel position using multiple techniques.",
        icon: <BookOpen className="w-6 h-6" />,
        sections: 4,
        difficulty: "Intermediate",
        estimatedHours: 6,
    },
    {
        id: 4,
        title: "Tides and Tidal Streams",
        description: "Understand tidal mechanics, calculate heights and streams, and apply to passage planning.",
        icon: <Zap className="w-6 h-6" />,
        sections: 4,
        difficulty: "Intermediate",
        estimatedHours: 4,
    },
    {
        id: 5,
        title: "Visual Aids to Navigation",
        description: "Identify and interpret navigation lights, beacons, and buoys for safe passage.",
        icon: <Compass className="w-6 h-6" />,
        sections: 3,
        difficulty: "Beginner",
        estimatedHours: 3,
    },
    {
        id: 6,
        title: "COLREGS and Collision Avoidance",
        description: "Master International Regulations for Preventing Collisions at Sea and right-of-way rules.",
        icon: <Flag className="w-6 h-6" />,
        sections: 4,
        difficulty: "Advanced",
        estimatedHours: 5,
    },
    {
        id: 7,
        title: "Pilotage and Buoyage Systems",
        description: "Navigate safely through restricted waters using IALA buoyage system and pilotage procedures.",
        icon: <Anchor className="w-6 h-6" />,
        sections: 4,
        difficulty: "Intermediate",
        estimatedHours: 4,
    },
    {
        id: 8,
        title: "Meteorology for Skippers",
        description: "Interpret weather forecasts, understand weather systems, and apply to passage planning.",
        icon: <Zap className="w-6 h-6" />,
        sections: 4,
        difficulty: "Intermediate",
        estimatedHours: 4,
    },
    {
        id: 9,
        title: "Passage Planning",
        description: "Create comprehensive passage plans integrating navigation, weather, and tidal information.",
        icon: <Compass className="w-6 h-6" />,
        sections: 4,
        difficulty: "Advanced",
        estimatedHours: 5,
    },
    {
        id: 10,
        title: "Navigation in Restricted Visibility",
        description: "Navigate safely in fog using radar, electronic aids, and collision avoidance procedures.",
        icon: <BookOpen className="w-6 h-6" />,
        sections: 4,
        difficulty: "Advanced",
        estimatedHours: 4,
    },
    {
        id: 11,
        title: "Safety Equipment and Procedures",
        description: "Understand safety equipment requirements and master emergency response procedures.",
        icon: <Award className="w-6 h-6" />,
        sections: 4,
        difficulty: "Beginner",
        estimatedHours: 3,
    },
    {
        id: 12,
        title: "Basic Marine Engineering",
        description: "Understand diesel engines, electrical systems, and troubleshoot common problems.",
        icon: <Zap className="w-6 h-6" />,
        sections: 4,
        difficulty: "Intermediate",
        estimatedHours: 5,
    },
    {
        id: 13,
        title: "Maritime Signal Flags",
        description: "Identify all 26 maritime signal flags and understand their meanings and applications.",
        icon: <Flag className="w-6 h-6" />,
        sections: 3,
        difficulty: "Beginner",
        estimatedHours: 2,
    },
    {
        id: 14,
        title: "Chart Symbols and Abbreviations",
        description: "Interpret all standard nautical chart symbols and abbreviations for safe navigation.",
        icon: <BookOpen className="w-6 h-6" />,
        sections: 4,
        difficulty: "Beginner",
        estimatedHours: 3,
    },
    {
        id: 15,
        title: "Seamanship and Boat Handling",
        description: "Master essential seamanship skills and execute boat handling maneuvers safely.",
        icon: <Anchor className="w-6 h-6" />,
        sections: 4,
        difficulty: "Intermediate",
        estimatedHours: 5,
    },
];

const difficultyColors = {
    Beginner: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    Intermediate: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    Advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export default function Home() {
    const [selectedDifficulty, setSelectedDifficulty] = useState<"All" | "Beginner" | "Intermediate" | "Advanced">("All");
    const [expandedModule, setExpandedModule] = useState<number | null>(null);

    const filteredModules = selectedDifficulty === "All"
        ? modules
        : modules.filter(m => m.difficulty === selectedDifficulty);

    const totalHours = modules.reduce((sum, m) => sum + m.estimatedHours, 0);
    const totalSections = modules.reduce((sum, m) => sum + m.sections, 0);

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="relative w-full overflow-hidden bg-primary">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/70"></div>
                <div className="relative py-20 md:py-32 flex flex-col items-center justify-center px-4 text-center">
                    <div className="space-y-4 md:space-y-6">
                        <div className="mx-auto mb-6">
                            <Compass className="w-16 h-16 md:w-20 md:h-20 text-accent animate-pulse" />
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground drop-shadow-lg">
                            Skipper's Course
                        </h1>
                        <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl drop-shadow-md">
                            Master Navigation, Engineering, and Seamanship for Your Skipper's Ticket
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <Link href="/study/1">
                                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                                    Start Learning <ChevronRight className="ml-2 w-4 h-4" />
                                </Button>
                            </Link>
                            <Link href="/quiz">
                                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                                    <GraduationCap className="mr-2 w-4 h-4" /> Take Quiz
                                </Button>
                            </Link>
                        </div>
                        <div className="flex flex-wrap gap-4 justify-center pt-4">
                            <a href="#modules">
                                <Button variant="ghost" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">
                                    View Curriculum
                                </Button>
                            </a>
                            <Link href="/flashcards">
                                <Button variant="ghost" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">
                                    Flashcards
                                </Button>
                            </Link>
                            <Link href="/equipment">
                                <Button variant="ghost" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">
                                    Equipment List
                                </Button>
                            </Link>
                            <Link href="/print">
                                <Button variant="ghost" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">
                                    <Printer className="mr-2 w-4 h-4" /> Print / PDF
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Course Statistics */}
            <section className="bg-card border-t border-border">
                <div className="container py-8 md:py-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-accent">{modules.length}</div>
                            <p className="text-sm md:text-base text-muted-foreground mt-2">Comprehensive Modules</p>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-accent">{totalSections}</div>
                            <p className="text-sm md:text-base text-muted-foreground mt-2">Learning Sections</p>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-accent">{totalHours}+</div>
                            <p className="text-sm md:text-base text-muted-foreground mt-2">Hours of Content</p>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-accent">100%</div>
                            <p className="text-sm md:text-base text-muted-foreground mt-2">Exam Coverage</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Course Features */}
            <section className="container py-12 md:py-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">What You'll Learn</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    <Card className="card-maritime p-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-accent/10 rounded-lg">
                                <Compass className="w-6 h-6 text-accent" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-foreground mb-2">Navigation Mastery</h3>
                                <p className="text-muted-foreground">
                                    Master chartwork, position fixing, tidal calculations, and passage planning with real-world scenarios.
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="card-maritime p-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-accent/10 rounded-lg">
                                <Zap className="w-6 h-6 text-accent" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-foreground mb-2">Engineering Knowledge</h3>
                                <p className="text-muted-foreground">
                                    Understand marine diesel engines, electrical systems, and troubleshoot common problems.
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="card-maritime p-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-accent/10 rounded-lg">
                                <Flag className="w-6 h-6 text-accent" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-foreground mb-2">Maritime Regulations</h3>
                                <p className="text-muted-foreground">
                                    Learn COLREGS, maritime signal flags, safety procedures, and international maritime standards.
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="card-maritime p-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-accent/10 rounded-lg">
                                <BookOpen className="w-6 h-6 text-accent" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-foreground mb-2">Chart Symbols</h3>
                                <p className="text-muted-foreground">
                                    Master all standard nautical chart symbols, abbreviations, and their meanings for safe navigation.
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="card-maritime p-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-accent/10 rounded-lg">
                                <Anchor className="w-6 h-6 text-accent" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-foreground mb-2">Seamanship Skills</h3>
                                <p className="text-muted-foreground">
                                    Develop practical seamanship skills including ropework, anchoring, and boat handling maneuvers.
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="card-maritime p-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-accent/10 rounded-lg">
                                <Award className="w-6 h-6 text-accent" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-foreground mb-2">Exam Preparation</h3>
                                <p className="text-muted-foreground">
                                    Practice exams, quizzes, and scenario-based questions to ensure exam success.
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </section>

            {/* Modules Section */}
            <section id="modules" className="bg-muted/30 py-12 md:py-16">
                <div className="container">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Course Modules</h2>

                    {/* Difficulty Filter */}
                    <div className="flex flex-wrap gap-2 justify-center mb-8">
                        {["All", "Beginner", "Intermediate", "Advanced"].map((level) => (
                            <Button
                                key={level}
                                variant={selectedDifficulty === level ? "default" : "outline"}
                                onClick={() => setSelectedDifficulty(level as "All" | "Beginner" | "Intermediate" | "Advanced")}
                                className={selectedDifficulty === level ? "bg-accent text-accent-foreground" : ""}
                            >
                                {level}
                            </Button>
                        ))}
                    </div>

                    {/* Modules Grid */}
                    <div className="grid md:grid-cols-2 gap-6">
                        {filteredModules.map((module) => (
                            <Card
                                key={module.id}
                                className="card-maritime p-6 cursor-pointer transition-all hover:shadow-lg"
                                onClick={() => setExpandedModule(expandedModule === module.id ? null : module.id)}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex items-start gap-4 flex-1">
                                        <div className="p-3 bg-accent/10 rounded-lg text-accent flex-shrink-0">
                                            {module.icon}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold text-foreground mb-2">{module.title}</h3>
                                            <p className="text-sm text-muted-foreground mb-3">{module.description}</p>
                                            <div className="flex flex-wrap gap-2">
                                                <Badge className={difficultyColors[module.difficulty]}>
                                                    {module.difficulty}
                                                </Badge>
                                                <Badge variant="outline">{module.sections} sections</Badge>
                                                <Badge variant="outline">{module.estimatedHours}h</Badge>
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronRight className={`w-5 h-5 text-accent flex-shrink-0 transition-transform ${expandedModule === module.id ? "rotate-90" : ""}`} />
                                </div>

                                {expandedModule === module.id && (
                                    <div className="mt-4 pt-4 border-t border-border">
                                        <p className="text-sm text-muted-foreground mb-4">
                                            This module contains {module.sections} comprehensive sections covering all aspects of {module.title.toLowerCase()}.
                                        </p>
                                        <Link href={`/module/${module.id}`}>
                                            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                                                Start Module <ChevronRight className="ml-2 w-4 h-4" />
                                            </Button>
                                        </Link>
                                    </div>
                                )}
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Learning Resources Section */}
            <section className="container py-12 md:py-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Learning Resources</h2>

                <Tabs defaultValue="flags" className="w-full">
                    <TabsList className="grid w-full grid-cols-4 mb-8">
                        <TabsTrigger value="flags">Maritime Flags</TabsTrigger>
                        <TabsTrigger value="charts">Navigation</TabsTrigger>
                        <TabsTrigger value="engineering">Engineering</TabsTrigger>
                        <TabsTrigger value="tides">Tidal Systems</TabsTrigger>
                    </TabsList>

                    <TabsContent value="flags" className="space-y-4">
                        <Card className="overflow-hidden p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <Flag className="w-10 h-10 text-accent" />
                                <div>
                                    <h3 className="text-xl font-bold">International Maritime Signal Flags</h3>
                                    <p className="text-muted-foreground">Complete reference of all 26 flags with their meanings</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-6 md:grid-cols-13 gap-2 mt-4">
                                {["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"].map((letter) => (
                                    <div key={letter} className="aspect-square bg-accent/10 rounded flex items-center justify-center font-bold text-accent hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer">
                                        {letter}
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </TabsContent>

                    <TabsContent value="charts" className="space-y-4">
                        <Card className="overflow-hidden p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <Compass className="w-10 h-10 text-accent" />
                                <div>
                                    <h3 className="text-xl font-bold">Navigation Charts</h3>
                                    <p className="text-muted-foreground">Learn to read depth soundings, buoys, lighthouses, and hazards</p>
                                </div>
                            </div>
                            <div className="bg-primary/5 rounded-lg p-6 text-center">
                                <p className="text-muted-foreground">Interactive chart reading exercises and symbol guides available in the course modules.</p>
                            </div>
                        </Card>
                    </TabsContent>

                    <TabsContent value="engineering" className="space-y-4">
                        <Card className="overflow-hidden p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <Zap className="w-10 h-10 text-accent" />
                                <div>
                                    <h3 className="text-xl font-bold">Marine Diesel Engines</h3>
                                    <p className="text-muted-foreground">Detailed diagrams showing all major components and systems</p>
                                </div>
                            </div>
                            <div className="bg-primary/5 rounded-lg p-6 text-center">
                                <p className="text-muted-foreground">Engine diagrams and troubleshooting guides available in Module 12.</p>
                            </div>
                        </Card>
                    </TabsContent>

                    <TabsContent value="tides" className="space-y-4">
                        <Card className="overflow-hidden p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <Anchor className="w-10 h-10 text-accent" />
                                <div>
                                    <h3 className="text-xl font-bold">Tidal Streams & Diamonds</h3>
                                    <p className="text-muted-foreground">Understanding tidal calculations for passage planning</p>
                                </div>
                            </div>
                            <div className="bg-primary/5 rounded-lg p-6 text-center">
                                <p className="text-muted-foreground">Tidal stream calculations and exercises available in Module 4.</p>
                            </div>
                        </Card>
                    </TabsContent>
                </Tabs>
            </section>

            {/* CTA Section */}
            <section className="bg-primary text-primary-foreground py-12 md:py-16">
                <div className="container text-center space-y-6">
                    <h2 className="text-3xl md:text-4xl font-bold">Ready to Become a Certified Skipper?</h2>
                    <p className="text-lg max-w-2xl mx-auto opacity-90">
                        Start your comprehensive study journey today and prepare with confidence for your skipper's ticket examination.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Link href="/module/1">
                            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                                Begin Your Course <ChevronRight className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>
                        <a href="#modules">
                            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                                View All Modules
                            </Button>
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-card border-t border-border py-8">
                <div className="container">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h4 className="font-bold text-foreground mb-4">About Course</h4>
                            <p className="text-sm text-muted-foreground">
                                Comprehensive AI-powered preparation for international skipper's ticket certification.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-bold text-foreground mb-4">Modules</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><Link href="/module/2" className="hover:text-accent">Navigation</Link></li>
                                <li><Link href="/module/12" className="hover:text-accent">Engineering</Link></li>
                                <li><Link href="/module/15" className="hover:text-accent">Seamanship</Link></li>
                                <li><Link href="/module/11" className="hover:text-accent">Safety</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-foreground mb-4">Resources</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><a href="#" className="hover:text-accent">Charts & Diagrams</a></li>
                                <li><a href="#" className="hover:text-accent">Maritime Flags</a></li>
                                <li><a href="#" className="hover:text-accent">Study Guides</a></li>
                                <li><a href="#" className="hover:text-accent">Practice Exams</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-foreground mb-4">Support</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><a href="#" className="hover:text-accent">FAQ</a></li>
                                <li><a href="#" className="hover:text-accent">Contact Us</a></li>
                                <li><a href="#" className="hover:text-accent">Terms</a></li>
                                <li><a href="#" className="hover:text-accent">Privacy</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-border pt-8">
                        <p className="text-center text-sm text-muted-foreground">
                            © 2026 AI Skipper Course by Daniel Mellers. All rights reserved. Comprehensive maritime education for aspiring skippers.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
