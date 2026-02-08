import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, RotateCcw, Shuffle, Eye, EyeOff } from "lucide-react";
import { useState, useMemo } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import { SignalFlag, signalFlags, buoyTypes, BuoySVG, lightCharacteristics } from "@/components/MaritimeGraphics";
import { BoatDiagram, EngineDiagram, CompassRose } from "@/components/DiagramComponents";

type FlashcardCategory = "flags" | "buoys" | "lights" | "terms" | "colregs";

interface Flashcard {
    id: string;
    front: React.ReactNode;
    back: React.ReactNode;
    category: FlashcardCategory;
}

// Generate flashcards for signal flags
const flagCards: Flashcard[] = Object.entries(signalFlags).map(([letter, flag]) => ({
    id: `flag-${letter}`,
    front: (
        <div className="flex flex-col items-center gap-4">
            <SignalFlag letter={letter} size={120} />
            <div className="text-2xl font-bold">{letter}</div>
        </div>
    ),
    back: (
        <div className="text-center space-y-2">
            <div className="text-xl font-bold">{flag.name}</div>
            <div className="text-sm text-muted-foreground">({flag.phonetic})</div>
            <div className="text-lg mt-4">{flag.meaning}</div>
        </div>
    ),
    category: "flags" as FlashcardCategory,
}));

// Generate flashcards for buoys
const buoyCards: Flashcard[] = Object.entries(buoyTypes).map(([key, buoy]) => ({
    id: `buoy-${key}`,
    front: (
        <div className="flex flex-col items-center gap-4">
            <BuoySVG type={key as keyof typeof buoyTypes} size={80} />
            <div className="text-lg font-bold">{buoy.name}</div>
        </div>
    ),
    back: (
        <div className="space-y-3 text-center">
            <div className="text-sm"><strong>Color:</strong> {buoy.color}</div>
            <div className="text-sm"><strong>Shape:</strong> {buoy.shape}</div>
            <div className="text-sm"><strong>Topmark:</strong> {buoy.topmark}</div>
            <div className="text-sm"><strong>Light:</strong> {buoy.light}</div>
            <div className="text-lg font-medium mt-4">{buoy.meaning}</div>
        </div>
    ),
    category: "buoys" as FlashcardCategory,
}));

// Generate flashcards for light characteristics
const lightCards: Flashcard[] = Object.entries(lightCharacteristics).map(([abbrev, light]) => ({
    id: `light-${abbrev}`,
    front: (
        <div className="text-center">
            <div className="text-4xl font-bold text-accent">{abbrev}</div>
            <div className="text-sm text-muted-foreground mt-2">Light Characteristic</div>
        </div>
    ),
    back: (
        <div className="text-center space-y-3">
            <div className="text-xl font-bold">{light.name}</div>
            <div className="text-lg">{light.description}</div>
        </div>
    ),
    category: "lights" as FlashcardCategory,
}));

// Nautical terms flashcards
const termsCards: Flashcard[] = [
    { id: "term-1", front: <div className="text-2xl font-bold">Port</div>, back: <div><strong>Port</strong> = Left side of the vessel when facing forward<br /><span className="text-red-500">Red navigation light</span></div>, category: "terms" },
    { id: "term-2", front: <div className="text-2xl font-bold">Starboard</div>, back: <div><strong>Starboard</strong> = Right side of the vessel when facing forward<br /><span className="text-green-500">Green navigation light</span></div>, category: "terms" },
    { id: "term-3", front: <div className="text-2xl font-bold">Bow</div>, back: <div><strong>Bow</strong> = Front (forward) end of the vessel</div>, category: "terms" },
    { id: "term-4", front: <div className="text-2xl font-bold">Stern</div>, back: <div><strong>Stern</strong> = Rear (aft) end of the vessel</div>, category: "terms" },
    { id: "term-5", front: <div className="text-2xl font-bold">Beam</div>, back: <div><strong>Beam</strong> = Width of the vessel at its widest point<br />"Abeam" = at right angles to the vessel</div>, category: "terms" },
    { id: "term-6", front: <div className="text-2xl font-bold">Draft</div>, back: <div><strong>Draft</strong> = Depth of hull below waterline to keel</div>, category: "terms" },
    { id: "term-7", front: <div className="text-2xl font-bold">Freeboard</div>, back: <div><strong>Freeboard</strong> = Height from waterline to deck edge</div>, category: "terms" },
    { id: "term-8", front: <div className="text-2xl font-bold">Knot</div>, back: <div><strong>Knot</strong> = 1 nautical mile per hour<br />= 1.852 km/h = 1.15 mph</div>, category: "terms" },
    { id: "term-9", front: <div className="text-2xl font-bold">Nautical Mile</div>, back: <div><strong>Nautical Mile</strong> = 1,852 meters<br />= 1 minute of latitude</div>, category: "terms" },
    { id: "term-10", front: <div className="text-2xl font-bold">Fathom</div>, back: <div><strong>Fathom</strong> = 6 feet = 1.83 meters<br />Traditional depth measurement</div>, category: "terms" },
    { id: "term-11", front: <div className="text-2xl font-bold">Windward</div>, back: <div><strong>Windward</strong> = Direction from which the wind is blowing</div>, category: "terms" },
    { id: "term-12", front: <div className="text-2xl font-bold">Leeward</div>, back: <div><strong>Leeward</strong> = Direction toward which the wind blows<br />"Lee side" = sheltered from wind</div>, category: "terms" },
    { id: "term-13", front: <div className="text-2xl font-bold">Variation</div>, back: <div><strong>Variation</strong> = Difference between True North and Magnetic North<br />Changes by location</div>, category: "terms" },
    { id: "term-14", front: <div className="text-2xl font-bold">Deviation</div>, back: <div><strong>Deviation</strong> = Compass error caused by magnetic influences on the vessel</div>, category: "terms" },
    { id: "term-15", front: <div className="text-2xl font-bold">Chart Datum</div>, back: <div><strong>Chart Datum</strong> = Reference level for depths on charts<br />Usually Lowest Astronomical Tide (LAT)</div>, category: "terms" },
];

// COLREGS flashcards
const colregsCards: Flashcard[] = [
    { id: "colreg-1", front: <div className="text-xl font-bold">Crossing Situation:<br />Who gives way?</div>, back: <div>The vessel with the other on her <strong>starboard side</strong> gives way<br /><br /><em>"If I see you on my right, I must give way"</em></div>, category: "colregs" },
    { id: "colreg-2", front: <div className="text-xl font-bold">Head-on Situation:<br />What should both vessels do?</div>, back: <div>Both vessels alter course to <strong>starboard</strong><br />Pass <strong>port-to-port</strong></div>, category: "colregs" },
    { id: "colreg-3", front: <div className="text-xl font-bold">Overtaking:<br />Who gives way?</div>, back: <div>The <strong>overtaking vessel</strong> ALWAYS gives way<br /><br />This applies even if you're a sailing vessel overtaking a power vessel!</div>, category: "colregs" },
    { id: "colreg-4", front: <div className="text-xl font-bold">Rule 5</div>, back: <div><strong>Lookout</strong><br /><br />Every vessel shall at all times maintain a proper lookout by sight, hearing, and all available means</div>, category: "colregs" },
    { id: "colreg-5", front: <div className="text-xl font-bold">Give-way vessel hierarchy<br />(most to least burdened)</div>, back: <div className="text-left text-sm">1. Power-driven vessel<br />2. Sailing vessel<br />3. Vessel engaged in fishing<br />4. Vessel restricted in ability to maneuver<br />5. Vessel not under command</div>, category: "colregs" },
    { id: "colreg-6", front: <div className="text-xl font-bold">NUC</div>, back: <div><strong>Not Under Command</strong><br /><br />A vessel unable to maneuver due to exceptional circumstances (engine failure, steering failure, etc.)</div>, category: "colregs" },
    { id: "colreg-7", front: <div className="text-xl font-bold">RAM</div>, back: <div><strong>Restricted in Ability to Maneuver</strong><br /><br />A vessel whose work restricts her ability to maneuver (dredging, cable laying, etc.)</div>, category: "colregs" },
    { id: "colreg-8", front: <div className="text-xl font-bold">Sound signal:<br />1 short blast</div>, back: <div><strong>"I am altering course to STARBOARD"</strong></div>, category: "colregs" },
    { id: "colreg-9", front: <div className="text-xl font-bold">Sound signal:<br />2 short blasts</div>, back: <div><strong>"I am altering course to PORT"</strong></div>, category: "colregs" },
    { id: "colreg-10", front: <div className="text-xl font-bold">Sound signal:<br />3 short blasts</div>, back: <div><strong>"My engines are going ASTERN"</strong></div>, category: "colregs" },
    { id: "colreg-11", front: <div className="text-xl font-bold">Sound signal:<br />5 or more short blasts</div>, back: <div><strong>"DANGER / I don't understand your intentions"</strong></div>, category: "colregs" },
    { id: "colreg-12", front: <div className="text-xl font-bold">Fog signal:<br />Power vessel making way</div>, back: <div><strong>1 prolonged blast every 2 minutes</strong></div>, category: "colregs" },
];

const allFlashcards = [...flagCards, ...buoyCards, ...lightCards, ...termsCards, ...colregsCards];

const categories: { id: FlashcardCategory; name: string; count: number }[] = [
    { id: "flags", name: "Signal Flags", count: flagCards.length },
    { id: "buoys", name: "Buoyage", count: buoyCards.length },
    { id: "lights", name: "Light Characteristics", count: lightCards.length },
    { id: "terms", name: "Nautical Terms", count: termsCards.length },
    { id: "colregs", name: "COLREGS", count: colregsCards.length },
];

export default function Flashcards() {
    const [selectedCategory, setSelectedCategory] = useState<FlashcardCategory | "all">("all");
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [shuffled, setShuffled] = useState(false);

    const cards = useMemo(() => {
        let filtered = selectedCategory === "all"
            ? allFlashcards
            : allFlashcards.filter(c => c.category === selectedCategory);

        if (shuffled) {
            filtered = [...filtered].sort(() => Math.random() - 0.5);
        }

        return filtered;
    }, [selectedCategory, shuffled]);

    const currentCard = cards[currentIndex];

    const handleNext = () => {
        if (currentIndex < cards.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setIsFlipped(false);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
            setIsFlipped(false);
        }
    };

    const handleShuffle = () => {
        setShuffled(!shuffled);
        setCurrentIndex(0);
        setIsFlipped(false);
    };

    const handleReset = () => {
        setCurrentIndex(0);
        setIsFlipped(false);
        setShuffled(false);
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <div className="container py-8">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                    <Link href="/" className="hover:text-accent">Home</Link>
                    <ChevronRight className="w-4 h-4" />
                    <span>Flashcards</span>
                </div>

                <h1 className="text-3xl font-bold mb-2">Study Flashcards</h1>
                <p className="text-muted-foreground mb-6">
                    Test your knowledge with interactive flashcards. Click a card to reveal the answer.
                </p>

                {/* Category Selection */}
                <div className="flex flex-wrap gap-2 mb-8">
                    <Button
                        variant={selectedCategory === "all" ? "default" : "outline"}
                        onClick={() => { setSelectedCategory("all"); setCurrentIndex(0); setIsFlipped(false); }}
                        size="sm"
                    >
                        All ({allFlashcards.length})
                    </Button>
                    {categories.map(cat => (
                        <Button
                            key={cat.id}
                            variant={selectedCategory === cat.id ? "default" : "outline"}
                            onClick={() => { setSelectedCategory(cat.id); setCurrentIndex(0); setIsFlipped(false); }}
                            size="sm"
                        >
                            {cat.name} ({cat.count})
                        </Button>
                    ))}
                </div>

                {/* Flashcard Display */}
                <div className="max-w-lg mx-auto">
                    {currentCard && (
                        <>
                            {/* Progress */}
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-sm text-muted-foreground">
                                    Card {currentIndex + 1} of {cards.length}
                                </span>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" onClick={handleShuffle}>
                                        <Shuffle className="w-4 h-4 mr-1" />
                                        {shuffled ? "Unshuffle" : "Shuffle"}
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={handleReset}>
                                        <RotateCcw className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>

                            {/* Card */}
                            <Card
                                className="min-h-[300px] p-8 cursor-pointer transition-all duration-300 hover:shadow-lg flex items-center justify-center"
                                onClick={() => setIsFlipped(!isFlipped)}
                            >
                                <div className="text-center">
                                    {isFlipped ? currentCard.back : currentCard.front}
                                </div>
                            </Card>

                            <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
                                {isFlipped ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                Click card to {isFlipped ? "hide" : "reveal"} answer
                            </div>

                            {/* Navigation */}
                            <div className="flex items-center justify-between mt-6">
                                <Button
                                    variant="outline"
                                    onClick={handlePrev}
                                    disabled={currentIndex === 0}
                                >
                                    <ChevronLeft className="w-4 h-4 mr-1" /> Previous
                                </Button>
                                <Badge variant="outline">
                                    {categories.find(c => c.id === currentCard.category)?.name}
                                </Badge>
                                <Button
                                    onClick={handleNext}
                                    disabled={currentIndex === cards.length - 1}
                                    className="bg-accent hover:bg-accent/90 text-accent-foreground"
                                >
                                    Next <ChevronRight className="w-4 h-4 ml-1" />
                                </Button>
                            </div>
                        </>
                    )}
                </div>

                {/* Reference Diagrams */}
                <div className="mt-16">
                    <h2 className="text-2xl font-bold mb-6">Reference Diagrams</h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Card className="p-6">
                            <h3 className="font-bold mb-4">Boat Parts</h3>
                            <BoatDiagram size={300} />
                        </Card>

                        <Card className="p-6">
                            <h3 className="font-bold mb-4">Marine Engine</h3>
                            <EngineDiagram size={300} />
                        </Card>

                        <Card className="p-6">
                            <h3 className="font-bold mb-4">Compass Rose</h3>
                            <div className="flex justify-center">
                                <CompassRose size={200} />
                            </div>
                        </Card>
                    </div>
                </div>

                {/* All Signal Flags Grid */}
                <div className="mt-12">
                    <h2 className="text-2xl font-bold mb-6">All Signal Flags</h2>
                    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-13 gap-4">
                        {Object.keys(signalFlags).map(letter => (
                            <div key={letter} className="text-center">
                                <SignalFlag letter={letter} size={50} />
                                <div className="text-xs font-bold mt-1">{letter}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
