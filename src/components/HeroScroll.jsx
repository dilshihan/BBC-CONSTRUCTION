import { useRef, useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowRight, Play, Shield, Building2, Clock, Award } from "lucide-react";
import { siteInfo } from "../data/siteData";

const frameModules = import.meta.glob("/src/assets/herosection/*.png", {
  eager: true,
  import: "default",
});

function extractFrameNumber(path) {
  const match = path.match(/frame-(\d+)\.png$/i);
  return match ? parseInt(match[1], 10) : 0;
}

const frameUrls = Object.entries(frameModules)
  .sort(([a], [b]) => extractFrameNumber(a) - extractFrameNumber(b))
  .map(([, url]) => url);

export default function HeroScroll() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const frameIndexRef = useRef(0);
  const mixRef = useRef(0);
  const prevFloatPosRef = useRef(0);
  const rafRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [imagesCache, setImagesCache] = useState([]);

  const totalFrames = frameUrls.length;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Apple-like inertial smoothing for scroll-driven values
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    mass: 0.5,
    restDelta: 0.001,
  });

  // Preload all sequence frames so the scroll-linked animation is smooth.
  useEffect(() => {
    if (totalFrames === 0) {
      setLoaded(true);
      return;
    }

    let loadedCount = 0;
    const cache = frameUrls.map((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount += 1;
        if (loadedCount >= totalFrames) setLoaded(true);
      };
      img.onerror = () => {
        loadedCount += 1;
        if (loadedCount >= totalFrames) setLoaded(true);
      };
      return img;
    });

    setImagesCache(cache);
    const fallbackTimer = setTimeout(() => setLoaded(true), 2500);

    return () => {
      clearTimeout(fallbackTimer);
      cache.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [totalFrames]);

  // Draw frame on Canvas with object-fit: cover logic and crisp scaling
  // Blends between adjacent frames using mixRef for smooth transitions
  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !loaded || imagesCache.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const idx = frameIndexRef.current;
    const mix = mixRef.current;
    const currentImg = imagesCache[idx] || imagesCache[0];
    const nextIdx = Math.min(idx + 1, imagesCache.length - 1);
    const nextImg = imagesCache[nextIdx];
    if (!currentImg) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const targetW = rect.width * dpr;
    const targetH = rect.height * dpr;

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const imgRatio = currentImg.naturalWidth / currentImg.naturalHeight;
    const canvasRatio = targetW / targetH;

    let drawW = targetW, drawH = targetH;
    let offX = 0, offY = 0;

    if (imgRatio > canvasRatio) {
      drawW = targetH * imgRatio;
      offX = (targetW - drawW) / 2;
    } else {
      drawH = targetW / imgRatio;
      offY = (targetH - drawH) / 2;
    }

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(currentImg, offX, offY, drawW, drawH);
    if (mix > 0.005 && nextImg) {
      ctx.globalAlpha = mix;
      ctx.drawImage(nextImg, offX, offY, drawW, drawH);
      ctx.globalAlpha = 1;
    }
  }, [loaded, imagesCache]);

  // Drive the image sequence from smoothed scroll progress.
  // Speed-caps to prevent jarring fast-forward, and blends frames for smooth slow-scroll.
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (totalFrames === 0) return;
    const maxFramesPerUpdate = 3;
    const targetFloatPos = latest * totalFrames;
    const prevFloatPos = prevFloatPosRef.current;
    let floatPos = targetFloatPos;
    if (targetFloatPos - prevFloatPos > maxFramesPerUpdate) {
      floatPos = prevFloatPos + maxFramesPerUpdate;
    } else if (prevFloatPos - targetFloatPos > maxFramesPerUpdate) {
      floatPos = prevFloatPos - maxFramesPerUpdate;
    }
    prevFloatPosRef.current = floatPos;
    const idx = Math.min(Math.floor(floatPos), totalFrames - 1);
    const mix = floatPos - Math.floor(floatPos);
    if (idx === frameIndexRef.current && Math.abs(mix - mixRef.current) < 0.005) return;
    frameIndexRef.current = idx;
    mixRef.current = mix;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(drawFrame);
  });

  // ResizeObserver for canvas — much more efficient than window resize listener
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(drawFrame);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [drawFrame]);

  // Mount — initial draw
  useEffect(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(drawFrame);
  }, [drawFrame]);

  // Image parallax / zoom dynamics (driven by smoothed progress)
  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.05]);
  const imageY = useTransform(smoothProgress, [0, 1], [0, 20]);

  // Text entrance / parallax / exit animations (driven by smoothed progress)
  const tagX = useTransform(smoothProgress, [0.75, 0.95], [-20, 0]);
  const tagOpacity = useTransform(smoothProgress, [0, 0.8, 0.95], [0, 0, 1]);

  const titleY = useTransform(smoothProgress, [0, 1], [0, -10]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.25, 0.75, 0.95], [1, 0.35, 0.35, 1]);

  const buttonsY = useTransform(smoothProgress, [0.78, 0.98], [20, 0]);
  const buttonsOpacity = useTransform(smoothProgress, [0, 0.82, 0.98], [0, 0, 1]);

  const scrollCueOpacity = useTransform(smoothProgress, [0, 0.18], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-[300svh]">
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-dark flex items-center justify-center">
        {/* HTML5 Canvas background sequence */}
        <motion.div
          className="absolute inset-0 z-0 will-change-transform"
          style={{ scale: imageScale, y: imageY }}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full block object-cover"
          />
        </motion.div>

        {/* Cinematic overlays for readability */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-dark/60 via-dark/40 to-dark pointer-events-none" />
        <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_center,transparent_0%,rgba(7,11,18,0.65)_100%)] pointer-events-none" />

        {/* Animated ambient orbs */}
        <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -left-20 w-[40rem] h-[40rem] rounded-full bg-brand/10 blur-[80px] animate-pulse-glow" />
          <div className="absolute top-1/2 -right-32 w-[32rem] h-[32rem] rounded-full bg-secondary/10 blur-[60px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
        </div>

        {/* Loading state */}
        {!loaded && (
          <div className="absolute inset-0 z-[3] flex flex-col items-center justify-center bg-dark/85 backdrop-blur-sm">
            <div className="w-12 h-12 rounded-full border-2 border-brand/30 border-t-brand animate-spin" />
            <p className="mt-4 text-sm text-gray tracking-wider uppercase">Loading sequence</p>
          </div>
        )}

        {/* Main content — no card, just floating text */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-center lg:text-left">
            <motion.h1
              style={{ y: titleY, opacity: titleOpacity }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight will-change-transform drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
            >
              BUILDING THE <br />
              <span className="text-gradient">FUTURE</span> TOGETHER
            </motion.h1>

            <motion.p
              style={{ x: tagX, opacity: tagOpacity }}
              className="text-sm sm:text-base font-semibold tracking-wider uppercase text-brand mb-8 will-change-transform drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
            >
              Premium Steel & Infrastructure Contractor
            </motion.p>

            <motion.div
              style={{ y: buttonsY, opacity: buttonsOpacity }}
              className="flex flex-col sm:flex-row items-center lg:items-start gap-4 will-change-transform"
            >
              <Link
                to="/sectors"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand hover:bg-brand-dark text-dark font-bold rounded-full transition-all hover:gap-4 hover:shadow-lg hover:shadow-brand/20"
              >
                Our Services
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white hover:bg-white/5 rounded-full transition-colors"
              >
                <Play size={18} className="fill-brand text-brand" />
                Partner With Us
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Bottom scroll cue */}
        <motion.div
          style={{ opacity: scrollCueOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 md:hidden"
        >
          <span className="text-[10px] text-gray uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-brand animate-bounce" />
          </div>
        </motion.div>

        {/* Feature chips strip */}
        <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/5 bg-dark/40 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
              {[
                { icon: Shield, label: "Zero-Incident Culture" },
                { icon: Building2, label: "BIM & Smart Models" },
                { icon: Clock, label: "On-Time Delivery" },
                { icon: Award, label: "Award-Winning Quality" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-gray text-xs sm:text-sm">
                  <Icon size={16} className="text-brand" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
