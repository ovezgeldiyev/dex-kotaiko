import { arrowSides, questionIcon } from "@/constants/SVG";
import styles from "./connect-wallet.module.scss";
import kotai from "@/assets/images/connect/kotai.svg";
import { walletList } from "@/constants/modul";
import classNames from "classnames";
import {
  motion,
  useDragControls,
  useMotionValue,
  AnimatePresence,
  animate,
} from "framer-motion";
import { useRef, useState, type MouseEvent } from "react";
import ReactDom from "react-dom";

export interface IWalletItem {
  id: string;
  name: string;
  icon: string;
  recent?: boolean;
}

const ConnectWallet = ({
  setModal,
  setConnected,
}: {
  setModal: (value: string | null) => void;
  setConnected: (value: boolean) => void;
}) => {
  const [showWallets, setShowWallets] = useState(true);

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
      onClick={closeFunc}
      className={styles["connect__wrapper"]}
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
        className={styles["connect"]}
      >
        <div className={styles["connect__inner"]}>
          <div
            className={styles["connect__inner-drag"]}
            onPointerDown={(e) => {
              if (isMobile) controls.start(e);
            }}
            style={{ touchAction: "none" }}
          >
            <span></span>
          </div>
          <div className={styles["connect__title"]}>
            <span>{questionIcon}</span>
            <h4>Connect wallet</h4>
          </div>
          <div className={styles["connect__body"]}>
            <div className={styles["connect__items"]}>
              <div
                className={classNames(styles["connectItem"], styles["active"])}
              >
                <div className={styles["connectItem__content"]}>
                  <div className={styles["connectItem__icon"]}>
                    <img src={kotai} alt="icon" />
                  </div>
                  <div className={styles["connectItem__name"]}>
                    <h5>Get Kotai Wallet</h5>
                    <p>Available on IOS, Android, and chrome</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setModal("profile");
                    setConnected(true);
                  }}
                >
                  Connect
                </button>
              </div>
              <div
                onClick={() => {
                  setModal("profile");
                  setConnected(true);
                }}
                className={styles["connectItem"]}
              >
                <div className={styles["connectItem__content"]}>
                  <div className={styles["connectItem__icon"]}>
                    <img src={kotai} alt="icon" />
                  </div>
                  <div className={styles["connectItem__name"]}>
                    <h5>Kotai Mobile</h5>
                    <p>Scan QR code to connect</p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={styles["connect__line"]}
              onClick={() => setShowWallets(!showWallets)}
            >
              <p>
                Other wallets
                {arrowSides}
              </p>
            </div>
            <AnimatePresence>
              {showWallets && (
                <motion.ul
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.4 }}
                  exit={{ opacity: 0, height: 0 }}
                  className={styles["connect__list"]}
                >
                  {walletList.map((item, index) => (
                    <li
                      key={index}
                      onClick={() => {
                        setModal("profile");
                        setConnected(true);
                      }}
                    >
                      <h5>
                        {" "}
                        <span>
                          <img src={item.icon} alt="icon" />
                        </span>{" "}
                        {item.name}
                      </h5>
                      {item.recent && (
                        <p className={styles["recent"]}>Recent</p>
                      )}
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>

            <div className={styles["connect__foot"]}>
              <p>
                By connecting a wallet, you agree to Kotaiko Terms of Service
                and consent to its Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    portalTarget
  );
};

export { ConnectWallet };
