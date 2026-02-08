import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, CheckCircle2, XCircle, Trophy, RotateCcw, BookOpen } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "wouter";
import { getQuestionsByModule, getRandomQuestions, QuizQuestion } from "@/data/quiz";
import { moduleContents } from "@/data/modules";

export default function QuizPage() {
    const params = useParams<{ moduleId?: string }>();
    const moduleId = params.moduleId ? parseInt(params.moduleId) : null;

    const [questions, setQuestions] = useState<QuizQuestion[]>(() => {
        if (moduleId) {
            return getQuestionsByModule(moduleId);
        }
        return getRandomQuestions(10);
    });

    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);
    const [answers, setAnswers] = useState<(number | null)[]>([]);
    const [quizComplete, setQuizComplete] = useState(false);

    const module = moduleId ? moduleContents.find(m => m.id === moduleId) : null;
    const currentQuestion = questions[currentIndex];

    const handleAnswerSelect = (answerIndex: number) => {
        if (showResult) return;
        setSelectedAnswer(answerIndex);
    };

    const handleSubmit = () => {
        if (selectedAnswer === null) return;

        setShowResult(true);
        const newAnswers = [...answers];
        newAnswers[currentIndex] = selectedAnswer;
        setAnswers(newAnswers);

        if (selectedAnswer === currentQuestion.correctAnswer) {
            setScore(prev => prev + 1);
        }
    };

    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setSelectedAnswer(null);
            setShowResult(false);
        } else {
            setQuizComplete(true);
        }
    };

    const handleRestart = () => {
        if (moduleId) {
            setQuestions(getQuestionsByModule(moduleId));
        } else {
            setQuestions(getRandomQuestions(10));
        }
        setCurrentIndex(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setScore(0);
        setAnswers([]);
        setQuizComplete(false);
    };

    if (questions.length === 0) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center p-4">
                <Card className="p-8 text-center max-w-md">
                    <h2 className="text-2xl font-bold mb-4">No Questions Available</h2>
                    <p className="text-muted-foreground mb-6">
                        There are no quiz questions for this module yet.
                    </p>
                    <Link href="/">
                        <Button>
                            <ChevronLeft className="mr-2 w-4 h-4" /> Back to Home
                        </Button>
                    </Link>
                </Card>
            </div>
        );
    }

    if (quizComplete) {
        const percentage = Math.round((score / questions.length) * 100);
        const isPassing = percentage >= 70;

        return (
            <div className="min-h-screen bg-background">
                <header className="bg-primary text-primary-foreground py-4">
                    <div className="container flex items-center justify-between">
                        <Link href="/">
                            <Button variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10">
                                <ChevronLeft className="mr-2 w-4 h-4" /> Home
                            </Button>
                        </Link>
                        <span className="font-bold">Quiz Results</span>
                        <div />
                    </div>
                </header>

                <div className="container py-12 max-w-2xl">
                    <Card className="p-8 text-center">
                        <div className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-6 ${isPassing ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                            }`}>
                            {isPassing ? (
                                <Trophy className="w-12 h-12" />
                            ) : (
                                <BookOpen className="w-12 h-12" />
                            )}
                        </div>

                        <h2 className="text-3xl font-bold mb-2">
                            {isPassing ? 'Congratulations!' : 'Keep Learning!'}
                        </h2>

                        <p className="text-muted-foreground mb-6">
                            {isPassing
                                ? 'You passed the quiz! Great work on your maritime knowledge.'
                                : 'You need 70% to pass. Review the material and try again.'}
                        </p>

                        <div className="flex justify-center gap-8 mb-8">
                            <div className="text-center">
                                <div className="text-4xl font-bold text-accent">{score}</div>
                                <div className="text-sm text-muted-foreground">Correct</div>
                            </div>
                            <div className="text-center">
                                <div className={`text-4xl font-bold ${isPassing ? 'text-green-600' : 'text-red-600'}`}>
                                    {percentage}%
                                </div>
                                <div className="text-sm text-muted-foreground">Score</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-muted-foreground">{questions.length}</div>
                                <div className="text-sm text-muted-foreground">Questions</div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button onClick={handleRestart} variant="outline">
                                <RotateCcw className="mr-2 w-4 h-4" /> Try Again
                            </Button>
                            {module ? (
                                <Link href={`/module/${module.id}`}>
                                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                                        Review Module <ChevronRight className="ml-2 w-4 h-4" />
                                    </Button>
                                </Link>
                            ) : (
                                <Link href="/">
                                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                                        Back to Modules <ChevronRight className="ml-2 w-4 h-4" />
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </Card>

                    {/* Answer Review */}
                    <div className="mt-8 space-y-4">
                        <h3 className="text-xl font-bold">Review Your Answers</h3>
                        {questions.map((q, index) => {
                            const userAnswer = answers[index];
                            const isCorrect = userAnswer === q.correctAnswer;
                            return (
                                <Card key={q.id} className={`p-4 border-l-4 ${isCorrect ? 'border-l-green-500' : 'border-l-red-500'
                                    }`}>
                                    <div className="flex items-start gap-3">
                                        {isCorrect ? (
                                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                        ) : (
                                            <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                        )}
                                        <div className="flex-1">
                                            <p className="font-medium mb-2">{q.question}</p>
                                            {!isCorrect && (
                                                <p className="text-sm text-muted-foreground">
                                                    Correct: <span className="font-medium text-green-600">{q.options[q.correctAnswer]}</span>
                                                </p>
                                            )}
                                            <p className="text-sm text-muted-foreground mt-1">{q.explanation}</p>
                                        </div>
                                    </div>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-primary text-primary-foreground py-4 sticky top-0 z-50">
                <div className="container flex items-center justify-between">
                    <Link href={module ? `/module/${module.id}` : '/'}>
                        <Button variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10">
                            <ChevronLeft className="mr-2 w-4 h-4" /> Exit Quiz
                        </Button>
                    </Link>
                    <div className="text-sm">
                        Question {currentIndex + 1} of {questions.length}
                    </div>
                </div>
            </header>

            {/* Progress Bar */}
            <div className="h-1 bg-muted">
                <div
                    className="h-full bg-accent transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                />
            </div>

            <div className="container py-8 max-w-2xl">
                {module && (
                    <Badge className="mb-4">{module.title}</Badge>
                )}

                <Card className="p-6 md:p-8">
                    <h2 className="text-xl md:text-2xl font-bold mb-6">
                        {currentQuestion.question}
                    </h2>

                    <div className="space-y-3 mb-6">
                        {currentQuestion.options.map((option, index) => {
                            let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-all ";

                            if (showResult) {
                                if (index === currentQuestion.correctAnswer) {
                                    buttonClass += "border-green-500 bg-green-50 dark:bg-green-900/20";
                                } else if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
                                    buttonClass += "border-red-500 bg-red-50 dark:bg-red-900/20";
                                } else {
                                    buttonClass += "border-muted opacity-50";
                                }
                            } else {
                                buttonClass += selectedAnswer === index
                                    ? "border-accent bg-accent/10"
                                    : "border-muted hover:border-accent/50";
                            }

                            return (
                                <button
                                    key={index}
                                    onClick={() => handleAnswerSelect(index)}
                                    className={buttonClass}
                                    disabled={showResult}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${selectedAnswer === index ? 'bg-accent text-accent-foreground' : 'bg-muted'
                                            }`}>
                                            {String.fromCharCode(65 + index)}
                                        </span>
                                        <span className="flex-1">{option}</span>
                                        {showResult && index === currentQuestion.correctAnswer && (
                                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                                        )}
                                        {showResult && index === selectedAnswer && index !== currentQuestion.correctAnswer && (
                                            <XCircle className="w-5 h-5 text-red-500" />
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {showResult && (
                        <div className={`p-4 rounded-lg mb-6 ${selectedAnswer === currentQuestion.correctAnswer
                            ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                            : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                            }`}>
                            <p className="text-sm font-medium mb-1">
                                {selectedAnswer === currentQuestion.correctAnswer ? '✓ Correct!' : '✗ Incorrect'}
                            </p>
                            <p className="text-sm text-muted-foreground">{currentQuestion.explanation}</p>
                        </div>
                    )}

                    <div className="flex justify-between">
                        <div className="text-sm text-muted-foreground">
                            Score: {score}/{currentIndex + (showResult ? 1 : 0)}
                        </div>
                        {!showResult ? (
                            <Button
                                onClick={handleSubmit}
                                disabled={selectedAnswer === null}
                                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                            >
                                Submit Answer
                            </Button>
                        ) : (
                            <Button
                                onClick={handleNext}
                                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                            >
                                {currentIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
                                <ChevronRight className="ml-2 w-4 h-4" />
                            </Button>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}
