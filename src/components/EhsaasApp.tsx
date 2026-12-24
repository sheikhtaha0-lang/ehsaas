"use client";

import React, { useState } from "react";
import type { ReliefProgram } from "@/data/reliefCatalog";
import { TopUtilityBar } from "./TopUtilityBar";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ReliefExplorer } from "./ReliefExplorer";
import { EligibilityMatcher } from "./EligibilityMatcher";
import { OrganizationDirectory } from "./OrganizationDirectory";
import { TrackApplicationSection } from "./TrackApplicationSection";
import { SecurityTrustSection } from "./SecurityTrustSection";
import { ApplicationModal } from "./ApplicationModal";
import { NgoRegisterModal } from "./NgoRegisterModal";
import { EmergencyModal } from "./EmergencyModal";
import { Footer } from "./Footer";

export function EhsaasApp() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedSubOptionId, setSelectedSubOptionId] = useState<string | null>(null);
  const [selectedOrgFilterId, setSelectedOrgFilterId] = useState<string | null>(null);

  const [activeApplicationProgram, setActiveApplicationProgram] = useState<ReliefProgram | null>(
    null
  );
  const [ngoModalOpen, setNgoModalOpen] = useState(false);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);

  const [trackerPrefill, setTrackerPrefill] = useState<{
    trackingId: string;
    cnicLast4: string;
  } | null>(null);

  const handleSelectCategoryAndSub = (categoryId: string, subOptionId?: string) => {
    setSelectedOrgFilterId(null);
    setSelectedCategoryId(categoryId);
    setSelectedSubOptionId(subOptionId ?? null);
  };

  const handleJumpToTracker = (trackingId: string, cnicLast4: string) => {
    setTrackerPrefill({ trackingId, cnicLast4 });
    setTimeout(() => {
      document.getElementById("track-application")?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--ehsaas-bg)] text-[var(--ehsaas-ink)]">
      <TopUtilityBar />
      <Navbar
        onOpenEmergency={() => setEmergencyModalOpen(true)}
        onOpenRegisterNgo={() => setNgoModalOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onSelectCategoryAndSub={handleSelectCategoryAndSub}
          onApplyProgram={(prog) => setActiveApplicationProgram(prog)}
        />

        <ReliefExplorer
          selectedCategoryId={selectedCategoryId}
          selectedSubOptionId={selectedSubOptionId}
          selectedOrgFilterId={selectedOrgFilterId}
          onSelectCategory={(cat) => {
            setSelectedOrgFilterId(null);
            setSelectedCategoryId(cat);
          }}
          onSelectSubOption={setSelectedSubOptionId}
          onClearOrgFilter={() => setSelectedOrgFilterId(null)}
          onApplyProgram={(prog) => setActiveApplicationProgram(prog)}
        />

        <EligibilityMatcher onApplyProgram={(prog) => setActiveApplicationProgram(prog)} />

        <OrganizationDirectory
          onSelectOrganization={(orgId) => {
            setSelectedCategoryId(null);
            setSelectedSubOptionId(null);
            setSelectedOrgFilterId(orgId);
          }}
          onOpenRegisterNgo={() => setNgoModalOpen(true)}
        />

        <TrackApplicationSection
          prefillTrackingId={trackerPrefill?.trackingId}
          prefillCnicLast4={trackerPrefill?.cnicLast4}
        />

        <SecurityTrustSection />
      </main>

      <Footer />

      {/* Modals */}
      <ApplicationModal
        program={activeApplicationProgram}
        onClose={() => setActiveApplicationProgram(null)}
        onJumpToTracker={handleJumpToTracker}
      />

      <NgoRegisterModal open={ngoModalOpen} onClose={() => setNgoModalOpen(false)} />

      <EmergencyModal open={emergencyModalOpen} onClose={() => setEmergencyModalOpen(false)} />
    </div>
  );
}
