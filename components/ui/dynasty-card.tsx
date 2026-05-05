"use client";

import { useState } from "react";
import {
  Crown,
  MapPin,
  Calendar,
  Eye,
  Box,
  Sparkles,
  BookOpen,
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
  color?: string;
  examples?: DynastyExample[];
}

interface DynastyCardProps {
  dynasty: Dynasty;
  onDetailClick: (dynasty: Dynasty) => void;
  on3DClick: (dynasty: Dynasty) => void;
}

export function DynastyCard({
  dynasty,
  onDetailClick,
  on3DClick,
}: DynastyCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative min-w-52 max-w-96 overflow-hidden rounded-2xl bg-ink-black-light border border-royal-gold/20 transition-all duration-500 hover:border-royal-gold/50 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-royal-gold/5 via-transparent to-imperial-red/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        {dynasty.image ? (
          <img
            src={dynasty.image}
            alt={dynasty.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-imperial-red/30 to-royal-gold/30 flex items-center justify-center">
            <div className="text-center">
              {dynasty.chineseName && (
                <p className="text-4xl font-bold text-royal-gold/70 mb-2">
                  {dynasty.chineseName}
                </p>
              )}
              <Crown className="h-12 w-12 text-royal-gold/50 mx-auto" />
            </div>
          </div>
        )}

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-black via-ink-black/50 to-transparent" />

        {/* Region Badge */}
        <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-ink-black/80 px-3 py-1.5 backdrop-blur-sm border border-royal-gold/30">
          <MapPin className="h-3.5 w-3.5 text-royal-gold" />
          <span className="text-xs font-medium text-porcelain-white">
            {dynasty.region}
          </span>
        </div>

        {/* Sparkle Effect on Hover */}
        <div
          className={`absolute top-4 right-4 transition-all duration-300 ${isHovered ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
        >
          <Sparkles className="h-5 w-5 text-royal-gold animate-pulse" />
        </div>

        {/* Examples Count Badge */}
        {dynasty.examples && dynasty.examples.length > 0 && (
          <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-imperial-red/80 px-3 py-1.5 backdrop-blur-sm">
            <BookOpen className="h-3.5 w-3.5 text-porcelain-white" />
            <span className="text-xs font-medium text-porcelain-white">
              {dynasty.examples.length} Examples
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="relative p-5">
        {/* Dynasty Name */}
        <div className="flex items-baseline gap-2 mb-2">
          <h3 className="text-xl font-bold text-porcelain-white group-hover:text-royal-gold transition-colors duration-300">
            {dynasty.name}
          </h3>
          {dynasty.chineseName && (
            <span className="text-lg text-royal-gold/70 font-medium">
              {dynasty.chineseName}
            </span>
          )}
        </div>

        {/* Period Info */}
        {dynasty.period && (
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="h-4 w-4 text-royal-gold/70" />
            <span className="text-sm text-porcelain-white-dark">
              {dynasty.period}
            </span>
          </div>
        )}

        {/* Duration Badge */}
        {dynasty.duration && (
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-royal-gold/10 px-3 py-1.5 mb-4">
            <span className="text-royal-gold font-bold">
              {dynasty.duration}
            </span>
            <span className="text-porcelain-white-dark text-sm">years</span>
          </div>
        )}

        {/* Description */}
        {dynasty.description && (
          <p className="text-sm text-porcelain-white-dark leading-relaxed line-clamp-2 mb-4">
            {dynasty.description}
          </p>
        )}

        {/* Examples Preview */}
        {dynasty.examples && dynasty.examples.length > 0 && (
          <div className="mb-4 p-3 rounded-xl bg-ink-black/50 border border-royal-gold/10">
            <p className="text-xs text-royal-gold uppercase tracking-wider mb-2 font-semibold">
              Notable Events
            </p>
            <div className="space-y-1">
              {dynasty.examples.slice(0, 2).map((example, idx) => (
                <p
                  key={idx}
                  className="text-xs text-porcelain-white-dark truncate flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-royal-gold/50 flex-shrink-0" />
                  {example.title}
                </p>
              ))}
              {dynasty.examples.length > 2 && (
                <p className="text-xs text-royal-gold/70">
                  +{dynasty.examples.length - 2} more...
                </p>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onDetailClick(dynasty)}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-royal-gold/10 border border-royal-gold/30 px-4 py-2.5 text-royal-gold font-medium transition-all duration-300 hover:bg-royal-gold/20 hover:border-royal-gold/50"
          >
            <Eye className="h-4 w-4" />
            <span className="text-sm">Details</span>
          </button>
          <button
            onClick={() => on3DClick(dynasty)}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-imperial-red to-royal-gold px-4 py-2.5 text-porcelain-white font-medium transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          >
            <Box className="h-4 w-4" />
            <span className="text-sm">3D View</span>
          </button>
        </div>
      </div>

      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
        <div className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-bl from-royal-gold/20 to-transparent rotate-45 group-hover:from-royal-gold/30 transition-colors duration-500" />
      </div>
    </div>
  );
}
