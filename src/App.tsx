import { useState } from "react";
import Preloader from "./components/Preloader";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Explore from "./components/Explore";
import DesignedForLiving from "./components/DesignedForLiving";
import HomeownerStories from "./components/HomeownerStories";
import WhatWeDo from "./components/WhatWeDo";
import OurStory from "./components/OurStory";
import Faq from "./components/Faq";
import Reach from "./components/Reach";
import Footer from "./components/Footer";

export default function App() {
  const [ready, setReady] = useState(false);
  return (
    <>
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <Header ready={ready} />
      <main>
        <Hero ready={ready} />
        <Explore />
        <DesignedForLiving />
        <HomeownerStories />
        <WhatWeDo />
        <OurStory />
        <Faq />
        <Reach />
      </main>
      <Footer />
    </>
  );
}
