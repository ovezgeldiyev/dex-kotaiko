import { nftIcon } from "@/constants/SVG";
import styles from "../profile.module.scss";
import { motion } from "framer-motion";

const Nfts = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0 }}
      className={styles["nft"]}
    >
      <div className={styles["nft__inner"]}>
        <div className={styles["nft__icon"]}>{nftIcon}</div>
        <h5>No NFTs yet</h5>
        <p>Buy or transfer NFTs to this wallet to get started.</p>
      </div>
    </motion.div>
  );
};

export default Nfts;
