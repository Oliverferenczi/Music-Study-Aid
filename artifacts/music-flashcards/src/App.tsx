import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import NotFound from "@/pages/not-found";

import { Shell } from "@/components/layout/Shell";
import Home from "@/pages/Home";
import Flashcards from "@/pages/Flashcards";
import DeckSetup from "@/pages/DeckSetup";
import Study from "@/pages/Study";
import StudySession from "@/pages/StudySession";
import Progress from "@/pages/Progress";
import Edit from "@/pages/Edit";
import Test from "@/pages/Test";
import Resources from "@/pages/Resources";

const queryClient = new QueryClient();

function Router() {
  return (
    <Shell>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/flashcards" component={Flashcards} />
        <Route path="/study-session" component={StudySession} />
        <Route path="/decks/:id" component={DeckSetup} />
        <Route path="/study/:id" component={Study} />
        <Route path="/progress" component={Progress} />
        <Route path="/edit" component={Edit} />
        <Route path="/resources" component={Resources} />
        <Route path="/test" component={Test} />
        <Route path="/test/:id" component={Test} />
        <Route component={NotFound} />
      </Switch>
    </Shell>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
          <SpeedInsights />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
