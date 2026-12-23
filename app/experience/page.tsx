"use client";

import { useCallback, useEffect, useState } from "react";
import { Award, Calendar, ChevronLeft, ChevronRight, Images, MapPin, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const g = { fontFamily: "var(--font-jakarta), sans-serif" } as const;
const mono = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" } as const;

type Cat = "All" | "Work" | "Competition";
const filters: Cat[] = ["All", "Work", "Competition"];

type Photo = { src: string; ratio: number; caption: string; undated?: boolean };
type Experience = {
    id: string; title: string; subtitle: string; role: string; organization: string; location: string;
    period: string; desc: string; category: Cat; tags: string[]; year: string; achievement: string; photos: Photo[];
};

const experiences: Experience[] = [
    {
        id: "02",
        title: "2nd Winner ICON 3.0 by Pelindo Solusi Digital",
        subtitle: "National Competition",
        role: "Team Lead & Developer",
        organization: "Pelindo Solusi Digital",
        location: "Jakarta, Indonesia",
        period: "2024",
        desc: "Secured 2nd place in the national-level ICON 3.0 competition organized by Pelindo Solusi Digital. Designed and developed an innovative digital solution addressing real-world port logistics and operational challenges.",
        category: "Competition",
        tags: ["Innovation", "Digital Solution", "Teamwork"],
        year: "2024",
        achievement: "2nd Place — National",
        photos: [{ src: "/photos/icon-1.jpg", ratio: 1.50, caption: "ICON 3.0 winners" }, { src: "/photos/icon-2.jpg", ratio: 1.78, caption: "at ICON 3.0" }, { src: "/photos/icon-3.jpg", ratio: 1.78, caption: "the ICON 3.0 team" }, { src: "/photos/icon-4.jpg", ratio: 0.75, caption: "ICON 3.0 day" }],
    },
    {
        id: "03",
        title: "Bronze Medal ISIF Teknofest Istanbul 2023",
        subtitle: "International Competition",
        role: "Inventor & Presenter",
        organization: "Istanbul International Inventions Fair",
        location: "Istanbul, Turkey",
        period: "2023",
        desc: "Awarded a Bronze Medal at the Istanbul International Inventions Fair (ISIF) 2023, representing Indonesia on a global stage with an innovative project recognized for its creativity and real-world impact.",
        category: "Competition",
        tags: ["International", "Innovation", "Research"],
        year: "2023",
        achievement: "Bronze Medal — International",
        photos: [{ src: "/photos/isif-a.jpg", ratio: 1.33, caption: "ISIF Teknofest, Istanbul" }, { src: "/photos/isif-b.jpg", ratio: 0.75, caption: "bronze medal in Istanbul" }, { src: "/photos/isif-c.jpg", ratio: 1.33, caption: "at the invention fair" }, { src: "/photos/isif-d.jpg", ratio: 0.75, caption: "Visit at KJRI in Istanbul" }],
    },
    {
        id: "07",
        title: "Bronze Medal Indonesian Youth STEM Challenge",
        subtitle: "National Competition",
        role: "3rd Winner",
        organization: "IYSC",
        location: "Bandung, West Java, Indonesia",
        period: "2023",
        desc: "Awarded a Bronze Medal at the Indonesian Youth STEM Challenge 2023, held by ISS and SEAQIS",
        category: "Competition",
        tags: ["National", "Physics", "Bridge Challenge"],
        year: "2023",
        achievement: "Bronze Medal — National",
        photos: [{ src: "/photos/iysc.jpg", ratio: 1.12, caption: "IYSC bronze medal" }],
    },
    {
        id: "01",
        title: "Teaching and Research Assistant",
        subtitle: "Academic Mentor",
        role: "Teaching and Research Assistant",
        organization: "Institut Teknologi Sepuluh Nopember",
        location: "Surabaya, Indonesia",
        period: "Aug 2025 — Present",
        desc: "Assisted lecturers in delivering course materials, guided students through programming exercises, evaluated assignments, and held weekly mentoring sessions to help students grasp complex concepts in computer science.",
        category: "Work",
        tags: ["Mentoring", "Programming", "Education"],
        year: "2025",
        achievement: "Mentored 60+ students",
        photos: [{ src: "/photos/ml-class.jpg", ratio: 1.78, caption: "machine learning class", undated: true }, { src: "/photos/ta-1.jpg", ratio: 1.85, caption: "teaching assistant session" }, { src: "/photos/ta-3.jpg", ratio: 1.79, caption: "in front of the class" }],
    },
    {
        id: "04",
        title: "Database Administrator SPMB Jawa Timur 2026-2027",
        subtitle: "Public School Admission System",
        role: "Database Administrator",
        organization: "SPMB Jawa Timur",
        location: "Surabaya, Indonesia",
        period: "Jan 2026 — Jul 2026",
        desc: "Developed and optimized database queries for East Java's online senior high school admission system, which serves hundreds of thousands of users, maintained its administration and documentation, and acted as liaison between the development team and clients.",
        category: "Work",
        tags: ["Database", "SQL Optimization", "Client Communication"],
        year: "2026",
        achievement: "",
        photos: [{ src: "/photos/spmb-jawatimur.jpg", ratio: 1.33, caption: "with the SPMB Jawa Timur team" }],
    },
    {
        id: "05",
        title: "Software Engineer Intern at IDMETAFORA ERP",
        subtitle: "PT. Metafora Indonesia Teknologi",
        role: "Software Engineer Intern",
        organization: "IDMETAFORA",
        location: "Bantul, Yogyakarta",
        period: "Jul 2026 — Aug 2026",
        desc: "Developed and maintained ERP applications by adding features, fixing bugs and improving performance across business modules, working with business analysts, QA engineers and stakeholders on API and database integration.",
        category: "Work",
        tags: ["ERP", "Full-Stack", "API Integration"],
        year: "2026",
        achievement: "",
        photos: [{ src: "/photos/idmetafora.jpg", ratio: 0.75, caption: "at the IDMETAFORA office" }],
    },
    {
        id: "06",
        title: "Vice Head of Laboratory Assistant at KCV",
        subtitle: "Intelligent Computing and Vision Laboratory",
        role: "Vice Head of Laboratory Assistant",
        organization: "KCV Laboratory, ITS",
        location: "Surabaya, Indonesia",
        period: "May 2026 — Present",
        desc: "Support daily laboratory operations, assist lecturers and students with research in computer vision, data mining and AI, and coordinate laboratory activities, documentation and internal communication.",
        category: "Work",
        tags: ["Computer Vision", "Research", "Leadership"],
        year: "2026",
        achievement: "",
        photos: [{ src: "/photos/kcv-1.jpg", ratio: 1.50, caption: "KCV Lab Seminar" }, { src: "/photos/kcv-2.jpg", ratio: 1.33, caption: "KCV Short Program Seminar with Universiti Malaya" }, { src: "/photos/kcv-3.jpg", ratio: 2.02, caption: "KCV Lab Based Education Seminar" }],
    },
];

/* Album-only photos: moments that have no entry on the timeline */
const extraMoments: Photo[] = [
    { src: "/photos/gala-1.jpg", ratio: 1.50, caption: "gala dinner by PT Wahana Supra Sinergi", undated: true },
    { src: "/photos/gala-2.jpg", ratio: 1.50, caption: "gala dinner by PT Wahana Supra Sinergi", undated: true },
];

/* The year an experience started, taken from its period ("Jan 2026 — Jul 2026" → 2026) */
const startYear = (e: Experience) => Number(e.period.match(/\d{4}/)?.[0] ?? e.year);

type Shot = Photo & { year: number };

export default function ExperiencePage() {
    const [active, setActive] = useState<Cat>("All");
    const [viewer, setViewer] = useState<{ shots: Shot[]; index: number } | null>(null);

    const list = experiences
        .filter(e => active === "All" || e.category === active)
        .sort((a, b) => startYear(b) - startYear(a));
    const shotsOf = (e: Experience): Shot[] => e.photos.map(p => ({ ...p, year: startYear(e) }));
    const extras: Shot[] = active === "Competition" ? [] : extraMoments.map(p => ({ ...p, year: 0 }));
    const album = [...extras, ...list.flatMap(shotsOf)];

    const step = useCallback((d: number) => setViewer(v => v && { ...v, index: (v.index + d + v.shots.length) % v.shots.length }), []);

    useEffect(() => {
        if (!viewer) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setViewer(null);
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
        };
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
    }, [viewer, step]);

    const shot = viewer?.shots[viewer.index];

    return (
        <main style={{ backgroundColor: "#0f0f0f", color: "#ededed", minHeight: "100vh" }}>

            {/* ── Retrospective timeline ── */}
            <section className="px-6 md:px-16 lg:px-24 pt-28 pb-20 grid gap-12 lg:grid-cols-[2fr_3fr]">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <h1 className="font-bold text-white mb-5" style={{ ...g, fontSize: "clamp(2.2rem,4.5vw,3.5rem)", lineHeight: 1.05 }}>
                        Experience &amp; Growth
                    </h1>
                    <p className="text-base leading-relaxed mb-8 text-white/45 max-w-md" style={g}>
                        Work, laboratory and competition milestones, newest first. The photos from each one are pinned to the album below.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {filters.map(f => (
                            <button key={f} onClick={() => setActive(f)} aria-pressed={active === f}
                                className={`px-4 py-1.5 text-xs rounded-xl border transition-colors cursor-pointer ${active === f ? "border-[#5b82ff]/70 bg-[#5b82ff]/15 text-white" : "border-white/10 text-white/40 hover:text-white/70"}`}
                                style={g}>
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <ol className="flex flex-col">
                    {list.map((e, i) => (
                        <li key={e.id}>
                            {i > 0 && <div aria-hidden className="ml-9 h-7 w-px bg-[#5b82ff]/30" />}
                            <motion.article
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.45 }}
                                className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111216] p-6 md:p-7 transition-colors hover:border-[#5b82ff]/60"
                            >
                                <span aria-hidden className="pointer-events-none select-none absolute -bottom-6 right-2 font-extrabold leading-none text-[5.5rem] md:text-[7.5rem] text-transparent"
                                    style={{ ...g, WebkitTextStroke: "1px rgba(91,130,255,0.22)" }}>
                                    {startYear(e)}
                                </span>
                                <div className="relative">
                                    <p className="flex items-center gap-2 text-xs text-white/35 mb-3" style={g}><Calendar className="w-3.5 h-3.5" /> {e.period}</p>
                                    <h2 className="font-semibold text-white text-xl mb-1.5" style={g}>{e.title}</h2>
                                    <p className="flex items-center gap-1.5 text-xs text-[#8ea6f5] mb-3" style={g}>
                                        <MapPin className="w-3.5 h-3.5 shrink-0" /> {e.organization} · {e.location}
                                    </p>
                                    <p className="text-sm leading-relaxed text-white/55 mb-4" style={g}>{e.desc}</p>
                                    <div className="flex flex-wrap items-center gap-2">
                                        {e.achievement && (
                                            <span className="flex items-center gap-1 text-xs text-white/55 mr-2" style={g}><Award className="w-3.5 h-3.5" /> {e.achievement}</span>
                                        )}
                                        {e.tags.map(t => (
                                            <span key={t} className="px-2.5 py-0.5 rounded-md text-[11px] border border-white/10 bg-white/5 text-white/40" style={g}>{t}</span>
                                        ))}
                                        {e.photos.length > 0 && (
                                            <button onClick={() => setViewer({ shots: shotsOf(e), index: 0 })}
                                                className="ml-auto flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#111216] px-3 py-1.5 text-xs text-white/60 hover:text-white hover:border-[#5b82ff]/70 cursor-pointer" style={g}>
                                                <Images className="w-3.5 h-3.5" /> {e.photos.length} {e.photos.length === 1 ? "photo" : "photos"}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </motion.article>
                        </li>
                    ))}
                </ol>
            </section>

            {/* ── Photo album ── */}
            <section className="px-6 md:px-16 lg:px-24 py-16 border-t border-white/5">
                <h2 className="text-center font-bold text-white text-3xl md:text-4xl mb-3" style={g}>Moments</h2>
                <p className="text-center text-sm text-white/40 mb-14" style={g}>Snapshots of memories pinned to a board</p>
                <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 max-w-7xl mx-auto">
                    {album.map((p, i) => (
                        <button key={p.src} onClick={() => setViewer({ shots: album, index: i })}
                            className={`group relative mb-10 block w-full break-inside-avoid cursor-pointer transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${["-rotate-1", "rotate-1", "rotate-[0.5deg]", "-rotate-[1.5deg]"][i % 4]}`}>
                            {/* tape and the sheet peeking from behind */}
                            <span aria-hidden className="absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 bg-white/25 backdrop-blur-sm shadow-sm" />
                            <span className="relative block">
                            <span aria-hidden className={`absolute inset-x-0 top-0 bottom-0 bg-[#c9c8c4] ${i % 2 ? "-rotate-2" : "rotate-2"}`} />
                            <span className="relative block bg-[#eeede9] p-3 shadow-xl">
                                <img src={p.src} alt={p.caption} loading="lazy" className="block w-full h-auto" />
                                {!p.undated && <span className="absolute bottom-4 right-5 text-xs text-orange-400 drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]" style={mono}>&rsquo;{String(p.year).slice(2)}</span>}
                            </span>
                            </span>
                            <span className="relative mt-3 block text-center text-xs text-white/45 group-hover:text-white/80" style={mono}>{p.caption}</span>
                        </button>
                    ))}
                </div>
            </section>

            <footer className="px-6 md:px-16 lg:px-24 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-white/5">
                <p className="text-[11px] text-white/20" style={g}>© 2024 Farel Febryan · {experiences.length} experiences</p>
                <p className="text-[11px] text-white/20" style={g}>Surabaya, Indonesia</p>
            </footer>

            {/* ── Photo viewer ── */}
            <AnimatePresence>
                {viewer && shot && (
                    <motion.div role="dialog" aria-modal="true" aria-label={shot.caption}
                        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={() => setViewer(null)}>
                        <figure className="max-w-5xl" onClick={e => e.stopPropagation()}>
                            <img src={shot.src} alt={shot.caption} className="max-h-[78vh] w-auto mx-auto rounded-lg" />
                            <figcaption className="mt-4 flex items-center justify-center gap-5 text-xs text-white/60" style={mono}>
                                {viewer.shots.length > 1 && <button onClick={() => step(-1)} aria-label="Previous photo" className="p-2 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"><ChevronLeft className="w-4 h-4" /></button>}
                                <span>{shot.caption}{viewer.shots.length > 1 && ` (${viewer.index + 1}/${viewer.shots.length})`}</span>
                                {viewer.shots.length > 1 && <button onClick={() => step(1)} aria-label="Next photo" className="p-2 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"><ChevronRight className="w-4 h-4" /></button>}
                            </figcaption>
                        </figure>
                        <button onClick={() => setViewer(null)} aria-label="Close photo" className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer">
                            <X className="w-4 h-4" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}
