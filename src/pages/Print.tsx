import { moduleContents } from '@/data/modules';
import { useProgress } from '@/contexts/ProgressContext';
import { useRef } from 'react';

export default function PrintView() {
    const { progress } = useProgress();
    const printRef = useRef<HTMLDivElement>(null);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Print Button - Hidden when printing */}
            <div className="print:hidden sticky top-0 bg-primary text-primary-foreground p-4 flex items-center justify-between z-50">
                <span className="font-bold">Print Preview</span>
                <button
                    onClick={handlePrint}
                    className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
                >
                    Print / Save as PDF
                </button>
            </div>

            {/* Printable Content */}
            <div ref={printRef} className="p-8 max-w-4xl mx-auto print:p-0 print:max-w-none">
                {/* Cover Page */}
                <div className="text-center mb-12 print:mb-8 print:page-break-after">
                    <h1 className="text-4xl font-bold text-primary mb-4 print:text-3xl">
                        AI Skipper's Course
                    </h1>
                    <p className="text-xl text-muted-foreground mb-8">
                        Comprehensive Maritime Education
                    </p>
                    <div className="inline-block border-2 border-primary rounded-lg p-6">
                        <p className="text-lg">Your Progress: <strong>{progress.overallProgress}%</strong></p>
                        <p className="text-sm text-muted-foreground mt-2">
                            {Object.values(progress.modules).reduce((sum, m) => sum + m.completedSections.length, 0)} sections completed
                        </p>
                    </div>
                    <p className="mt-8 text-sm text-muted-foreground">
                        © 2026 Daniel Mellers. All rights reserved.
                    </p>
                </div>

                {/* Table of Contents */}
                <div className="mb-12 print:mb-8 print:page-break-after">
                    <h2 className="text-2xl font-bold text-primary mb-6">Table of Contents</h2>
                    <div className="space-y-2">
                        {moduleContents.map((module) => {
                            const moduleProgress = progress.modules[module.id];
                            const completedCount = moduleProgress?.completedSections.length || 0;
                            return (
                                <div key={module.id} className="flex items-center justify-between py-2 border-b border-muted">
                                    <span>
                                        <strong>Module {module.id}:</strong> {module.title}
                                    </span>
                                    <span className="text-muted-foreground text-sm">
                                        {completedCount}/{module.sections.length} sections
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Module Content */}
                {moduleContents.map((module) => {
                    const moduleProgress = progress.modules[module.id];
                    return (
                        <div key={module.id} className="mb-12 print:mb-8 print:page-break-before">
                            <div className="border-b-2 border-primary pb-4 mb-6">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className={`px-2 py-1 text-xs rounded ${module.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                                        module.difficulty === 'Intermediate' ? 'bg-blue-100 text-blue-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                        {module.difficulty}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                        {module.estimatedHours} hours
                                    </span>
                                </div>
                                <h2 className="text-2xl font-bold text-primary">
                                    Module {module.id}: {module.title}
                                </h2>
                                <p className="text-muted-foreground mt-2">{module.description}</p>
                            </div>

                            {/* Learning Objectives */}
                            <div className="mb-6">
                                <h3 className="text-lg font-bold mb-3">Learning Objectives</h3>
                                <ul className="list-disc list-inside space-y-1">
                                    {module.learningObjectives.map((obj, i) => (
                                        <li key={i} className="text-muted-foreground">{obj}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Sections */}
                            {module.sections.map((section, sectionIndex) => {
                                const isCompleted = moduleProgress?.completedSections.includes(sectionIndex);
                                return (
                                    <div key={sectionIndex} className="mb-6 pl-4 border-l-2 border-muted">
                                        <h4 className="font-bold mb-3 flex items-center gap-2">
                                            {isCompleted && <span className="text-green-500">✓</span>}
                                            Section {sectionIndex + 1}: {section.title}
                                        </h4>
                                        <ul className="space-y-2">
                                            {section.content.map((item, i) => (
                                                <li key={i} className="text-muted-foreground text-sm pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-accent">
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                );
                            })}
                        </div>
                    );
                })}
            </div>

            {/* Print Styles */}
            <style>{`
        @media print {
          body { 
            font-size: 11pt; 
            line-height: 1.4;
          }
          .print\\:hidden { display: none !important; }
          .print\\:page-break-after { page-break-after: always; }
          .print\\:page-break-before { page-break-before: always; }
          .print\\:mb-8 { margin-bottom: 2rem; }
          .print\\:p-0 { padding: 0; }
          .print\\:max-w-none { max-width: none; }
          .print\\:text-3xl { font-size: 1.875rem; }
        }
      `}</style>
        </div>
    );
}
