"use client";

import { type ReactNode, useRef, useEffect } from "react";

/**
 * 花火の背景
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type BackgroundProps = {
  children?: ReactNode;
  className?: string;
  contentClassName?: string;
  emptyClassName?: string;
};

type Point = {
  x: number;
  y: number;
};

type Rocket = {
  x: number;
  y: number;
  targetY: number;
  speed: number;
  hue: number;
  trail: Point[];
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  hue: number;
  alpha: number;
  decay: number;
  gravity: number;
  friction: number;
  size: number;
  trail: Point[];
  trailLength: number;
};

const MAX_DPR = 1;

const MAX_ROCKETS = 2;

const random = (min: number, max: number) => Math.random() * (max - min) + min;

const pick = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)];

const hues = [0, 35, 48, 120, 185, 215, 270, 320];

const MAX_PARTICLES = 240;

type FireworkType = "chrysanthemum" | "peony" | "willow" | "ring";

const fireworkTypes: FireworkType[] = ["chrysanthemum", "peony", "willow", "ring"];

const FPS = 30;

const FRAME_INTERVAL = 1000 / FPS;

type BackgroundShellProps = BackgroundProps & {
  backgroundClassName: string;
  childrenLayer?: ReactNode;
};

const BackgroundShell = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
  emptyClassName = "h-120",
  backgroundClassName,
  childrenLayer,
}: BackgroundShellProps) => {
  return (
    <div className={`${backgroundClassName} ${className}`}>
      {childrenLayer}
      {children ? (
        <div className={`relative z-10 ${contentClassName}`}>{children}</div>
      ) : (
        <div className={emptyClassName} />
      )}
    </div>
  );
};

const FireworksBackground = ({
  children,
  className = "w-full",
  contentClassName = "p-6",
}: BackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let animationId = 0;
    let nextLaunch = 0;
    let lastTime = 0;
    let lastRender = 0;
    let isVisible = false;
    let rockets: Rocket[] = [];
    let particles: Particle[] = [];
    // Canvasのサイズ調整
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rockets = [];
      particles = [];
    };
    // 花火の打ち上げ
    const launch = () => {
      if (rockets.length >= MAX_ROCKETS) return;
      rockets.push({
        x: random(width * 0.15, width * 0.85),
        y: height + 10,
        targetY: random(height * 0.18, height * 0.5),
        speed: random(5, 8),
        hue: pick(hues),
        trail: [],
      });
    };
    // 花火の爆発
    const explode = (rocket: Rocket) => {
      const remaining = MAX_PARTICLES - particles.length;
      if (remaining <= 0) return;
      const type = pick(fireworkTypes);
      const count = Math.min(remaining, 80, Math.max(30, Math.floor(width / 12)));
      const scale = Math.max(0.35, Math.min(width / 800, height / 400, 1.4));
      const rotation = random(0, Math.PI * 2);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + rotation + random(-0.025, 0.025);
        let speed = random(2.5, 6);
        let gravity = 0.045;
        let decay = random(0.009, 0.016);
        let trailLength = 6;
        let hue = rocket.hue;
        switch (type) {
          case "chrysanthemum":
            speed = random(4.5, 6);
            trailLength = 8;
            break;
          case "peony":
            speed = random(1.5, 6);
            trailLength = 4;
            break;
          case "willow":
            speed = random(2.5, 5);
            gravity = 0.055;
            decay = random(0.004, 0.008);
            trailLength = 10;
            hue = random(35, 48);
            break;
          case "ring":
            speed = random(4.8, 5.1);
            trailLength = 5;
            break;
        }
        particles.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed * scale,
          vy: Math.sin(angle) * speed * scale,
          hue: hue + random(-8, 8),
          alpha: 1,
          decay,
          gravity: gravity * scale,
          friction: 0.985,
          size: random(0.8, 1.6),
          trail: [],
          trailLength,
        });
      }
    };
    // 残光を一度のstrokeで描画
    const drawTrail = (trail: Point[], color: string, lineWidth: number) => {
      if (trail.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(trail[0].x, trail[0].y);
      for (let i = 1; i < trail.length; i++) {
        ctx.lineTo(trail[i].x, trail[i].y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };
    // 打ち上げ中の花火
    const drawRocket = (rocket: Rocket, dt: number) => {
      rocket.y -= rocket.speed * dt;
      rocket.speed *= Math.pow(0.992, dt);
      // 長い画面でも途中で失速しないようにする
      rocket.speed = Math.max(rocket.speed, 3);
      rocket.trail.push({
        x: rocket.x,
        y: rocket.y,
      });
      if (rocket.trail.length > 6) {
        rocket.trail.shift();
      }
      drawTrail(rocket.trail, "rgba(255, 210, 128, 0.45)", 1);
      ctx.beginPath();
      ctx.arc(rocket.x, rocket.y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = "#fff8dc";
      ctx.fill();
    };
    // 爆発後の火花
    const drawParticle = (particle: Particle, dt: number) => {
      const friction = Math.pow(particle.friction, dt);
      particle.vx *= friction;
      particle.vy *= friction;
      particle.vy += particle.gravity * dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.alpha = Math.max(0, particle.alpha - particle.decay * dt);
      if (particle.alpha <= 0) return;
      particle.trail.push({
        x: particle.x,
        y: particle.y,
      });
      if (particle.trail.length > particle.trailLength) {
        particle.trail.shift();
      }
      drawTrail(
        particle.trail,
        `hsla(${particle.hue},100%,65%,${particle.alpha * 0.4})`,
        Math.max(0.5, particle.size * 0.7),
      );
      // arcやshadowBlurを使わず火花を描画
      ctx.fillStyle = `hsla(${particle.hue},100%,80%,${particle.alpha})`;
      ctx.fillRect(
        particle.x - particle.size / 2,
        particle.y - particle.size / 2,
        particle.size,
        particle.size,
      );
    };
    // アニメーションループ
    const animate = (time: number) => {
      animationId = requestAnimationFrame(animate);
      if (!lastRender) {
        lastRender = time - FRAME_INTERVAL;
      }
      const elapsed = time - lastRender;
      // 30FPSに制限
      if (elapsed < FRAME_INTERVAL) return;
      lastRender = time - (elapsed % FRAME_INTERVAL);
      const dt = lastTime ? Math.min((time - lastTime) / 16.667, 3) : 2;
      lastTime = time;
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      // 打ち上げ間隔
      if (time >= nextLaunch) {
        launch();
        if (Math.random() < 0.15) {
          launch();
        }
        nextLaunch = time + random(1800, 3500);
      }
      // ロケットの更新
      for (let i = rockets.length - 1; i >= 0; i--) {
        const rocket = rockets[i];
        drawRocket(rocket, dt);
        if (rocket.y <= rocket.targetY) {
          explode(rocket);
          rockets.splice(i, 1);
        }
      }
      // パーティクルの更新
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        drawParticle(particle, dt);
        if (
          particle.alpha <= 0 ||
          particle.y > height + 50 ||
          particle.x < -50 ||
          particle.x > width + 50
        ) {
          // spliceによる配列の移動を回避
          particles[i] = particles[particles.length - 1];
          particles.pop();
        }
      }
      ctx.globalCompositeOperation = "source-over";
    };
    // アニメーションの停止
    const stop = () => {
      cancelAnimationFrame(animationId);
      animationId = 0;
      lastTime = 0;
      lastRender = 0;
      nextLaunch = 0;
      rockets = [];
      particles = [];
      ctx.clearRect(0, 0, width, height);
    };
    // 表示状態に応じて開始・停止
    const start = () => {
      stop();
      if (motionPreference.matches || document.hidden || !isVisible) {
        return;
      }
      animationId = requestAnimationFrame(animate);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    // 画面外では描画を停止
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        start();
      },
      {
        threshold: 0,
      },
    );
    intersectionObserver.observe(canvas);
    motionPreference.addEventListener("change", start);
    document.addEventListener("visibilitychange", start);
    resize();
    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      motionPreference.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);
  return (
    <BackgroundShell
      className={className}
      contentClassName={contentClassName}
      backgroundClassName="relative overflow-hidden rounded-2xl border border-indigo-300/30 bg-[linear-gradient(180deg,#263b70_0%,#52699b_40%,#8d91b5_75%,#d5a5a3_100%)]"
      childrenLayer={
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        </div>
      }
    >
      {children}
    </BackgroundShell>
  );
};

export { FireworksBackground };
export { FireworksBackground as Example };
