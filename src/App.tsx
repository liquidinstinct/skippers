import { Route, Switch } from 'wouter'
import { ThemeProvider } from './contexts/ThemeContext'
import { ProgressProvider } from './contexts/ProgressContext'
import Home from './pages/Home'
import ModulePage from './pages/Module'
import QuizPage from './pages/Quiz'
import PrintView from './pages/Print'
import StudyBook from './pages/StudyBook'
import Flashcards from './pages/Flashcards'
import Equipment from './pages/Equipment'

function AppContent() {
    return (
        <Switch>
            <Route path="/" component={Home} />
            <Route path="/module/:id" component={ModulePage} />
            <Route path="/quiz" component={QuizPage} />
            <Route path="/quiz/:moduleId" component={QuizPage} />
            <Route path="/print" component={PrintView} />
            <Route path="/study" component={StudyBook} />
            <Route path="/study/:moduleId" component={StudyBook} />
            <Route path="/flashcards" component={Flashcards} />
            <Route path="/equipment" component={Equipment} />
            <Route>
                <div className="min-h-screen flex items-center justify-center">
                    <h1 className="text-2xl font-bold">404 - Page Not Found</h1>
                </div>
            </Route>
        </Switch>
    )
}

function App() {
    return (
        <ThemeProvider>
            <ProgressProvider>
                <div className="min-h-screen bg-background text-foreground">
                    <AppContent />
                </div>
            </ProgressProvider>
        </ThemeProvider>
    )
}

export default App
