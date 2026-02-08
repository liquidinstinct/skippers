import { useState, useMemo } from 'react';
import { moduleContents, ModuleContent } from '@/data/modules';

interface SearchResult {
    module: ModuleContent;
    sectionIndex: number;
    sectionTitle: string;
    matchedContent: string;
    matchType: 'title' | 'description' | 'objective' | 'content';
}

export function useSearch() {
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    const results = useMemo<SearchResult[]>(() => {
        if (!query.trim() || query.length < 2) return [];

        const searchTerm = query.toLowerCase();
        const matches: SearchResult[] = [];

        moduleContents.forEach(module => {
            // Search module title
            if (module.title.toLowerCase().includes(searchTerm)) {
                matches.push({
                    module,
                    sectionIndex: 0,
                    sectionTitle: module.title,
                    matchedContent: module.title,
                    matchType: 'title',
                });
            }

            // Search module description
            if (module.description.toLowerCase().includes(searchTerm)) {
                matches.push({
                    module,
                    sectionIndex: 0,
                    sectionTitle: module.title,
                    matchedContent: module.description,
                    matchType: 'description',
                });
            }

            // Search learning objectives
            module.learningObjectives.forEach(objective => {
                if (objective.toLowerCase().includes(searchTerm)) {
                    matches.push({
                        module,
                        sectionIndex: 0,
                        sectionTitle: 'Learning Objectives',
                        matchedContent: objective,
                        matchType: 'objective',
                    });
                }
            });

            // Search section content
            module.sections.forEach((section, sectionIndex) => {
                if (section.title.toLowerCase().includes(searchTerm)) {
                    matches.push({
                        module,
                        sectionIndex,
                        sectionTitle: section.title,
                        matchedContent: section.title,
                        matchType: 'content',
                    });
                }

                section.content.forEach(item => {
                    if (item.toLowerCase().includes(searchTerm)) {
                        matches.push({
                            module,
                            sectionIndex,
                            sectionTitle: section.title,
                            matchedContent: item,
                            matchType: 'content',
                        });
                    }
                });
            });
        });

        // Limit results and remove duplicates by module+section
        const seen = new Set<string>();
        return matches.filter(result => {
            const key = `${result.module.id}-${result.sectionIndex}-${result.matchType}`;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        }).slice(0, 20);
    }, [query]);

    return {
        query,
        setQuery,
        results,
        isOpen,
        setIsOpen,
        clearSearch: () => {
            setQuery('');
            setIsOpen(false);
        },
    };
}
