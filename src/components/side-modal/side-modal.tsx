import { useRef, type MouseEvent, type ReactNode } from "react";
import ReactDom from "react-dom";
import styles from "./side-modal.module.scss";
import {
  motion,
  useDragControls,
  useMotionValue,
  animate,
} from "framer-motion";
const SideModal = ({
  setModal,
  children,
}: {
  setModal: (value: string | null) => void;
  children?: ReactNode;
}) => {
  const closeFunc = (e: MouseEvent<HTMLButtonElement | HTMLDivElement>) => {
    if (e.currentTarget === e.target) setModal(null);
  };
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 540;

  const controls = useDragControls();
  const y = useMotionValue(0);
  const overlayRef = useRef<HTMLDivElement>(null);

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
      className={styles["modal"]}
      onClick={closeFunc}
    >
      <motion.div
        initial={{
          opacity: 0,
          y: isMobile ? "100%" : 0,
          x: isMobile ? 0 : "100%",
        }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        exit={{
          opacity: 0,
          y: isMobile ? "100%" : 0,
          x: isMobile ? 0 : "100%",
        }}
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
        <div
          className={styles["modal__inner-drag"]}
          onPointerDown={(e) => {
            if (isMobile) controls.start(e);
          }}
          style={{ touchAction: "none" }}
        >
          <span></span>
        </div>
        {children ?? "No content available"}
      </motion.div>
    </motion.div>,
    portalTarget
  );
};

export { SideModal };
