"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Eye, Github, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, LayoutGroup } from "motion/react";
import Link from "next/link";
import { projects as projectsData, getThumb, getGroup, groups, sideTracks, getSideTrack } from "@/lib/projects";
import ProjectArt from "@/components/ProjectArt";

const g = { fontFamily: "var(--font-jakarta), sans-serif" } as const;
const gm = { fontFamily: "var(--font-jakarta), sans-serif" } as const;


type Cat = "All" | "Web App" | "AI / ML";
const filters: Cat[] = ["All", "Web App", "AI / ML"];
type Project = (typeof projectsData)[number];

/* ─── Stagger container variants ─── */
const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
    hidden: { opacity: 0, y: 28, filter: "blur(4px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

/* ─── Article row with tilt-on-hover ─── */
function ProjectRow({ p, onClick, index }: { p: Project; onClick: () => void; index: number }) {
    const ref = useRef<HTMLElement>(null);
    const rotX = useMotionValue(0);
    const rotY = useMotionValue(0);
    const srX = useSpring(rotX, { stiffness: 120, damping: 18 });
    const srY = useSpring(rotY, { stiffness: 120, damping: 18 });

    const handleMove = (e: React.MouseEvent) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        rotX.set(-py * 4);
        rotY.set(px * 4);
    };
    const handleLeave = () => { rotX.set(0); rotY.set(0); };

    return (
        <motion.article
            ref={ref as any}
            variants={item}
            onClick={onClick}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={{
                rotateX: srX,
                rotateY: srY,
                transformPerspective: 900,
                transformStyle: "preserve-3d",
            }}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.025)" }}
            transition={{ backgroundColor: { duration: 0.2 } }}
            className="py-8 flex flex-col-reverse md:flex-row md:items-start md:justify-between gap-4 md:gap-6 group cursor-pointer rounded-xl px-4 -mx-4"
        >
            <div className="flex-1 min-w-0">
                <p className="text-xs mb-2" style={{ ...gm, color: "rgba(255,255,255,0.22)" }}>{p.year}</p>
                <h3 className="font-semibold text-white text-xl mb-1.5 group-hover:text-white/80 transition-colors" style={g}>
                    {p.title}
                </h3>
                <p className="text-sm mb-3" style={{ ...g, color: "rgba(255,255,255,0.38)" }}>{p.desc}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="flex items-center gap-1 text-xs whitespace-nowrap" style={{ ...gm, color: "rgba(255,255,255,0.22)" }}>
                        <Eye className="w-3 h-3" /> {p.views} views
                    </span>
                    {p.tags.slice(0, 2).map(t => (
                        <motion.span
                            key={t}
                            className="px-2.5 py-0.5 rounded-md text-[11px]"
                            style={{ ...gm, backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.3)" }}
                            whileHover={{ scale: 1.08, color: "rgba(255,255,255,0.6)" }}
                            transition={{ duration: 0.15 }}
                        >
                            {t}
                        </motion.span>
                    ))}
                </div>
            </div>
            <motion.div
                className="w-full aspect-[20/9] md:aspect-auto md:w-48 md:h-28 rounded-xl shrink-0 overflow-hidden"
                style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", translateZ: 12 }}
                whileHover={{ scale: 1.04, borderColor: "rgba(255,255,255,0.18)" }}
                transition={{ duration: 0.3, ease: "easeOut" }}
            >
                <ProjectArt id={p.id} className="w-full h-full" />
            </motion.div>
        </motion.article>
    );
}

/* ─── Card with an illustrated thumbnail ─── */
function ArtCard({ art, title, desc, meta, index, onClick }: { art: string; title: string; desc: string; meta: string; index: number; onClick: () => void }) {
    return (
        <motion.article
            variants={item}
            role="button"
            tabIndex={0}
            onClick={onClick}
            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } }}
            whileHover={{ y: -4 }}
            className="group cursor-pointer flex flex-col h-full overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a] transition-colors hover:border-[#5b82ff]/70"
        >
            <div className="px-5 pt-5 pb-4">
                <h3 className="flex gap-3 font-semibold text-white text-base mb-2" style={g}>
                    <span className="text-[#7d9bff] tabular-nums">/{String(index + 1).padStart(2, "0")}</span>
                    <span className="line-clamp-3">{title}</span>
                </h3>
                <p className="text-sm line-clamp-3" style={{ ...g, color: "rgba(255,255,255,0.4)" }}>{desc}</p>
                <p className="mt-2 text-[11px]" style={{ ...gm, color: "rgba(255,255,255,0.25)" }}>{meta}</p>
            </div>
            <ProjectArt id={art} className="mt-auto block w-full aspect-[20/9] border-t border-white/10" />
        </motion.article>
    );
}

const projectMeta = (p: Project) => `${p.year} · ${p.tags.slice(0, 2).join(" · ")}`;

const trackInfo: Record<(typeof sideTracks)[number], { art: string; desc: string }> = {
    "Software": { art: "software", desc: "Web apps and frontends: job board, property, canteen and fashion sites." },
    "Data / AI": { art: "data", desc: "Machine learning, NLP, optimization and data pipeline experiments." },
};

export default function ProjectsPage() {
    const [active, setActive] = useState<Cat>("All");
    const [selected, setSelected] = useState<Project | null>(null);

    const [gallery, setGallery] = useState<(typeof sideTracks)[number] | null>(null);

    const close = useCallback(() => setSelected(null), []);

    useEffect(() => {
        if (!selected && !gallery) return;
        // Escape closes the project first, then the gallery behind it
        const handler = (e: KeyboardEvent) => { if (e.key !== "Escape") return; if (selected) close(); else setGallery(null); };
        document.addEventListener("keydown", handler);
        return () => document.removeEventListener("keydown", handler);
    }, [selected, gallery, close]);

    useEffect(() => {
        document.body.style.overflow = selected || gallery ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [selected, gallery]);

    const filtered = active === "All" ? projectsData : projectsData.filter(p => p.category === active);

    /* ambient cursor glow */
    const cursorX = useMotionValue(0);
    const cursorY = useMotionValue(0);
    useEffect(() => {
        const move = (e: MouseEvent) => { cursorX.set(e.clientX); cursorY.set(e.clientY); };
        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, []);

    return (
        <main style={{ backgroundColor: "#0f0f0f", color: "#ededed", minHeight: "100vh", position: "relative", overflow: "hidden" }}>

            {/* Ambient cursor glow */}
            <motion.div
                style={{
                    position: "fixed",
                    top: 0, left: 0,
                    width: 600, height: 600,
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(255,255,255,0.028) 0%, transparent 70%)",
                    pointerEvents: "none",
                    zIndex: 0,
                    x: useTransform(cursorX, v => v - 300),
                    y: useTransform(cursorY, v => v - 300),
                }}
            />

            {/* Header — stagger reveal */}
            <motion.section
                className="px-8 md:px-16 lg:px-24 pt-28 pb-14"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", position: "relative", zIndex: 1 }}
                variants={container}
                initial="hidden"
                animate="show"
            >
                <motion.p variants={item} className="text-xs tracking-[0.25em] uppercase mb-5" style={{ ...gm, color: "rgba(255,255,255,0.25)" }}>
                    Selected Work
                </motion.p>
                <motion.p variants={item} className="text-4xl leading-none mb-1" style={{ ...g, color: "rgba(255,255,255,0.3)" }}>
                    Featured
                </motion.p>
                <motion.h1 variants={item} className="font-bold text-white mb-5" style={{ ...g, fontSize: "clamp(2.2rem,5vw,4rem)", lineHeight: 1.05 }}>
                    Projects &amp; Work
                </motion.h1>
                <motion.p variants={item} className="mb-8 text-sm leading-relaxed" style={{ ...g, color: "rgba(255,255,255,0.38)", maxWidth: "480px" }}>
                    A curated selection — from Machine Learning and Data Science to Website Development. Each built with care and shipped with intention.
                </motion.p>

                {/* Filter pills with layout animation */}
                <motion.div variants={item} className="flex flex-wrap gap-2">
                    <LayoutGroup>
                        {filters.map(f => (
                            <motion.button
                                key={f}
                                layout
                                onClick={() => setActive(f)}
                                className="relative px-4 py-1.5 text-xs rounded-xl transition-colors"
                                style={{
                                    ...g,
                                    border: "1px solid",
                                    borderColor: active === f ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.07)",
                                    color: active === f ? "#fff" : "rgba(255,255,255,0.35)",
                                    backgroundColor: "transparent",
                                }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.96 }}
                            >
                                {active === f && (
                                    <motion.span
                                        layoutId="pill-bg"
                                        className="absolute inset-0 rounded-xl"
                                        style={{ backgroundColor: "rgba(255,255,255,0.08)", zIndex: -1 }}
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                                {f}
                            </motion.button>
                        ))}
                    </LayoutGroup>
                </motion.div>
            </motion.section>

            {groups.map(group => {
                const inGroup = filtered.filter(p => getGroup(p) === group);
                if (inGroup.length === 0) return null;

                return (
                    <div key={group} style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", position: "relative", zIndex: 1 }}>
                        <h2 className="px-8 md:px-16 lg:px-24 pt-14 pb-6 font-bold text-white text-2xl md:text-3xl" style={g}>
                            {group}
                        </h2>

                        {group === "Side Projects" ? (
                            <motion.section key={active} className="px-8 md:px-16 lg:px-24 pb-14 grid gap-6 md:grid-cols-2" variants={container} initial="hidden" animate="show">
                                {sideTracks
                                    .map(track => ({ track, list: inGroup.filter(p => getSideTrack(p) === track) }))
                                    .filter(t => t.list.length > 0)
                                    .map(({ track, list }, i) => (
                                        <ArtCard key={track} art={trackInfo[track].art} title={track} desc={trackInfo[track].desc}
                                            meta={`${list.length} ${list.length === 1 ? "project" : "projects"} · Open gallery`}
                                            index={i} onClick={() => setGallery(track)} />
                                    ))}
                            </motion.section>
                        ) : group === "Professional Projects" ? (
                            <motion.section key={active} className="px-8 md:px-16 lg:px-24 pb-14 grid gap-6 lg:grid-cols-3" variants={container} initial="hidden" animate="show">
                                {inGroup.map((p, i) => (
                                    <ArtCard key={p.id} art={p.id} title={p.title} desc={p.desc} meta={projectMeta(p)} index={i} onClick={() => setSelected(p)} />
                                ))}
                            </motion.section>
                        ) : (
                            <section className="px-8 md:px-16 lg:px-24 py-6">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={active}
                                        className="flex flex-col divide-y"
                                        style={{ borderColor: "rgba(255,255,255,0.06)" }}
                                        variants={container}
                                        initial="hidden"
                                        animate="show"
                                        exit={{ opacity: 0, transition: { duration: 0.15 } }}
                                    >
                                        {inGroup.map((p, i) => (
                                            <ProjectRow key={p.id} p={p} onClick={() => setSelected(p)} index={i} />
                                        ))}
                                    </motion.div>
                                </AnimatePresence>
                            </section>
                        )}
                    </div>
                );
            })}

            <motion.footer
                className="px-8 md:px-16 lg:px-24 py-6 flex flex-col sm:flex-row items-center justify-between gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
            >
                <p style={{ ...gm, fontSize: "11px", color: "rgba(255,255,255,0.18)" }}>© 2024 Farel Febryan · {projectsData.length} projects</p>
                <p style={{ ...gm, fontSize: "11px", color: "rgba(255,255,255,0.18)" }}>Surabaya, Indonesia</p>
            </motion.footer>

            {/* ── Side project gallery ── */}
            <AnimatePresence>
                {gallery && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${gallery} projects`}
                        className="fixed inset-0 overflow-y-auto"
                        style={{ zIndex: 9000, backgroundColor: "rgba(0,0,0,0.88)", backdropFilter: "blur(8px)" }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setGallery(null)}
                    >
                        <div className="max-w-6xl mx-auto px-5 py-10" onClick={e => e.stopPropagation()}>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-bold text-white text-2xl" style={g}>{gallery}</h2>
                                <button onClick={() => setGallery(null)} aria-label="Close gallery" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 cursor-pointer">
                                    <X className="w-4 h-4 text-white/70" />
                                </button>
                            </div>
                            <motion.div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" variants={container} initial="hidden" animate="show">
                                {filtered.filter(p => getGroup(p) === "Side Projects" && getSideTrack(p) === gallery).map((p, i) => (
                                    <ArtCard key={p.id} art={p.id} title={p.title} desc={p.desc} meta={projectMeta(p)} index={i} onClick={() => setSelected(p)} />
                                ))}
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Modal ── */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        className="fixed inset-0 flex items-center justify-center p-4"
                        style={{ zIndex: 9999 }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {/* Backdrop */}
                        <motion.div
                            className="absolute inset-0"
                            style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
                            onClick={close}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                        />

                        {/* Modal card */}
                        <motion.div
                            className="relative w-full max-w-3xl rounded-2xl overflow-hidden overflow-y-auto"
                            style={{
                                backgroundColor: "#161616",
                                border: "1px solid rgba(255,255,255,0.08)",
                                boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
                                zIndex: 10000,
                                maxHeight: "90vh",
                            }}
                            initial={{ opacity: 0, scale: 0.93, y: 32, filter: "blur(6px)" }}
                            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, scale: 0.95, y: 18, filter: "blur(4px)" }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Hero image with parallax shimmer */}
                            {selected.image ? (
                                <motion.div
                                    className="w-full h-56 md:h-72 overflow-hidden"
                                    style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                                    initial={{ scale: 1.08 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                >
                                    <img src={getThumb(selected)} alt={selected.title} className="w-full h-full object-cover" />
                                    {/* shimmer overlay */}
                                    <motion.div
                                        className="absolute inset-0"
                                        style={{ background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.06) 50%, transparent 60%)", backgroundSize: "200% 100%" }}
                                        initial={{ backgroundPositionX: "-100%" }}
                                        animate={{ backgroundPositionX: "200%" }}
                                        transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                                    />
                                </motion.div>
                            ) : (
                                <div className="w-full h-56 md:h-72 flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                                    <span className="text-3xl font-bold" style={{ ...gm, color: "rgba(255,255,255,0.1)" }}>{selected.id}</span>
                                </div>
                            )}

                            {/* Close button */}
                            <motion.button
                                onClick={close}
                                className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full"
                                style={{ backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
                                whileHover={{ scale: 1.15, backgroundColor: "rgba(255,255,255,0.15)" }}
                                whileTap={{ scale: 0.9 }}
                                initial={{ opacity: 0, rotate: -90 }}
                                animate={{ opacity: 1, rotate: 0 }}
                                transition={{ delay: 0.2, duration: 0.3 }}
                            >
                                <X className="w-4 h-4 text-white/70" />
                            </motion.button>

                            {/* Content — staggered */}
                            <motion.div
                                className="p-6 md:p-8"
                                variants={container}
                                initial="hidden"
                                animate="show"
                            >
                                <motion.div variants={item} className="flex items-center gap-3 mb-3">
                                    <span className="text-[11px]" style={{ ...gm, color: "rgba(255,255,255,0.25)" }}>{selected.id}</span>
                                    <span className="px-2.5 py-0.5 rounded-md text-[11px]"
                                        style={{ ...gm, backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.35)" }}>
                                        {selected.category}
                                    </span>
                                    <span className="text-[11px]" style={{ ...gm, color: "rgba(255,255,255,0.2)" }}>{selected.year}</span>
                                </motion.div>

                                <motion.h3 variants={item} className="font-bold text-white text-xl md:text-2xl mb-1" style={g}>{selected.title}</motion.h3>
                                <motion.p variants={item} className="text-xs tracking-widest uppercase mb-4" style={{ ...gm, color: "rgba(255,255,255,0.25)" }}>
                                    {selected.subtitle}
                                </motion.p>
                                <motion.p variants={item} className="text-sm leading-relaxed mb-5" style={{ ...g, color: "rgba(255,255,255,0.45)" }}>
                                    {selected.desc}
                                </motion.p>

                                <motion.div variants={item} className="flex flex-wrap gap-2 mb-6">
                                    {selected.tags.map((t, i) => {
                                        const colors = [
                                            { bg: "rgba(255,255,255,0.12)", border: "rgba(255,255,255,0.25)", text: "#e5e5e5" },
                                            { bg: "rgba(255,255,255,0.12)", border: "rgba(255,255,255,0.25)", text: "#c4c4c4" },
                                            { bg: "rgba(255,255,255,0.12)", border: "rgba(255,255,255,0.25)", text: "#a3a3a3" },
                                        ];
                                        const c = colors[i % 3];
                                        return (
                                            <motion.span
                                                key={t}
                                                className="px-2.5 py-1 rounded-md text-[11px]"
                                                style={{ ...gm, backgroundColor: c.bg, border: `1px solid ${c.border}`, color: c.text }}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 0.25 + i * 0.06, duration: 0.28, ease: "backOut" }}
                                                whileHover={{ scale: 1.1 }}
                                            >
                                                {t}
                                            </motion.span>
                                        );
                                    })}
                                </motion.div>

                                <motion.div variants={item} className="flex items-center gap-1.5 text-xs mb-6" style={{ ...gm, color: "rgba(255,255,255,0.22)" }}>
                                    <Eye className="w-3.5 h-3.5" /> {selected.views} views
                                </motion.div>

                                <motion.div variants={item} className="flex items-center gap-3">
                                    <Link href={`/projects/${selected.id}`}>
                                        <motion.span
                                            className="flex items-center gap-2 px-5 py-2.5 text-sm text-white rounded-xl cursor-pointer"
                                            style={{ ...g, backgroundColor: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}
                                            whileHover={{ backgroundColor: "rgba(255,255,255,0.16)", x: 2 }}
                                            whileTap={{ scale: 0.97 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            View Full Details <motion.span animate={{ x: [0, 3, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}>
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </motion.span>
                                        </motion.span>
                                    </Link>
                                    <motion.button
                                        className="flex items-center gap-2 px-4 py-2.5 text-sm rounded-xl"
                                        style={{ ...g, border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.45)" }}
                                        whileHover={{ backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}
                                        whileTap={{ scale: 0.97 }}
                                        transition={{ duration: 0.18 }}
                                    >
                                        <Github className="w-3.5 h-3.5" /> Source
                                    </motion.button>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}