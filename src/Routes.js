import React from "react";
import { useLocation } from "react-router-dom";
import ReactGA from "react-ga4";
import Header from "src/Components/Header/Header";
import Hero from "src/Sections/Hero";
import About from "src/Sections/About";
import Work from "src/Sections/Work";
import Experience from "src/Sections/Experience";
import Contact from "src/Sections/Contact";
import Footer from "src/Sections/Footer";

// The site is a single scrolling page. The old page URLs still work: they
// open the page scrolled to the matching section.
const legacyPaths = {
  "/about": "about",
  "/resume": "experience",
  "/experience": "experience",
  "/portfolio": "work",
  "/work": "work",
  "/contact": "contact",
};

const Routes = () => {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    if (process.env.REACT_APP_GA_ID) ReactGA.send({ hitType: "pageview", page: pathname });
  }, [pathname]);

  // On first load only: jump to the section named by the URL. Later in-page
  // nav clicks are plain #anchors, which the browser scrolls smoothly itself.
  const initial = React.useRef({ pathname, hash });
  React.useEffect(() => {
    const { pathname: path, hash: anchor } = initial.current;
    const id = anchor ? anchor.slice(1) : legacyPaths[path.replace(/\/$/, "")];
    if (!id) return undefined;
    let cancelled = false;
    // Wait for web fonts so the layout (and the section's offset) is final.
    const ready = document.fonts ? document.fonts.ready : Promise.resolve();
    ready.then(() => {
      const el = document.getElementById(id);
      if (cancelled || !el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: "instant" });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <a className="sr-only skip" href="#work">
        Skip to projects
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Routes;
