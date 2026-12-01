import { motion } from "framer-motion";
import styles from "./Navigation.module.scss";
import { Link, useLocation } from "react-router-dom";
import { useBlurOut } from "../../hooks/blurEffect";
import DropdownMenu from "../Menu/menu.tsx";
import { useEffect, useRef, useState } from "react";
import useArrowAnimation from "../../hooks/arrowAnimation.tsx";

const Navigation = () => {
  const { ref, textColor } = useBlurOut();
  const { arrowRef, angle } = useArrowAnimation();
  const [isOpen, setIsOpen] = useState(false);
  const rightRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // Sluit menu bij route-wissel
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Sluit menu bij klik/tik buiten de navigatie
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: PointerEvent) => {
      if (rightRef.current && !rightRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, [isOpen]);

  return (
    <nav className={styles.nav}>
      <div className={styles.links}>
        <Link to="/home" className={styles.head}>
          <motion.div ref={ref} style={{ color: textColor }}>
            Nina Breedstraet
          </motion.div>
        </Link>
      </div>

      <div className={styles.rechts} ref={rightRef}>
        <motion.img
          src="/Images/stars.png"
          className={styles.stars}
          ref={arrowRef}
          alt=""
          animate={{ rotate: angle }}
        />

        <Link to="/about" className={styles.about} aria-label="Over mij">
          <img src="/Images/user2.png" className={styles.user} alt="" />
        </Link>

        <button
          type="button"
          className={styles.toggle}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Sluit menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <motion.img
            src="/Images/pixelArrow.png"
            alt=""
            className={styles.arrow}
            animate={{ rotate: isOpen ? 0 : 180 }}
          />
        </button>

        <DropdownMenu isVisible={isOpen} />
      </div>
    </nav>
  );
};

export default Navigation;
