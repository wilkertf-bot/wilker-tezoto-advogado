import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import BackToTop from "./components/BackToTop";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import PracticeAreas from "./pages/PracticeAreas";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import BlogPostPensao from "./pages/BlogPostPensao";
import BlogPostGuarda from "./pages/BlogPostGuarda";
import BlogPostConsumidor from "./pages/BlogPostConsumidor";
import BlogPostTransito from "./pages/BlogPostTransito";
import BlogPostPreventivo from "./pages/BlogPostPreventivo";
import BlogPostFraude from "./pages/BlogPostFraude";
import BlogPostSuperendividamento from "./pages/BlogPostSuperendividamento";
import BlogPostTransitoDefesa from "./pages/BlogPostTransitoDefesa";
import BlogPostConsumidorCompleto from "./pages/BlogPostConsumidorCompleto";
import TransitoDefesaArticle from "./pages/blog/TransitoDefesaArticle";
import DireitosConsumidorArticle from "./pages/blog/DireitosConsumidorArticle";
import GolpesDigitaisArticle from "./pages/blog/GolpesDigitaisArticle";
import SuperendividamentoArticle from "./pages/blog/SuperendividamentoArticle";
import DivorcioArticle from "./pages/blog/DivorcioArticle";
import PensaoArticle from "./pages/blog/PensaoArticle";
import PlanoSaudeArticle from "./pages/blog/PlanoSaudeArticle";
import LandingPageFamilia from "./pages/LandingPageFamilia";
import Contact from "./pages/Contact";
import SEOSchema from "./components/SEOSchema";
import GoogleAnalytics from "./components/GoogleAnalytics";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Switch>
          <Route path={"/"} component={Home} />
          <Route path={"/servicos"} component={Services} />
          <Route path={"/escritorio"} component={About} />
          <Route path={"/areas-atuacao"} component={PracticeAreas} />
          <Route path={"/blog"} component={Blog} />
          <Route path={"/blog/divorcio"} component={BlogPost} />
          <Route path={"/blog/pensao-alimenticia"} component={BlogPostPensao} />
          <Route path={"/blog/guarda"} component={BlogPostGuarda} />
          <Route path={"/blog/consumidor"} component={BlogPostConsumidor} />
          <Route path={"/blog/transito"} component={BlogPostTransito} />
          <Route path={"/blog/preventivo"} component={BlogPostPreventivo} />
          <Route path={"/blog/fraude"} component={BlogPostFraude} />
          <Route path={"/blog/transito-defesa"} component={TransitoDefesaArticle} />
          <Route path={"/blog/direitos-consumidor"} component={DireitosConsumidorArticle} />
          <Route path={"/blog/golpes-digitais"} component={GolpesDigitaisArticle} />
          <Route path={"/blog/superendividamento-novo"} component={SuperendividamentoArticle} />          <Route path={"/blog/plano-saude"} component={PlanoSaudeArticle} />
          <Route path={"/contato"} component={Contact} />          <Route path={"/lp/familia"} component={LandingPageFamilia} />
          <Route path={"/:rest*"} component={NotFound} />
          <Route path={"/blog/divorcio-novo"} component={DivorcioArticle} />
          <Route path={"/blog/pensao-alimenticia-novo"} component={PensaoArticle} />
          {/* Final fallback route */}
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <FloatingButtons />
      <BackToTop />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <GoogleAnalytics />
          <SEOSchema />
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
