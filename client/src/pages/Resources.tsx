import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Download, ExternalLink, HelpCircle, FileText, Map, Zap } from "lucide-react";

/**
 * Design Philosophy: Maritime Heritage Modernism
 * - Deep navy and cream palette with brass gold accents
 * - Playfair Display for headings, Lato for body text
 */

interface FAQItem {
  question: string;
  answer: string;
  category: "Navigation" | "Engineering" | "Seamanship" | "Exam" | "General";
}

const faqItems: FAQItem[] = [
  {
    category: "Navigation",
    question: "What is the difference between true bearing and magnetic bearing?",
    answer:
      "True bearing is measured from true north (geographic north), while magnetic bearing is measured from magnetic north. The difference between them is called variation, which changes depending on your location on Earth. When converting between true and magnetic bearings, you must apply the variation correction.",
  },
  {
    category: "Navigation",
    question: "How do I calculate tidal height at a secondary port?",
    answer:
      "Use the Admiralty method: find the standard port closest to your secondary port, look up the tidal height at that standard port, then apply the corrections listed for your secondary port. These corrections account for the time and height differences between the standard and secondary ports.",
  },
  {
    category: "Navigation",
    question: "What is the rule of twelfths for tidal streams?",
    answer:
      "The rule of twelfths is a quick approximation for tidal height changes: 1/12 in the first hour, 2/12 in the second hour, 3/12 in the third hour, 3/12 in the fourth hour, 2/12 in the fifth hour, and 1/12 in the sixth hour. This helps estimate water depth at any time without detailed calculations.",
  },
  {
    category: "Engineering",
    question: "What are the main components of a marine diesel engine?",
    answer:
      "Key components include cylinders, pistons, crankshaft, fuel injectors, turbocharger, cooling system, lubrication system, air intake, and exhaust manifold. Each system works together to convert fuel into mechanical power efficiently.",
  },
  {
    category: "Engineering",
    question: "How often should I check engine oil and coolant?",
    answer:
      "Daily checks are essential before starting the engine. Check oil level with the dipstick and coolant level in the expansion tank. Both should be at the recommended levels. Regular monitoring prevents engine damage and ensures safe operation.",
  },
  {
    category: "Engineering",
    question: "What should I do if the engine temperature gauge shows high?",
    answer:
      "Stop the engine immediately and allow it to cool. Check coolant level and top up if necessary. Inspect for leaks in the cooling system. Check that the raw water intake is not blocked. If problems persist, do not restart the engine and seek professional assistance.",
  },
  {
    category: "Seamanship",
    question: "What is the proper scope for anchoring?",
    answer:
      "Scope is the ratio of anchor chain length to water depth. A scope of at least 5:1 is recommended for good holding (5 meters of chain for every 1 meter of depth). In poor holding ground or strong winds, use 7:1 or 8:1 scope for better security.",
  },
  {
    category: "Seamanship",
    question: "How do I identify a safe anchorage?",
    answer:
      "Look for good holding ground (mud or sand, not rock), adequate depth for your vessel, shelter from wind and waves, clear of shipping lanes, and away from hazards like rocks or wrecks. Check the chart for anchoring symbols and read the sailing directions for local recommendations.",
  },
  {
    category: "Seamanship",
    question: "What is the proper technique for a man overboard recovery?",
    answer:
      "Immediately throw a life buoy, mark the position, and keep the person in sight. Execute a controlled turn to return to the person. Approach from downwind/downcurrent. Use a recovery line or boarding ladder. Have crew ready to assist. Practice this procedure regularly.",
  },
  {
    category: "Exam",
    question: "What topics are covered on the skipper's ticket exam?",
    answer:
      "The exam covers navigation (30%), COLREGS and safety (25%), seamanship (20%), engineering (15%), and meteorology (10%). Each section includes multiple-choice questions, chart work exercises, and scenario-based problems. Review all course modules thoroughly.",
  },
  {
    category: "Exam",
    question: "How much time is allowed for the examination?",
    answer:
      "Examination duration varies by authority, but typically allows 3-4 hours for written sections and additional time for chart work exercises. Check with your local maritime authority for specific timing. Arrive early to familiarize yourself with the exam room.",
  },
  {
    category: "General",
    question: "Can I use electronic charts instead of paper charts?",
    answer:
      "Yes, electronic charts (ECDIS) are widely accepted and increasingly preferred. However, you should understand paper chart reading as a backup. Many exams still include paper chart work. Familiarity with both systems is essential for modern skippers.",
  },
];

const resources = [
  {
    title: "Chart No. 1: Symbols, Abbreviations, and Terms",
    description: "Official reference for all nautical chart symbols used internationally",
    icon: <Map className="w-6 h-6" />,
    link: "#",
    type: "Reference",
  },
  {
    title: "Admiralty Tide Tables",
    description: "Official tide predictions for standard and secondary ports worldwide",
    icon: <Zap className="w-6 h-6" />,
    link: "#",
    type: "Reference",
  },
  {
    title: "International Regulations for Preventing Collisions at Sea (COLREGS)",
    description: "Complete COLREGS text with explanatory notes and diagrams",
    icon: <FileText className="w-6 h-6" />,
    link: "#",
    type: "Regulation",
  },
  {
    title: "RYA Navigation Handbook",
    description: "Comprehensive guide to navigation theory and practice",
    icon: <BookOpen className="w-6 h-6" />,
    link: "#",
    type: "Textbook",
  },
  {
    title: "Nautical Almanac",
    description: "Annual publication with astronomical data for celestial navigation",
    icon: <FileText className="w-6 h-6" />,
    link: "#",
    type: "Reference",
  },
  {
    title: "Sailing Directions (Pilot Books)",
    description: "Detailed information about ports, harbors, and coastal navigation",
    icon: <BookOpen className="w-6 h-6" />,
    link: "#",
    type: "Reference",
  },
];

const categories: Array<"Navigation" | "Engineering" | "Seamanship" | "Exam" | "General"> = [
  "Navigation",
  "Engineering",
  "Seamanship",
  "Exam",
  "General",
];

export default function Resources() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="container text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">Learning Resources & FAQ</h1>
          <p className="text-lg max-w-2xl mx-auto opacity-90">
            Find answers to common questions and access essential reference materials for your skipper's course.
          </p>
        </div>
      </section>

      {/* Resources Section */}
      <section className="container py-12 md:py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Essential Resources</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {resources.map((resource, index) => (
            <Card key={index} className="card-maritime p-6 flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="p-3 bg-accent/10 rounded-lg text-accent">{resource.icon}</div>
                <Badge variant="outline">{resource.type}</Badge>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{resource.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 flex-1">{resource.description}</p>
              <Button variant="outline" className="w-full gap-2">
                <Download className="w-4 h-4" />
                Access Resource
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Frequently Asked Questions</h2>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {categories.map((category) => (
              <Button key={category} variant="outline" className="hover:bg-accent hover:text-accent-foreground">
                {category}
              </Button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-3xl mx-auto space-y-4">
            {categories.map((category) => (
              <div key={category}>
                <h3 className="text-xl font-bold text-foreground mb-4 mt-8">{category}</h3>
                <div className="space-y-3">
                  {faqItems
                    .filter((item) => item.category === category)
                    .map((item, index) => (
                      <Card key={index} className="card-maritime overflow-hidden">
                        <Accordion type="single" collapsible className="w-full">
                          <AccordionItem value={`${category}-${index}`} className="border-none">
                            <AccordionTrigger className="px-6 py-4 hover:bg-muted/50 [&[data-state=open]>svg]:rotate-180">
                              <div className="flex items-start gap-3 text-left">
                                <HelpCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                                <span className="font-medium text-foreground">{item.question}</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-4 text-muted-foreground border-t border-border pt-4">
                              {item.answer}
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </Card>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Study Tips Section */}
      <section className="container py-12 md:py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Study Tips for Success</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="card-maritime p-6">
            <h3 className="text-xl font-bold text-foreground mb-4">Create a Study Schedule</h3>
            <p className="text-muted-foreground mb-4">
              Dedicate consistent time to studying each week. Break the course into manageable sections and study one module at a time. Consistency is more effective than cramming.
            </p>
            <ul className="space-y-2 text-sm text-foreground">
              <li>• Study 1-2 hours daily for 8-12 weeks</li>
              <li>• Focus on one module per week</li>
              <li>• Review previous modules regularly</li>
              <li>• Take practice exams weekly</li>
            </ul>
          </Card>

          <Card className="card-maritime p-6">
            <h3 className="text-xl font-bold text-foreground mb-4">Master Chart Work</h3>
            <p className="text-muted-foreground mb-4">
              Chart work is essential and requires hands-on practice. Use real nautical charts and practice plotting positions, courses, and fixes daily.
            </p>
            <ul className="space-y-2 text-sm text-foreground">
              <li>• Practice with actual nautical charts</li>
              <li>• Use proper plotting instruments</li>
              <li>• Solve navigation problems daily</li>
              <li>• Understand symbols and abbreviations</li>
            </ul>
          </Card>

          <Card className="card-maritime p-6">
            <h3 className="text-xl font-bold text-foreground mb-4">Focus on Weak Areas</h3>
            <p className="text-muted-foreground mb-4">
              Identify topics where you struggle and dedicate extra time to them. Use quizzes to assess understanding and target your study efforts.
            </p>
            <ul className="space-y-2 text-sm text-foreground">
              <li>• Take diagnostic quizzes</li>
              <li>• Identify weak topics</li>
              <li>• Study difficult subjects first</li>
              <li>• Seek additional resources</li>
            </ul>
          </Card>

          <Card className="card-maritime p-6">
            <h3 className="text-xl font-bold text-foreground mb-4">Join Study Groups</h3>
            <p className="text-muted-foreground mb-4">
              Studying with others helps reinforce learning and provides different perspectives on difficult concepts. Discuss scenarios and quiz each other.
            </p>
            <ul className="space-y-2 text-sm text-foreground">
              <li>• Find local sailing clubs</li>
              <li>• Join online study groups</li>
              <li>• Discuss complex topics</li>
              <li>• Quiz each other regularly</li>
            </ul>
          </Card>

          <Card className="card-maritime p-6">
            <h3 className="text-xl font-bold text-foreground mb-4">Practice Scenario-Based Learning</h3>
            <p className="text-muted-foreground mb-4">
              Apply knowledge to real-world scenarios. Practice making decisions in navigation, safety, and seamanship situations.
            </p>
            <ul className="space-y-2 text-sm text-foreground">
              <li>• Work through case studies</li>
              <li>• Practice decision-making</li>
              <li>• Simulate emergency procedures</li>
              <li>• Apply theory to practice</li>
            </ul>
          </Card>

          <Card className="card-maritime p-6">
            <h3 className="text-xl font-bold text-foreground mb-4">Use Multiple Resources</h3>
            <p className="text-muted-foreground mb-4">
              Don't rely on a single source. Use textbooks, online courses, videos, and practical experience to build comprehensive understanding.
            </p>
            <ul className="space-y-2 text-sm text-foreground">
              <li>• Read multiple textbooks</li>
              <li>• Watch instructional videos</li>
              <li>• Practice on actual vessels</li>
              <li>• Consult reference materials</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="container text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Still Have Questions?</h2>
          <p className="text-lg max-w-2xl mx-auto opacity-90">
            Contact our support team for personalized assistance with your skipper's course.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Contact Support <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
              Email Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
