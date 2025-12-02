import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Brands from "./pages/Brands";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Brand Pages
import School from "./pages/brands/School";
import Hobby from "./pages/brands/Hobby";
import BrandHome from "./pages/brands/Home";
import Office from "./pages/brands/Office";
import Tools from "./pages/brands/Tools";
import Toys from "./pages/brands/Toys";
import Bambary from "./pages/brands/Bambary";
import OEM from "./pages/brands/OEM";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/services" component={Services} />
        <Route path="/brands" component={Brands} />
        <Route path="/contact" component={Contact} />
        
        {/* Brand Routes */}
        <Route path="/brands/school" component={School} />
        <Route path="/brands/hobby" component={Hobby} />
        <Route path="/brands/home" component={BrandHome} />
        <Route path="/brands/office" component={Office} />
        <Route path="/brands/tools" component={Tools} />
        <Route path="/brands/toys" component={Toys} />
        <Route path="/brands/bambary" component={Bambary} />
        <Route path="/oem" component={OEM} />
        
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
