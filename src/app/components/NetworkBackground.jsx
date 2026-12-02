"use client";

import { useEffect, useRef } from "react";

export default function NetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const section = canvas.parentElement;
    if (!section) return;

    let animationFrame;
    let width = 0;
    let height = 0;
    let dots = [];
    let time = 0;

    const cursor = { x: -1000, y: -1000, active: false };

    const resizeCanvas = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(22, Math.floor((width * height) / 20000));

      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.2 + 0.6,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.35 + 0.2,
        driftX: (Math.random() - 0.5) * 0.12,
        driftY: (Math.random() - 0.5) * 0.12,
      }));
    };

    const handlePointerMove = (event) => {
      const rect = section.getBoundingClientRect();
      cursor.x = event.clientX - rect.left;
      cursor.y = event.clientY - rect.top;
      cursor.active = true;
    };

    const handlePointerLeave = () => {
      cursor.active = false;
    };

    const draw = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      const cursorRadius = Math.min(width, height) * 0.24;

      if (cursor.active) {
        const glow = ctx.createRadialGradient(
          cursor.x, cursor.y, 0,
          cursor.x, cursor.y, cursorRadius
        );

        glow.addColorStop(0, "rgba(75, 177, 224, 0.16)");
        glow.addColorStop(0.5, "rgba(75, 177, 224, 0.06)");
        glow.addColorStop(1, "rgba(75, 177, 224, 0)");

        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      const maxDistance = Math.min(width, height) * 0.32;

      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];

        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);

          if (distance >= maxDistance) continue;

          const proximity = 1 - distance / maxDistance;
          const midX = (a.x + b.x) / 2;
          const midY = (a.y + b.y) / 2;

          let opacity = proximity * 0.12;
          let color = "105, 157, 184";

          if (cursor.active) {
            const cursorDistance = Math.hypot(
              midX - cursor.x,
              midY - cursor.y
            );
            const influence = Math.max(
              0,
              1 - cursorDistance / cursorRadius
            );

            opacity += influence * 0.38;

            if (influence > 0.05) color = "103, 205, 245";
          }

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${color}, ${Math.min(opacity, 0.65)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      dots.forEach((dot) => {
        dot.x += dot.driftX;
        dot.y += dot.driftY;

        if (dot.x < 0) dot.x = width;
        if (dot.x > width) dot.x = 0;
        if (dot.y < 0) dot.y = height;
        if (dot.y > height) dot.y = 0;

        const pulse = (Math.sin(time * dot.speed + dot.phase) + 1) / 2;

        let opacity = 0.18 + pulse * 0.22;
        let radius = dot.radius;
        let color = "133, 183, 207";

        if (cursor.active) {
          const distance = Math.hypot(
            dot.x - cursor.x,
            dot.y - cursor.y
          );
          const influence = Math.max(
            0,
            1 - distance / cursorRadius
          );

          opacity += influence * 0.45;
          radius += influence * 1.1;

          if (influence > 0.1) color = "145, 224, 255";
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${Math.min(opacity, 0.95)})`;
        ctx.fill();
      });

      if (cursor.active) {
        const nearbyDots = dots
          .map((dot) => ({
            dot,
            distance: Math.hypot(
              dot.x - cursor.x,
              dot.y - cursor.y
            ),
          }))
          .filter(({ distance }) => distance < cursorRadius)
          .sort((a, b) => a.distance - b.distance)
          .slice(0, 7);

        nearbyDots.forEach(({ dot, distance }) => {
          const opacity = (1 - distance / cursorRadius) * 0.42;

          ctx.beginPath();
          ctx.moveTo(cursor.x, cursor.y);
          ctx.lineTo(dot.x, dot.y);
          ctx.strokeStyle = `rgba(103, 205, 245, ${opacity})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        });
      }

      animationFrame = requestAnimationFrame(draw);
    };

    resizeCanvas();
    draw();

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(section);

    window.addEventListener("resize", resizeCanvas);
    section.addEventListener("pointermove", handlePointerMove);
    section.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      window.removeEventListener("resize", resizeCanvas);
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="network-background-canvas"
    />
  );
}

