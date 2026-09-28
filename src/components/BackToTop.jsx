import { useEffect, useState } from "react";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    let last = false;

    function update() {
      ticking = false;
      const show = window.scrollY > 400;
      if (show !== last) {
        last = show;
        setVisible(show);
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      ticking = false;
    };
  }, []);

  return (
    <a
      href="#home"
      id="toTop"
      className={`to-top ${visible ? "show" : ""}`}
      aria-label="Back to top"
    >
      <i className="bi bi-arrow-up"></i>
    </a>
  );
}

export default BackToTop;
