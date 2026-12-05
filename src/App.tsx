import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { SiteHeader } from "./components/layout/SiteHeader";
import { SiteFooter } from "./components/layout/SiteFooter";
import { BrandLoader } from "./components/ui/BrandLoader";

const HomePage = lazy(() =>
  import("./pages/HomePage").then((m) => ({ default: m.HomePage }))
);
const AboutPage = lazy(() =>
  import("./pages/AboutPage").then((m) => ({ default: m.AboutPage }))
);
const ProductsPage = lazy(() =>
  import("./pages/ProductsPage").then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailPage = lazy(() =>
  import("./pages/ProductDetailPage").then((m) => ({
    default: m.ProductDetailPage,
  }))
);
const WholesalePage = lazy(() =>
  import("./pages/WholesalePage").then((m) => ({ default: m.WholesalePage }))
);
const SourcingPage = lazy(() =>
  import("./pages/SourcingPage").then((m) => ({ default: m.SourcingPage }))
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((m) => ({ default: m.ContactPage }))
);
const PrivacyPage = lazy(() =>
  import("./pages/PrivacyPage").then((m) => ({ default: m.PrivacyPage }))
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage }))
);

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function App() {
  const [preloaderState, setPreloaderState] = useState<"visible" | "closing" | "done">(() => {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return "done";
    }
    return "visible";
  });

  useEffect(() => {
    if (preloaderState !== "visible") {
      return;
    }

    const fadeTimer = window.setTimeout(() => {
      setPreloaderState("closing");
    }, 480);

    const removeTimer = window.setTimeout(() => {
      document.documentElement.classList.remove("js-loading");
      setPreloaderState("done");
    }, 760);

    return () => {
      document.documentElement.classList.remove("js-loading");
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [preloaderState]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      {preloaderState !== "done" && (
        <BrandLoader
          variant="overlay"
          closing={preloaderState === "closing"}
          label="Initialising trade portal"
        />
      )}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Suspense fallback={<BrandLoader variant="page" label="Loading page" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route
              path="/wholesale-distribution"
              element={<WholesalePage />}
            />
            <Route path="/sourcing-importation" element={<SourcingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <SiteFooter />
    </BrowserRouter>
  );
}

export default App;
