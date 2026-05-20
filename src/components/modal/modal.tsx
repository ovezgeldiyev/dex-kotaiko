import classNames from "classnames";
import styles from "./modal.module.scss";
import { closeIcon } from "@/constants/SVG";
import {
  motion,
  useDragControls,
  useMotionValue,
  animate,
} from "framer-motion";
import type { MouseEvent, ReactNode } from "react";
import { useEffect, useRef } from "react";
import ReactDom from "react-dom";

const Modal = ({
  title,
  setModal,
  children,
  size,
}: {
  title?: string;
  setModal: (value: string | null) => void;
  children?: ReactNode;
  size?: string;
}) => {
  const closeFunc = (e: MouseEvent<HTMLButtonElement | HTMLDivElement>) => {
    if (e.currentTarget === e.target) {
      setModal(null);
    }
  };

  const isMobile = typeof window !== "undefined" && window.innerWidth <= 540;

  const controls = useDragControls();
  const y = useMotionValue(0);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const portalTarget = document.getElementById("popups");
  if (!portalTarget) {
    console.error("No element with ID 'popups' found in the DOM.");
    return null;
  }

  return ReactDom.createPortal(
    <motion.div
      ref={overlayRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0 }}
      onClick={closeFunc}
      className={classNames(styles["modal"], {
        [styles.mid]: size === "mid",
        [styles.big]: size === "big",
      })}
    >
      <motion.div
        initial={{ opacity: 0, y: isMobile ? "100%" : 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: isMobile ? "100%" : 20 }}
        transition={{ duration: 0.4 }}
        drag={isMobile ? "y" : false}
        dragListener={false}
        dragControls={controls}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.2}
        dragMomentum={false}
        style={{ y }}
        onDrag={() => {
          if (y.get() < 0) y.set(0); // prevent upward drag
        }}
        onDragEnd={async (_, info) => {
          const offset = info.offset.y;
          const velocity = info.velocity.y;

          const screenHeight = window.innerHeight;
          const halfPoint = screenHeight * 0.5;

          // If dragged beyond halfway or flung fast enough -> close
          if (offset > halfPoint || velocity > 800) {
            await animate(y, screenHeight, { duration: 0.25 });
            setModal(null);
          } else {
            // Snap back to top
            await animate(y, 0, {
              type: "spring",
              stiffness: 400,
              damping: 35,
            });
          }
        }}
        className={styles["modal__inner"]}
      >
        {/* Drag handle */}
        <div
          className={styles["modal__inner-drag"]}
          onPointerDown={(e) => {
            if (isMobile) controls.start(e);
          }}
          style={{ touchAction: "none" }}
        >
          <span></span>
        </div>

        {title && (
          <div className={styles["modal__head"]}>
            <div className={styles["modal__head-title"]}>{title}</div>
            <button
              onClick={closeFunc}
              type="button"
              className={styles["modal__head-close"]}
            >
              {closeIcon}
            </button>
          </div>
        )}

        <div className={styles["modal__body"]}>
          {children ?? "No content available"}
        </div>
      </motion.div>
    </motion.div>,
    portalTarget
  );
};

export { Modal };
