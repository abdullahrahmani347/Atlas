"use client";

import { useState } from "react";
import { usePortfolioStore } from "@/store/portfolio-store";
import EditableText from "./editable-text";
import ProjectThumbnail from "./project-thumbnail";
import PreviewNav from "./preview-nav";
import type { PortfolioProject } from "@/lib/atlas/types";

export default function MultiPagePreview({
  previewBg,
  previewFg,
  previewMuted,
  previewBorder,
  theme,
  radius,
  fontSize,
  titleFont,
  bodyFont,
  template,
  dark,
  heroStyle,
}: {
  previewBg: string;
  previewFg: string;
  previewMuted: string;
  previewBorder: string;
  theme: { primary: string; accent: string };
  radius: number;
  fontSize: number;
  titleFont: string;
  bodyFont: string;
  template: string;
  dark: boolean;
  heroStyle: string;
}) {
  const {
    currentPage,
    currentProjectSlug,
    navigateTo,
    heroHeadline,
    heroSubhead,
    about,
    aboutLong,
    philosophy,
    process,
    projects,
    skills,
    cta,
    email,
    location,
    availability,
    sections,
    setField,
    updateProject,
    setProjectThumbnail,
    addSkill,
    removeSkill,
    moveProject,
  } = usePortfolioStore();

  const cardBg = dark ? "rgba(242,239,230,0.015)" : "rgba(8,7,12,0.015)";

  return (
    <div className="min-h-[400px]">
      <PreviewNav color={previewFg} accent={theme.primary} dark={dark} radius={radius} />

      {/* HOME PAGE */}
      {currentPage === "home" && (
        <div>
          {/* Hero — variations */}
          {heroStyle === "showcase" && projects[0]?.thumbnail ? (
            <div className="mb-5">
              <img src={projects[0].thumbnail} alt="Featured project" className="w-full aspect-[16/9] object-cover mb-3" style={{ borderRadius: radius }} />
              <EditableText as="h3" value={heroHeadline} onChange={(v) => setField("heroHeadline", v)} context="hero headline" placeholder="Your headline…" multiline className="font-serif leading-tight mb-2" style={{ fontSize: fontSize * 1.6, color: previewFg, letterSpacing: "-0.025em", fontFamily: titleFont }} />
              <EditableText as="p" value={heroSubhead} onChange={(v) => setField("heroSubhead", v)} context="hero subhead" placeholder="Supporting line…" multiline style={{ fontSize: fontSize * 0.9, color: previewMuted, lineHeight: 1.5, fontFamily: bodyFont }} />
            </div>
          ) : heroStyle === "split" ? (
            <div className="mb-5 grid grid-cols-3 gap-4 items-center">
              <div className="col-span-2">
                <EditableText as="h3" value={heroHeadline} onChange={(v) => setField("heroHeadline", v)} context="hero headline" placeholder="Your headline…" multiline className="font-serif leading-tight mb-2" style={{ fontSize: fontSize * 1.6, color: previewFg, letterSpacing: "-0.025em", fontFamily: titleFont }} />
                <EditableText as="p" value={heroSubhead} onChange={(v) => setField("heroSubhead", v)} context="hero subhead" placeholder="Supporting line…" multiline style={{ fontSize: fontSize * 0.85, color: previewMuted, lineHeight: 1.5, fontFamily: bodyFont }} />
              </div>
              <div className="col-span-1 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center font-serif text-2xl" style={{ background: `linear-gradient(135deg, ${theme.primary}44, ${theme.primary}11)`, color: theme.primary, border: `2px solid ${theme.primary}44` }}>
                  {(heroHeadline || "Y").charAt(0)}
                </div>
              </div>
            </div>
          ) : heroStyle === "typewriter" ? (
            <div className="mb-5">
              <h3 className="font-serif leading-tight mb-2" style={{ fontSize: fontSize * 1.7, color: previewFg, letterSpacing: "-0.025em", fontFamily: titleFont }}>
                {heroHeadline || "Your headline appears here…"}
                <span className="inline-block w-0.5 h-[1em] ml-1 animate-blink" style={{ background: theme.primary, verticalAlign: "text-bottom" }} />
              </h3>
              <EditableText as="p" value={heroSubhead} onChange={(v) => setField("heroSubhead", v)} context="hero subhead" placeholder="Supporting line…" multiline style={{ fontSize: fontSize * 0.9, color: previewMuted, lineHeight: 1.5, fontFamily: bodyFont }} />
              {/* Hidden editable for the headline */}
              <div className="sr-only">
                <EditableText as="div" value={heroHeadline} onChange={(v) => setField("heroHeadline", v)} context="hero headline" placeholder="Headline" />
              </div>
            </div>
          ) : (
            /* Editorial (default) */
            <div className="mb-5">
              <EditableText as="h3" value={heroHeadline} onChange={(v) => setField("heroHeadline", v)} context="hero headline" placeholder="Your headline appears here…" multiline className="font-serif leading-tight mb-2" style={{ fontSize: fontSize * 1.7, color: previewFg, letterSpacing: "-0.025em", fontFamily: titleFont, textTransform: template === "brutalist" ? "uppercase" : "none", fontWeight: template === "brutalist" ? 500 : 400 }} />
              <EditableText as="p" value={heroSubhead} onChange={(v) => setField("heroSubhead", v)} context="hero subhead" placeholder="Supporting line…" multiline style={{ fontSize: fontSize * 0.9, color: previewMuted, lineHeight: 1.5, fontFamily: bodyFont }} />
            </div>
          )}

          {/* About teaser */}
          <div className="mb-5 p-3" style={{ borderRadius: radius, background: cardBg, border: `1px solid ${previewBorder}` }}>
            <div className="label-mono mb-1.5" style={{ color: theme.primary }}>About</div>
            <EditableText as="p" value={about} onChange={(v) => setField("about", v)} context="about section" placeholder="Tell visitors who you are…" multiline style={{ fontSize: fontSize * 0.85, color: previewMuted, lineHeight: 1.55, fontFamily: bodyFont }} />
          </div>

          {/* Selected work preview */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <div className="label-mono" style={{ color: theme.accent }}>Selected work</div>
              <button onClick={() => navigateTo("work")} className="label-mono hover:text-accent transition-colors" style={{ color: previewMuted, fontSize: "10px" }}>
                View all →
              </button>
            </div>
            <div className="space-y-2">
              {projects.slice(0, 2).map((p, i) => (
                <button
                  key={i}
                  onClick={() => navigateTo("case-study", p.slug)}
                  className="w-full flex items-start gap-3 p-2.5 text-left transition-colors hover:bg-foreground/[0.02]"
                  style={{ borderRadius: Math.max(radius - 2, 0), background: cardBg, border: `1px solid ${previewBorder}` }}
                >
                  <div className="w-0.5 self-stretch rounded-full flex-shrink-0" style={{ background: theme.primary }} />
                  <div className="flex-1 min-w-0">
                    <div className="font-serif text-base truncate" style={{ color: previewFg, fontFamily: titleFont }}>{p.name}</div>
                    <div className="text-[11px] truncate" style={{ color: previewMuted }}>{p.role}{p.outcome ? ` · ${p.outcome}` : ""}</div>
                  </div>
                </button>
              ))}
              {projects.length === 0 && (
                <div className="text-center py-4 label-mono text-foreground/30">No projects yet.</div>
              )}
            </div>
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div className="mb-5">
              <div className="label-mono mb-2" style={{ color: theme.primary }}>Skills</div>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 text-[11px] font-mono" style={{ borderRadius: Math.max(radius - 4, 0), background: `${theme.primary}1a`, color: previewFg, border: `1px solid ${theme.primary}33` }}>{s}</span>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <EditableText as="div" value={cta} onChange={(v) => setField("cta", v)} context="call to action" placeholder="Your call to action…" className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium cursor-pointer hover:opacity-90" style={{ borderRadius: radius, background: theme.primary, color: theme.primary === "#F2EFE6" ? "#08070C" : "#F2EFE6", fontFamily: bodyFont }} />
        </div>
      )}

      {/* WORK PAGE — with filtering & search */}
      {currentPage === "work" && (
        <WorkPageWithFilters
          projects={projects}
          template={template}
          theme={theme}
          radius={radius}
          previewFg={previewFg}
          previewMuted={previewMuted}
          previewBorder={previewBorder}
          cardBg={cardBg}
          titleFont={titleFont}
          bodyFont={bodyFont}
          navigateTo={navigateTo}
          moveProject={moveProject}
        />
      )}

      {/* CASE STUDY PAGE */}
      {currentPage === "case-study" && (() => {
        const project = projects.find((p) => p.slug === currentProjectSlug) || projects[0];
        if (!project) return <div className="text-center py-8 label-mono text-foreground/30">Project not found.</div>;
        const idx = projects.indexOf(project);
        const cs = project.caseStudy;
        return (
          <div>
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-4 label-mono text-[10px]" style={{ color: previewMuted }}>
              <button onClick={() => navigateTo("home")} className="hover:text-accent">Home</button>
              <span>/</span>
              <button onClick={() => navigateTo("work")} className="hover:text-accent">Work</button>
              <span>/</span>
              <span style={{ color: theme.primary }}>{project.name}</span>
            </div>

            {/* Project title */}
            <EditableText
              as="h3"
              value={project.name}
              onChange={(v) => updateProject(idx, { name: v })}
              context="project name"
              placeholder="Project name"
              noAi
              className="font-serif text-2xl mb-2"
              style={{ color: previewFg, fontFamily: titleFont }}
            />
            <div className="flex items-center gap-3 text-[11px] mb-4" style={{ color: previewMuted, fontFamily: bodyFont }}>
              <EditableText as="span" value={project.role} onChange={(v) => updateProject(idx, { role: v })} context="project role" placeholder="Role" noAi />
              {project.outcome && <span>·</span>}
              <EditableText as="span" value={project.outcome} onChange={(v) => updateProject(idx, { outcome: v })} context="outcome" placeholder="Outcome" noAi multiline />
            </div>

            {/* Cover image */}
            {template !== "minimal" && template !== "brutalist" && (
              <div className="mb-5">
                <ProjectThumbnail project={project} onGenerate={(uri) => setProjectThumbnail(idx, uri)} radius={radius} template={template} />
              </div>
            )}

            {/* Metrics highlight — with animated counters */}
            {cs?.metrics && (
              <div className="mb-5 p-4 rounded-xl" style={{ background: `${theme.primary}11`, border: `1px solid ${theme.primary}33` }}>
                <div className="label-mono text-[9px] mb-2" style={{ color: theme.primary }}>RESULTS</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {parseMetrics(cs.metrics).map((m, mi) => (
                    <div key={mi}>
                      <div className="font-serif text-xl" style={{ color: previewFg, fontFamily: titleFont }}>
                        {m.prefix}{m.value}{m.suffix}
                      </div>
                      {m.label && <div className="text-[9px] mt-0.5" style={{ color: previewMuted, fontFamily: bodyFont }}>{m.label}</div>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Case study content */}
            {cs ? (
              <div className="space-y-5">
                {/* Problem — with drop cap */}
                {cs.problem && (
                  <div>
                    <div className="label-mono mb-1.5" style={{ color: theme.primary }}>The Problem</div>
                    <p className="text-sm leading-relaxed" style={{ color: previewMuted, fontFamily: bodyFont }}>
                      <span className="font-serif float-left text-3xl leading-none mr-1.5 mt-0.5" style={{ color: theme.primary, fontFamily: titleFont }}>
                        {cs.problem.charAt(0)}
                      </span>
                      {cs.problem.slice(1)}
                    </p>
                  </div>
                )}

                {/* Approach — with pull quote */}
                {cs.approach && (
                  <div>
                    <div className="label-mono mb-1.5" style={{ color: theme.primary }}>Approach</div>
                    <p className="text-sm leading-relaxed" style={{ color: previewMuted, fontFamily: bodyFont }}>{cs.approach}</p>
                  </div>
                )}

                {/* Key decisions */}
                {cs.keyDecisions && cs.keyDecisions.length > 0 && (
                  <div>
                    <div className="label-mono mb-2" style={{ color: theme.primary }}>Key Decisions</div>
                    <div className="space-y-2">
                      {cs.keyDecisions.map((dec, di) => (
                        <div key={dec.id || di} className="p-3 rounded-lg" style={{ background: cardBg, border: `1px solid ${previewBorder}` }}>
                          <div className="text-sm font-medium mb-1" style={{ color: previewFg, fontFamily: bodyFont }}>{dec.decision}</div>
                          <div className="text-[11px] leading-relaxed" style={{ color: previewMuted, fontFamily: bodyFont }}>{dec.rationale}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Gallery placeholder */}
                {(!cs.gallery || cs.gallery.length === 0) && cs.approach && (
                  <div>
                    <div className="label-mono mb-2" style={{ color: theme.primary }}>Gallery</div>
                    <div className="grid grid-cols-3 gap-2">
                      {[0, 1, 2].map((gi) => (
                        <div key={gi} className="aspect-[4/3] rounded-lg flex items-center justify-center" style={{ background: cardBg, border: `1px dashed ${previewBorder}` }}>
                          <span className="label-mono text-[8px]" style={{ color: previewMuted, opacity: 0.4 }}>
                            {["Process", "Wireframe", "Final"][gi]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Gallery images (if generated) */}
                {cs.gallery && cs.gallery.length > 0 && (
                  <div>
                    <div className="label-mono mb-2" style={{ color: theme.primary }}>Gallery</div>
                    <div className="grid grid-cols-2 gap-2">
                      {cs.gallery.map((img) => (
                        <div key={img.id}>
                          {img.dataUri ? (
                            <img src={img.dataUri} alt={img.caption} className="w-full aspect-[4/3] object-cover" style={{ borderRadius: Math.max(radius - 2, 0) }} />
                          ) : (
                            <div className="w-full aspect-[4/3] rounded-lg flex items-center justify-center" style={{ background: cardBg, border: `1px dashed ${previewBorder}` }}>
                              <span className="label-mono text-[8px]" style={{ color: previewMuted, opacity: 0.4 }}>{img.type}</span>
                            </div>
                          )}
                          <div className="text-[9px] mt-1 text-center" style={{ color: previewMuted }}>{img.caption}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Outcome */}
                {cs.outcome && (
                  <div>
                    <div className="label-mono mb-1.5" style={{ color: theme.primary }}>Outcome</div>
                    <p className="text-sm leading-relaxed" style={{ color: previewMuted, fontFamily: bodyFont }}>{cs.outcome}</p>
                  </div>
                )}

                {/* Reflection */}
                {cs.reflection && (
                  <div>
                    <div className="label-mono mb-1.5" style={{ color: theme.primary }}>What I Learned</div>
                    <p className="text-sm leading-relaxed" style={{ color: previewMuted, fontFamily: bodyFont }}>{cs.reflection}</p>
                  </div>
                )}

                {/* Testimonial */}
                {cs.testimonial && (
                  <div className="p-4 rounded-xl" style={{ background: `${theme.primary}08`, border: `1px solid ${theme.primary}22` }}>
                    <div className="font-serif text-base italic mb-2" style={{ color: previewFg, fontFamily: titleFont }}>"{cs.testimonial}"</div>
                    {cs.testimonialAuthor && (
                      <div className="label-mono" style={{ color: theme.primary, fontSize: "10px" }}>— {cs.testimonialAuthor}</div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="p-3 rounded-lg border border-dashed text-center label-mono text-foreground/30" style={{ borderColor: previewBorder }}>
                No case study content yet. The AI will generate this when you describe your work.
              </div>
            )}

            {/* Prev/Next with covers */}
            <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t" style={{ borderColor: previewBorder }}>
              {idx > 0 ? (
                <button onClick={() => navigateTo("case-study", projects[idx - 1].slug)} className="flex items-center gap-2 p-2.5 rounded-lg text-left hover:bg-foreground/[0.03] transition-colors" style={{ background: cardBg, border: `1px solid ${previewBorder}` }}>
                  {projects[idx - 1].thumbnail && <img src={projects[idx - 1].thumbnail} alt="" className="w-10 h-10 object-cover rounded flex-shrink-0" />}
                  <div className="min-w-0">
                    <div className="label-mono text-[8px]" style={{ color: previewMuted }}>← Previous</div>
                    <div className="text-xs truncate" style={{ color: previewFg, fontFamily: bodyFont }}>{projects[idx - 1].name}</div>
                  </div>
                </button>
              ) : <div />}
              {idx < projects.length - 1 ? (
                <button onClick={() => navigateTo("case-study", projects[idx + 1].slug)} className="flex items-center gap-2 p-2.5 rounded-lg text-right hover:bg-foreground/[0.03] transition-colors justify-end" style={{ background: cardBg, border: `1px solid ${previewBorder}` }}>
                  <div className="min-w-0">
                    <div className="label-mono text-[8px]" style={{ color: previewMuted }}>Next →</div>
                    <div className="text-xs truncate" style={{ color: previewFg, fontFamily: bodyFont }}>{projects[idx + 1].name}</div>
                  </div>
                  {projects[idx + 1].thumbnail && <img src={projects[idx + 1].thumbnail} alt="" className="w-10 h-10 object-cover rounded flex-shrink-0" />}
                </button>
              ) : <div />}
            </div>
          </div>
        );
      })()}

      {/* ABOUT PAGE */}
      {currentPage === "about" && (
        <div>
          <h3 className="font-serif text-2xl mb-4" style={{ color: previewFg, fontFamily: titleFont }}>About</h3>

          {aboutLong ? (
            <div className="mb-5">
              <div className="label-mono mb-1.5" style={{ color: theme.primary }}>Bio</div>
              <EditableText as="p" value={aboutLong} onChange={(v) => setField("aboutLong", v)} context="long bio" placeholder="Long-form bio…" multiline className="text-sm leading-relaxed" style={{ color: previewMuted, fontFamily: bodyFont }} />
            </div>
          ) : (
            <div className="mb-5">
              <div className="label-mono mb-1.5" style={{ color: theme.primary }}>About</div>
              <EditableText as="p" value={about} onChange={(v) => setField("about", v)} context="about section" placeholder="Tell visitors who you are…" multiline className="text-sm leading-relaxed" style={{ color: previewMuted, fontFamily: bodyFont }} />
            </div>
          )}

          {philosophy && (
            <div className="mb-5 p-3" style={{ borderRadius: radius, background: cardBg, border: `1px solid ${previewBorder}` }}>
              <div className="label-mono mb-1.5" style={{ color: theme.primary }}>Philosophy</div>
              <EditableText as="p" value={philosophy} onChange={(v) => setField("philosophy", v)} context="philosophy" placeholder="Your design philosophy…" multiline className="text-sm leading-relaxed" style={{ color: previewMuted, fontFamily: bodyFont }} />
            </div>
          )}

          {process && (
            <div className="mb-5 p-3" style={{ borderRadius: radius, background: cardBg, border: `1px solid ${previewBorder}` }}>
              <div className="label-mono mb-1.5" style={{ color: theme.primary }}>How I Work</div>
              <EditableText as="p" value={process} onChange={(v) => setField("process", v)} context="process" placeholder="Your process…" multiline className="text-sm leading-relaxed" style={{ color: previewMuted, fontFamily: bodyFont }} />
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div className="mb-5">
              <div className="label-mono mb-2" style={{ color: theme.primary }}>Skills</div>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 text-[11px] font-mono" style={{ borderRadius: Math.max(radius - 4, 0), background: `${theme.primary}1a`, color: previewFg, border: `1px solid ${theme.primary}33` }}>{s}</span>
                ))}
              </div>
            </div>
          )}

          {/* Rich custom sections */}
          {sections.map((section) => (
            <RichSectionRenderer
              key={section.id}
              section={section}
              previewFg={previewFg}
              previewMuted={previewMuted}
              previewBorder={previewBorder}
              theme={theme}
              radius={radius}
              cardBg={cardBg}
              titleFont={titleFont}
              bodyFont={bodyFont}
            />
          ))}
        </div>
      )}

      {/* CONTACT PAGE */}
      {currentPage === "contact" && (
        <div>
          <h3 className="font-serif text-2xl mb-4" style={{ color: previewFg, fontFamily: titleFont }}>Contact</h3>

          {availability && (
            <div className="mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ background: theme.primary }} />
              <EditableText as="span" value={availability} onChange={(v) => setField("availability", v)} context="availability" placeholder="Open to new opportunities" noAi className="text-sm" style={{ color: previewFg, fontFamily: bodyFont }} />
            </div>
          )}

          {email && (
            <div className="mb-4">
              <div className="label-mono mb-1" style={{ color: theme.primary }}>Email</div>
              <EditableText as="div" value={email} onChange={(v) => setField("email", v)} context="email" placeholder="you@work.com" noAi className="text-sm" style={{ color: previewFg, fontFamily: bodyFont }} />
            </div>
          )}

          {location && (
            <div className="mb-4">
              <div className="label-mono mb-1" style={{ color: theme.primary }}>Location</div>
              <EditableText as="div" value={location} onChange={(v) => setField("location", v)} context="location" placeholder="Brooklyn, NY" noAi className="text-sm" style={{ color: previewFg, fontFamily: bodyFont }} />
            </div>
          )}

          {/* CTA */}
          <div className="mt-6">
            <EditableText as="div" value={cta} onChange={(v) => setField("cta", v)} context="call to action" placeholder="Your call to action…" className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium cursor-pointer hover:opacity-90" style={{ borderRadius: radius, background: theme.primary, color: theme.primary === "#F2EFE6" ? "#08070C" : "#F2EFE6", fontFamily: bodyFont }} />
          </div>
        </div>
      )}
    </div>
  );
}


// ---------- Rich Section Renderer ----------

function RichSectionRenderer({
  section,
  previewFg,
  previewMuted,
  previewBorder,
  theme,
  radius,
  cardBg,
  titleFont,
  bodyFont,
}: {
  section: any;
  previewFg: string;
  previewMuted: string;
  previewBorder: string;
  theme: { primary: string; accent: string };
  radius: number;
  cardBg: string;
  titleFont: string;
  bodyFont: string;
}) {
  if (!section.items || section.items.length === 0) return null;
  const st = section.type;

  return (
    <div className="mb-5">
      <div className="label-mono mb-3" style={{ color: theme.primary }}>{section.title}</div>

      {/* Experience Timeline */}
      {st === "experience-timeline" && (
        <div className="space-y-3">
          {section.items.map((item: any, i: number) => (
            <div key={item.id || i} className="relative pl-5" style={{ borderLeft: `2px solid ${theme.primary}33` }}>
              <div className="absolute -left-1.5 top-1 w-2.5 h-2.5 rounded-full" style={{ background: theme.primary }} />
              <div className="flex items-baseline justify-between mb-1">
                <span className="text-sm font-medium" style={{ color: previewFg, fontFamily: bodyFont }}>{item.title}</span>
                <span className="label-mono text-[10px]" style={{ color: previewMuted }}>{item.period}</span>
              </div>
              <div className="text-[11px] mb-1" style={{ color: theme.primary, fontFamily: bodyFont }}>{item.org}</div>
              {item.bullets && item.bullets.length > 0 && (
                <ul className="space-y-0.5 mb-1">
                  {item.bullets.map((b: string, bi: number) => (
                    <li key={bi} className="text-[11px] flex items-start gap-1.5" style={{ color: previewMuted, fontFamily: bodyFont }}>
                      <span style={{ color: theme.primary }}>·</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {item.description && (
                <p className="text-[11px]" style={{ color: previewMuted, fontFamily: bodyFont }}>{item.description}</p>
              )}
              {item.metric && (
                <div className="mt-1 inline-block px-2 py-0.5 rounded text-[10px] font-mono" style={{ background: `${theme.primary}1a`, color: theme.primary }}>
                  {item.metric}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills Matrix */}
      {st === "skills-matrix" && (
        <div className="space-y-3">
          {(() => {
            const categories: Record<string, any[]> = {};
            section.items.forEach((item: any) => {
              const cat = item.skillCategory || item.org || "Other";
              if (!categories[cat]) categories[cat] = [];
              categories[cat].push(item);
            });
            return Object.entries(categories).map(([cat, items]) => (
              <div key={cat}>
                <div className="label-mono text-[10px] mb-2" style={{ color: previewMuted }}>{cat}</div>
                <div className="space-y-1.5">
                  {items.map((item, i) => (
                    <div key={item.id || i} className="flex items-center gap-2">
                      <span className="text-xs flex-1" style={{ color: previewFg, fontFamily: bodyFont }}>{item.skillName || item.title}</span>
                      <div className="flex gap-0.5">
                        {[0, 1, 2, 3].map((dot) => (
                          <div
                            key={dot}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{
                              background: dot < levelToDots(item.skillLevel) ? theme.primary : `${theme.primary}22`,
                            }}
                          />
                        ))}
                      </div>
                      <span className="text-[9px] w-16 text-right" style={{ color: previewMuted }}>{item.skillLevel || item.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            ));
          })()}
        </div>
      )}

      {/* Currently Building */}
      {st === "currently-building" && (
        <div className="space-y-2">
          {section.items.map((item: any, i: number) => (
            <div key={item.id || i} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: cardBg, border: `1px solid ${previewBorder}` }}>
              <div className="flex-shrink-0 mt-0.5">
                {item.buildingType === "learning" ? (
                  <span className="text-[10px] px-1.5 py-0.5 rounded font-mono" style={{ background: `${theme.accent}22`, color: theme.accent }}>Learning</span>
                ) : item.buildingType === "exploring" ? (
                  <span className="text-[10px] px-1.5 py-0.5 rounded font-mono" style={{ background: `${theme.primary}22`, color: theme.primary }}>Exploring</span>
                ) : (
                  <span className="text-[10px] px-1.5 py-0.5 rounded font-mono" style={{ background: `${theme.primary}22`, color: theme.primary }}>Building</span>
                )}
              </div>
              <div className="flex-1">
                <div className="text-sm" style={{ color: previewFg, fontFamily: bodyFont }}>{item.description}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Writing & Talks */}
      {st === "writing" && (
        <div className="space-y-2">
          {section.items.map((item: any, i: number) => (
            <div key={item.id || i} className="p-3 rounded-lg" style={{ background: cardBg, border: `1px solid ${previewBorder}` }}>
              <div className="flex items-baseline justify-between mb-1">
                <span className="text-sm font-medium" style={{ color: previewFg, fontFamily: titleFont }}>{item.title}</span>
                <span className="label-mono text-[10px]" style={{ color: previewMuted }}>{item.date || item.period}</span>
              </div>
              <div className="text-[11px] mb-1" style={{ color: theme.primary, fontFamily: bodyFont }}>{item.org}</div>
              {item.excerpt && (
                <p className="text-[11px] leading-relaxed" style={{ color: previewMuted, fontFamily: bodyFont }}>{item.excerpt}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Side Projects */}
      {st === "side-projects" && (
        <div className="grid grid-cols-2 gap-2">
          {section.items.map((item: any, i: number) => (
            <div key={item.id || i} className="p-3 rounded-lg" style={{ background: cardBg, border: `1px solid ${previewBorder}` }}>
              <div className="text-sm font-medium mb-1" style={{ color: previewFg, fontFamily: titleFont }}>{item.title}</div>
              <p className="text-[10px] leading-relaxed mb-2" style={{ color: previewMuted, fontFamily: bodyFont }}>{item.description}</p>
              {item.techStack && (
                <div className="flex flex-wrap gap-1">
                  {item.techStack.split(",").map((tech: string, ti: number) => (
                    <span key={ti} className="px-1.5 py-0.5 text-[9px] font-mono rounded" style={{ background: `${theme.primary}15`, color: theme.primary }}>
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Default: standard sections (experience, education, awards, speaking, press, custom) */}
      {["experience", "education", "awards", "speaking", "press", "custom"].includes(st) && (
        <div className="space-y-2">
          {section.items.map((item: any, i: number) => (
            <div key={item.id || i} className="flex items-start gap-3 p-2.5 rounded-lg" style={{ background: cardBg, border: `1px solid ${previewBorder}` }}>
              <div className="w-0.5 self-stretch rounded-full flex-shrink-0" style={{ background: theme.primary }} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium" style={{ color: previewFg, fontFamily: bodyFont }}>{item.title}</div>
                <div className="text-[11px] mt-0.5" style={{ color: previewMuted, fontFamily: bodyFont }}>
                  {item.org}{item.period ? ` · ${item.period}` : ""}
                </div>
                {item.description && (
                  <p className="text-[11px] mt-1 leading-relaxed" style={{ color: previewMuted, fontFamily: bodyFont }}>{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function levelToDots(level?: string): number {
  switch (level) {
    case "expert": return 4;
    case "advanced": return 3;
    case "intermediate": return 2;
    case "beginner": return 1;
    default: return 3;
  }
}


// Parse metrics string into individual metric objects
// e.g. "+23% conversion, 40% fewer tickets, 2x faster" → [{prefix:"+", value:"23", suffix:"%", label:"conversion"}, ...]
function parseMetrics(metricsStr: string): { prefix: string; value: string; suffix: string; label: string }[] {
  const parts = metricsStr.split(",").map(s => s.trim()).filter(Boolean);
  return parts.map(part => {
    const match = part.match(/^([+\-]?)(\d+\.?\d*)\s*(%|x|k|m|M)?\s*(.*)$/);
    if (match) {
      return {
        prefix: match[1] || "",
        value: match[2],
        suffix: match[3] || "",
        label: match[4]?.trim() || "",
      };
    }
    return { prefix: "", value: part, suffix: "", label: "" };
  });
}

// ---------- Work Page with Filtering & Search ----------

function WorkPageWithFilters({
  projects,
  template,
  theme,
  radius,
  previewFg,
  previewMuted,
  previewBorder,
  cardBg,
  titleFont,
  bodyFont,
  navigateTo,
  moveProject,
}: {
  projects: any[];
  template: string;
  theme: { primary: string; accent: string };
  radius: number;
  previewFg: string;
  previewMuted: string;
  previewBorder: string;
  cardBg: string;
  titleFont: string;
  bodyFont: string;
  navigateTo: (page: any, slug?: string) => void;
  moveProject: (index: number, direction: "up" | "down") => void;
}) {
  const [search, setSearch] = useState("");
  const [filterDomain, setFilterDomain] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"default" | "name" | "role">("default");

  // Extract domains from project tags
  const domains = Array.from(new Set(projects.flatMap(p => p.tags || []).filter(Boolean)));

  // Filter + sort
  let filtered = projects;
  if (filterDomain !== "all") {
    filtered = filtered.filter(p => (p.tags || []).includes(filterDomain));
  }
  if (search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.role.toLowerCase().includes(q) ||
      (p.outcome || "").toLowerCase().includes(q)
    );
  }
  if (sortBy === "name") {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "role") {
    filtered = [...filtered].sort((a, b) => a.role.localeCompare(b.role));
  }

  return (
    <div>
      <div className="mb-4">
        <h3 className="font-serif text-2xl mb-1" style={{ color: previewFg, fontFamily: titleFont }}>Selected Work</h3>
        <p className="text-sm" style={{ color: previewMuted, fontFamily: bodyFont }}>Click a project to view the full case study.</p>
      </div>

      {/* Search + Filters */}
      {projects.length > 0 && (
        <div className="mb-4 space-y-2">
          {/* Search */}
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects…"
            className="w-full px-3 py-1.5 rounded-lg text-xs outline-none"
            style={{
              background: cardBg,
              border: `1px solid ${previewBorder}`,
              color: previewFg,
              fontFamily: bodyFont,
            }}
          />

          {/* Domain filters + sort */}
          <div className="flex items-center gap-2 flex-wrap">
            {domains.length > 0 && (
              <>
                <button
                  onClick={() => setFilterDomain("all")}
                  className="px-2 py-0.5 rounded-full text-[10px] transition-all"
                  style={{
                    background: filterDomain === "all" ? `${theme.primary}22` : "transparent",
                    color: filterDomain === "all" ? theme.primary : previewMuted,
                    border: `1px solid ${filterDomain === "all" ? theme.primary + "44" : previewBorder}`,
                  }}
                >
                  All
                </button>
                {domains.map(d => (
                  <button
                    key={d}
                    onClick={() => setFilterDomain(d)}
                    className="px-2 py-0.5 rounded-full text-[10px] transition-all"
                    style={{
                      background: filterDomain === d ? `${theme.primary}22` : "transparent",
                      color: filterDomain === d ? theme.primary : previewMuted,
                      border: `1px solid ${filterDomain === d ? theme.primary + "44" : previewBorder}`,
                    }}
                  >
                    {d}
                  </button>
                ))}
              </>
            )}
            <div className="ml-auto flex items-center gap-1">
              <span className="label-mono text-[9px]" style={{ color: previewMuted }}>Sort:</span>
              <button
                onClick={() => setSortBy("default")}
                className="px-1.5 py-0.5 rounded text-[9px] transition-colors"
                style={{ color: sortBy === "default" ? theme.primary : previewMuted }}
              >
                Default
              </button>
              <button
                onClick={() => setSortBy("name")}
                className="px-1.5 py-0.5 rounded text-[9px] transition-colors"
                style={{ color: sortBy === "name" ? theme.primary : previewMuted }}
              >
                Name
              </button>
              <button
                onClick={() => setSortBy("role")}
                className="px-1.5 py-0.5 rounded text-[9px] transition-colors"
                style={{ color: sortBy === "role" ? theme.primary : previewMuted }}
              >
                Role
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Project grid */}
      <div className={template === "grid" ? "grid grid-cols-2 gap-2" : "space-y-2"}>
        {filtered.map((p, i) => {
          const originalIndex = projects.indexOf(p);
          return (
          <div
            key={i}
            className="group/proj-card relative p-3 transition-colors hover:bg-foreground/[0.03]"
            style={{ borderRadius: radius, background: cardBg, border: `1px solid ${previewBorder}` }}
          >
            {/* Reorder buttons */}
            {sortBy === "default" && filterDomain === "all" && !search && (
              <div className="absolute top-2 right-2 flex flex-col gap-0.5 opacity-0 group-hover/proj-card:opacity-100 transition-opacity z-10">
                <button
                  onClick={(e) => { e.stopPropagation(); moveProject(originalIndex, "up"); }}
                  disabled={originalIndex === 0}
                  className="w-5 h-5 rounded flex items-center justify-center text-foreground/40 hover:text-accent disabled:opacity-20 bg-background/50"
                  aria-label="Move up"
                >
                  <span style={{ fontSize: "10px" }}>↑</span>
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); moveProject(originalIndex, "down"); }}
                  disabled={originalIndex === projects.length - 1}
                  className="w-5 h-5 rounded flex items-center justify-center text-foreground/40 hover:text-accent disabled:opacity-20 bg-background/50"
                  aria-label="Move down"
                >
                  <span style={{ fontSize: "10px" }}>↓</span>
                </button>
              </div>
            )}
            <button onClick={() => navigateTo("case-study", p.slug)} className="w-full text-left">
            {template !== "minimal" && template !== "brutalist" && p.thumbnail && (
              <img src={p.thumbnail} alt={p.name} className="w-full aspect-[4/3] object-cover mb-2" style={{ borderRadius: Math.max(radius - 2, 0) }} />
            )}
            <div className="font-serif text-base" style={{ color: previewFg, fontFamily: titleFont }}>{p.name}</div>
            <div className="text-[11px] mt-0.5" style={{ color: previewMuted, fontFamily: bodyFont }}>{p.role}</div>
            {p.outcome && <div className="text-[11px] mt-1" style={{ color: previewMuted, fontFamily: bodyFont }}>{p.outcome}</div>}
            {p.tags && p.tags.length > 0 && (
              <div className="flex gap-1 mt-1.5">
                {p.tags.map((t: string) => (
                  <span key={t} className="px-1.5 py-0.5 text-[8px] rounded font-mono" style={{ background: `${theme.primary}15`, color: theme.primary }}>{t}</span>
                ))}
              </div>
            )}
            <div className="label-mono mt-2 opacity-0 group-hover/proj-card:opacity-100 transition-opacity" style={{ color: theme.primary, fontSize: "9px" }}>View case study →</div>
            </button>
          </div>
          );
        })}
        {filtered.length === 0 && projects.length > 0 && (
          <div className="text-center py-6 label-mono text-foreground/30">No projects match your search.</div>
        )}
        {projects.length === 0 && (
          <div className="text-center py-8 label-mono text-foreground/30">No projects yet. Use the chat to generate some.</div>
        )}
      </div>
    </div>
  );
}
