"use client";

import { useState } from "react";
import { Search, Grid3x3, List, Crown, Sparkles } from "lucide-react";
import { DynastyCard } from "@/components/ui/dynasty-card";
import { DetailModal } from "@/components/ui/detail-modal";
import { ThreeDModal } from "@/components/ui/three-d-modal";

interface DynastyExample {
  title: string;
  description: string;
  year: string;
  image?: string;
}

interface Dynasty {
  id?: string;
  name: string;
  chineseName?: string;
  region: string;
  period?: string;
  duration?: number;
  description?: string;
  image?: string;
  achievements?: string[];
  rulers?: string[];
  capital?: string;
  founder?: string;
  government?: string;
  territory?: string;
  population?: string;
  historicalContext?: string;
  examples?: DynastyExample[];
}

interface DynastyGridProps {
  dynasties: Dynasty[];
}

export function DynastyGrid({ dynasties }: DynastyGridProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRegion, setFilterRegion] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedDynasty, setSelectedDynasty] = useState<Dynasty | null>(null);
  const [modalType, setModalType] = useState<"detail" | "3d" | null>(null);

  const regions = ["all", "Asia", "Europe", "Africa", "Middle East"];

  const filteredDynasties = dynasties.filter((dynasty) => {
    const matchesSearch =
      dynasty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dynasty.region.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion =
      filterRegion === "all" || dynasty.region === filterRegion;
    return matchesSearch && matchesRegion;
  });

  const handleDetailClick = (dynasty: Dynasty) => {
    setSelectedDynasty(dynasty);
    setModalType("detail");
  };

  const handle3DClick = (dynasty: Dynasty) => {
    setSelectedDynasty(dynasty);
    setModalType("3d");
  };

  const closeModal = () => {
    setSelectedDynasty(null);
    setModalType(null);
  };

  return (
    <section className="relative w-full py-20 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-black via-ink-black-light/50 to-ink-black" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-royal-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-imperial-red/5 rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <Crown className="h-8 w-8 text-royal-gold animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-imperial-red via-royal-gold to-royal-gold bg-clip-text text-transparent">
              Imperial Dynasties
            </h2>
            <Sparkles className="h-8 w-8 text-royal-gold animate-pulse" />
          </div>
          <p className="text-porcelain-white-dark max-w-2xl mx-auto text-lg">
            Explore the greatest ruling families in human history
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-imperial-red via-royal-gold to-imperial-red mx-auto mt-6 rounded-full" />
        </div>

        {/* Dynasty Grid/List */}
        <div
          className={`gap-6 ${viewMode === "grid" ? "flex flex-wrap justify-center" : "flex flex-col"}`}
        >
          {filteredDynasties.map((dynasty, index) => (
            <DynastyCard
              key={dynasty.id || index}
              dynasty={dynasty}
              onDetailClick={handleDetailClick}
              on3DClick={handle3DClick}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredDynasties.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-ink-black-light border border-royal-gold/30 flex items-center justify-center">
              <Search className="h-10 w-10 text-royal-gold/50" />
            </div>
            <h3 className="text-xl font-semibold text-porcelain-white mb-2">
              No dynasties found
            </h3>
            <p className="text-porcelain-white-dark mb-6">
              No dynasties match your search criteria.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setFilterRegion("all");
              }}
              className="px-6 py-3 rounded-xl bg-royal-gold/10 border border-royal-gold/30 text-royal-gold font-medium hover:bg-royal-gold/20 transition-all duration-300"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Modals */}
        {modalType === "detail" && selectedDynasty && (
          <DetailModal dynasty={selectedDynasty} onClose={closeModal} />
        )}

        {modalType === "3d" && selectedDynasty && (
          <ThreeDModal dynasty={selectedDynasty} onClose={closeModal} />
        )}
      </div>
    </section>
  );
}
