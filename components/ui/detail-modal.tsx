"use client";

import { useEffect } from "react";
import {
  X,
  Crown,
  MapPin,
  Calendar,
  Users,
  Scroll,
  Building2,
  BookOpen,
  Landmark,
  Globe,
} from "lucide-react";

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
  population?: string;
  founder?: string;
  government?: string;
  territory?: string;
  historicalContext?: string;
  examples?: DynastyExample[];
}

interface DetailModalProps {
  dynasty: Dynasty;
  onClose: () => void;
}

export function DetailModal({ dynasty, onClose }: DetailModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink-black/90 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl bg-ink-black-light border border-royal-gold/30 shadow-[0_0_50px_rgba(212,175,55,0.2)] animate-in fade-in zoom-in-95 duration-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-ink-black/80 border border-royal-gold/30 text-porcelain-white hover:bg-royal-gold/20 hover:text-royal-gold transition-all duration-300"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header Image */}
        <div className="relative h-48 md:h-56 overflow-hidden">
          {dynasty.image ? (
            <img
              src={dynasty.image}
              alt={dynasty.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-imperial-red/50 to-royal-gold/50 flex items-center justify-center">
              <div className="text-center">
                {dynasty.chineseName && (
                  <p className="text-6xl font-bold text-royal-gold/60 mb-2">
                    {dynasty.chineseName}
                  </p>
                )}
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-black-light via-ink-black/50 to-transparent" />

          {/* Title Overlay */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-2 mb-2">
              <Crown className="h-5 w-5 text-royal-gold" />
              <span className="text-royal-gold font-semibold text-sm uppercase tracking-wider">
                Dynasty Profile
              </span>
            </div>
            <div className="flex items-baseline gap-3">
              <h2 className="text-3xl md:text-4xl font-bold text-porcelain-white">
                {dynasty.name}
              </h2>
              {dynasty.chineseName && (
                <span className="text-2xl md:text-3xl font-bold text-royal-gold/80">
                  {dynasty.chineseName}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-14rem)]">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <div className="p-3 rounded-xl bg-royal-gold/10 border border-royal-gold/20">
              <MapPin className="h-4 w-4 text-royal-gold mb-1.5" />
              <p className="text-porcelain-white-dark text-xs">Region</p>
              <p className="text-porcelain-white font-semibold text-sm">
                {dynasty.region}
              </p>
            </div>
            {dynasty.period && (
              <div className="p-3 rounded-xl bg-royal-gold/10 border border-royal-gold/20">
                <Calendar className="h-4 w-4 text-royal-gold mb-1.5" />
                <p className="text-porcelain-white-dark text-xs">Period</p>
                <p className="text-porcelain-white font-semibold text-sm">
                  {dynasty.period}
                </p>
              </div>
            )}
            {dynasty.duration && (
              <div className="p-3 rounded-xl bg-royal-gold/10 border border-royal-gold/20">
                <Scroll className="h-4 w-4 text-royal-gold mb-1.5" />
                <p className="text-porcelain-white-dark text-xs">Duration</p>
                <p className="text-porcelain-white font-semibold text-sm">
                  {dynasty.duration} years
                </p>
              </div>
            )}
            {dynasty.capital && (
              <div className="p-3 rounded-xl bg-royal-gold/10 border border-royal-gold/20">
                <Building2 className="h-4 w-4 text-royal-gold mb-1.5" />
                <p className="text-porcelain-white-dark text-xs">Capital</p>
                <p className="text-porcelain-white font-semibold text-sm">
                  {dynasty.capital}
                </p>
              </div>
            )}
          </div>

          {/* Additional Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {dynasty.founder && (
              <div className="p-3 rounded-xl bg-imperial-red/10 border border-imperial-red/20">
                <Crown className="h-4 w-4 text-imperial-red mb-1.5" />
                <p className="text-porcelain-white-dark text-xs">Founder</p>
                <p className="text-porcelain-white font-semibold text-sm">
                  {dynasty.founder}
                </p>
              </div>
            )}
            {dynasty.government && (
              <div className="p-3 rounded-xl bg-imperial-red/10 border border-imperial-red/20">
                <Landmark className="h-4 w-4 text-imperial-red mb-1.5" />
                <p className="text-porcelain-white-dark text-xs">Government</p>
                <p className="text-porcelain-white font-semibold text-sm">
                  {dynasty.government}
                </p>
              </div>
            )}
            {dynasty.territory && (
              <div className="p-3 rounded-xl bg-imperial-red/10 border border-imperial-red/20">
                <Globe className="h-4 w-4 text-imperial-red mb-1.5" />
                <p className="text-porcelain-white-dark text-xs">Territory</p>
                <p className="text-porcelain-white font-semibold text-sm">
                  {dynasty.territory}
                </p>
              </div>
            )}
            {dynasty.population && (
              <div className="p-3 rounded-xl bg-imperial-red/10 border border-imperial-red/20">
                <Users className="h-4 w-4 text-imperial-red mb-1.5" />
                <p className="text-porcelain-white-dark text-xs">Population</p>
                <p className="text-porcelain-white font-semibold text-sm">
                  {dynasty.population}
                </p>
              </div>
            )}
          </div>

          {/* Historical Context */}
          {dynasty.historicalContext && (
            <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-royal-gold/10 to-imperial-red/10 border border-royal-gold/20">
              <h3 className="text-base font-semibold text-royal-gold mb-2 flex items-center gap-2">
                <Scroll className="h-4 w-4" />
                Historical Context
              </h3>
              <p className="text-porcelain-white-dark leading-relaxed text-sm">
                {dynasty.historicalContext}
              </p>
            </div>
          )}

          {/* Examples Section - NEW */}
          {dynasty.examples && dynasty.examples.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-royal-gold mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Notable Examples ({dynasty.examples.length})
              </h3>
              <div className="space-y-3">
                {dynasty.examples.map((example, idx) => (
                  <div
                    key={idx}
                    className="group/example overflow-hidden rounded-xl bg-ink-black/50 border border-royal-gold/20 hover:border-royal-gold/40 transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Example Image */}
                      {example.image && (
                        <div className="relative w-full md:w-48 h-32 md:h-auto flex-shrink-0 overflow-hidden">
                          <img
                            src={example.image}
                            alt={example.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover/example:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink-black/80 hidden md:block" />
                          <div className="absolute inset-0 bg-gradient-to-t from-ink-black/80 to-transparent md:hidden" />
                          {/* Number Badge */}
                          <div className="absolute top-2 left-2 w-8 h-8 rounded-full bg-gradient-to-br from-imperial-red to-royal-gold flex items-center justify-center text-porcelain-white font-bold text-sm shadow-lg">
                            {idx + 1}
                          </div>
                        </div>
                      )}

                      {/* Content */}
                      <div className="flex-1 p-4">
                        <div className="flex items-start gap-3">
                          {!example.image && (
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-imperial-red to-royal-gold flex items-center justify-center text-porcelain-white font-bold">
                              {idx + 1}
                            </div>
                          )}
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <h4 className="font-semibold text-porcelain-white text-base">
                                {example.title}
                              </h4>
                              <span className="px-2 py-0.5 rounded-full bg-royal-gold/20 text-royal-gold text-xs font-medium">
                                {example.year}
                              </span>
                            </div>
                            <p className="text-sm text-porcelain-white-dark leading-relaxed">
                              {example.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Achievements */}
          {dynasty.achievements && dynasty.achievements.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-royal-gold mb-3 flex items-center gap-2">
                <Crown className="h-5 w-5" />
                Key Achievements
              </h3>
              <ul className="space-y-2">
                {dynasty.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-royal-gold/20 flex items-center justify-center text-royal-gold text-xs font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-porcelain-white-dark text-sm">
                      {achievement}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Notable Rulers */}
          {dynasty.rulers && dynasty.rulers.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-royal-gold mb-3 flex items-center gap-2">
                <Users className="h-5 w-5" />
                Notable Rulers
              </h3>
              <div className="flex flex-wrap gap-2">
                {dynasty.rulers.map((ruler, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-full bg-imperial-red/20 border border-imperial-red/30 text-porcelain-white text-sm"
                  >
                    {ruler}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-royal-gold/20 bg-ink-black/50">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-imperial-red to-royal-gold text-porcelain-white font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
