"use client";

import { BarChart3, LayoutGrid, RotateCcw, Sparkles, Zap } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type OrbTool = {
  label: string;
  fullName: string;
  role: string;
  slug?: string;
  customIcon?: "powerbi" | "tableau";
  radius: number;
  bg: string;
  fg: string;
};

const ORB_TOOLS: OrbTool[] = [
  {
    label: "Python",
    fullName: "Python",
    role: "Core AI, ML & data pipelines",
    slug: "python",
    radius: 48,
    bg: "#3776AB",
    fg: "#ffffff",
  },
  {
    label: "Next.js",
    fullName: "Next.js",
    role: "App Router & full-stack React",
    slug: "nextdotjs",
    radius: 46,
    bg: "#141517",
    fg: "#ffffff",
  },
  {
    label: "TensorFlow",
    fullName: "TensorFlow",
    role: "CNN & computer vision models",
    slug: "tensorflow",
    radius: 48,
    bg: "#FF6F00",
    fg: "#ffffff",
  },
  {
    label: "Power BI",
    fullName: "Power BI",
    role: "DAX modeling & executive BI",
    customIcon: "powerbi",
    radius: 45,
    bg: "#F2C811",
    fg: "#141517",
  },
  {
    label: "React",
    fullName: "React",
    role: "Interactive component architecture",
    slug: "react",
    radius: 44,
    bg: "#149ECA",
    fg: "#ffffff",
  },
  {
    label: "TypeScript",
    fullName: "TypeScript",
    role: "Type-safe frontend & API logic",
    slug: "typescript",
    radius: 46,
    bg: "#3178C6",
    fg: "#ffffff",
  },
  {
    label: "SQL",
    fullName: "PostgreSQL / SQL",
    role: "Relational queries & cohort modeling",
    slug: "postgresql",
    radius: 42,
    bg: "#336791",
    fg: "#ffffff",
  },
  {
    label: "Pandas",
    fullName: "Pandas",
    role: "Dataframes & exploratory analysis",
    slug: "pandas",
    radius: 43,
    bg: "#150458",
    fg: "#ffffff",
  },
  {
    label: "LangChain",
    fullName: "LangChain",
    role: "RAG orchestration & LLM chains",
    slug: "langchain",
    radius: 45,
    bg: "#1C3C3C",
    fg: "#ffffff",
  },
  {
    label: "OpenCV",
    fullName: "OpenCV",
    role: "Real-time frame & face detection",
    slug: "opencv",
    radius: 42,
    bg: "#5C3EE8",
    fg: "#ffffff",
  },
  {
    label: "Tailwind",
    fullName: "Tailwind CSS",
    role: "Utility design systems & layout",
    slug: "tailwindcss",
    radius: 43,
    bg: "#06B6D4",
    fg: "#ffffff",
  },
  {
    label: "Scikit",
    fullName: "Scikit-learn",
    role: "Classical ML & sentiment engines",
    slug: "scikitlearn",
    radius: 42,
    bg: "#F7931E",
    fg: "#ffffff",
  },
  {
    label: "NumPy",
    fullName: "NumPy",
    role: "Vectorized numerical computing",
    slug: "numpy",
    radius: 40,
    bg: "#013243",
    fg: "#ffffff",
  },
  {
    label: "Tableau",
    fullName: "Tableau",
    role: "Visual analytics & storytelling",
    customIcon: "tableau",
    radius: 41,
    bg: "#E97627",
    fg: "#ffffff",
  },
  {
    label: "GitHub",
    fullName: "GitHub",
    role: "Version control & open-source repos",
    slug: "github",
    radius: 40,
    bg: "#181717",
    fg: "#ffffff",
  },
];

const WALL_PAD = 12;

type OrbState = {
  tool: OrbTool;
  body: import("matter-js").Body;
};

export function Stack(): ReactNode {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const orbRefs = useRef<Array<HTMLDivElement | null>>([]);
  const bodiesRef = useRef<OrbState[]>([]);
  const matterModuleRef = useRef<typeof import("matter-js") | null>(null);

  const [resetKey, setResetKey] = useState(0);
  const [zeroGravity, setZeroGravity] = useState(false);
  const [activeOrb, setActiveOrb] = useState<OrbTool | null>(null);
  const zeroGravityRef = useRef(false);

  useEffect(() => {
    zeroGravityRef.current = zeroGravity;
  }, [zeroGravity]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      const Matter = await import("matter-js");
      if (cancelled) return;

      matterModuleRef.current = Matter;

      const {
        Engine,
        Runner,
        World,
        Bodies,
        Body,
        Mouse,
        MouseConstraint,
        Events,
        Query,
      } = Matter;

      let width = container.clientWidth;
      let height = container.clientHeight;

      const engine = Engine.create();
      engine.gravity.y = zeroGravityRef.current ? 0 : 1;
      const world = engine.world;

      const wallThickness = 360;

      const ceiling = Bodies.rectangle(
        width / 2,
        WALL_PAD - wallThickness / 2,
        width * 3,
        wallThickness,
        { isStatic: true, restitution: 0.7 }
      );

      const floor = Bodies.rectangle(
        width / 2,
        height - WALL_PAD + wallThickness / 2,
        width * 3,
        wallThickness,
        { isStatic: true, restitution: 0.7 }
      );

      const leftWall = Bodies.rectangle(
        WALL_PAD - wallThickness / 2,
        height / 2,
        wallThickness,
        height * 4,
        { isStatic: true, restitution: 0.7 }
      );

      const rightWall = Bodies.rectangle(
        width - WALL_PAD + wallThickness / 2,
        height / 2,
        wallThickness,
        height * 4,
        { isStatic: true, restitution: 0.7 }
      );

      World.add(world, [ceiling, floor, leftWall, rightWall]);

      // Spawn orbs neatly inside upper bounds so ceiling contains bursts cleanly
      const states: OrbState[] = ORB_TOOLS.map((tool, i) => {
        const r = tool.radius;
        const minX = WALL_PAD + r + 8;
        const maxX = Math.max(minX + 1, width - WALL_PAD - r - 8);
        const colCount = Math.max(3, Math.floor((maxX - minX) / 96));
        const col = i % colCount;
        const row = Math.floor(i / colCount);
        const cellW = (maxX - minX) / Math.max(1, colCount - 1);
        const jitterX = (Math.random() - 0.5) * 20;

        const x = Math.min(maxX, Math.max(minX, minX + col * cellW + jitterX));
        const y = Math.min(
          height - WALL_PAD - r - 10,
          WALL_PAD + r + 10 + row * 72 + Math.random() * 14
        );

        const body = Bodies.circle(x, y, r, {
          restitution: 0.74,
          friction: 0.04,
          frictionAir: 0.008,
          density: 0.0014,
          angle: (Math.random() - 0.5) * 0.25,
        });

        World.add(world, body);
        return { tool, body };
      });

      bodiesRef.current = states;

      const mouse = Mouse.create(container);
      const wheelTarget = mouse.element as HTMLElement & {
        mousewheel?: EventListener;
      };

      if (wheelTarget.mousewheel) {
        wheelTarget.removeEventListener("wheel", wheelTarget.mousewheel);
        wheelTarget.removeEventListener("DOMMouseScroll", wheelTarget.mousewheel);
      }

      const mouseConstraint = MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.16,
          damping: 0.12,
          render: { visible: false },
        },
      });

      World.add(world, mouseConstraint);

      const updateHoveredOrb = (clientX: number, clientY: number) => {
        const rect = container.getBoundingClientRect();
        const pt = { x: clientX - rect.left, y: clientY - rect.top };
        const hits = Query.point(
          states.map((s) => s.body),
          pt
        );
        if (hits.length > 0) {
          const hitState = states.find((s) => s.body === hits[0]);
          if (hitState) {
            setActiveOrb(hitState.tool);
            return;
          }
        }
        setActiveOrb(null);
      };

      const onPointerMove = (event: PointerEvent) => {
        updateHoveredOrb(event.clientX, event.clientY);
      };

      const onPointerLeave = () => {
        setActiveOrb(null);
      };

      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerleave", onPointerLeave);

      Events.on(mouseConstraint, "startdrag", () => {
        container.style.cursor = "grabbing";
      });

      Events.on(mouseConstraint, "enddrag", () => {
        container.style.cursor = "grab";
      });

      const runner = Runner.create();
      if (!prefersReducedMotion) {
        Runner.run(runner, engine);
      }

      let raf = 0;

      const renderPositions = () => {
        engine.gravity.y = zeroGravityRef.current ? 0 : 1;

        for (let i = 0; i < states.length; i++) {
          const s = states[i];
          const el = orbRefs.current[i];
          if (!s || !el) continue;

          if (zeroGravityRef.current && !prefersReducedMotion) {
            Body.applyForce(s.body, s.body.position, {
              x: (Math.random() - 0.5) * 0.00008,
              y: (Math.random() - 0.5) * 0.00008,
            });
          }

          const { x, y } = s.body.position;
          const r = s.tool.radius;
          // Damp angle subtly so labels stay readable while still rolling organically
          const clampedAngle = Math.sin(s.body.angle) * 0.32;
          el.style.transform = `translate3d(${x - r}px, ${y - r}px, 0) rotate(${clampedAngle}rad)`;
        }
      };

      const tick = () => {
        renderPositions();
        raf = requestAnimationFrame(tick);
      };

      if (prefersReducedMotion) {
        // Settle once without continuous animation
        for (let step = 0; step < 60; step++) {
          Engine.update(engine, 1000 / 60);
        }
        renderPositions();
      } else {
        raf = requestAnimationFrame(tick);
      }

      const onResize = () => {
        const newW = container.clientWidth;
        const newH = container.clientHeight;
        if (newW === width && newH === height) return;

        Body.setPosition(ceiling, {
          x: newW / 2,
          y: WALL_PAD - wallThickness / 2,
        });
        Body.setPosition(floor, {
          x: newW / 2,
          y: newH - WALL_PAD + wallThickness / 2,
        });
        Body.setPosition(leftWall, {
          x: WALL_PAD - wallThickness / 2,
          y: newH / 2,
        });
        Body.setPosition(rightWall, {
          x: newW - WALL_PAD + wallThickness / 2,
          y: newH / 2,
        });

        width = newW;
        height = newH;
      };

      const ro = new ResizeObserver(onResize);
      ro.observe(container);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
        Runner.stop(runner);
        World.clear(world, false);
        Engine.clear(engine);
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [resetKey]);

  const handleBurst = () => {
    const Matter = matterModuleRef.current;
    if (!Matter) return;

    bodiesRef.current.forEach(({ body }) => {
      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 18,
        y: -(8 + Math.random() * 11),
      });
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.12);
    });
  };

  return (
    <section className="space-y-6" aria-labelledby="stack-heading">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2
            id="stack-heading"
            className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Interactive tools sandbox
          </h2>
          <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
            Grab, roll, or burst the core stack powering my AI pipelines,
            analytics models, and web applications.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleBurst}
            className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-foreground/35 hover:bg-surface-subtle"
          >
            <Zap className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Burst</span>
          </button>

          <button
            type="button"
            onClick={() => setZeroGravity((prev) => !prev)}
            aria-pressed={zeroGravity}
            className={`focus-ring inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
              zeroGravity
                ? "border-accent bg-accent-soft text-accent"
                : "border-border bg-surface text-foreground hover:border-foreground/35"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{zeroGravity ? "Restore gravity" : "Zero-G float"}</span>
          </button>

          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            aria-label="Reset physics stack"
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-foreground/35 hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Circular Physics Stage */}
      <div className="relative h-[430px] overflow-hidden rounded-3xl border border-border bg-surface-subtle/50 sm:h-[470px]">
        <div
          aria-hidden="true"
          className="bg-studio-grid pointer-events-none absolute inset-0 opacity-45"
        />

        {/* Live hovered orb readout */}
        <div className="pointer-events-none absolute top-4 left-4 z-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs backdrop-blur-md">
            <span
              className="h-2 w-2 rounded-full transition-colors"
              style={{
                backgroundColor: activeOrb ? activeOrb.bg : "var(--accent)",
              }}
            />
            {activeOrb ? (
              <span className="text-foreground">
                <strong className="font-semibold">{activeOrb.fullName}</strong>
                <span className="text-muted"> — {activeOrb.role}</span>
              </span>
            ) : (
              <span className="text-muted">
                Drag or hover any orb to inspect
              </span>
            )}
          </div>
        </div>

        {/* Interactive Physics Canvas */}
        <div
          ref={containerRef}
          className="absolute inset-0 cursor-grab select-none"
          style={{ touchAction: "none" }}
        >
          {ORB_TOOLS.map((tool, i) => (
            <div
              key={`${resetKey}-${tool.label}`}
              ref={(el) => {
                orbRefs.current[i] = el;
              }}
              className="pointer-events-none absolute top-0 left-0 will-change-transform"
              style={{ transform: "translate3d(-9999px, -9999px, 0)" }}
            >
              <OrbSphere
                tool={tool}
                isHighlighted={activeOrb?.label === tool.label}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Accessible summary for screen readers */}
      <ul className="sr-only">
        {ORB_TOOLS.map((tool) => (
          <li key={tool.label}>
            {tool.fullName}: {tool.role}
          </li>
        ))}
      </ul>
    </section>
  );
}

function OrbSphere({
  tool,
  isHighlighted,
}: {
  tool: OrbTool;
  isHighlighted: boolean;
}): ReactNode {
  const [imgFailed, setImgFailed] = useState(false);
  const diameter = tool.radius * 2;

  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-full border border-white/25 transition-shadow duration-200 ${
        isHighlighted
          ? "ring-2 ring-accent ring-offset-2 ring-offset-background"
          : ""
      }`}
      style={{
        width: `${diameter}px`,
        height: `${diameter}px`,
        backgroundColor: tool.bg,
        color: tool.fg,
        backgroundImage:
          "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.03) 48%, rgba(0,0,0,0.2) 100%)",
        boxShadow: isHighlighted
          ? "0 16px 32px -8px rgba(0,0,0,0.42)"
          : "0 10px 24px -8px rgba(0,0,0,0.28)",
      }}
    >
      <span
        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[11px] font-bold text-[#141517] shadow-sm"
        aria-hidden="true"
      >
        {tool.customIcon === "powerbi" ? (
          <BarChart3 className="h-[18px] w-[18px] text-[#C89600]" />
        ) : tool.customIcon === "tableau" ? (
          <LayoutGrid className="h-[18px] w-[18px] text-[#E97627]" />
        ) : imgFailed || !tool.slug ? (
          tool.label.slice(0, 2).toUpperCase()
        ) : (
          // External 18x18 SVG brand badges with inline monogram fallback
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`https://cdn.simpleicons.org/${tool.slug}`}
            alt=""
            width={18}
            height={18}
            className="h-[18px] w-[18px]"
            draggable={false}
            onError={() => setImgFailed(true)}
          />
        )}
      </span>

      <span className="mt-1 px-1.5 text-center text-[11px] leading-tight font-semibold tracking-tight">
        {tool.label}
      </span>
    </div>
  );
}
