"use client";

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
    setField,
    updateProject,
    setProjectThumbnail,
    addSkill,
    removeSkill,
  } = usePortfolioStore();

  const cardBg = dark ? "rgba(242,239,230,0.015)" : "rgba(8,7,12,0.015)";

  return (
    <div className="min-h-[400px]">
      <PreviewNav color={previewFg} accent={theme.primary} dark={dark} radius={radius} />

      {/* HOME PAGE */}
      {currentPage === "home" && (
        <div>
          {/* Hero */}
          <div className="mb-5">
            <EditableText
              as="h3"
              value={heroHeadline}
              onChange={(v) => setField("heroHeadline", v)}
              context="hero headline"
              placeholder="Your headline appears here…"
              multiline
              className="font-serif leading-tight mb-2"
              style={{ fontSize: fontSize * 1.7, color: previewFg, letterSpacing: "-0.025em", fontFamily: titleFont, textTransform: template === "brutalist" ? "uppercase" : "none", fontWeight: template === "brutalist" ? 500 : 400 }}
            />
            <EditableText
              as="p"
              value={heroSubhead}
              onChange={(v) => setField("heroSubhead", v)}
              context="hero subhead"
              placeholder="Supporting line…"
              multiline
              style={{ fontSize: fontSize * 0.9, color: previewMuted, lineHeight: 1.5, fontFamily: bodyFont }}
            />
          </div>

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

      {/* WORK PAGE */}
      {currentPage === "work" && (
        <div>
          <div className="mb-5">
            <h3 className="font-serif text-2xl mb-1" style={{ color: previewFg, fontFamily: titleFont }}>Selected Work</h3>
            <p className="text-sm" style={{ color: previewMuted, fontFamily: bodyFont }}>Click a project to view the full case study.</p>
          </div>
          <div className={template === "grid" ? "grid grid-cols-2 gap-2" : "space-y-2"}>
            {projects.map((p, i) => (
              <button
                key={i}
                onClick={() => navigateTo("case-study", p.slug)}
                className="group relative p-3 text-left transition-colors hover:bg-foreground/[0.03]"
                style={{ borderRadius: radius, background: cardBg, border: `1px solid ${previewBorder}` }}
              >
                {template !== "minimal" && template !== "brutalist" && p.thumbnail && (
                  <img src={p.thumbnail} alt={p.name} className="w-full aspect-[4/3] object-cover mb-2" style={{ borderRadius: Math.max(radius - 2, 0) }} />
                )}
                <div className="font-serif text-base" style={{ color: previewFg, fontFamily: titleFont }}>{p.name}</div>
                <div className="text-[11px] mt-0.5" style={{ color: previewMuted, fontFamily: bodyFont }}>{p.role}</div>
                {p.outcome && <div className="text-[11px] mt-1" style={{ color: previewMuted, fontFamily: bodyFont }}>{p.outcome}</div>}
                <div className="label-mono mt-2 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: theme.primary, fontSize: "9px" }}>View case study →</div>
              </button>
            ))}
            {projects.length === 0 && (
              <div className="text-center py-8 label-mono text-foreground/30">No projects yet. Use the chat to generate some.</div>
            )}
          </div>
        </div>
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

            {/* Metrics highlight */}
            {cs?.metrics && (
              <div className="mb-5 p-4 rounded-xl flex items-center gap-3" style={{ background: `${theme.primary}11`, border: `1px solid ${theme.primary}33` }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${theme.primary}22` }}>
                  <span style={{ color: theme.primary, fontSize: "14px" }}>↑</span>
                </div>
                <div>
                  <div className="label-mono text-[9px] mb-0.5" style={{ color: theme.primary }}>RESULTS</div>
                  <div className="font-serif text-lg" style={{ color: previewFg, fontFamily: titleFont }}>{cs.metrics}</div>
                </div>
              </div>
            )}

            {/* Case study content */}
            {cs ? (
              <div className="space-y-5">
                {/* Problem */}
                {cs.problem && (
                  <div>
                    <div className="label-mono mb-1.5" style={{ color: theme.primary }}>The Problem</div>
                    <p className="text-sm leading-relaxed" style={{ color: previewMuted, fontFamily: bodyFont }}>{cs.problem}</p>
                  </div>
                )}

                {/* Approach */}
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

            {/* Prev/Next */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t" style={{ borderColor: previewBorder }}>
              {idx > 0 ? (
                <button onClick={() => navigateTo("case-study", projects[idx - 1].slug)} className="label-mono hover:text-accent transition-colors" style={{ color: previewMuted }}>
                  ← {projects[idx - 1].name}
                </button>
              ) : <div />}
              {idx < projects.length - 1 ? (
                <button onClick={() => navigateTo("case-study", projects[idx + 1].slug)} className="label-mono hover:text-accent transition-colors" style={{ color: previewMuted }}>
                  {projects[idx + 1].name} →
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
