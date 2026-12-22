import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

type SpringPresetName = "floaty" | "snappy";

// Tune stiffness, damping, and mass here; the controls below make either feel easy to compare.
export const springPresets = {
  floaty: { stiffness: 72, damping: 13, mass: 1.15 },
  snappy: { stiffness: 210, damping: 32, mass: 0.72 },
} satisfies Record<SpringPresetName, { stiffness: number; damping: number; mass: number }>;

function App() {
  const heroRef = useRef<HTMLElement>(null);
  const [springFeel, setSpringFeel] = useState<SpringPresetName>("floaty");
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });
  const springProgress = useSpring(scrollYProgress, {
    ...springPresets[springFeel],
    restDelta: 0.001,
    skipInitialAnimation: true,
  });

  const beanieY = useTransform(springProgress, [0, 1], [0, reduceMotion ? 0 : -150]);
  const beanieRotation = useTransform(springProgress, [0, 1], [0, reduceMotion ? 0 : -10]);
  const beanieScale = useTransform(springProgress, [0, 1], [1, reduceMotion ? 1 : 1.06]);
  const beanieOpacity = useTransform(springProgress, [0, 0.88, 1], [1, 1, reduceMotion ? 1 : 0.94]);
  const glassesY = useTransform(springProgress, [0, 1], [0, reduceMotion ? 0 : -82]);
  const glassesRotation = useTransform(springProgress, [0, 1], [0, reduceMotion ? 0 : 6]);
  const portraitY = useTransform(springProgress, [0, 1], [0, reduceMotion ? 0 : -14]);

  useMotionValueEvent(springProgress, "change", (latest) => {
    setProgress(Math.round(latest * 100));
  });

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f7f6f2] text-[#20201f]">
      <header className="site-header flex h-[76px] items-center justify-between border-b border-[#deddd7] px-6 md:px-12">
        <a className="brand-mark" href="#top" aria-label="Form study, back to top">
          <span className="brand-dot" aria-hidden="true" />
          <span>FORM / STUDY 01</span>
        </a>
        <span className="header-note hidden md:block">A PORTRAIT STUDY IN THREE PARTS</span>
        <a className="header-link" href="#portrait-study">
          EXPLORE THE FORM <span aria-hidden="true">↘</span>
        </a>
      </header>

      <main id="top">
        <section
          ref={heroRef}
          id="portrait-study"
          className="relative h-[180vh] scroll-mt-0"
          aria-labelledby="hero-title"
        >
          <div className="hero-sticky sticky top-24 h-[calc(100vh-6rem)] min-h-[620px] overflow-hidden sm:min-h-[660px]">
            <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="stage-shell relative mx-auto h-full max-w-[1600px] px-6 md:px-12">
              <div className="study-label absolute left-6 top-7 md:left-12">
                <span className="eyebrow-index">OBJECT STUDY <b>01 / 03</b></span>
                <span className="label-rule" />
              </div>

              <div className="title-block absolute left-1/2 top-[47px] z-50 w-full -translate-x-1/2 px-5 text-center">
                <h1 id="hero-title" className="hero-title">
                  A portrait in <em>three pieces.</em>
                </h1>
                <p className="hero-deck">A few familiar details, given room to breathe.</p>
              </div>

              <div className="side-note side-note-left absolute left-6 top-[53%] hidden -translate-y-1/2 lg:left-[10%] lg:block">
                <span className="note-number">01</span>
                <span className="note-rule" />
                <span className="note-title">THE SOFT SHELL</span>
                <span className="note-detail">Wool, held lightly.</span>
              </div>

              <div className="side-note side-note-right absolute right-6 top-[61%] hidden -translate-y-1/2 lg:right-[10%] lg:block">
                <span className="note-number">02</span>
                <span className="note-rule" />
                <span className="note-title">A CHANGE OF VIEW</span>
                <span className="note-detail">Cobalt-tinted acetate.</span>
              </div>

              <div className="portrait-assembly absolute left-1/2 top-[30%] w-[min(72vw,440px)] -translate-x-1/2 sm:w-[min(58vw,450px)] lg:top-[27%] lg:w-[min(36vw,460px)]">
                <motion.div
                  className="portrait-base relative z-10"
                  style={{ y: portraitY, willChange: "transform" }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}assets/portrait.webp`}
                    alt="Stippled portrait of a person wearing a collared shirt"
                    className="block h-auto w-full select-none"
                    draggable="false"
                  />
                </motion.div>

                {/* Swap these transparent PNGs for Blender/Cycles renders in public/assets; keep each render on its own layer. */}
                <motion.img
                  className="portrait-layer beanie-layer absolute left-1/2 top-[-2%] z-30 h-[43%] w-[72%] max-w-none -translate-x-1/2 object-fill"
                  src={`${import.meta.env.BASE_URL}assets/beanie.png`}
                  alt=""
                  aria-hidden="true"
                  draggable="false"
                  style={{
                    y: beanieY,
                    rotate: beanieRotation,
                    scale: beanieScale,
                    opacity: beanieOpacity,
                    transformOrigin: "50% 84%",
                    willChange: "transform",
                  }}
                />

                <motion.img
                  className="portrait-layer glasses-layer absolute left-1/2 top-[28%] z-40 h-auto w-[70%] max-w-none -translate-x-1/2"
                  src={`${import.meta.env.BASE_URL}assets/glasses.png`}
                  alt=""
                  aria-hidden="true"
                  draggable="false"
                  style={{
                    y: glassesY,
                    rotate: glassesRotation,
                    transformOrigin: "50% 50%",
                    willChange: "transform",
                  }}
                />
              </div>

              <div className="stage-bottom absolute inset-x-6 bottom-7 flex items-end justify-between md:inset-x-12">
                <div className="scroll-prompt">
                  <span className="scroll-glyph" aria-hidden="true">↕</span>
                  <span>SCROLL TO SEPARATE</span>
                </div>

                <div className="spring-control" aria-label="Choose scroll spring feel">
                  <span className="control-label">SPRING FEEL</span>
                  <div className="control-options">
                    <button
                      type="button"
                      aria-pressed={springFeel === "floaty"}
                      onClick={() => setSpringFeel("floaty")}
                    >
                      FLOATY
                    </button>
                    <button
                      type="button"
                      aria-pressed={springFeel === "snappy"}
                      onClick={() => setSpringFeel("snappy")}
                    >
                      SNAPPY
                    </button>
                  </div>
                </div>
              </div>

              <div className="progress-track" aria-hidden="true">
                <motion.span style={{ scaleX: progress / 100 }} />
              </div>
              <span className="progress-readout" aria-live="off">
                {String(progress).padStart(2, "0")}<span> / 100</span>
              </span>
            </div>
          </div>
        </section>

        <footer className="study-footer flex items-center justify-between border-t border-[#deddd7] px-6 py-6 md:px-12">
          <span>FORM / STUDY 01</span>
          <span>SCROLL UP TO REASSEMBLE ↖</span>
        </footer>
      </main>
    </div>
  );
}

export default App;

