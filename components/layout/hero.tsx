import ShaderFlow from "../shaders/shader-flow";
import PortraitMorph from "./portrait-morph";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">

      <ShaderFlow />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-16 md:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="flex flex-col justify-center">

          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-neutral-500">
            AI & Data Science Student
          </p>

          <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Building modern web experiences and data-driven products.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-500">
            Focused on frontend engineering, data analytics,
            and interactive digital experiences.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <button className="rounded-full border border-white bg-white px-6 py-3 text-black transition hover:scale-105">
              View Projects
            </button>

            <button className="rounded-full border border-neutral-700 px-6 py-3 transition hover:border-white">
              Contact Me
            </button>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center">
          <PortraitMorph />
        </div>

      </div>
    </section>
  );
}