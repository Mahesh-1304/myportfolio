"use client";

import { useEffect, useRef } from "react";

import {
  Renderer,
  Program,
  Mesh,
  Triangle,
} from "ogl";

export default function ShaderFlow() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // CREATE RENDERER
    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio, 1.25),
    });

    const gl = renderer.gl;

    // CANVAS STYLES
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";

    // APPEND CANVAS
    containerRef.current.appendChild(gl.canvas);

    // INITIAL SIZE
    renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );

    // BLACK BACKGROUND
    gl.clearColor(0, 0, 0, 1);

    // FULLSCREEN TRIANGLE
    const geometry = new Triangle(gl);

    // SHADER PROGRAM
    const program = new Program(gl, {
      vertex: `
        attribute vec2 uv;
        attribute vec2 position;

        varying vec2 vUv;

        void main() {
          vUv = uv;

          gl_Position = vec4(
            position,
            0.0,
            1.0
          );
        }
      `,

      fragment: `
        precision highp float;

        uniform float uTime;

        varying vec2 vUv;

        void main() {

          vec2 uv = vUv;

          // CENTERED UV
          vec2 centeredUv = uv - 0.5;

          // DISTANCE FROM CENTER
          float dist = length(centeredUv);

          // FLOW DISTORTION
          uv.x += sin(
            uv.y * 8.0 + uTime
          ) * 0.03;

          uv.y += sin(
            uv.x * 6.0 + uTime * 0.8
          ) * 0.03;

          // FLOWING WAVES
          float wave = sin(
            uv.x * 10.0 + uTime
          ) * 0.5 + 0.5;

          // VERTICAL GRADIENT
          float gradient = uv.y;

          // MIX FLOW + GRADIENT
          float color = mix(
            gradient,
            wave,
            0.35
          );

          // RADIAL FADE
          float fade = smoothstep(
            0.8,
            0.2,
            dist
          );

          color *= fade;

          // SOFT PREMIUM CONTRAST
          vec3 finalColor = vec3(
            color * 0.35
          );

          gl_FragColor = vec4(
            finalColor,
            1.0
          );
        }
      `,

      uniforms: {
        uTime: {
          value: 0,
        },
      },
    });

    // CREATE MESH
    const mesh = new Mesh(gl, {
      geometry,
      program,
    });

    // VISIBILITY STATE
    let isVisible = true;

    // ANIMATION FRAME
    let animationFrameId: number;

    // ANIMATION LOOP
    const animate = (time: number) => {

      animationFrameId =
        requestAnimationFrame(animate);

      // PAUSE IF HIDDEN
      if (!isVisible) return;

      // UPDATE TIME
      program.uniforms.uTime.value =
        time * 0.001;

      // RENDER
      renderer.render({
        scene: mesh,
      });
    };

    animate(0);

    // INTERSECTION OBSERVER
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      }
    );

    observer.observe(containerRef.current);

    // TAB VISIBILITY
    const handleVisibility = () => {
      isVisible = !document.hidden;
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    // WINDOW RESIZE
    const handleResize = () => {
      renderer.setSize(
        window.innerWidth,
        window.innerHeight
      );
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    // CLEANUP
    return () => {

      cancelAnimationFrame(
        animationFrameId
      );

      observer.disconnect();

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      window.removeEventListener(
        "resize",
        handleResize
      );

      gl.getExtension(
        "WEBGL_lose_context"
      )?.loseContext();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 -z-10"
    />
  );
}