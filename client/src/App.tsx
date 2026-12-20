import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import ChatWidget from "./components/ChatWidget";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import RFPAgent from "./pages/RFPAgent";
import Article from "./pages/Article";
import HowItWorks from "./pages/HowItWorks";
import Speaking from "./pages/Speaking";
import Insights from "./pages/Insights";
import Building from "./pages/Building";
import Founder from "./pages/Founder";
import Privacy from "./pages/Privacy";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/founder" component={Founder} />
      <Route path="/services" component={Services} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route path="/speaking" component={Speaking} />
      <Route path="/building" component={Building} />
      <Route path="/insights" component={Insights} />
      <Route path="/insights/:slug" component={Article} />
      <Route path="/contact" component={Contact} />
      <Route path="/rfp-agent" component={RFPAgent} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <a href="#main" className="fy-skip">Skip to content</a>
          <Toaster />
          <div id="main">
            <Router />
          </div>
          <ChatWidget />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
