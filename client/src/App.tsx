import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Info from "@/pages/info";
import RSVP from "@/pages/rsvp";
import DressCode from "@/pages/dress-code";
import InspirationBoard from "@/pages/inspiration";
import Registry from "@/pages/registry";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/info" component={Info} />
      <Route path="/dress-code" component={DressCode} />
      <Route path="/inspiration" component={InspirationBoard} />
      <Route path="/registry" component={Registry} />
      <Route path="/rsvp" component={RSVP} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
