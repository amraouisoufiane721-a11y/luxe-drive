"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, Gauge, ShieldCheck, ArrowUpRight } from "lucide-react";
import { FLEET_VEHICLES, type Vehicle } from "@/data/fleet";

interface Showroom3DSectionProps {
  onSelectVehicle: (vehicle: Vehicle) => void;
}

const SHOWCASE_IDS = ["mercedes-s-class", "porsche-911", "range-rover-sport"];

export function Showroom3DSection({ onSelectVehicle }: Showroom3DSectionProps) {
  const showcaseVehicles = FLEET_VEHICLES.filter((v) =>
    SHOWCASE_IDS.includes(v.id)
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const activeVehicle = showcaseVehicles[activeIndex] ?? FLEET_VEHICLES[0];

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 3D Pointer Tilt Motion Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const glareX = useTransform(smoothX, [-0.5, 0.5], ["20%", "80%"]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Lightweight Three.js Atmospheric Light-Field & Particle Stage
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      canvas.clientWidth / Math.max(canvas.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 1.4, 7.5);

    // Subtle architectural showroom floor grid
    const grid = new THREE.GridHelper(24, 28, 0xc9a96e, 0x1e2026);
    grid.position.y = -1.6;
    const gridMat = grid.material;
    if (Array.isArray(gridMat)) {
      gridMat.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.16;
      });
    } else {
      gridMat.transparent = true;
      gridMat.opacity = 0.16;
    }
    scene.add(grid);

    // Floating champagne studio particles
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = Math.random() * 5 - 1.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xc9a96e,
      size: 0.035,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const handleResize = () => {
      if (!canvas) return;
      const w = canvas.clientWidth;
      const h = Math.max(canvas.clientHeight, 1);
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      if (!prefersReduced) {
        particles.rotation.y = t * 0.025;
        grid.position.z = (t * 0.18) % (24 / 28);
        camera.position.x = Math.sin(t * 0.2) * 0.25;
        camera.lookAt(0, 0, 0);
      }
      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };
    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="showroom"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#0B0C0E] py-24 lg:py-32"
    >
      {/* Three.js WebGL Atmospheric Backdrop */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C9A96E]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C9A96E]">
                Interactive Atelier · 3D Stage
              </span>
            </div>
            <h2 className="font-serif text-3xl leading-tight text-[#F5F2EB] sm:text-5xl">
              Sculpted in <span className="italic text-[#C9A96E]">Motion</span>
            </h2>
          </div>

          {/* Model Switcher */}
          <div className="flex flex-wrap gap-2">
            {showcaseVehicles.map((vehicle, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={vehicle.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`border px-4 py-2.5 text-xs uppercase tracking-[0.16em] transition-all duration-300 ${
                    active
                      ? "border-[#C9A96E] bg-[#C9A96E]/15 text-[#F5F2EB]"
                      : "border-white/10 bg-[#101114]/70 text-[#A8A298] hover:border-white/25 hover:text-[#F5F2EB]"
                  }`}
                >
                  {vehicle.brand} {vehicle.model}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Perspective Vehicle Stage */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="mt-12 grid items-center gap-10 lg:grid-cols-12"
          style={{ perspective: "1200px" }}
        >
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative overflow-hidden border border-white/[0.1] bg-[#101114] lg:col-span-8"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                key={activeVehicle.id}
                src={activeVehicle.image}
                alt={activeVehicle.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover object-center transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080809]/90 via-transparent to-[#080809]/25" />

              {/* Specular Studio Light Sweep */}
              <motion.div
                aria-hidden="true"
                style={{ left: glareX }}
                className="pointer-events-none absolute -top-20 h-[140%] w-32 -translate-x-1/2 rotate-12 bg-gradient-to-r from-transparent via-[#C9A96E]/[0.08] to-transparent blur-xl"
              />

              {/* Floating Telemetry Overlay */}
              <div className="absolute right-6 bottom-6 left-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#C9A96E]">
                    {activeVehicle.generation}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-[#F5F2EB] sm:text-3xl">
                    {activeVehicle.brand} {activeVehicle.model}
                  </h3>
                </div>
                <div className="border border-white/15 bg-[#080809]/80 px-4 py-2 backdrop-blur-md">
                  <span className="font-mono text-sm text-[#F5F2EB]">
                    {activeVehicle.dailyRateMad.toLocaleString()} MAD
                  </span>
                  <span className="ml-1.5 text-[11px] text-[#A8A298]">
                    / day
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Architectural Spec Panel */}
          <div className="space-y-6 border border-white/[0.08] bg-[#101114]/85 p-8 backdrop-blur-md lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#A8A298]">
              {activeVehicle.summary}
            </p>

            <div className="space-y-4 border-y border-white/[0.08] py-5">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 uppercase tracking-[0.16em] text-[#A8A298]">
                  <Gauge className="h-3.5 w-3.5 text-[#C9A96E]" />
                  Output
                </span>
                <span className="font-mono text-[#F5F2EB]">
                  {activeVehicle.powerHp} HP
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 uppercase tracking-[0.16em] text-[#A8A298]">
                  <Sparkles className="h-3.5 w-3.5 text-[#C9A96E]" />
                  Sprint
                </span>
                <span className="font-mono text-[#F5F2EB]">
                  {activeVehicle.acceleration}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 uppercase tracking-[0.16em] text-[#A8A298]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C9A96E]" />
                  Drivetrain
                </span>
                <span className="font-mono text-[#F5F2EB]">
                  {activeVehicle.drivetrain}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectVehicle(activeVehicle)}
              className="group flex w-full items-center justify-center gap-2 bg-[#C9A96E] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#080809] transition-colors hover:bg-[#DFC494]"
            >
              <span>Inspect Specifications</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
