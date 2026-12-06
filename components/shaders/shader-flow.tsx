"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { Mesh, Program, Renderer, Triangle } from "ogl";

export default function ShaderFlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = useRef(resolvedTheme === "dark" ? 1 : 0);

  useEffect(() => {
    isDarkRef.current = resolvedTheme === "dark" ? 1 : 0;
  }, [resolvedTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio, 1.5),
      alpha: true,
    });

    const gl = renderer.gl;
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";

    container.appendChild(gl.canvas);

    const setCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      renderer.setSize(
        Math.max(1, rect.width || window.innerWidth),
        Math.max(1, rect.height || window.innerHeight)
      );
    };

    setCanvasSize();

    const geometry = new Triangle(gl);

    const program = new Program(gl, {
      vertex: `
        attribute vec2 uv;
        attribute vec2 position;
        varying vec2 vUv;

        void main() {
          vUv = uv;
          gl_Position = vec4(position, 0.0, 1.0);
        }
      `,
      fragment: `
        precision highp float;

        uniform float uTime;
        uniform float uIsDark;
        uniform vec2 uMouse;

        varying vec2 vUv;

        void main() {
          vec2 uv = vUv;
          vec2 mouseOffset = (uMouse - 0.5) * 0.08;
          vec2 centered = uv - 0.5 - mouseOffset;
          float dist = length(centered);

          uv.x += sin(uv.y * 6.0 + uTime * 0.55) * 0.035;
          uv.y += cos(uv.x * 5.0 - uTime * 0.45) * 0.035;

          float waveA = sin(uv.x * 7.5 + uv.y * 3.5 + uTime * 0.6) * 0.5 + 0.5;
          float waveB = cos(uv.y * 8.0 - uv.x * 2.5 + uTime * 0.4) * 0.5 + 0.5;
          float ribbon = smoothstep(0.32, 0.88, mix(waveA, waveB, 0.45));
          float radial = smoothstep(0.95, 0.12, dist);

          // Light palette: #F7F7F5 porcelain base with soft cobalt atmospheric wash
          vec3 lightBase = vec3(0.969, 0.969, 0.961);
          vec3 lightCobalt = vec3(0.875, 0.910, 0.985);
          vec3 lightColor = mix(lightBase, lightCobalt, ribbon * radial * 0.65);

          // Dark palette: #0C0E12 obsidian base with deep cobalt-slate ribbon
          vec3 darkBase = vec3(0.047, 0.055, 0.071);
          vec3 darkCobalt = vec3(0.115, 0.210, 0.390);
          vec3 darkColor = mix(darkBase, darkCobalt, ribbon * radial * 0.52);

          vec3 finalColor = mix(lightColor, darkColor, uIsDark);
          gl_FragColor = vec4(finalColor, 1.0);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
        uIsDark: { value: isDarkRef.current },
        uMouse: { value: [0.5, 0.5] },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    let isVisible = true;
    let animationFrameId = 0;
    let currentDark = isDarkRef.current;

    const renderFrame = (time: number) => {
      currentDark += (isDarkRef.current - currentDark) * 0.08;
      program.uniforms.uIsDark.value = currentDark;
      program.uniforms.uTime.value = time * 0.001;
      renderer.render({ scene: mesh });
    };

    const animate = (time: number) => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;
      renderFrame(time);
    };

    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      animationFrameId = requestAnimationFrame(animate);
    }

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (event.clientX - rect.left) / rect.width;
      const y = 1.0 - (event.clientY - rect.top) / rect.height;
      program.uniforms.uMouse.value = [x, y];
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(container);

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("resize", setCanvasSize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", setCanvasSize);
      window.removeEventListener("pointermove", handlePointerMove);
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    />
  );
}
