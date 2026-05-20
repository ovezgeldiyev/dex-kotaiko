import styles from "./checkout.module.scss";
import moonpay from "@/assets/images/moonpay.png";
import coinbase from "@/assets/images/coinbase.png";
import classNames from "classnames";
const Checkout = ({
  setModal,
  setMethod,
  method,
}: {
  setModal: (value: string | null) => void;
  setMethod: (value: string | null) => void;
  method: string | null;
}) => {
  return (
    <div className={styles["checkout"]}>
      <div
        className={classNames(
          styles["checkout__item"],
          method === "moonpay" && styles["active"]
        )}
        onClick={() => {
          setMethod("moonpay");
          setTimeout(() => {
            setModal(null);
          }, 1000);
        }}
      >
        <div className={styles["checkout__item-icon"]}>
          <img src={moonpay} alt="payment" />
        </div>
        <div className={styles["checkout__item-info"]}>
          Method
          <span>MoonPay</span>
        </div>
      </div>
      <div
        className={classNames(
          styles["checkout__item"],
          method === "coinbase" && styles["active"]
        )}
        onClick={() => {
          setMethod("coinbase");
          setTimeout(() => {
            setModal(null);
          }, 1000);
        }}
      >
        <div className={styles["checkout__item-icon"]}>
          <img src={coinbase} alt="payment" />
        </div>
        <div className={styles["checkout__item-info"]}>
          Method
          <span>Coinbase</span>
        </div>
      </div>
      <p>
        You’ll continue to the providers’s external portal to see the fess
        associated with your transaction.
      </p>
    </div>
  );
};

export default Checkout;
