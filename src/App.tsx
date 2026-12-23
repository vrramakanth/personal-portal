import { lazy, Suspense } from "react";
import { Switch, Route } from "wouter";
import Home from "@/pages/home";

const Resume = lazy(() => import("@/pages/resume"));
const NotFound = lazy(() => import("@/pages/not-found"));

function Router() {
  return (
    <Suspense fallback={null}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/resume" component={Resume} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return <Router />;
}

export default App;
