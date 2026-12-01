import { useState } from "react";
import useTheme from "./hooks/useTheme.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Pillars from "./components/Pillars.jsx";
import Tabs from "./components/Tabs.jsx";
import Metrics from "./components/Metrics.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Footer from "./components/Footer.jsx";
import DemoModal from "./components/DemoModal.jsx";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [tab, setTab] = useState("Security");
  const [pillar, setPillar] = useState("gov");
  const [demoOpen, setDemoOpen] = useState(false);

  const selectPillar = (p) => {
    setPillar(p.id);
    setTab(p.tab);
  };

  return (
    <>
      <div className="grid-deco g1" />
      <div className="grid-deco g2" />
      <Header onDemo={() => setDemoOpen(true)} />
      <main id="top" className="wrap">
        <Hero onDemo={() => setDemoOpen(true)} />
        <Pillars active={pillar} onSelect={selectPillar} />
        <Tabs tab={tab} onChange={setTab} />
        <div className="panel">
          <Metrics tab={tab} />
          <Dashboard tab={tab} />
        </div>
      </main>
      <Footer theme={theme} onToggle={toggleTheme} />
      {demoOpen && <DemoModal onClose={() => setDemoOpen(false)} />}
    </>
  );
}
