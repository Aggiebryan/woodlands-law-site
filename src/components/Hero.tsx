import { useEffect, useRef } from "react";

export default function Hero() {
  const photo = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const image = photo.current;
    if (!image) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const move = () => {
      image.style.translate = reduced.matches ? "none" : "0 " + Math.min(window.scrollY, image.offsetHeight) * 0.18 + "px";
    };
    move();
    window.addEventListener("scroll", move, { passive: true });
    reduced.addEventListener("change", move);
    return () => {
      window.removeEventListener("scroll", move);
      reduced.removeEventListener("change", move);
    };
  }, []);

  return (
    <section className="wl-hero" aria-labelledby="firm">
      <img ref={photo} className="wl-photo" src="/2027/waterway-twilight.webp" alt="" width="1920" height="1080" />
      <div className="wl-title">
        <p>The Woodlands, Texas</p>
        <h1 id="firm">Woodlands Law</h1>
        <em>A place to turn to.</em>
      </div>
      <a className="wl-scroll" aria-label="Scroll to practice areas" href="#practice-areas">Scroll</a>
    </section>
  );
}
