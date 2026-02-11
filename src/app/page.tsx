"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { EraSelector } from "@/components/sections/EraSelector";
import { EraDisplay } from "@/components/sections/EraDisplay";
import { Features } from "@/components/sections/Features";
import { Devices } from "@/components/sections/Devices";
import { FAQ } from "@/components/sections/FAQ";
import { erasData } from "@/data/eras";

export default function Home() {
  const [selectedEraId, setSelectedEraId] = useState(erasData[1].id); // Default to High Republic
  const selectedEra = erasData.find(e => e.id === selectedEraId) || erasData[0];

  return (
    <main className="min-h-screen bg-black text-white selection:bg-star-yellow selection:text-black font-sans">
      <Navbar />
      <Hero />
      <EraSelector selectedEra={selectedEraId} onSelect={setSelectedEraId} />
      <EraDisplay era={selectedEra} />
      <Features />
      <Devices />
      <FAQ />
      <Footer />
    </main>
  );
}
