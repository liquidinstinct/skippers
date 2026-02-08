import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Check, Anchor, Compass, Radio, Shield, Wrench, BookOpen } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";

interface EquipmentItem {
    name: string;
    description: string;
    required: boolean;
    estimatedCost?: string;
    notes?: string;
}

interface EquipmentCategory {
    id: string;
    name: string;
    icon: React.ReactNode;
    description: string;
    items: EquipmentItem[];
}

const equipmentCategories: EquipmentCategory[] = [
    {
        id: "navigation",
        name: "Navigation Equipment",
        icon: <Compass className="w-5 h-5" />,
        description: "Essential tools for plotting courses and determining position",
        items: [
            { name: "Nautical Charts", description: "Up-to-date charts for your cruising area", required: true, estimatedCost: "$30-100", notes: "Electronic or paper - paper backup recommended" },
            { name: "Parallel Rules or Portland Plotter", description: "For plotting courses on paper charts", required: true, estimatedCost: "$20-40" },
            { name: "Dividers", description: "For measuring distances on charts", required: true, estimatedCost: "$15-30" },
            { name: "Pencils (2B)", description: "Soft pencils for chartwork - can be erased", required: true, estimatedCost: "$5" },
            { name: "Eraser", description: "For correcting plotted courses", required: true, estimatedCost: "$2" },
            { name: "Handheld Compass", description: "For taking bearings", required: true, estimatedCost: "$50-200" },
            { name: "Binoculars (7x50)", description: "Marine binoculars with compass if possible", required: true, estimatedCost: "$100-500", notes: "7x50 is ideal for marine use - good light and stable" },
            { name: "Logbook", description: "Official record of voyage details", required: true, estimatedCost: "$15-30" },
            { name: "Tide Tables", description: "For your cruising area and year", required: true, estimatedCost: "$15-25" },
            { name: "Nautical Almanac", description: "Published annually with tide/celestial data", required: false, estimatedCost: "$30-50" },
            { name: "GPS/Chart Plotter", description: "Electronic navigation aid", required: false, estimatedCost: "$200-2000", notes: "Very useful but not a replacement for traditional nav skills" },
        ]
    },
    {
        id: "safety",
        name: "Safety Equipment",
        icon: <Shield className="w-5 h-5" />,
        description: "Life-saving and emergency equipment required by maritime law",
        items: [
            { name: "Lifejackets", description: "One per person, appropriate size", required: true, estimatedCost: "$50-200 each", notes: "Must be Coast Guard/MNZ approved" },
            { name: "Throwable Flotation Device", description: "Life ring or throwable cushion", required: true, estimatedCost: "$30-100" },
            { name: "Fire Extinguisher", description: "Appropriate size for vessel", required: true, estimatedCost: "$30-80", notes: "Check expiry dates regularly" },
            { name: "First Aid Kit", description: "Marine-specific with waterproof case", required: true, estimatedCost: "$50-150" },
            { name: "Flares", description: "Minimum 2 hand flares, 2 parachute rockets", required: true, estimatedCost: "$100-200", notes: "Check expiry dates - replace when expired" },
            { name: "EPIRB", description: "Emergency Position Indicating Radio Beacon", required: true, estimatedCost: "$300-800", notes: "Must be registered with AMSA/MNZ" },
            { name: "VHF Radio", description: "Fixed or handheld marine VHF", required: true, estimatedCost: "$100-500", notes: "Operators must hold VHF certificate" },
            { name: "Anchor & Rode", description: "Appropriate size for vessel with sufficient chain/rope", required: true, estimatedCost: "$150-500" },
            { name: "Liferaft", description: "Capacity for all persons on board", required: false, estimatedCost: "$1500-5000", notes: "Required for offshore voyages" },
            { name: "MOB Equipment", description: "Man overboard pole, light, drogue", required: false, estimatedCost: "$100-300" },
            { name: "Radar Reflector", description: "Makes vessel visible on radar", required: false, estimatedCost: "$50-200" },
            { name: "Automatic Identification System (AIS)", description: "Transmits vessel identity and position", required: false, estimatedCost: "$200-1000" },
        ]
    },
    {
        id: "communications",
        name: "Communications",
        icon: <Radio className="w-5 h-5" />,
        description: "Equipment for contacting rescue services and other vessels",
        items: [
            { name: "VHF Radio", description: "Primary marine communication", required: true, estimatedCost: "$100-500" },
            { name: "Handheld VHF", description: "Backup waterproof VHF radio", required: false, estimatedCost: "$80-300", notes: "Essential backup if main radio fails" },
            { name: "Satellite Phone", description: "For offshore communication", required: false, estimatedCost: "$500-1500", notes: "Useful beyond VHF range" },
            { name: "Personal Locator Beacon (PLB)", description: "Personal emergency beacon", required: false, estimatedCost: "$250-400", notes: "Smaller than EPIRB, clips to lifejacket" },
            { name: "Mobile Phone (waterproof case)", description: "Backup for coastal communication", required: false, estimatedCost: "$20-50 for case" },
        ]
    },
    {
        id: "tools",
        name: "Tools & Maintenance",
        icon: <Wrench className="w-5 h-5" />,
        description: "For repairs and maintenance while at sea",
        items: [
            { name: "Basic Tool Kit", description: "Screwdrivers, pliers, wrenches, hammer", required: true, estimatedCost: "$50-150" },
            { name: "Spare Parts Kit", description: "Fuses, bulbs, belts, hoses, impeller", required: true, estimatedCost: "$100-300", notes: "Specific to your vessel's engine" },
            { name: "Duct Tape", description: "Universal repair material", required: true, estimatedCost: "$10" },
            { name: "Cable Ties (assorted)", description: "For temporary repairs", required: true, estimatedCost: "$10" },
            { name: "Rope (spare)", description: "Various sizes for repairs", required: true, estimatedCost: "$50-100" },
            { name: "Shackles (assorted)", description: "For rigging repairs", required: true, estimatedCost: "$20-50" },
            { name: "Knife", description: "Sharp, fixed blade, accessible", required: true, estimatedCost: "$30-80" },
            { name: "Multimeter", description: "For electrical troubleshooting", required: false, estimatedCost: "$30-100" },
            { name: "Sealant", description: "Marine silicone and epoxy", required: false, estimatedCost: "$20-40" },
            { name: "Oil & Coolant (spare)", description: "For engine top-ups", required: true, estimatedCost: "$50-100" },
        ]
    },
    {
        id: "study",
        name: "Study Materials",
        icon: <BookOpen className="w-5 h-5" />,
        description: "Books and references for your skipper training",
        items: [
            { name: "Chart No. 1 (INT 1)", description: "Complete guide to chart symbols", required: true, estimatedCost: "$25-40" },
            { name: "COLREGS Book", description: "International Regulations for Preventing Collisions at Sea", required: true, estimatedCost: "$20-30" },
            { name: "IALA Buoyage Guide", description: "Reference for buoy systems", required: true, estimatedCost: "$15-25" },
            { name: "Skipper's Course Manual", description: "Your course textbook", required: true, notes: "Provided with this course" },
            { name: "Meteorology for Seafarers", description: "Weather prediction and interpretation", required: false, estimatedCost: "$40-60" },
            { name: "Reeds Nautical Almanac", description: "Comprehensive annual reference", required: false, estimatedCost: "$50-70" },
            { name: "Signal Flags Reference Card", description: "Laminated quick reference", required: false, estimatedCost: "$10-15" },
        ]
    },
    {
        id: "personal",
        name: "Personal Gear",
        icon: <Anchor className="w-5 h-5" />,
        description: "Personal items for comfort and safety at sea",
        items: [
            { name: "Foul Weather Gear", description: "Waterproof jacket and trousers", required: true, estimatedCost: "$150-500" },
            { name: "Non-slip Footwear", description: "Deck shoes or sailing boots", required: true, estimatedCost: "$50-200" },
            { name: "Sunglasses (polarized)", description: "Reduces glare from water", required: true, estimatedCost: "$50-200" },
            { name: "Sun Protection", description: "Hat, sunscreen SPF50+", required: true, estimatedCost: "$20-50" },
            { name: "Gloves", description: "Sailing gloves for line handling", required: false, estimatedCost: "$20-50" },
            { name: "Safety Harness", description: "For clipping on in rough weather", required: false, estimatedCost: "$80-200", notes: "Essential for offshore sailing" },
            { name: "Headlamp", description: "Hands-free light (red mode preferred)", required: true, estimatedCost: "$20-50" },
            { name: "Watch", description: "Waterproof, preferably with tide function", required: true, estimatedCost: "$50-300" },
            { name: "Seasickness Medication", description: "Prevention is better than cure", required: false, estimatedCost: "$10-30" },
        ]
    },
];

export default function Equipment() {
    const [expandedCategories, setExpandedCategories] = useState<string[]>(equipmentCategories.map(c => c.id));
    const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

    const toggleCategory = (id: string) => {
        setExpandedCategories(prev =>
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    };

    const toggleItem = (itemKey: string) => {
        setCheckedItems(prev => {
            const newSet = new Set(prev);
            if (newSet.has(itemKey)) {
                newSet.delete(itemKey);
            } else {
                newSet.add(itemKey);
            }
            return newSet;
        });
    };

    const totalItems = equipmentCategories.flatMap(c => c.items).length;
    const requiredItems = equipmentCategories.flatMap(c => c.items.filter(i => i.required)).length;
    const checkedCount = checkedItems.size;

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <div className="container py-8">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                    <Link href="/" className="hover:text-accent">Home</Link>
                    <ChevronRight className="w-4 h-4" />
                    <span>Equipment List</span>
                </div>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Equipment Checklist</h1>
                        <p className="text-muted-foreground">
                            Essential equipment needed to complete your Skipper's Course and operate safely at sea.
                        </p>
                    </div>

                    <Card className="p-4 text-center min-w-[200px]">
                        <div className="text-3xl font-bold text-accent">{checkedCount}/{totalItems}</div>
                        <div className="text-sm text-muted-foreground">Items Acquired</div>
                        <div className="text-xs text-muted-foreground mt-1">{requiredItems} required items</div>
                    </Card>
                </div>

                {/* Summary */}
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
                    {equipmentCategories.map(category => {
                        const categoryChecked = category.items.filter(item =>
                            checkedItems.has(`${category.id}-${item.name}`)
                        ).length;
                        return (
                            <Card key={category.id} className="p-4 text-center">
                                <div className="mb-2">{category.icon}</div>
                                <div className="font-bold text-sm">{category.name}</div>
                                <div className="text-xs text-muted-foreground">
                                    {categoryChecked}/{category.items.length}
                                </div>
                            </Card>
                        );
                    })}
                </div>

                {/* Equipment Categories */}
                <div className="space-y-6">
                    {equipmentCategories.map(category => (
                        <Card key={category.id} className="overflow-hidden">
                            <button
                                onClick={() => toggleCategory(category.id)}
                                className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-accent/10 text-accent rounded-lg">
                                        {category.icon}
                                    </div>
                                    <div className="text-left">
                                        <h2 className="font-bold">{category.name}</h2>
                                        <p className="text-sm text-muted-foreground">{category.description}</p>
                                    </div>
                                </div>
                                <ChevronRight className={`w-5 h-5 transition-transform ${expandedCategories.includes(category.id) ? 'rotate-90' : ''
                                    }`} />
                            </button>

                            {expandedCategories.includes(category.id) && (
                                <div className="border-t border-border">
                                    <table className="w-full">
                                        <thead className="bg-muted/30">
                                            <tr>
                                                <th className="text-left p-3 text-sm font-medium w-10">✓</th>
                                                <th className="text-left p-3 text-sm font-medium">Item</th>
                                                <th className="text-left p-3 text-sm font-medium hidden md:table-cell">Description</th>
                                                <th className="text-left p-3 text-sm font-medium w-24">Est. Cost</th>
                                                <th className="text-left p-3 text-sm font-medium w-24">Required</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {category.items.map((item, index) => {
                                                const itemKey = `${category.id}-${item.name}`;
                                                const isChecked = checkedItems.has(itemKey);
                                                return (
                                                    <tr
                                                        key={index}
                                                        className={`border-t border-border hover:bg-muted/20 transition-colors cursor-pointer ${isChecked ? 'bg-green-50 dark:bg-green-900/10' : ''
                                                            }`}
                                                        onClick={() => toggleItem(itemKey)}
                                                    >
                                                        <td className="p-3">
                                                            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${isChecked
                                                                ? 'bg-green-500 border-green-500 text-white'
                                                                : 'border-gray-300 dark:border-gray-600'
                                                                }`}>
                                                                {isChecked && <Check className="w-3 h-3" />}
                                                            </div>
                                                        </td>
                                                        <td className="p-3">
                                                            <div className={`font-medium ${isChecked ? 'line-through text-muted-foreground' : ''}`}>
                                                                {item.name}
                                                            </div>
                                                            {item.notes && (
                                                                <div className="text-xs text-muted-foreground mt-1">{item.notes}</div>
                                                            )}
                                                        </td>
                                                        <td className="p-3 text-sm text-muted-foreground hidden md:table-cell">
                                                            {item.description}
                                                        </td>
                                                        <td className="p-3 text-sm">
                                                            {item.estimatedCost || "-"}
                                                        </td>
                                                        <td className="p-3">
                                                            {item.required ? (
                                                                <Badge className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300">
                                                                    Required
                                                                </Badge>
                                                            ) : (
                                                                <Badge variant="outline">Optional</Badge>
                                                            )}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </Card>
                    ))}
                </div>

                {/* Estimated Total */}
                <Card className="mt-8 p-6">
                    <h3 className="font-bold text-lg mb-4">Cost Estimate Summary</h3>
                    <p className="text-muted-foreground mb-4">
                        A complete set of required equipment typically costs between <strong>$1,500 - $3,500 NZD</strong> depending on quality and brand choices.
                        Many items may already be on your vessel or can be sourced second-hand.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link href="/study">
                            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                                <BookOpen className="mr-2 w-4 h-4" /> Continue Learning
                            </Button>
                        </Link>
                        <Button variant="outline" onClick={() => window.print()}>
                            Print Checklist
                        </Button>
                    </div>
                </Card>
            </div>
        </div>
    );
}
