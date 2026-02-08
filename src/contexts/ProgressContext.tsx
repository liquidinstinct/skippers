import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface ModuleProgress {
    completedSections: number[];
    lastAccessedSection: number;
    lastAccessedAt: string;
}

interface ProgressData {
    modules: Record<number, ModuleProgress>;
    overallProgress: number;
    lastModuleId: number | null;
}

interface ProgressContextType {
    progress: ProgressData;
    markSectionComplete: (moduleId: number, sectionIndex: number) => void;
    markSectionIncomplete: (moduleId: number, sectionIndex: number) => void;
    getModuleProgress: (moduleId: number) => ModuleProgress | undefined;
    setLastAccessedSection: (moduleId: number, sectionIndex: number) => void;
    resetProgress: () => void;
}

const defaultProgress: ProgressData = {
    modules: {},
    overallProgress: 0,
    lastModuleId: null,
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

const STORAGE_KEY = 'skipper-progress';

function calculateOverallProgress(modules: Record<number, ModuleProgress>, totalSections: number): number {
    const completedCount = Object.values(modules).reduce(
        (sum, m) => sum + m.completedSections.length,
        0
    );
    return totalSections > 0 ? Math.round((completedCount / totalSections) * 100) : 0;
}

export function ProgressProvider({ children, totalSections = 56 }: { children: ReactNode; totalSections?: number }) {
    const [progress, setProgress] = useState<ProgressData>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                try {
                    return JSON.parse(saved);
                } catch {
                    return defaultProgress;
                }
            }
        }
        return defaultProgress;
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }, [progress]);

    const markSectionComplete = (moduleId: number, sectionIndex: number) => {
        setProgress(prev => {
            const moduleProgress = prev.modules[moduleId] || {
                completedSections: [],
                lastAccessedSection: 0,
                lastAccessedAt: new Date().toISOString(),
            };

            if (moduleProgress.completedSections.includes(sectionIndex)) {
                return prev;
            }

            const newModules = {
                ...prev.modules,
                [moduleId]: {
                    ...moduleProgress,
                    completedSections: [...moduleProgress.completedSections, sectionIndex],
                    lastAccessedAt: new Date().toISOString(),
                },
            };

            return {
                ...prev,
                modules: newModules,
                overallProgress: calculateOverallProgress(newModules, totalSections),
                lastModuleId: moduleId,
            };
        });
    };

    const markSectionIncomplete = (moduleId: number, sectionIndex: number) => {
        setProgress(prev => {
            const moduleProgress = prev.modules[moduleId];
            if (!moduleProgress) return prev;

            const newModules = {
                ...prev.modules,
                [moduleId]: {
                    ...moduleProgress,
                    completedSections: moduleProgress.completedSections.filter(i => i !== sectionIndex),
                    lastAccessedAt: new Date().toISOString(),
                },
            };

            return {
                ...prev,
                modules: newModules,
                overallProgress: calculateOverallProgress(newModules, totalSections),
            };
        });
    };

    const getModuleProgress = (moduleId: number) => {
        return progress.modules[moduleId];
    };

    const setLastAccessedSection = (moduleId: number, sectionIndex: number) => {
        setProgress(prev => {
            const moduleProgress = prev.modules[moduleId] || {
                completedSections: [],
                lastAccessedSection: 0,
                lastAccessedAt: new Date().toISOString(),
            };

            return {
                ...prev,
                modules: {
                    ...prev.modules,
                    [moduleId]: {
                        ...moduleProgress,
                        lastAccessedSection: sectionIndex,
                        lastAccessedAt: new Date().toISOString(),
                    },
                },
                lastModuleId: moduleId,
            };
        });
    };

    const resetProgress = () => {
        setProgress(defaultProgress);
        localStorage.removeItem(STORAGE_KEY);
    };

    return (
        <ProgressContext.Provider value={{
            progress,
            markSectionComplete,
            markSectionIncomplete,
            getModuleProgress,
            setLastAccessedSection,
            resetProgress,
        }}>
            {children}
        </ProgressContext.Provider>
    );
}

export function useProgress() {
    const context = useContext(ProgressContext);
    if (!context) {
        throw new Error('useProgress must be used within a ProgressProvider');
    }
    return context;
}
