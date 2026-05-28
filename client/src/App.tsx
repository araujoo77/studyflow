import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { TaskProvider } from "./contexts/TaskContext";
import { SubjectProvider } from "./contexts/SubjectContext";
import { GoalProvider } from "./contexts/GoalContext";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Subjects from "./pages/Subjects";
import Goals from "./pages/Goals";
import Calendar from "./pages/Calendar";
import Pomodoro from "./pages/Pomodoro";
import Settings from "./pages/Settings";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/tasks" component={Tasks} />
        <Route path="/subjects" component={Subjects} />
        <Route path="/goals" component={Goals} />
        <Route path="/calendar" component={Calendar} />
        <Route path="/pomodoro" component={Pomodoro} />
        <Route path="/settings" component={Settings} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" switchable>
        <TaskProvider>
          <SubjectProvider>
            <GoalProvider>
              <TooltipProvider>
                <Toaster />
                <Router />
              </TooltipProvider>
            </GoalProvider>
          </SubjectProvider>
        </TaskProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
