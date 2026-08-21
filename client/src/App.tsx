/** Mineral Precision reminder: every route shares the same calm navigation and compositional language. */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CartProvider } from "./contexts/CartContext";
import Home from "./pages/Home";
import Devices from "./pages/Devices";
import ProductPage from "./pages/Product";
import Compare from "./pages/Compare";
import Support from "./pages/Support";
import BagPage from "./pages/Bag";
import CheckoutPage from "./pages/Checkout";
import NotFound from "./pages/NotFound";

function Router() { return <Switch><Route path="/" component={Home}/><Route path="/devices" component={Devices}/><Route path="/devices/:slug" component={ProductPage}/><Route path="/compare" component={Compare}/><Route path="/support" component={Support}/><Route path="/bag" component={BagPage}/><Route path="/checkout" component={CheckoutPage}/><Route path="/404" component={NotFound}/><Route component={NotFound}/></Switch>; }

export default function App() { return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><CartProvider><Router/><Toaster/></CartProvider></TooltipProvider></ThemeProvider></ErrorBoundary>; }

