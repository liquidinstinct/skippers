import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, BookOpen, Clock, Target, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "wouter";
import { getModuleById, moduleContents } from "@/data/modules";

const difficultyColors = {
    Beginner: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    Intermediate: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    Advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export default function ModulePage() {
    const params = useParams<{ id: string }>();
    const moduleId = parseInt(params.id || "1");
    const module = getModuleById(moduleId);

    const [currentSection, setCurrentSection] = useState(0);
    const [completedSections, setCompletedSections] = useState<number[]>([]);

    if (!module) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <Card className="p-8 text-center">
                    <h2 className="text-2xl font-bold mb-4">Module Not Found</h2>
                    <p className="text-muted-foreground mb-6">The requested module could not be found.</p>
                    <Link href="/">
                        <Button>
                            <ChevronLeft className="mr-2 w-4 h-4" /> Back to Home
                        </Button>
                    </Link>
                </Card>
            </div>
        );
    }

    const prevModule = moduleId > 1 ? getModuleById(moduleId - 1) : null;
    const nextModule = moduleId < moduleContents.length ? getModuleById(moduleId + 1) : null;

    const toggleSectionComplete = (sectionIndex: number) => {
        setCompletedSections(prev =>
            prev.includes(sectionIndex)
                ? prev.filter(i => i !== sectionIndex)
                : [...prev, sectionIndex]
        );
    };

    const progress = (completedSections.length / module.sections.length) * 100;

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-primary text-primary-foreground py-4 sticky top-0 z-50">
                <div className="container flex items-center justify-between">
                    <Link href="/">
                        <Button variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10">
                            <ChevronLeft className="mr-2 w-4 h-4" /> All Modules
                        </Button>
                    </Link>
                    <div className="text-sm">
                        Module {module.id} of {moduleContents.length}
                    </div>
                </div>
            </header>

            {/* Module Hero */}
            <section className="bg-primary/5 border-b border-border py-8 md:py-12">
                <div className="container">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                        <Badge className={difficultyColors[module.difficulty]}>
                            {module.difficulty}
                        </Badge>
                        <Badge variant="outline" className="flex items-center gap-1">
                            <BookOpen className="w-3 h-3" /> {module.sections.length} sections
                        </Badge>
                        <Badge variant="outline" className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {module.estimatedHours} hours
                        </Badge>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Module {module.id}: {module.title}
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-3xl">
                        {module.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="mt-6">
                        <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-muted-foreground">Your Progress</span>
                            <span className="font-medium">{Math.round(progress)}% Complete</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                                className="h-full bg-accent transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <div className="container py-8 md:py-12">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Learning Objectives */}
                        <Card className="p-6">
                            <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                                <Target className="w-5 h-5 text-accent" />
                                Learning Objectives
                            </h2>
                            <ul className="space-y-3">
                                {module.learningObjectives.map((objective, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">{objective}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>

                        {/* Current Section Content */}
                        <Card className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold">
                                    Section {currentSection + 1}: {module.sections[currentSection].title}
                                </h2>
                                <Button
                                    variant={completedSections.includes(currentSection) ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => toggleSectionComplete(currentSection)}
                                    className={completedSections.includes(currentSection) ? "bg-green-600 hover:bg-green-700" : ""}
                                >
                                    {completedSections.includes(currentSection) ? (
                                        <>
                                            <CheckCircle2 className="mr-2 w-4 h-4" /> Completed
                                        </>
                                    ) : (
                                        "Mark Complete"
                                    )}
                                </Button>
                            </div>

                            <div className="space-y-4">
                                {module.sections[currentSection].content.map((item, index) => (
                                    <div
                                        key={index}
                                        className="p-4 bg-muted/30 rounded-lg border-l-4 border-accent/30 hover:border-accent transition-colors"
                                    >
                                        <div className="flex items-start gap-3">
                                            <span className="text-accent font-bold">{index + 1}.</span>
                                            <p className="text-foreground">{item}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Section Navigation */}
                            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                                <Button
                                    variant="outline"
                                    onClick={() => setCurrentSection(prev => Math.max(0, prev - 1))}
                                    disabled={currentSection === 0}
                                >
                                    <ChevronLeft className="mr-2 w-4 h-4" /> Previous Section
                                </Button>
                                <span className="text-sm text-muted-foreground">
                                    {currentSection + 1} of {module.sections.length}
                                </span>
                                <Button
                                    onClick={() => setCurrentSection(prev => Math.min(module.sections.length - 1, prev + 1))}
                                    disabled={currentSection === module.sections.length - 1}
                                    className="bg-accent hover:bg-accent/90 text-accent-foreground"
                                >
                                    Next Section <ChevronRight className="ml-2 w-4 h-4" />
                                </Button>
                            </div>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Section Navigation */}
                        <Card className="p-4">
                            <h3 className="font-bold mb-4">Sections</h3>
                            <div className="space-y-2">
                                {module.sections.map((section, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentSection(index)}
                                        className={`w-full text-left p-3 rounded-lg transition-colors flex items-center gap-3 ${currentSection === index
                                                ? "bg-accent text-accent-foreground"
                                                : "hover:bg-muted"
                                            }`}
                                    >
                                        {completedSections.includes(index) ? (
                                            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                                        ) : (
                                            <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${currentSection === index ? "border-accent-foreground" : "border-muted-foreground"
                                                }`} />
                                        )}
                                        <span className="text-sm truncate">{section.title}</span>
                                    </button>
                                ))}
                            </div>
                        </Card>

                        {/* Module Navigation */}
                        <Card className="p-4">
                            <h3 className="font-bold mb-4">Navigate Modules</h3>
                            <div className="space-y-3">
                                {prevModule && (
                                    <Link href={`/module/${prevModule.id}`}>
                                        <Button variant="outline" className="w-full justify-start" size="sm">
                                            <ChevronLeft className="mr-2 w-4 h-4" />
                                            <span className="truncate">{prevModule.title}</span>
                                        </Button>
                                    </Link>
                                )}
                                {nextModule && (
                                    <Link href={`/module/${nextModule.id}`}>
                                        <Button className="w-full justify-start bg-accent hover:bg-accent/90 text-accent-foreground" size="sm">
                                            <span className="truncate">{nextModule.title}</span>
                                            <ChevronRight className="ml-auto w-4 h-4" />
                                        </Button>
                                    </Link>
                                )}
                            </div>
                        </Card>

                        {/* Quick Stats */}
                        <Card className="p-4 bg-primary text-primary-foreground">
                            <h3 className="font-bold mb-4">Module Stats</h3>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="opacity-80">Sections Completed</span>
                                    <span className="font-bold">{completedSections.length}/{module.sections.length}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="opacity-80">Estimated Time</span>
                                    <span className="font-bold">{module.estimatedHours} hours</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="opacity-80">Difficulty</span>
                                    <span className="font-bold">{module.difficulty}</span>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>

            {/* Footer Navigation */}
            <footer className="bg-muted/30 border-t border-border py-6">
                <div className="container flex flex-wrap items-center justify-between gap-4">
                    <Link href="/">
                        <Button variant="outline">
                            <ChevronLeft className="mr-2 w-4 h-4" /> Back to All Modules
                        </Button>
                    </Link>

                    <div className="flex gap-3">
                        {prevModule && (
                            <Link href={`/module/${prevModule.id}`}>
                                <Button variant="outline">
                                    <ChevronLeft className="mr-2 w-4 h-4" /> Previous Module
                                </Button>
                            </Link>
                        )}
                        {nextModule && (
                            <Link href={`/module/${nextModule.id}`}>
                                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                                    Next Module <ChevronRight className="ml-2 w-4 h-4" />
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>
            </footer>
        </div>
    );
}
