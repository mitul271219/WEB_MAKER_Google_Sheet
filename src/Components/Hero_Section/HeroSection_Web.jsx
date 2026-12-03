// import React, {
//   useEffect,
//   useLayoutEffect,
//   useRef,
//   useState,
// } from "react";
// import { Play, Pause } from "lucide-react";
// import "./HeroSection.css";
// import "./HeroSlider_Extra.css";

// // ===============================
// // SLIDES (5 website images)
// // Images ko public/images/hero/ folder me rakho.
// // Apni khud ki website screenshots lagani hon to bas yahan path badal do.
// // Image lambi (tall) honi chahiye, tabhi scroll hone ka video effect dikhega.
// // Best size: 1350 x 2600 px
// // ===============================
// const slides = [
//   {
//     image: "https://cdn.dribbble.com/userupload/45074327/file/02e93c4bdfbf59ad987212eb6a29be69.jpg",
//     alt: "Beauty salon website design",
//     label: "Beauty Salon",
//     url: "glowsalon.com",
//   },
//   {
//     image: "https://i.ytimg.com/vi/jtqI_y9aw10/sddefault.jpg",
//     alt: "Restaurant website design",
//     label: "Restaurant",
//     url: "spiceroute.in",
//   },
//   {
//     image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSmL49mJMNN3nGlppr-AVN0EJ4mzaxwntK8o3w1VNHNVnRQqtPX8Bfhf6C&s=10",
//     alt: "Real estate website design",
//     label: "Real Estate",
//     url: "urbannest.in",
//   },
//   {
//     image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDZINGzTLQWy1Zy-Dl33nJHGjzX6QkGWP7123Wt7QEgBghJPAVeCnS-NE&s=10",
//     alt: "Fitness gym website design",
//     label: "Fitness Gym",
//     url: "ironpulse.fit",
//   },
//   {
//     image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhaMxlHyznkqIspj0YjdeAeVPX1VlzNFjInheW0q88s5CCioWaQlmUmQM&s=10",
//     alt: "Dental clinic website design",
//     label: "Dental Clinic",
//     url: "brightsmile.care",
//   },
// ];

// // Ek slide kitni der chale (milliseconds)
// const SLIDE_MS = 6000;

// // Image kitni scroll hogi. 1600 / 2600 = 61.54%
// // (agar apni image ka size alag hai to: (image height - visible height) / image height * 100)
// const SCROLL_PERCENT = 61.54;

// const easeInOut = (t) =>
//   t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// export const HeroSection_Web = () => {
//   const heroRef = useRef(null);

//   const [visible, setVisible] = useState(false);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [userPaused, setUserPaused] = useState(false);
//   const [hovered, setHovered] = useState(false);

//   const [reduceMotion] = useState(
//     () =>
//       typeof window !== "undefined" &&
//       window.matchMedia("(prefers-reduced-motion: reduce)").matches
//   );

//   // Refs jo bina re-render ke animation chalate hain
//   const imgRefs = useRef([]);
//   const barRefs = useRef([]);
//   const timeRef = useRef(null);
//   const elapsedRef = useRef(0);

//   // Video ki tarah: mouse upar aaye to pause
//   const isPaused = userPaused || hovered;

//   // ===============================
//   // HERO SCROLL ANIMATION
//   // ===============================
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true);
//         }
//       },
//       {
//         threshold: 0.2,
//       }
//     );

//     const currentHero = heroRef.current;

//     if (currentHero) {
//       observer.observe(currentHero);
//     }

//     return () => {
//       if (currentHero) {
//         observer.unobserve(currentHero);
//       }
//     };
//   }, []);

//   // ===============================
//   // VIDEO-STYLE PLAYBACK
//   // Har frame par: website image neeche scroll hoti hai,
//   // progress bar bharti hai, aur timer chalta hai.
//   // ===============================
//   useLayoutEffect(() => {
//     const paint = (p) => {
//       // 1) Website image scroll (screen recording jaisa)
//       const img = imgRefs.current[currentSlide];

//       if (img && !reduceMotion) {
//         const scrollProgress = easeInOut(Math.min(p / 0.88, 1));

//         img.style.transform = `translate3d(0, -${(
//           SCROLL_PERCENT * scrollProgress
//         ).toFixed(3)}%, 0)`;
//       }

//       // 2) Progress bars
//       barRefs.current.forEach((bar, index) => {
//         if (!bar) return;

//         const value =
//           index < currentSlide ? 1 : index === currentSlide ? p : 0;

//         bar.style.transform = `scaleX(${value})`;
//       });

//       // 3) Timer text (0:03 / 0:06)
//       if (timeRef.current) {
//         const seconds = Math.floor((p * SLIDE_MS) / 1000);

//         timeRef.current.textContent = `0:0${seconds} / 0:0${SLIDE_MS / 1000}`;
//       }
//     };

//     // Slide badalte hi ya pause par turant sahi position dikhao
//     paint(elapsedRef.current / SLIDE_MS);

//     if (isPaused) return undefined;

//     let frame;
//     let last = null;

//     const tick = (now) => {
//       if (last === null) last = now;

//       // Tab background se wapas aaye to jump na kare
//       elapsedRef.current += Math.min(now - last, 100);
//       last = now;

//       const p = Math.min(elapsedRef.current / SLIDE_MS, 1);

//       paint(p);

//       if (p >= 1) {
//         elapsedRef.current = 0;
//         setCurrentSlide((prev) => (prev + 1) % slides.length);
//         return;
//       }

//       frame = requestAnimationFrame(tick);
//     };

//     frame = requestAnimationFrame(tick);

//     return () => cancelAnimationFrame(frame);
//   }, [currentSlide, isPaused, reduceMotion]);

//   const goToSlide = (index) => {
//     elapsedRef.current = 0;
//     setCurrentSlide(index);
//   };

//   return (
//     <>
//       <section
//         ref={heroRef}
//         className={`hero-section ${visible ? "hero-visible" : ""}`}
//         id="home"
//       >
//         {/* ================= BACKGROUND EFFECTS ================= */}

//         <div className="hero-orb orb-one"></div>
//         <div className="hero-orb orb-two"></div>

//         <div className="hero-grid"></div>

//         <div className="hero-container">
//           {/* ================= LEFT CONTENT ================= */}

//           <div className="hero-content">
//             {/* Badge */}
//             <div className="hero-label">
//               <span className="status-dot"></span>

//               <span>DIGITAL PARTNERS FOR LOCAL BUSINESS</span>
//             </div>

//             {/* Heading */}
//             <h1 className="hero-title">
//               We build websites that <span>build businesses.</span>
//             </h1>

//             {/* Description */}
//             <p className="hero-description">
//               WEB_MAKER helps local businesses create a powerful digital
//               presence with modern websites, Google Business setup, WhatsApp
//               integration and reliable maintenance.
//             </p>

//             {/* Buttons */}
//             <div className="hero-buttons">
//               <a href="#contact" className="hero-primary-btn">
//                 <span>Get Started</span>
//                 <span className="primary-arrow">↗</span>
//               </a>

//               <a href="#services" className="hero-secondary-btn">
//                 <span>Explore Services</span>
//                 <span className="secondary-arrow">→</span>
//               </a>
//             </div>

//             {/* Mini Stats */}
//             <div className="hero-stats">
//               <div className="stat-item">
//                 <strong>01</strong>
//                 <span>Websites</span>
//               </div>

//               <div className="stat-divider"></div>

//               <div className="stat-item">
//                 <strong>02</strong>
//                 <span>Digital Growth</span>
//               </div>

//               <div className="stat-divider"></div>

//               <div className="stat-item">
//                 <strong>03</strong>
//                 <span>Support</span>
//               </div>
//             </div>
//           </div>

//           {/* ================= RIGHT IMAGE ================= */}

//           <div className="hero-visual">
//             <div className="image-shadow"></div>

//             <div className="website-card">
//               {/* Browser Top */}
//               <div className="browser-bar">
//                 <div className="browser-dots">
//                   <span></span>
//                   <span></span>
//                   <span></span>
//                 </div>

//                 <div className="browser-url">{slides[currentSlide].url}</div>

//                 <div className="browser-menu">•••</div>
//               </div>

//               {/* ================= VIDEO-STYLE WEBSITE SLIDER ================= */}

//               <div
//                 className="website-image-wrapper"
//                 onPointerEnter={(event) => {
//                   if (event.pointerType === "mouse") setHovered(true);
//                 }}
//                 onPointerLeave={() => setHovered(false)}
//               >
//                 <div className="website-slider">
//                   {slides.map((item, index) => (
//                     <div
//                       key={item.image}
//                       className={`website-slide ${
//                         currentSlide === index ? "active" : ""
//                       }`}
//                       aria-hidden={currentSlide !== index}
//                     >
//                       <img
//                         ref={(element) => {
//                           imgRefs.current[index] = element;
//                         }}
//                         src={item.image}
//                         alt={item.alt}
//                         className="website-image"
//                         draggable="false"
//                       />
//                     </div>
//                   ))}
//                 </div>

//                 <div className="image-overlay"></div>

//                 {/* "Live preview" badge */}
//                 <div className="video-badge">
//                   <span className="video-rec"></span>
//                   <span>{slides[currentSlide].label}</span>
//                 </div>

//                 {/* Video controls */}
//                 <div className="video-controls">
//                   <button
//                     type="button"
//                     className="video-play"
//                     aria-label={userPaused ? "Play preview" : "Pause preview"}
//                     onClick={() => setUserPaused((prev) => !prev)}
//                   >
//                     {userPaused ? (
//                       <Play size={14} fill="currentColor" />
//                     ) : (
//                       <Pause size={14} fill="currentColor" />
//                     )}
//                   </button>

//                   <div className="video-segments">
//                     {slides.map((item, index) => (
//                       <button
//                         key={item.label}
//                         type="button"
//                         className="video-segment"
//                         aria-label={`Show ${item.label} website`}
//                         aria-current={currentSlide === index}
//                         onClick={() => goToSlide(index)}
//                       >
//                         <span
//                           className="video-segment-fill"
//                           ref={(element) => {
//                             barRefs.current[index] = element;
//                           }}
//                         ></span>
//                       </button>
//                     ))}
//                   </div>

//                   <span className="video-time" ref={timeRef}>
//                     0:00 / 0:0{SLIDE_MS / 1000}
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* ================= FLOATING CARD ================= */}

//             <div className="floating-card">
//               <div className="floating-icon">↗</div>

//               <div>
//                 <span>Digital Presence</span>
//                 <strong>Growing Business</strong>
//               </div>
//             </div>

//             {/* ================= SMALL FLOATING BADGE ================= */}

//             <div className="floating-badge">
//               <span className="badge-check">✓</span>

//               <div>
//                 <small>Website</small>
//                 <strong>Ready to Grow</strong>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ================= SCROLL INDICATOR ================= */}

//         <div className="scroll-indicator">
//           <span>SCROLL TO EXPLORE</span>

//           <div className="scroll-line"></div>
//         </div>
//       </section>
//     </>
//   );
// };

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";
import "./HeroSection.css";
import "./HeroSlider_Extra.css";

// ===============================
// SLIDES (5 website images)
// Apni screenshots public/images/hero/ me rakho aur path badal do,
// jaise: image: "/images/hero/salon.webp"
// Best size: 1350 x 2600 px (lambi image = scroll effect).
// Choti / chaudi image ho to halka zoom effect chalega.
// ===============================
const slides = [
  {
    image: "https://cdn.dribbble.com/userupload/45074327/file/02e93c4bdfbf59ad987212eb6a29be69.jpg",
    alt: "Beauty salon website design",
    label: "Beauty Salon",
    url: "glowsalon.com",
  },
  {
    image: "https://i.ytimg.com/vi/jtqI_y9aw10/sddefault.jpg",
    alt: "Restaurant website design",
    label: "Restaurant",
    url: "spiceroute.in",
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSmL49mJMNN3nGlppr-AVN0EJ4mzaxwntK8o3w1VNHNVnRQqtPX8Bfhf6C&s=10",
    alt: "Real estate website design",
    label: "Real Estate",
    url: "urbannest.in",
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDZINGzTLQWy1Zy-Dl33nJHGjzX6QkGWP7123Wt7QEgBghJPAVeCnS-NE&s=10",
    alt: "Fitness gym website design",
    label: "Fitness Gym",
    url: "ironpulse.fit",
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhaMxlHyznkqIspj0YjdeAeVPX1VlzNFjInheW0q88s5CCioWaQlmUmQM&s=10",
    alt: "Dental clinic website design",
    label: "Dental Clinic",
    url: "brightsmile.care",
  },
];

// Ek slide kitni der chale (milliseconds)
const SLIDE_MS = 6000;

// Kitne pixel swipe karne par slide badle
const SWIPE_PX = 40;

const easeInOut = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const formatTime = (ms) => {
  const total = Math.floor(ms / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = String(total % 60).padStart(2, "0");

  return `${minutes}:${seconds}`;
};

export const HeroSection_Web = () => {
  const heroRef = useRef(null);
  const wrapperRef = useRef(null);

  const [reduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const [visible, setVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [userPaused, setUserPaused] = useState(reduceMotion);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  // index -> "loaded" | "error"
  const [imageStatus, setImageStatus] = useState({});

  // Refs jo bina re-render ke animation chalate hain
  const imgRefs = useRef([]);
  const barRefs = useRef([]);
  const timeRef = useRef(null);
  const elapsedRef = useRef(0);
  const swipeStartRef = useRef(null);

  const isReady = Boolean(imageStatus[currentSlide]);
  const isPaused =
    userPaused || hovered || !inView || tabHidden || !isReady;

  // ===============================
  // HERO SCROLL ANIMATION
  // ===============================
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (heroRef.current) observer.observe(heroRef.current);

    return () => observer.disconnect();
  }, []);

  // Slider screen se bahar ho ya tab band ho to pause
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );

    if (wrapperRef.current) observer.observe(wrapperRef.current);

    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const goToSlide = useCallback((index) => {
    elapsedRef.current = 0;
    setCurrentSlide((index + slides.length) % slides.length);
  }, []);

  // ===============================
  // VIDEO-STYLE PLAYBACK
  // ===============================
  useLayoutEffect(() => {
    const paint = (p) => {
      // 1) Image scroll: distance asli image height se nikalta hai,
      //    isliye neeche khali jagah nahi dikhegi
      const img = imgRefs.current[currentSlide];
      const wrapper = wrapperRef.current;

      if (img && wrapper && !reduceMotion) {
        const progress = easeInOut(Math.min(p / 0.88, 1));
        const distance = Math.max(img.offsetHeight - wrapper.clientHeight, 0);

        if (distance > 20) {
          img.style.transform = `translate3d(0, -${(
            distance * progress
          ).toFixed(2)}px, 0)`;
        } else {
          // Choti image: halka zoom
          img.style.transform = `scale(${(1 + 0.07 * progress).toFixed(4)})`;
        }
      }

      // 2) Progress bars
      barRefs.current.forEach((bar, index) => {
        if (!bar) return;

        const value =
          index < currentSlide ? 1 : index === currentSlide ? p : 0;

        bar.style.transform = `scaleX(${value})`;
      });

      // 3) Timer text
      if (timeRef.current) {
        timeRef.current.textContent = `${formatTime(
          p * SLIDE_MS
        )} / ${formatTime(SLIDE_MS)}`;
      }
    };

    paint(elapsedRef.current / SLIDE_MS);

    if (isPaused) return undefined;

    let frame;
    let last = null;

    const tick = (now) => {
      if (last === null) last = now;

      elapsedRef.current += Math.min(now - last, 100);
      last = now;

      const p = Math.min(elapsedRef.current / SLIDE_MS, 1);

      paint(p);

      if (p >= 1) {
        goToSlide(currentSlide + 1);
        return;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [currentSlide, isPaused, reduceMotion, goToSlide]);

  // ===============================
  // SWIPE + KEYBOARD
  // ===============================
  const handlePointerDown = (event) => {
    if (event.target.closest("button")) return;
    swipeStartRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      goToSlide(currentSlide + (dx < 0 ? 1 : -1));
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToSlide(currentSlide + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToSlide(currentSlide - 1);
    }
  };

  const setStatus = (index, status) =>
    setImageStatus((prev) => ({ ...prev, [index]: status }));

  return (
    <section
      ref={heroRef}
      className={`hero-section ${visible ? "hero-visible" : ""}`}
      id="home"
    >
      {/* ================= BACKGROUND EFFECTS ================= */}
      <div className="hero-orb orb-one"></div>
      <div className="hero-orb orb-two"></div>
      <div className="hero-grid"></div>

      <div className="hero-container">
        {/* ================= LEFT CONTENT ================= */}
        <div className="hero-content">
          <div className="hero-label">
            <span className="status-dot"></span>
            <span>DIGITAL PARTNERS FOR LOCAL BUSINESS</span>
          </div>

          <h1 className="hero-title">
            We build websites that <span>build businesses.</span>
          </h1>

          <p className="hero-description">
            WEB_MAKER helps local businesses create a powerful digital presence
            with modern websites, Google Business setup, WhatsApp integration
            and reliable maintenance.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="hero-primary-btn">
              <span>Get Started</span>
              <span className="primary-arrow">↗</span>
            </a>

            <a href="#services" className="hero-secondary-btn">
              <span>Explore Services</span>
              <span className="secondary-arrow">→</span>
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <strong>01</strong>
              <span>Websites</span>
            </div>

            <div className="stat-divider"></div>

            <div className="stat-item">
              <strong>02</strong>
              <span>Digital Growth</span>
            </div>

            <div className="stat-divider"></div>

            <div className="stat-item">
              <strong>03</strong>
              <span>Support</span>
            </div>
          </div>
        </div>

        {/* ================= RIGHT IMAGE (3D design same) ================= */}
        <div className="hero-visual">
          <div className="image-shadow"></div>

          <div className="website-card">
            <div className="browser-bar">
              <div className="browser-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="browser-url">
                <span key={currentSlide} className="browser-url-text">
                  {slides[currentSlide].url}
                </span>
              </div>

              <div className="browser-menu">•••</div>
            </div>

            {/* ================= SLIDER ================= */}
            <div
              ref={wrapperRef}
              className="website-image-wrapper"
              role="region"
              aria-roledescription="carousel"
              aria-label="Website previews"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => {
                swipeStartRef.current = null;
              }}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovered(true);
              }}
              onPointerLeave={() => setHovered(false)}
            >
              <div className="website-slider">
                {slides.map((item, index) => (
                  <div
                    key={item.label}
                    className={`website-slide ${
                      currentSlide === index ? "active" : ""
                    }`}
                    aria-hidden={currentSlide !== index}
                  >
                    {imageStatus[index] === "error" ? (
                      <div className="slide-fallback">
                        <strong>{item.label}</strong>
                        <span>{item.url}</span>
                      </div>
                    ) : (
                      <img
                        ref={(element) => {
                          imgRefs.current[index] = element;
                        }}
                        src={item.image}
                        alt={item.alt}
                        className="website-image"
                        draggable="false"
                        decoding="async"
                        onLoad={() => setStatus(index, "loaded")}
                        onError={() => setStatus(index, "error")}
                      />
                    )}
                  </div>
                ))}
              </div>

              {!isReady && <div className="slide-loader" aria-hidden="true" />}

              <div className="image-overlay"></div>

              <div className="video-badge">
                <span className="video-rec"></span>
                <span>{slides[currentSlide].label}</span>
              </div>

              <div className="slide-count">
                {currentSlide + 1} / {slides.length}
              </div>

              <button
                type="button"
                className="slider-arrow slider-arrow-prev"
                aria-label="Previous website"
                onClick={() => goToSlide(currentSlide - 1)}
              >
                <ChevronLeft size={18} />
              </button>

              <button
                type="button"
                className="slider-arrow slider-arrow-next"
                aria-label="Next website"
                onClick={() => goToSlide(currentSlide + 1)}
              >
                <ChevronRight size={18} />
              </button>

              <div className="video-controls">
                <button
                  type="button"
                  className="video-play"
                  aria-label={userPaused ? "Play preview" : "Pause preview"}
                  onClick={() => setUserPaused((prev) => !prev)}
                >
                  {userPaused ? (
                    <Play size={14} fill="currentColor" />
                  ) : (
                    <Pause size={14} fill="currentColor" />
                  )}
                </button>

                <div className="video-segments">
                  {slides.map((item, index) => (
                    <button
                      key={item.label}
                      type="button"
                      className="video-segment"
                      title={item.label}
                      aria-label={`Show ${item.label} website`}
                      aria-current={currentSlide === index}
                      onClick={() => goToSlide(index)}
                    >
                      <span
                        className="video-segment-fill"
                        ref={(element) => {
                          barRefs.current[index] = element;
                        }}
                      ></span>
                    </button>
                  ))}
                </div>

                <span className="video-time" ref={timeRef}></span>
              </div>
            </div>
          </div>

          <div className="floating-card">
            <div className="floating-icon">↗</div>
            <div>
              <span>Digital Presence</span>
              <strong>Growing Business</strong>
            </div>
          </div>

          <div className="floating-badge">
            <span className="badge-check">✓</span>
            <div>
              <small>Website</small>
              <strong>Ready to Grow</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};
