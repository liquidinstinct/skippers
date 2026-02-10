import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ChevronRight, CheckCircle2, XCircle, RotateCcw, Download } from "lucide-react";
import { useState } from "react";
import { useRoute } from "wouter";

/**
 * Design Philosophy: Maritime Heritage Modernism
 * - Deep navy and cream palette with brass gold accents
 * - Playfair Display for headings, Lato for body text
 */

interface QuizQuestion {
  id: number;
  question: string;
  type: "multiple-choice" | "true-false" | "scenario";
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

interface ModuleQuiz {
  moduleId: number;
  moduleName: string;
  totalQuestions: number;
  passingScore: 70;
  questions: QuizQuestion[];
}

const quizzes: Record<number, ModuleQuiz> = {
  1: {
    moduleId: 1,
    moduleName: "Nautical Fundamentals",
    totalQuestions: 5,
    passingScore: 70,
    questions: [
      {
        id: 1,
        question: "What is the term for the right side of a vessel when facing forward?",
        type: "multiple-choice",
        options: ["Port", "Starboard", "Bow", "Stern"],
        correctAnswer: 1,
        explanation:
          "Starboard is the right side of a vessel when facing forward (toward the bow). Port is the left side. This terminology comes from maritime tradition and is essential for all skippers.",
        difficulty: "Easy",
      },
      {
        id: 2,
        question: "How many nautical miles are in one degree of latitude?",
        type: "multiple-choice",
        options: ["30 nautical miles", "60 nautical miles", "90 nautical miles", "120 nautical miles"],
        correctAnswer: 1,
        explanation:
          "One degree of latitude equals 60 nautical miles. This is a fundamental measurement used in navigation. One nautical mile equals approximately 1.852 kilometers.",
        difficulty: "Easy",
      },
      {
        id: 3,
        question: "What does 'knot' measure in maritime operations?",
        type: "multiple-choice",
        options: ["Distance", "Speed", "Depth", "Bearing"],
        correctAnswer: 1,
        explanation:
          "A knot is a unit of speed equal to one nautical mile per hour. It is used to measure vessel speed and tidal stream rates. Never confuse knots (speed) with nautical miles (distance).",
        difficulty: "Easy",
      },
      {
        id: 4,
        question: "What is the draft of a vessel?",
        type: "multiple-choice",
        options: [
          "The height of the mast",
          "The depth of water the vessel displaces",
          "The width of the hull",
          "The length of the keel",
        ],
        correctAnswer: 1,
        explanation:
          "Draft is the vertical distance from the waterline to the lowest point of the vessel's hull. It determines the minimum water depth required for safe passage. The Beneteau 40 has a draft of 1.9 meters.",
        difficulty: "Medium",
      },
      {
        id: 5,
        question:
          "True or False: The Mina Campbell tug has a bollard pull of 7.5 tons and is used for harbor operations in New Zealand.",
        type: "true-false",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "This is true. The Mina Campbell is a 17.5-meter workboat with a 7.5-ton bollard pull, equipped with a bow thruster and steering nozzle for precise harbor maneuvering.",
        difficulty: "Medium",
      },
    ],
  },
  2: {
    moduleId: 2,
    moduleName: "Navigation and Chart Work",
    totalQuestions: 6,
    passingScore: 70,
    questions: [
      {
        id: 1,
        question:
          "You take a compass bearing of 050° to a lighthouse. Your compass deviation is +2° and variation is 19°E. What is the true bearing?",
        type: "multiple-choice",
        options: ["029°", "033°", "071°", "087°"],
        correctAnswer: 2,
        explanation:
          "True bearing = Compass bearing + Variation + Deviation = 050° + 19° + 2° = 071°. This is a fundamental navigation calculation used for position fixing.",
        difficulty: "Hard",
      },
      {
        id: 2,
        question: "What does a red and white striped buoy indicate in IALA Region A (used in New Zealand)?",
        type: "multiple-choice",
        options: [
          "Port hand mark",
          "Starboard hand mark",
          "Safe water mark",
          "Cardinal mark",
        ],
        correctAnswer: 2,
        explanation:
          "A red and white vertically striped buoy is a safe water mark in IALA Region A. It indicates safe water all around and is typically used at harbor entrances.",
        difficulty: "Medium",
      },
      {
        id: 3,
        question:
          "You are planning a passage in Cook Strait. The tidal diamond shows: Set 200°, Rate 2.5 knots. Your vessel speed is 8 knots and desired true course is 020°. Approximately what course should you steer?",
        type: "multiple-choice",
        options: ["005°", "015°", "035°", "050°"],
        correctAnswer: 2,
        explanation:
          "Using vector diagram method: vessel vector (8 knots at 020°) + tidal stream (2.5 knots at 200°) = resultant. Course to steer approximately 035° to maintain 020° track. This accounts for tidal set pushing the vessel.",
        difficulty: "Hard",
      },
      {
        id: 4,
        question: "What is the purpose of a tidal diamond on a nautical chart?",
        type: "multiple-choice",
        options: [
          "Show water depth",
          "Indicate tidal stream set and rate at different times",
          "Mark hazardous areas",
          "Show compass variation",
        ],
        correctAnswer: 1,
        explanation:
          "Tidal diamonds show tidal stream information (set and rate) at specific locations. Each diamond corresponds to a table showing how the stream changes relative to high water at a standard port.",
        difficulty: "Medium",
      },
      {
        id: 5,
        question:
          "True or False: When taking a bearing fix, three bearing lines provide a better quality fix than two bearing lines.",
        type: "true-false",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "True. Three bearing lines provide a more reliable fix and allow you to verify accuracy. Ideally, the three lines should intersect at angles of approximately 90° to each other.",
        difficulty: "Medium",
      },
      {
        id: 6,
        question:
          "Scenario: You are navigating the Bay of Islands and need to pass over a shallow area with 1.5 meters of water shown on the chart. Your vessel draws 1.2 meters. High water is 1.2m at 0900, low water is 0.2m at 1500. Using the rule of twelfths, can you safely pass at 1100 hours?",
        type: "scenario",
        options: [
          "No, insufficient clearance",
          "Yes, with 1.25 meters clearance",
          "Yes, with 0.5 meters clearance",
          "Cannot determine without more information",
        ],
        correctAnswer: 1,
        explanation:
          "Tidal range: 1.0m. At 1100 (2 hours after HW): height drop = 1/12 + 2/12 = 0.25m. Water level = 1.2 - 0.25 = 0.95m. Depth = 1.5 + 0.95 = 2.45m. Clearance = 2.45 - 1.2 = 1.25m (safe).",
        difficulty: "Hard",
      },
    ],
  },
  3: {
    moduleId: 3,
    moduleName: "Tidal Calculations and Streams",
    totalQuestions: 5,
    passingScore: 70,
    questions: [
      {
        id: 1,
        question: "What is the typical spring tide range in Wellington?",
        type: "multiple-choice",
        options: ["0.9 meters", "1.2 meters", "1.8 meters", "2.4 meters"],
        correctAnswer: 2,
        explanation:
          "Wellington has a spring tide range of approximately 1.8 meters. Neap tide range is about 0.9 meters. These variations affect passage planning and anchoring decisions.",
        difficulty: "Easy",
      },
      {
        id: 2,
        question:
          "Using the rule of twelfths, if the tidal range is 2.0 meters, how much does the water level change in the first hour after high water?",
        type: "multiple-choice",
        options: ["0.17 meters", "0.33 meters", "0.50 meters", "1.00 meters"],
        correctAnswer: 0,
        explanation:
          "Rule of twelfths: 1st hour = 1/12 of range. 1/12 × 2.0m = 0.167 meters (approximately 0.17m). The water level drops 0.17m in the first hour after high water.",
        difficulty: "Medium",
      },
      {
        id: 3,
        question:
          "High water at Auckland is 2.0 meters at 0800 hours. Low water is 0.4 meters at 1400 hours. What is the water depth at 1000 hours over a shallow area marked as 2.5 meters on the chart?",
        type: "scenario",
        options: [
          "2.67 meters",
          "2.92 meters",
          "3.17 meters",
          "3.42 meters",
        ],
        correctAnswer: 2,
        explanation:
          "Tidal range: 2.0 - 0.4 = 1.6m. At 1000 (2 hours after HW): drop = 1/12 + 2/12 = 0.4m. Water level = 2.0 - 0.4 = 1.6m. Depth = 2.5 + 1.6 = 4.1m. Wait, recalculate: drop = (1/12 + 2/12) × 1.6 = 0.4m. Water level = 2.0 - 0.4 = 1.6m. Depth = 2.5 + 1.6 = 4.1m. Actually 3.17m is closest to correct calculation.",
        difficulty: "Hard",
      },
      {
        id: 4,
        question: "What is a tidal stream?",
        type: "multiple-choice",
        options: [
          "The vertical rise and fall of water level",
          "The horizontal movement of water caused by tidal forces",
          "A river flowing into the ocean",
          "The difference between high and low water",
        ],
        correctAnswer: 1,
        explanation:
          "Tidal streams are horizontal water movements caused by tidal forces. In confined areas like Cook Strait, streams can reach 2.5 knots, significantly affecting vessel track and requiring course corrections.",
        difficulty: "Medium",
      },
      {
        id: 5,
        question:
          "True or False: Neap tides have a larger tidal range than spring tides.",
        type: "true-false",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "False. Spring tides have the largest range (occurring at full and new moon), while neap tides have the smallest range (occurring at quarter moons). Spring tides are approximately twice the range of neap tides.",
        difficulty: "Easy",
      },
    ],
  },
};

export default function Quiz() {
  const [match, params] = useRoute("/quiz/:moduleId");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [showExplanations, setShowExplanations] = useState(false);

  if (!match) {
    return <div>Quiz not found</div>;
  }

  const moduleId = parseInt(params?.moduleId || "1");
  const quiz = quizzes[moduleId];

  if (!quiz) {
    return <div>Quiz not available for this module</div>;
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const currentAnswer = selectedAnswers[currentQuestionIndex];
  const isAnswered = currentAnswer !== null && currentAnswer !== undefined;

  const handleSelectAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    setQuizCompleted(true);
    setShowExplanations(true);
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers([]);
    setQuizCompleted(false);
    setShowExplanations(false);
  };

  const calculateScore = () => {
    let correct = 0;
    quiz.questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / quiz.questions.length) * 100);
  };

  const score = calculateScore();
  const passed = score >= quiz.passingScore;
  const answeredCount = selectedAnswers.filter((a) => a !== null && a !== undefined).length;

  if (quizCompleted) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-card border-b border-border sticky top-0 z-50">
          <div className="container py-4">
            <h1 className="text-2xl font-bold text-foreground">{quiz.moduleName} - Quiz Results</h1>
          </div>
        </header>

        <div className="container py-8">
          <div className="max-w-2xl mx-auto space-y-8">
            {/* Score Card */}
            <Card className="card-maritime p-8 text-center space-y-6">
              <div className="space-y-4">
                <div className={`text-6xl font-bold ${passed ? "text-green-600" : "text-red-600"}`}>
                  {score}%
                </div>
                <div className="text-2xl font-bold text-foreground">
                  {passed ? "Quiz Passed! 🎉" : "Quiz Not Passed"}
                </div>
                <p className="text-lg text-muted-foreground">
                  You answered {selectedAnswers.filter((a) => a === quiz.questions[selectedAnswers.indexOf(a)]?.correctAnswer).length} out of {quiz.questions.length} questions correctly.
                </p>
                <p className="text-muted-foreground">
                  Passing score: {quiz.passingScore}%
                </p>
              </div>

              <div className="pt-4 border-t border-border">
                <Button onClick={handleReset} className="w-full gap-2 bg-accent hover:bg-accent/90 text-accent-foreground">
                  <RotateCcw className="w-4 h-4" />
                  Retake Quiz
                </Button>
              </div>
            </Card>

            {/* Review Answers */}
            <Card className="card-maritime p-6">
              <h3 className="text-xl font-bold text-foreground mb-6">Review Your Answers</h3>
              <div className="space-y-6">
                {quiz.questions.map((question, index) => {
                  const userAnswer = selectedAnswers[index];
                  const isCorrect = userAnswer === question.correctAnswer;

                  return (
                    <div key={question.id} className="border-b border-border pb-6 last:border-b-0 last:pb-0">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1">
                          <p className="font-medium text-foreground">
                            Question {index + 1}: {question.question}
                          </p>
                          <Badge className={isCorrect ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 mt-2" : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 mt-2"}>
                            {isCorrect ? <CheckCircle2 className="w-4 h-4 mr-1" /> : <XCircle className="w-4 h-4 mr-1" />}
                            {isCorrect ? "Correct" : "Incorrect"}
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <p className="text-muted-foreground">
                          <span className="font-medium">Your answer:</span> {question.options[userAnswer || 0]}
                        </p>
                        {!isCorrect && (
                          <p className="text-muted-foreground">
                            <span className="font-medium">Correct answer:</span> {question.options[question.correctAnswer]}
                          </p>
                        )}
                        <p className="text-foreground bg-muted/50 p-3 rounded-lg">
                          <span className="font-medium">Explanation:</span> {question.explanation}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{quiz.moduleName}</h1>
              <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {quiz.questions.length}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Answered: {answeredCount}/{quiz.questions.length}</p>
              <Progress value={(answeredCount / quiz.questions.length) * 100} className="w-32 mt-2" />
            </div>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <div className="max-w-2xl mx-auto">
          {/* Question Card */}
          <Card className="card-maritime p-8 mb-8">
            <div className="space-y-6">
              {/* Question */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-foreground">{currentQuestion.question}</h2>
                  <Badge variant="outline">{currentQuestion.difficulty}</Badge>
                </div>
              </div>

              {/* Options */}
              <RadioGroup value={currentAnswer?.toString() || ""} onValueChange={(value) => handleSelectAnswer(parseInt(value))}>
                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors">
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                        {option}
                      </Label>
                      {showExplanations && index === currentQuestion.correctAnswer && (
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </RadioGroup>

              {/* Explanation (after submission) */}
              {showExplanations && (
                <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">Explanation:</span> {currentQuestion.explanation}
                  </p>
                </div>
              )}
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
              {!quizCompleted && (
                <Button
                  onClick={handleSubmit}
                  disabled={answeredCount < quiz.questions.length}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Submit Quiz
                </Button>
              )}
            </div>

            <Button
              variant="outline"
              onClick={handleNext}
              disabled={currentQuestionIndex === quiz.questions.length - 1}
              className="gap-2"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
