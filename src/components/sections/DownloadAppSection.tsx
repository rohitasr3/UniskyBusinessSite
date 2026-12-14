"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, BookOpen, Calendar, Check, Download, Smartphone } from "lucide-react";
import { APP_SECTION_CONTENT } from "@/data/company";
import { SectionShell } from "@/components/ui/SectionShell";
import { RevealText } from "@/components/ui/RevealText";
import { HairlineRule } from "@/components/ui/HairlineRule";
import { UniskyMark } from "@/components/ui/UniskyMark";
import { EASING } from "@/lib/motion";

const APP_TABS = [
  {
    id: "updates",
    label: "Updates",
    icon: Bell,
    heading: "Inside Unisky Feed",
    items: [
      { tag: "Announcements", title: "Corporate Briefing & Key Updates" },
      { tag: "Daily Updates", title: "Community Highlights & Stories" },
    ],
  },
  {
    id: "learning",
    label: "Learning",
    icon: BookOpen,
    heading: "Learning & Development",
    items: [
      { tag: "Workshop", title: "Leadership & Communication Series" },
      { tag: "Mentorship", title: "Structured Growth Foundations" },
    ],
  },
  {
    id: "events",
    label: "Events",
    icon: Calendar,
    heading: "Community Calendar",
    items: [
      { tag: "Upcoming", title: "Regional Dialogue & Team Sessions" },
      { tag: "Archive", title: "Moments That Bring Us Together" },
    ],
  },
] as const;

export function DownloadAppSection() {
  const [activeTab, setActiveTab] = useState<(typeof APP_TABS)[number]["id"]>(
    "updates"
  );
  const [notice, setNotice] = useState<string>("");

  const currentTab =
    APP_TABS.find((t) => t.id === activeTab) ?? APP_TABS[0];

  const { androidAvailable, androidUrl, iosAvailable, iosUrl } =
    APP_SECTION_CONTENT.downloads;

  const handleDownloadClick = (platform: "Android" | "iOS", url: string) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      setNotice("");
    } else {
      setNotice(
        `${platform} download link is not yet published. Configure it in src/data/company.ts when ready.`
      );
    }
  };

  return (
    <SectionShell
      id="download-app"
      surface="dark"
      eyebrow={APP_SECTION_CONTENT.eyebrow}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Copy & Download Actions */}
        <div className="lg:col-span-6">
          <RevealText
            as="h2"
            lines={APP_SECTION_CONTENT.headlineLines}
            className="type-h1 text-brand-white"
          />

          <div className="mt-8 mb-8">
            <HairlineRule tone="dark" />
          </div>

          <p className="type-lead text-white/80 max-w-[46ch]">
            {APP_SECTION_CONTENT.supportingText}
          </p>

          <ul className="mt-8 space-y-3.5">
            {APP_SECTION_CONTENT.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm text-white/85"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center bg-brand-gold text-brand-black shrink-0">
                  <Check className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-4">
            {androidAvailable && (
              <button
                type="button"
                onClick={() => handleDownloadClick("Android", androidUrl)}
                className="inline-flex items-center gap-3 bg-brand-gold px-6 py-4 text-xs font-mono font-medium tracking-[0.14em] uppercase text-brand-black hover:bg-brand-white transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
                <span>Download for Android</span>
              </button>
            )}

            {iosAvailable && iosUrl && (
              <button
                type="button"
                onClick={() => handleDownloadClick("iOS", iosUrl)}
                className="inline-flex items-center gap-3 border border-white/25 bg-transparent px-6 py-4 text-xs font-mono tracking-[0.14em] uppercase text-brand-white hover:border-brand-gold hover:text-brand-gold transition-colors cursor-pointer"
              >
                <Smartphone className="h-4 w-4" strokeWidth={1.75} />
                <span>Download for iOS</span>
              </button>
            )}
          </div>

          {notice && (
            <p className="mt-4 font-mono text-xs text-brand-gold" role="status">
              {notice}
            </p>
          )}
        </div>

        {/* Right: Smartphone Hardware Mockup with Interactive App Preview */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EASING.editorial }}
            className="w-full max-w-[330px] rounded-[2.5rem] border-[6px] border-[#262624] bg-brand-black p-3 shadow-2xl"
          >
            {/* Inner Phone Screen */}
            <div className="rounded-[1.9rem] bg-brand-white text-ink-dark overflow-hidden border border-black/10">
              {/* Top Status & Notch */}
              <div className="px-5 pt-3 pb-2 flex items-center justify-between border-b border-black/8 bg-surface-light">
                <span className="font-mono text-[10px] text-ink-muted-dark">
                  09:41
                </span>
                <span className="h-3.5 w-16 rounded-full bg-brand-black" />
                <span className="font-mono text-[10px] text-ink-dark">5G</span>
              </div>

              {/* App Header with Official Logo */}
              <div className="px-5 py-3.5 flex items-center justify-between border-b border-black/10 bg-brand-white">
                <UniskyMark size="compact" />
                <span className="inline-flex h-7 w-7 items-center justify-center bg-brand-gold/20 text-ink-dark">
                  <Bell className="h-3.5 w-3.5" />
                </span>
              </div>

              {/* App Hero Card */}
              <div className="p-4">
                <div className="bg-surface-dark text-brand-white p-4">
                  <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-brand-gold">
                    Unisky Mobile
                  </span>
                  <p className="mt-1.5 font-display text-base font-semibold leading-snug">
                    Live Young. Live Healthy.
                  </p>
                  <p className="mt-1 text-[11px] text-white/70">
                    {currentTab.heading}
                  </p>
                </div>

                {/* App Items */}
                <div className="mt-4 space-y-2.5">
                  {currentTab.items.map((entry) => (
                    <div
                      key={entry.title}
                      className="border border-black/10 bg-surface-light p-3"
                    >
                      <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-ink-muted-dark flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 bg-brand-gold" />
                        {entry.tag}
                      </span>
                      <p className="mt-1 font-display text-xs font-medium text-ink-dark">
                        {entry.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive App Bottom Navigation */}
              <div className="grid grid-cols-3 border-t border-black/10 bg-surface-light">
                {APP_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-3 flex flex-col items-center gap-1 text-[10px] font-mono transition-colors cursor-pointer ${
                        isActive
                          ? "text-brand-black bg-brand-gold/20"
                          : "text-ink-muted-dark hover:text-ink-dark"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionShell>
  );
}
