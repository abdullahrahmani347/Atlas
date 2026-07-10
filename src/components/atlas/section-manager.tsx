"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "./motion";
import {
  Plus,
  ChevronUp,
  ChevronDown,
  X,
  Briefcase,
  GraduationCap,
  Trophy,
  Mic,
  Newspaper,
  LayoutList,
  Clock,
  Grid3x3,
  Zap,
  PenLine,
  FlaskConical,
} from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";
import { SECTION_TYPE_LABELS, RICH_SECTION_TYPES, type SectionType, type CustomSection } from "@/lib/atlas/types";
import EditableText from "./editable-text";

const SECTION_ICONS: Record<SectionType, React.ElementType> = {
  experience: Briefcase,
  education: GraduationCap,
  awards: Trophy,
  speaking: Mic,
  press: Newspaper,
  custom: LayoutList,
  "experience-timeline": Clock,
  "skills-matrix": Grid3x3,
  "currently-building": Zap,
  writing: PenLine,
  "side-projects": FlaskConical,
};

const ADDABLE_SECTIONS = RICH_SECTION_TYPES;

export default function SectionManager({
  dark,
  previewFg,
  previewMuted,
  previewBorder,
  theme,
  radius,
  titleFont,
  bodyFont,
}: {
  dark: boolean;
  previewFg: string;
  previewMuted: string;
  previewBorder: string;
  theme: { primary: string; accent: string };
  radius: number;
  titleFont: string;
  bodyFont: string;
}) {
  const [showAddMenu, setShowAddMenu] = useState(false);
  const {
    sections,
    addSection,
    removeSection,
    moveSection,
    updateSectionTitle,
    addSectionItem,
    removeSectionItem,
    updateSectionItem,
  } = usePortfolioStore();

  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-2">
        <div className="label-mono" style={{ color: theme.primary }}>
          Sections
        </div>
        <div className="relative">
          <button
            onClick={() => setShowAddMenu((v) => !v)}
            data-cursor="add"
            className="flex items-center gap-1 label-mono text-foreground/40 hover:text-accent transition-colors"
          >
            <Plus className="w-3 h-3" /> Add section
          </button>
          <AnimatePresence>
            {showAddMenu && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setShowAddMenu(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-48 glass-strong rounded-2xl p-1.5 z-40 shadow-xl"
                >
                  {ADDABLE_SECTIONS.map((type) => {
                    const Icon = SECTION_ICONS[type];
                    return (
                      <button
                        key={type}
                        onClick={() => {
                          addSection(type);
                          setShowAddMenu(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl hover:bg-foreground/[0.06] transition-colors text-left"
                      >
                        <Icon className="w-3.5 h-3.5 text-accent" />
                        <span className="text-xs text-foreground/80">{SECTION_TYPE_LABELS[type]}</span>
                      </button>
                    );
                  })}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-3">
        {sections.map((section) => (
          <SectionEditor
            key={section.id}
            section={section}
            dark={dark}
            previewFg={previewFg}
            previewMuted={previewMuted}
            previewBorder={previewBorder}
            theme={theme}
            radius={radius}
            titleFont={titleFont}
            bodyFont={bodyFont}
            onRemove={() => removeSection(section.id)}
            onMoveUp={() => moveSection(section.id, "up")}
            onMoveDown={() => moveSection(section.id, "down")}
            onUpdateTitle={(t) => updateSectionTitle(section.id, t)}
            onAddItem={() => addSectionItem(section.id)}
            onRemoveItem={(i) => removeSectionItem(section.id, i)}
            onUpdateItem={(i, patch) => updateSectionItem(section.id, i, patch)}
          />
        ))}
        {sections.length === 0 && (
          <div className="text-center py-4 label-mono text-foreground/30 border border-dashed border-border rounded-lg">
            No sections yet. Add experience, education, awards, and more.
          </div>
        )}
      </div>
    </div>
  );
}

function SectionEditor({
  section,
  dark,
  previewFg,
  previewMuted,
  previewBorder,
  theme,
  radius,
  titleFont,
  bodyFont,
  onRemove,
  onMoveUp,
  onMoveDown,
  onUpdateTitle,
  onAddItem,
  onRemoveItem,
  onUpdateItem,
}: {
  section: CustomSection;
  dark: boolean;
  previewFg: string;
  previewMuted: string;
  previewBorder: string;
  theme: { primary: string; accent: string };
  radius: number;
  titleFont: string;
  bodyFont: string;
  onRemove: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onUpdateTitle: (t: string) => void;
  onAddItem: () => void;
  onRemoveItem: (i: number) => void;
  onUpdateItem: (i: number, patch: { title?: string; org?: string; period?: string; description?: string }) => void;
}) {
  const Icon = SECTION_ICONS[section.type];

  return (
    <div
      className="group/section relative p-3"
      style={{
        borderRadius: radius,
        background: dark ? "rgba(242, 239, 230, 0.015)" : "rgba(8, 7, 12, 0.015)",
        border: `1px solid ${previewBorder}`,
      }}
    >
      {/* Section header */}
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: theme.primary }} />
        <EditableText
          as="div"
          value={section.title}
          onChange={onUpdateTitle}
          context="section title"
          placeholder="Section title"
          noAi
          className="label-mono flex-1"
          style={{ color: theme.primary }}
        />
        {/* Controls */}
        <div className="flex items-center gap-0.5 opacity-0 group-hover/section:opacity-100 transition-opacity">
          <button
            onClick={onMoveUp}
            data-cursor="up"
            className="w-5 h-5 rounded flex items-center justify-center hover:bg-foreground/10 text-foreground/40 hover:text-foreground"
            aria-label="Move section up"
          >
            <ChevronUp className="w-3 h-3" />
          </button>
          <button
            onClick={onMoveDown}
            data-cursor="down"
            className="w-5 h-5 rounded flex items-center justify-center hover:bg-foreground/10 text-foreground/40 hover:text-foreground"
            aria-label="Move section down"
          >
            <ChevronDown className="w-3 h-3" />
          </button>
          <button
            onClick={onRemove}
            data-cursor="remove"
            className="w-5 h-5 rounded flex items-center justify-center hover:bg-destructive/20 text-foreground/40 hover:text-destructive"
            aria-label="Remove section"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-2 ml-5">
        {section.items.map((item, i) => (
          <div
            key={item.id || i}
            className="group/item relative pl-3 border-l"
            style={{ borderColor: `${theme.primary}40` }}
          >
            <button
              onClick={() => onRemoveItem(i)}
              data-cursor="remove"
              className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-destructive text-background flex items-center justify-center opacity-0 group-hover/item:opacity-100 transition-opacity"
              aria-label="Remove entry"
            >
              <X className="w-2 h-2" />
            </button>
            <EditableText
              as="div"
              value={item.title}
              onChange={(v) => onUpdateItem(i, { title: v })}
              context="entry title"
              placeholder="Title"
              noAi
              className="font-serif text-sm"
              style={{ color: previewFg, fontFamily: titleFont }}
            />
            <div className="flex items-center gap-2 text-[11px] flex-wrap" style={{ color: previewMuted, fontFamily: bodyFont }}>
              <EditableText
                as="div"
                value={item.org}
                onChange={(v) => onUpdateItem(i, { org: v })}
                context="organization"
                placeholder="Organization"
                noAi
                className="inline-block"
              />
              {item.period && <span>·</span>}
              <EditableText
                as="div"
                value={item.period}
                onChange={(v) => onUpdateItem(i, { period: v })}
                context="time period"
                placeholder="2023–2024"
                noAi
                className="inline-block"
              />
            </div>
            {item.description && (
              <EditableText
                as="div"
                value={item.description}
                onChange={(v) => onUpdateItem(i, { description: v })}
                context="entry description"
                placeholder="Description"
                multiline
                className="text-[11px] mt-0.5"
                style={{ color: previewMuted, fontFamily: bodyFont }}
              />
            )}
            {!item.description && (
              <button
                onClick={() => onUpdateItem(i, { description: " " })}
                data-cursor="add"
                className="label-mono text-foreground/20 hover:text-accent transition-colors text-[10px] mt-1"
              >
                + Add description
              </button>
            )}
          </div>
        ))}
        <button
          onClick={onAddItem}
          data-cursor="add"
          className="label-mono text-foreground/30 hover:text-accent transition-colors flex items-center gap-1 ml-3"
        >
          <Plus className="w-3 h-3" /> Add entry
        </button>
      </div>
    </div>
  );
}
