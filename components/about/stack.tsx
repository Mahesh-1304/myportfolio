"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Chip = {
  label: string;
 slug: string;
  bg: string;
  fg: string;
  iconUrl?: string;
};

const CHIPS: Chip[] = [
  {
    label: "Python",
    slug: "python",
    bg: "#3776AB",
    fg: "#ffffff",
  },

  {
    label: "SQL",
    slug: "postgresql",
    bg: "#336791",
    fg: "#ffffff",
  },

  {
    label: "Power BI",
    slug: "powerbi",
    bg: "#F2C811",
    fg: "#111111",
  },

  {
    label: "Next.js",
    slug: "nextdotjs",
    bg: "#111111",
    fg: "#ffffff",
  },

  {
    label: "React",
    slug: "react",
    bg: "#149ECA",
    fg: "#ffffff",
  },

  {
    label: "TypeScript",
    slug: "typescript",
    bg: "#3178C6",
    fg: "#ffffff",
  },

  {
    label: "Tailwind CSS",
    slug: "tailwindcss",
    bg: "#06B6D4",
    fg: "#ffffff",
  },

  {
    label: "Pandas",
    slug: "pandas",
    bg: "#150458",
    fg: "#ffffff",
  },

  {
    label: "NumPy",
    slug: "numpy",
    bg: "#013243",
    fg: "#ffffff",
  },

  {
    label: "Scikit-learn",
    slug: "scikitlearn",
    bg: "#F7931E",
    fg: "#ffffff",
  },

  {
    label: "OpenCV",
    slug: "opencv",
    bg: "#5C3EE8",
    fg: "#ffffff",
  },

  {
    label: "TensorFlow",
    slug: "tensorflow",
    bg: "#FF6F00",
    fg: "#ffffff",
  },

  {
    label: "LangChain",
    slug: "langchain",
    bg: "#1C3C3C",
    fg: "#ffffff",
  },

  {
    label: "GitHub",
    slug: "github",
    bg: "#181717",
    fg: "#ffffff",
  },

  {
    label: "Tableau",
    slug: "tableau",
    bg: "#E97627",
    fg: "#ffffff",
  },
];

const CHIP_RADIUS = 18;
const ICON_RADIUS = 12;
const WALL_PAD = 16;

type ChipState = {
  chip: Chip;
  body: any;
  width: number;
  height: number;
};

export function Stack(): ReactNode {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const chipRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;

    if (!container || !measure) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      const Matter = await import("matter-js");

      if (cancelled) return;

      const {
        Engine,
        Runner,
        World,
        Bodies,
        Body,
        Mouse,
        MouseConstraint,
        Events,
      } = Matter;

      const measureChildren =
        Array.from(measure.children) as HTMLElement[];

      const dims = measureChildren.map((el) => {
        const r = el.getBoundingClientRect();

        return {
          w: Math.max(100, r.width),
          h: Math.max(40, r.height),
        };
      });

      let width = container.clientWidth;
      let height = container.clientHeight;

      // ENGINE
      const engine = Engine.create();

      engine.gravity.y = 1;

      const world = engine.world;

      // WALLS
      const wallThickness = 400;

      const floor = Bodies.rectangle(
        width / 2,
        height - WALL_PAD + wallThickness / 2,
        width * 3,
        wallThickness,
        {
          isStatic: true,
        }
      );

      const leftWall = Bodies.rectangle(
        WALL_PAD - wallThickness / 2,
        height / 2,
        wallThickness,
        height * 4,
        {
          isStatic: true,
        }
      );

      const rightWall = Bodies.rectangle(
        width - WALL_PAD + wallThickness / 2,
        height / 2,
        wallThickness,
        height * 4,
        {
          isStatic: true,
        }
      );

      World.add(world, [
        floor,
        leftWall,
        rightWall,
      ]);

      // CREATE CHIPS
      const states: ChipState[] = CHIPS.map(
        (chip, i) => {
          const dim = dims[i] ?? {
            w: 120,
            h: 40,
          };

          const { w, h } = dim;

          const halfW = w / 2;

          const minX =
            WALL_PAD + halfW + 4;

          const maxX =
            width - WALL_PAD - halfW - 4;

          const x =
            minX +
            Math.random() *
              Math.max(1, maxX - minX);

          const y =
            -80 -
            i * 70 -
            Math.random() * 120;

          const body = Bodies.rectangle(
            x,
            y,
            w,
            h,
            {
              chamfer: {
                radius: CHIP_RADIUS,
              },

              restitution: 0.6,
              friction: 0.2,
              frictionAir: 0.015,
              density: 0.0012,

              angle:
                (Math.random() - 0.5) * 0.4,
            }
          );

          World.add(world, body);

          return {
            chip,
            body,
            width: w,
            height: h,
          };
        }
      );

      // MOUSE
      const mouse = Mouse.create(container);

      const wheelTarget =
        mouse.element as HTMLElement & {
          mousewheel?: EventListener;
        };

      if (wheelTarget.mousewheel) {
        wheelTarget.removeEventListener(
          "wheel",
          wheelTarget.mousewheel
        );

        wheelTarget.removeEventListener(
          "DOMMouseScroll",
          wheelTarget.mousewheel
        );
      }

      const mouseConstraint =
        MouseConstraint.create(engine, {
          mouse,

          constraint: {
            stiffness: 0.12,
            damping: 0.12,

            render: {
              visible: false,
            },
          },
        });

      World.add(world, mouseConstraint);

      Events.on(
        mouseConstraint,
        "startdrag",
        () => {
          container.style.cursor =
            "grabbing";
        }
      );

      Events.on(
        mouseConstraint,
        "enddrag",
        () => {
          container.style.cursor = "grab";
        }
      );

      // RUNNER
      const runner = Runner.create();

      Runner.run(runner, engine);

      // ANIMATION LOOP
      let raf = 0;

      const tick = (): void => {
        for (
          let i = 0;
          i < states.length;
          i++
        ) {
          const s = states[i];

          const el = chipRefs.current[i];

          if (!s || !el) continue;

          // FLOATING FORCE
          Body.applyForce(
            s.body,
            s.body.position,
            {
              x:
                (Math.random() - 0.5) *
                0.00002,
              y: 0,
            }
          );

          const { x, y } =
            s.body.position;

          el.style.transform = `
            translate3d(
              ${x - s.width / 2}px,
              ${y - s.height / 2}px,
              0
            )
            rotate(${s.body.angle}rad)
          `;
        }

        raf = requestAnimationFrame(tick);
      };

      raf = requestAnimationFrame(tick);

      // RESIZE
      const onResize = (): void => {
        const newW =
          container.clientWidth;

        const newH =
          container.clientHeight;

        if (
          newW === width &&
          newH === height
        )
          return;

        Body.setPosition(floor, {
          x: newW / 2,
          y:
            newH -
            WALL_PAD +
            wallThickness / 2,
        });

        Body.setPosition(leftWall, {
          x:
            WALL_PAD -
            wallThickness / 2,

          y: newH / 2,
        });

        Body.setPosition(rightWall, {
          x:
            newW -
            WALL_PAD +
            wallThickness / 2,

          y: newH / 2,
        });

        width = newW;
        height = newH;
      };

      const ro = new ResizeObserver(
        onResize
      );

      ro.observe(container);

      // CLEANUP
      cleanup = () => {
        cancelAnimationFrame(raf);

        ro.disconnect();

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

  return (
    <section className="space-y-8">

      {/* HEADER */}
      <div className="space-y-3">

        <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
          Tech Stack
        </p>

        <h2 className="max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
          Building systems across AI,
          analytics, and modern frontend
          engineering.
        </h2>

      </div>

      {/* STACK CONTAINER */}
      <div
        className="
        border-foreground/5
        bg-foreground/2
        dark:bg-foreground/5
        relative
        h-[500px]
        overflow-hidden
        rounded-[2rem]
        border
      "
      >

        {/* LIGHTING */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent" />

        {/* RESET BUTTON */}
        <button
          type="button"
          onClick={() =>
            setResetKey((k) => k + 1)
          }
          aria-label="Reset stack"
          className="
            focus-ring
            border-foreground/8
            bg-background
            text-foreground/70
            hover:text-foreground
            absolute
            top-4
            right-4
            z-20
            inline-flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            border
            transition-colors
          "
        >
          <RotateCcw
            className="h-4 w-4"
            strokeWidth={2.25}
            aria-hidden="true"
          />
        </button>

        {/* MEASURE */}
        <div
          ref={measureRef}
          aria-hidden="true"
          className="
            pointer-events-none
            invisible
            absolute
            top-0
            left-0
            flex
            flex-wrap
            gap-2
          "
        >
          {CHIPS.map((chip) => (
            <ChipPill
              key={`m-${chip.label}`}
              chip={chip}
            />
          ))}
        </div>

        {/* PHYSICS AREA */}
        <div
          ref={containerRef}
          className="
            absolute
            inset-0
            cursor-grab
            select-none
          "
          style={{
            touchAction: "none",
          }}
        >
          {CHIPS.map((chip, i) => (
            <div
              key={`${resetKey}-${chip.label}`}
              ref={(el) => {
                chipRefs.current[i] = el;
              }}
              className="
                pointer-events-none
                absolute
                top-0
                left-0
                will-change-transform
              "
              style={{
                transform:
                  "translate3d(-9999px, -9999px, 0)",
              }}
            >
              <ChipPill chip={chip} />
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}

function ChipPill({
  chip,
}: {
  chip: Chip;
}): ReactNode {
  return (
    <div
      className="
        inline-flex
        items-center
        gap-3
        border
        border-white/10
        px-3
        py-2
        text-[15px]
        font-medium
        tracking-tight
        shadow-[0_4px_20px_rgba(0,0,0,0.25)]
        backdrop-blur-sm
        sm:text-[16px]
      "
      style={{
        backgroundColor: chip.bg,
        color: chip.fg,
        borderRadius: `${CHIP_RADIUS}px`,
      }}
    >

      {/* ICON */}
      <span
        className="
          inline-flex
          h-9
          w-9
          items-center
          justify-center
          bg-white/95
        "
        style={{
          borderRadius: `${ICON_RADIUS}px`,
        }}
        aria-hidden="true"
      >
        <img
          src={
            chip.iconUrl ??
            `https://cdn.simpleicons.org/${chip.slug}`
          }
          alt=""
          width={18}
          height={18}
          className="h-5 w-5"
          draggable={false}
        />
      </span>

      {/* LABEL */}
      <span>{chip.label}</span>

    </div>
  );
}