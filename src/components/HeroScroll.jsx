import { useRef, useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { ArrowRight, Play, Shield, Building2, Clock, Award } from "lucide-react";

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

const firstFrameUrl = frameUrls.length > 0 ? frameUrls[0] : "";

export default function HeroScroll() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const frameIndexRef = useRef(0);
  const mixRef = useRef(0);
  const rafRef = useRef(null);
  const canvasSizeRef = useRef({ w: 0, h: 0 });
  const exploringRef = useRef(false);
  const exploreStartTimeRef = useRef(0);
  const exploreStartProgressRef = useRef(0);
  const exploreCompleteRef = useRef(false);

  const [imagesCache, setImagesCache] = useState([]);
  const [canvasReady, setCanvasReady] = useState(false);
  const [exploring, setExploring] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleExploreMore = useCallback(() => {
    if (exploringRef.current) return;
    exploringRef.current = true;
    exploreCompleteRef.current = false;
    exploreStartTimeRef.current = performance.now();
    exploreStartProgressRef.current = displayProgress.current;
    setExploring(true);
  }, []);

  const handleScrollCueClick = useCallback(() => {
    const nextSection = containerRef.current?.nextElementSibling;
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const totalFrames = frameUrls.length;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 15,
    damping: 25,
    mass: 4,
    restDelta: 0.0005,
  });

  // Reset explore status when scroll is at the top
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest === 0) {
        exploreCompleteRef.current = false;
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Progressive image loading — show first frame as soon as decoded, collect the rest
  useEffect(() => {
    if (totalFrames === 0) return;

    const cache = [];
    let firstReady = false;

    frameUrls.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        if (i === 0 && !firstReady) {
          firstReady = true;
          setCanvasReady(true);
        }
      };
      img.onerror = () => {
        if (i === 0 && !firstReady) {
          firstReady = true;
          setCanvasReady(true);
        }
      };
      cache.push(img);
    });

    setImagesCache(cache);
  }, [totalFrames]);

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || imagesCache.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { w, h } = canvasSizeRef.current;
    if (w === 0 || h === 0) return;

    const idx = frameIndexRef.current;
    const mix = mixRef.current;
    const currentImg = imagesCache[idx] || imagesCache[0];
    const nextIdx = Math.min(idx + 1, imagesCache.length - 1);
    const nextImg = imagesCache[nextIdx];
    const img = currentImg || imagesCache[0];
    if (!img || !img.complete || !img.naturalWidth) return;

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = w / h;

    let drawW = w, drawH = h;
    let offX = 0, offY = 0;

    if (imgRatio > canvasRatio) {
      drawW = h * imgRatio;
      offX = (w - drawW) / 2;
    } else {
      drawH = w / imgRatio;
      offY = (h - drawH) / 2;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, offX, offY, drawW, drawH);
    if (mix > 0.005 && nextImg && nextImg.complete && !isMobile && !exploringRef.current) {
      ctx.globalAlpha = mix;
      ctx.drawImage(nextImg, offX, offY, drawW, drawH);
      ctx.globalAlpha = 1;
    }
  }, [imagesCache, isMobile]);

  // Rate-limited frame progression — caps how fast frames can advance per frame
  // so that fast scrolling doesn't race through the sequence.
  const displayProgress = useRef(0);
  const maxFrameSpeed = useRef(0.001); // Slower, capped speed for buttery feel

  useEffect(() => {
    if (totalFrames === 0) return;

    let loopId;
    const loop = () => {
      const raw = smoothProgress.get();
      const cur = displayProgress.current;

      if (isMobile) {
        // Continuous video loop on mobile (12 seconds duration per full play)
        const duration = 12000;
        const elapsed = performance.now() % duration;
        displayProgress.current = elapsed / duration;
      } else if (exploringRef.current) {
        const elapsed = performance.now() - exploreStartTimeRef.current;
        const duration = 6000; // Slower, smoother 6 seconds duration
        const t = Math.min(elapsed / duration, 1);
        // Beautiful ease-in-out cubic curve
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        displayProgress.current = exploreStartProgressRef.current + (1.0 - exploreStartProgressRef.current) * eased;

        if (t >= 1 && !exploreCompleteRef.current) {
          exploreCompleteRef.current = true;
          exploringRef.current = false;
          setExploring(false);
          setTimeout(() => {
            const nextSection = containerRef.current?.nextElementSibling;
            if (nextSection) {
              nextSection.scrollIntoView({ behavior: "smooth" });
            }
          }, 400);
        }
      } else {
        const diff = raw - cur;
        if (Math.abs(diff) > 0.0005) {
          const step = Math.sign(diff) * Math.min(Math.abs(diff), maxFrameSpeed.current);
          displayProgress.current = cur + step;
        }
      }

      const floatPos = displayProgress.current * totalFrames;
      const idx = Math.min(Math.floor(floatPos), totalFrames - 1);
      const mix = floatPos - Math.floor(floatPos);

      if (idx !== frameIndexRef.current || Math.abs(mix - mixRef.current) >= 0.005) {
        frameIndexRef.current = idx;
        mixRef.current = mix;
        drawFrame();
      }

      loopId = requestAnimationFrame(loop);
    };
    loopId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(loopId);
  }, [totalFrames, smoothProgress, drawFrame, isMobile]);

  // ResizeObserver — updates cached canvas size to avoid layout thrashing in draw loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvasSizeRef.current = { w: rect.width * dpr, h: rect.height * dpr };
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(drawFrame);
    };
    const observer = new ResizeObserver(updateSize);
    observer.observe(canvas);
    updateSize();
    return () => observer.disconnect();
  }, [drawFrame]);

  // Mount — initial draw
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvasSizeRef.current = { w: rect.width * dpr, h: rect.height * dpr };
    }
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
    <section
      ref={containerRef}
      className={isMobile ? "relative h-svh" : "relative h-[300svh]"}
    >
      <div
        className={
          isMobile
            ? "relative h-full w-full overflow-hidden bg-dark flex items-center justify-center"
            : "sticky top-0 h-svh w-full overflow-hidden bg-dark flex items-center justify-center"
        }
        style={
          firstFrameUrl
            ? {
              backgroundImage: `url(${firstFrameUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
            : undefined
        }
      >
        {/* Canvas overlay — fades in once first frame is decoded */}
        <motion.div
          className="absolute inset-0 z-0 will-change-transform"
          style={{
            scale: isMobile ? 1 : imageScale,
            y: isMobile ? 0 : imageY,
            opacity: canvasReady ? 1 : 0,
            transition: "opacity 0.8s ease",
          }}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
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

        {/* Main content — no card, just floating text */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-center lg:text-left">
            <motion.h1
              style={isMobile ? { y: 0, opacity: 1 } : { y: titleY, opacity: titleOpacity }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight will-change-transform drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
            >
              BUILDING THE <br />
              <span className="text-gradient">FUTURE</span> TOGETHER
            </motion.h1>

            <motion.p
              style={isMobile ? { x: 0, opacity: 1 } : { x: tagX, opacity: tagOpacity }}
              className="text-sm sm:text-base font-semibold tracking-wider uppercase text-brand mb-8 will-change-transform drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
            >
              Premium Steel & Infrastructure Contractor
            </motion.p>

            <motion.div
              style={isMobile ? { y: 0, opacity: 1 } : { y: buttonsY, opacity: buttonsOpacity }}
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

        {/* Bottom scroll cue / Explore More — mobile only */}
        <motion.div
          style={{ opacity: exploring ? 0 : scrollCueOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 md:hidden"
        >
          <motion.button
            onClick={isMobile ? handleScrollCueClick : handleExploreMore}
            whileTap={{ scale: 0.92 }}
            className="flex flex-col items-center gap-2 group cursor-pointer"
          >
            <span className="text-[10px] text-gray uppercase tracking-widest group-hover:text-brand transition-colors">
              Explore More
            </span>
            <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1 group-hover:border-brand/40 transition-colors">
              <motion.div
                className="w-1 h-2 rounded-full bg-brand"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.button>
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
