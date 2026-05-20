import { SwapGroup } from "@/components/swap-group";
import styles from "./swap.module.scss";
import { Link } from "react-router-dom";
import { Options } from "@/components/options";
import { SwapBuy } from "@/components/swap-buy";
import { useState } from "react";
import { SwapSell } from "@/components/swap-sell";
import { SwapLimit } from "@/components/swap-limit";
import { Modal } from "@/components/modal";
import ReviewLimit from "@/components/review-limit/review-limit";
import { AnimatePresence } from "framer-motion";
import Checkout from "@/components/checkout/checkout";

const Swap = () => {
  const [type, setType] = useState<string | null>("swap");
  const [modal, setModal] = useState<string | null>(null);
  const [method, setMethod] = useState<string | null>("moonpay");

  return (
    <>
      <div className={styles["swap"]}>
        <div className="auto__container">
          <div className={styles["swap__inner"]}>
            <div className={styles["swap__wrapper"]}>
              <div className={styles["swap__top"]}>
                <Options setType={setType} />
              </div>
              {type === "swap" && <SwapGroup />}
              {type === "limit" && (
                <>
                  <SwapLimit />
                  <SwapGroup handleSubmit={() => setModal("review-limit")} />
                </>
              )}
              {type === "buy" && (
                <SwapBuy handleSubmit={() => setModal("checkout")} />
              )}
              {type === "sell" && (
                <SwapSell handleSubmit={() => setModal("checkout")} />
              )}
            </div>
            <div className={styles["swap__foot"]}>
              <p>
                KOTAIKO available in: <Link to="/">Portuguese</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {modal === "review-limit" && (
          <Modal setModal={setModal} title={"Review limit"}>
            <ReviewLimit setModal={setModal} />
          </Modal>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {modal === "checkout" && (
          <Modal setModal={setModal} title={"Choose the checkout"}>
            <Checkout
              method={method}
              setMethod={setMethod}
              setModal={setModal}
            />
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
};

export default Swap;
