import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTheme } from "@/contexts/ThemeContext";
import { useProgress } from "@/contexts/ProgressContext";
import { useSearch } from "@/hooks/useSearch";
import { Link, useLocation } from "wouter";
import { Sun, Moon, Search, X, Compass, ChevronRight, Menu } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function Header() {
    const { theme, toggleTheme } = useTheme();
    const { progress } = useProgress();
    const { query, setQuery, results, isOpen, setIsOpen, clearSearch } = useSearch();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [, navigate] = useLocation();
    const searchRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Close search when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [setIsOpen]);

    // Keyboard shortcut for search (Ctrl+K or Cmd+K)
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
                event.preventDefault();
                setIsOpen(true);
                inputRef.current?.focus();
            }
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        }
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [setIsOpen]);

    const handleResultClick = (moduleId: number, sectionIndex: number) => {
        navigate(`/module/${moduleId}?section=${sectionIndex}`);
        clearSearch();
    };

    return (
        <header className="bg-primary text-primary-foreground sticky top-0 z-50">
            <div className="container py-3">
                <div className="flex items-center justify-between gap-4">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <Compass className="w-6 h-6 text-accent" />
                        <span className="font-bold text-lg hidden sm:inline">Skipper's Course</span>
                    </Link>

                    {/* Search Bar - Desktop */}
                    <div ref={searchRef} className="relative flex-1 max-w-md hidden md:block">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-foreground/60" />
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Search modules... (Ctrl+K)"
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setIsOpen(true);
                                }}
                                onFocus={() => setIsOpen(true)}
                                className="w-full pl-10 pr-10 py-2 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent"
                            />
                            {query && (
                                <button
                                    onClick={clearSearch}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-foreground/60 hover:text-primary-foreground"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {/* Search Results Dropdown */}
                        {isOpen && results.length > 0 && (
                            <Card className="absolute top-full mt-2 w-full max-h-80 overflow-y-auto shadow-xl z-50">
                                {results.map((result, index) => (
                                    <button
                                        key={`${result.module.id}-${result.sectionIndex}-${index}`}
                                        onClick={() => handleResultClick(result.module.id, result.sectionIndex)}
                                        className="w-full text-left p-3 hover:bg-muted border-b border-border last:border-0 transition-colors"
                                    >
                                        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                            Module {result.module.id}: {result.module.title}
                                        </div>
                                        <div className="text-xs text-muted-foreground mt-1 line-clamp-1">
                                            {result.sectionTitle} • {result.matchedContent}
                                        </div>
                                    </button>
                                ))}
                            </Card>
                        )}

                        {isOpen && query.length >= 2 && results.length === 0 && (
                            <Card className="absolute top-full mt-2 w-full p-4 text-center text-muted-foreground shadow-xl">
                                No results found for "{query}"
                            </Card>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        {/* Progress Badge */}
                        {progress.overallProgress > 0 && (
                            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-sm">
                                <div className="w-2 h-2 rounded-full bg-accent" />
                                {progress.overallProgress}% Complete
                            </div>
                        )}

                        {/* Quiz Link */}
                        <Link href="/quiz">
                            <Button variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10 hidden sm:flex">
                                Quiz
                            </Button>
                        </Link>

                        {/* Dark Mode Toggle */}
                        <Button
                            variant="ghost"
                            className="text-primary-foreground hover:bg-primary-foreground/10"
                            onClick={toggleTheme}
                            aria-label="Toggle dark mode"
                        >
                            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                        </Button>

                        {/* Mobile Menu Button */}
                        <Button
                            variant="ghost"
                            className="text-primary-foreground hover:bg-primary-foreground/10 md:hidden"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <Menu className="w-5 h-5" />
                        </Button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="mt-4 pt-4 border-t border-primary-foreground/20 md:hidden">
                        {/* Mobile Search */}
                        <div className="relative mb-4">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-foreground/60" />
                            <input
                                type="text"
                                placeholder="Search modules..."
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setIsOpen(true);
                                }}
                                className="w-full pl-10 pr-4 py-2 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                            />
                        </div>

                        {/* Mobile Search Results */}
                        {isOpen && results.length > 0 && (
                            <div className="mb-4 bg-card rounded-lg overflow-hidden">
                                {results.slice(0, 5).map((result, index) => (
                                    <button
                                        key={`mobile-${result.module.id}-${index}`}
                                        onClick={() => {
                                            handleResultClick(result.module.id, result.sectionIndex);
                                            setMobileMenuOpen(false);
                                        }}
                                        className="w-full text-left p-3 hover:bg-muted border-b border-border last:border-0"
                                    >
                                        <div className="text-sm font-medium text-foreground">
                                            Module {result.module.id}: {result.module.title}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Mobile Nav Links */}
                        <div className="space-y-2">
                            <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                                <Button variant="ghost" className="w-full justify-start text-primary-foreground hover:bg-primary-foreground/10">
                                    All Modules
                                </Button>
                            </Link>
                            <Link href="/quiz" onClick={() => setMobileMenuOpen(false)}>
                                <Button variant="ghost" className="w-full justify-start text-primary-foreground hover:bg-primary-foreground/10">
                                    Take Quiz
                                </Button>
                            </Link>
                            {progress.lastModuleId && (
                                <Link href={`/module/${progress.lastModuleId}`} onClick={() => setMobileMenuOpen(false)}>
                                    <Button className="w-full justify-between bg-accent hover:bg-accent/90 text-accent-foreground">
                                        Continue Learning
                                        <ChevronRight className="w-4 h-4" />
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
