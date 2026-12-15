"use client";

import { useState } from "react";
import { ContactFooter } from "@/components/ContactFooter";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { SelectedWorks, type WorksFilter } from "@/components/SelectedWorks";
import { SkillMatrix } from "@/components/SkillMatrix";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<WorksFilter>("all");

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141413]">
      <Navbar />
      <main>
        <HeroSection onSelectWorksFilter={setActiveFilter} />
        <SelectedWorks
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
        <SkillMatrix />
      </main>
      <ContactFooter />
    </div>
  );
}
