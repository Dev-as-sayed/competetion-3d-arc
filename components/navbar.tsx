"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Crown,
  Menu,
  X,
  Scroll,
  History,
  Users,
  BookOpen,
  Scale,
  Globe,
} from "lucide-react";

const navLinks = [
  { id: "hero", label: "Home", chinese: "首页", icon: Crown },
  { id: "dynasties", label: "Dynasties", chinese: "朝代", icon: Scroll },
  { id: "timeline", label: "Timeline", chinese: "时间线", icon: History },
  { id: "rulers", label: "Rulers", chinese: "帝王", icon: Users },
  { id: "legacy", label: "Legacy", chinese: "遗产", icon: BookOpen },
  { id: "comparison", label: "Compare", chinese: "比较", icon: Scale },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Determine active section based on scroll position
      const sections = navLinks.map((link) => link.id);
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for fixed navbar height
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-ink-black/90 backdrop-blur-xl border-b border-royal-gold/20 py-3"
            : "bg-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => scrollToSection("hero")}
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <Globe className="w-8 h-8 text-royal-gold animate-glow" />
                <div className="absolute inset-0 bg-royal-gold/20 blur-lg rounded-full" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-porcelain-white tracking-wider">
                  Rise & Reign
                </span>
                <span className="text-xs text-royal-gold font-serif">
                  盛世王朝
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={cn(
                      "relative px-4 py-2 rounded-lg transition-all duration-300 group",
                      isActive
                        ? "text-royal-gold"
                        : "text-porcelain-white/70 hover:text-porcelain-white"
                    )}
                  >
                    {/* Active indicator */}
                    {isActive && (
                      <div className="absolute inset-0 bg-royal-gold/10 rounded-lg border border-royal-gold/30" />
                    )}
                    
                    <div className="relative flex items-center gap-2">
                      <Icon className={cn(
                        "w-4 h-4 transition-transform duration-300",
                        isActive ? "scale-110" : "group-hover:scale-110"
                      )} />
                      <span className="text-sm font-medium">{link.label}</span>
                    </div>
                    
                    {/* Chinese label tooltip */}
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <span className="text-xs text-royal-gold font-serif whitespace-nowrap">
                        {link.chinese}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <button className="px-6 py-2.5 bg-gradient-to-r from-imperial-red to-imperial-red-dark text-porcelain-white rounded-lg font-medium hover:from-imperial-red-light hover:to-imperial-red transition-all duration-300 hover:shadow-lg hover:shadow-imperial-red/20">
                Explore Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-porcelain-white hover:text-royal-gold transition-colors"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Decorative bottom border when scrolled */}
        {isScrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-royal-gold/50 to-transparent" />
        )}
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-500",
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-ink-black/95 backdrop-blur-xl"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Content */}
        <div
          className={cn(
            "absolute top-20 left-4 right-4 bg-ink-black-light/90 rounded-2xl border border-royal-gold/30 overflow-hidden transition-all duration-500 transform",
            isMobileMenuOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-4 opacity-0"
          )}
        >
          {/* Decorative Header */}
          <div className="px-6 py-4 border-b border-royal-gold/20 bg-gradient-to-r from-imperial-red/10 via-transparent to-jade-green/10">
            <div className="flex items-center justify-center gap-2">
              <div className="w-8 h-px bg-gradient-to-r from-transparent to-royal-gold" />
              <Crown className="w-5 h-5 text-royal-gold" />
              <div className="w-8 h-px bg-gradient-to-l from-transparent to-royal-gold" />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="p-4 space-y-1">
            {navLinks.map((link, index) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={cn(
                    "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300",
                    isActive
                      ? "bg-royal-gold/20 text-royal-gold"
                      : "text-porcelain-white/80 hover:bg-porcelain-white/5 hover:text-porcelain-white"
                  )}
                  style={{
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  <div
                    className={cn(
                      "p-2 rounded-lg transition-colors",
                      isActive
                        ? "bg-royal-gold/20"
                        : "bg-porcelain-white/5"
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="font-medium">{link.label}</span>
                    <span className="text-xs text-royal-gold/70 font-serif">
                      {link.chinese}
                    </span>
                  </div>
                  {isActive && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-royal-gold animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile CTA */}
          <div className="p-4 pt-0">
            <button className="w-full py-3 bg-gradient-to-r from-imperial-red to-imperial-red-dark text-porcelain-white rounded-xl font-medium hover:from-imperial-red-light hover:to-imperial-red transition-all duration-300">
              Explore Now
            </button>
          </div>

          {/* Decorative Footer */}
          <div className="px-6 py-3 border-t border-royal-gold/20 bg-ink-black/50">
            <p className="text-center text-xs text-porcelain-white/50 font-serif">
              探索中华五千年历史
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-0.5 z-50">
        <div
          className="h-full bg-gradient-to-r from-imperial-red via-royal-gold to-jade-green transition-all duration-150"
          style={{
            width: `${typeof window !== "undefined" ? (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100 : 0}%`,
          }}
        />
      </div>
    </>
  );
}
