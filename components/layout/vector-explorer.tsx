"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight, Compass, Crosshair } from "lucide-react";

import { PROJECTS, type ProjectCategory } from "@/lib/portfolio-data";

interface VectorNode {
  id: string;
  shortLabel: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  /** Normalized coordinates (0..1) inside canvas */
  nx: number;
  ny: number;
  summary: string;
  tech: string[];
}

const VECTOR_NODES: VectorNode[] = [
  {
    id: "docmind-rag",
    shortLabel: "DocMind",
    title: "DocMind",
    category: "AI & RAG",
    nx: 0.27,
    ny: 0.30,
    summary: "FAISS vector store + Groq LPU retrieval pipeline",
    tech: ["FastAPI", "FAISS", "Groq"],
  },
  {
    id: "trader-sentiment-analysis",
    shortLabel: "Trader NLP",
    title: "Trader Sentiment Analysis",
    category: "AI & RAG",
    nx: 0.21,
    ny: 0.49,
    summary: "Financial text classification across market signals",
    tech: ["Python", "NLP", "Scikit-learn"],
  },
  {
    id: "deepfake-detection",
    shortLabel: "Deepfake CNN",
    title: "Deepfake Detection System",
    category: "Computer Vision",
    nx: 0.73,
    ny: 0.30,
    summary: "Spatial CNN synthetic face classification",
    tech: ["TensorFlow", "CNN", "OpenCV"],
  },
  {
    id: "facial-emotion-recognition",
    shortLabel: "Emotion CV",
    title: "Facial Emotion Recognition",
    category: "Computer Vision",
    nx: 0.78,
    ny: 0.50,
    summary: "Real-time facial affect inference stream",
    tech: ["TensorFlow", "OpenCV"],
  },
  {
    id: "supply-chain-analytics",
    shortLabel: "Supply Chain",
    title: "Supply Chain Analytics",
    category: "Data & BI",
    nx: 0.36,
    ny: 0.73,
    summary: "Supplier lead-time & bottleneck diagnostics",
    tech: ["Pandas", "EDA", "Matplotlib"],
  },
  {
    id: "powerbi-job-market",
    shortLabel: "Power BI",
    title: "Power BI Job Market Dashboard",
    category: "Data & BI",
    nx: 0.66,
    ny: 0.74,
    summary: "DAX star-schema salary & skill telemetry",
    tech: ["Power BI", "DAX"],
  },
];

const CLUSTERS: Array<{
  label: Exclude<ProjectCategory, "All">;
  nx: number;
  ny: number;
  labelNx: number;
  labelNy: number;
}> = [
  { label: "AI & RAG", nx: 0.24, ny: 0.39, labelNx: 0.24, labelNy: 0.12 },
  { label: "Computer Vision", nx: 0.75, ny: 0.40, labelNx: 0.75, labelNy: 0.12 },
  { label: "Data & BI", nx: 0.51, ny: 0.74, labelNx: 0.51, labelNy: 0.91 },
];

interface AmbientPoint {
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  radius: number;
  clusterIndex: number;
}

function createAmbientPoints(): AmbientPoint[] {
  return Array.from({ length: 27 }, (_, i) => {
    const clusterIndex = i % CLUSTERS.length;
    const center = CLUSTERS[clusterIndex];
    const angle = (i * 2.39996) % (Math.PI * 2);
    const spread = 0.06 + ((i * 17) % 10) * 0.011;
    return {
      nx: Math.min(0.92, Math.max(0.08, center.nx + Math.cos(angle) * spread)),
      ny: Math.min(0.9, Math.max(0.1, center.ny + Math.sin(angle) * spread)),
      vx: Math.cos(angle + 1.2) * 0.00018,
      vy: Math.sin(angle + 0.7) * 0.00018,
      radius: 1.5 + (i % 3) * 0.6,
      clusterIndex,
    };
  });
}

export default function VectorExplorer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { resolvedTheme } = useTheme();

  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const [selectedId, setSelectedId] = useState<string>("docmind-rag");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const pointerRef = useRef<{ nx: number; ny: number; active: boolean }>({
    nx: 0.28,
    ny: 0.27,
    active: false,
  });

  const themeRef = useRef(resolvedTheme);
  const activeFilterRef = useRef(activeFilter);
  const selectedIdRef = useRef(selectedId);
  const hoveredIdRef = useRef(hoveredId);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    activeFilterRef.current = activeFilter;
  }, [activeFilter]);

  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    hoveredIdRef.current = hoveredId;
  }, [hoveredId]);

  const activeNode = useMemo(
    () =>
      VECTOR_NODES.find((n) => n.id === (hoveredId ?? selectedId)) ??
      VECTOR_NODES[0],
    [hoveredId, selectedId]
  );

  // Compute live cosine-like similarity ranking relative to active node
  const nearestNeighbors = useMemo(() => {
    return VECTOR_NODES.map((node) => {
      const dx = node.nx - activeNode.nx;
      const dy = node.ny - activeNode.ny;
      const dist = Math.hypot(dx, dy);
      const score = Math.max(0.62, Math.min(0.99, 1 - dist * 0.48));
      return { ...node, score };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [activeNode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ambient = createAmbientPoints();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();

    const draw = (time: number) => {
      if (!isVisible) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const isDark = themeRef.current === "dark";
      const accent = isDark ? "96, 165, 250" : "29, 78, 216";
      const ink = isDark ? "243, 244, 246" : "20, 21, 23";
      const muted = isDark ? "156, 163, 175" : "90, 96, 107";
      const grid = isDark ? "35, 41, 56" : "226, 228, 233";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural coordinate grid
      ctx.strokeStyle = `rgba(${grid}, 0.65)`;
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = step; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = step; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Cluster boundary rings
      CLUSTERS.forEach((cluster) => {
        const cx = cluster.nx * width;
        const cy = cluster.ny * height;
        const highlighted =
          activeFilterRef.current === "All" ||
          activeFilterRef.current === cluster.label;

        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(width, height) * 0.19, 0, Math.PI * 2);
        ctx.strokeStyle = highlighted
          ? `rgba(${accent}, ${isDark ? 0.2 : 0.14})`
          : `rgba(${muted}, 0.08)`;
        ctx.setLineDash([4, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Ambient semantic tokens
      ambient.forEach((p, idx) => {
        if (!prefersReducedMotion) {
          p.nx += p.vx;
          p.ny += p.vy;
          const c = CLUSTERS[p.clusterIndex];
          const dx = p.nx - c.nx;
          const dy = p.ny - c.ny;
          if (Math.hypot(dx, dy) > 0.18) {
            p.vx -= dx * 0.0005;
            p.vy -= dy * 0.0005;
          }
        }

        const px = p.nx * width;
        const py = p.ny * height;
        const clusterLabel = CLUSTERS[p.clusterIndex].label;
        const matches =
          activeFilterRef.current === "All" ||
          activeFilterRef.current === clusterLabel;

        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = matches
          ? `rgba(${muted}, ${isDark ? 0.34 : 0.28})`
          : `rgba(${muted}, 0.1)`;
        ctx.fill();

        // Connect nearby ambient points gently
        if (idx % 3 === 0 && matches) {
          const anchor = VECTOR_NODES.find((n) => n.category === clusterLabel);
          if (anchor) {
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(anchor.nx * width, anchor.ny * height);
            ctx.strokeStyle = `rgba(${accent}, 0.08)`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      // Query origin (either live pointer or selected node)
      const focusId = hoveredIdRef.current ?? selectedIdRef.current;
      const focusNode =
        VECTOR_NODES.find((n) => n.id === focusId) ?? VECTOR_NODES[0];
      const qx = (pointerRef.current.active ? pointerRef.current.nx : focusNode.nx) * width;
      const qy = (pointerRef.current.active ? pointerRef.current.ny : focusNode.ny) * height;

      // Rank visible nodes to query origin for k-NN vector edges
      const ranked = VECTOR_NODES.filter(
        (n) =>
          activeFilterRef.current === "All" ||
          n.category === activeFilterRef.current
      )
        .map((n) => {
          const nx = n.nx * width;
          const ny = n.ny * height;
          const dist = Math.hypot(nx - qx, ny - qy);
          return { n, nx, ny, dist };
        })
        .sort((a, b) => a.dist - b.dist);

      ranked.slice(0, 3).forEach((entry, rankIdx) => {
        const opacity = 0.52 - rankIdx * 0.14;
        ctx.beginPath();
        ctx.moveTo(qx, qy);
        ctx.lineTo(entry.nx, entry.ny);
        ctx.strokeStyle = `rgba(${accent}, ${opacity})`;
        ctx.lineWidth = rankIdx === 0 ? 1.8 : 1.1;
        ctx.stroke();
      });

      // Subtle animated pulse ring around selected node
      const selNode =
        VECTOR_NODES.find((n) => n.id === focusId) ?? VECTOR_NODES[0];
      const pulse = prefersReducedMotion
        ? 0.5
        : (Math.sin(time * 0.003) + 1) * 0.5;
      ctx.beginPath();
      ctx.arc(
        selNode.nx * width,
        selNode.ny * height,
        14 + pulse * 6,
        0,
        Math.PI * 2
      );
      ctx.strokeStyle = `rgba(${accent}, ${0.35 - pulse * 0.2})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Pointer query reticle
      if (pointerRef.current.active) {
        ctx.beginPath();
        ctx.arc(qx, qy, 5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accent}, 0.22)`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(qx, qy, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${ink})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    if (prefersReducedMotion) {
      draw(0);
    } else {
      rafId = requestAnimationFrame(draw);
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(stage);

    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      ro.disconnect();
    };
  }, [activeFilter, hoveredId, resolvedTheme, selectedId]);

  const handleOpenStudy = (projectId: string) => {
    const targetProject = PROJECTS.find((p) => p.id === projectId);
    if (!targetProject) return;
    window.dispatchEvent(
      new CustomEvent("open-project-study", { detail: { id: projectId } })
    );
  };

  return (
    <div className="w-full max-w-[460px] overflow-hidden rounded-3xl border border-border bg-surface/95 shadow-[0_24px_60px_-20px_rgba(20,21,23,0.14)] backdrop-blur-md dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="text-xs font-semibold text-foreground">
            Vector Space Explorer
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter embedding clusters"
          className="flex flex-wrap gap-1"
        >
          {(["All", "AI & RAG", "Computer Vision", "Data & BI"] as const).map(
            (cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(cat);
                    const firstInCat =
                      cat === "All"
                        ? VECTOR_NODES[0]
                        : VECTOR_NODES.find((n) => n.category === cat);
                    if (firstInCat) setSelectedId(firstInCat.id);
                  }}
                  className={`focus-ring rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? "bg-foreground text-background"
                      : "text-muted hover:bg-surface-subtle hover:text-foreground"
                  }`}
                >
                  {cat === "Computer Vision" ? "Vision" : cat}
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Interactive Canvas Stage */}
      <div
        ref={stageRef}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            nx: Math.min(0.96, Math.max(0.04, (e.clientX - rect.left) / rect.width)),
            ny: Math.min(0.94, Math.max(0.06, (e.clientY - rect.top) / rect.height)),
            active: true,
          };
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
        className="relative h-[300px] w-full overflow-hidden bg-background/50 sm:h-[325px]"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        />

        {/* Cluster Labels */}
        {CLUSTERS.map((cluster) => {
          const dimmed =
            activeFilter !== "All" && activeFilter !== cluster.label;
          return (
            <span
              key={cluster.label}
              aria-hidden="true"
              style={{
                left: `${cluster.labelNx * 100}%`,
                top: `${cluster.labelNy * 100}%`,
              }}
              className={`font-mono-tech pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-[10px] tracking-tight transition-opacity ${
                dimmed ? "opacity-25" : "text-muted opacity-85"
              }`}
            >
              {cluster.label}
            </span>
          );
        })}

        {/* Focusable Project Nodes */}
        {VECTOR_NODES.map((node) => {
          const isMatch =
            activeFilter === "All" || activeFilter === node.category;
          const isSelected = (hoveredId ?? selectedId) === node.id;

          return (
            <button
              key={node.id}
              type="button"
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setSelectedId(node.id)}
              onClick={() => {
                setSelectedId(node.id);
                handleOpenStudy(node.id);
              }}
              aria-label={`Inspect ${node.title} (${node.category})`}
              style={{
                left: `${node.nx * 100}%`,
                top: `${node.ny * 100}%`,
              }}
              className={`focus-ring group absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
                isMatch ? "opacity-100" : "pointer-events-none opacity-20"
              }`}
            >
              <span className="flex items-center gap-1.5 rounded-full border border-border bg-surface/95 px-2.5 py-1 shadow-sm backdrop-blur-sm transition-transform group-hover:scale-105">
                <span
                  className={`h-2 w-2 rounded-full transition-colors ${
                    isSelected
                      ? "bg-accent"
                      : "bg-foreground/45 group-hover:bg-accent"
                  }`}
                />
                <span
                  className={`text-[11px] font-medium whitespace-nowrap ${
                    isSelected ? "text-foreground" : "text-muted group-hover:text-foreground"
                  }`}
                >
                  {node.shortLabel}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom Live Readout & Nearest Neighbors */}
      <div className="border-t border-border bg-surface px-4 py-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Crosshair className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
              <p className="truncate text-sm font-semibold text-foreground">
                {activeNode.title}
              </p>
            </div>
            <p className="mt-0.5 truncate text-xs text-muted">
              {activeNode.summary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleOpenStudy(activeNode.id)}
            className="focus-ring inline-flex shrink-0 items-center gap-1 rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            <span>Inspect</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Top-3 nearest neighbors strip */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-border/80 pt-2.5">
          <span className="font-mono-tech mr-1 text-[10px] text-muted">
            k-NN:
          </span>
          {nearestNeighbors.map((neighbor) => (
            <button
              key={neighbor.id}
              type="button"
              onClick={() => setSelectedId(neighbor.id)}
              className="focus-ring font-mono-tech inline-flex items-center gap-1 rounded-md border border-border bg-surface-subtle/70 px-2 py-0.5 text-[11px] text-foreground transition-colors hover:border-accent/50"
            >
              <span>{neighbor.shortLabel}</span>
              <span className="text-accent">{neighbor.score.toFixed(2)}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
