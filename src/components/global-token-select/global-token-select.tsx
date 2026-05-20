import styles from "./token-select.module.scss";
import { chevronBottom } from "@/constants/SVG";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Modal } from "../modal";
import classNames from "classnames";
import { TokenList } from "../token-list";
import type { ITokenItem } from "@/constants/interface";

const GlobalTokenSelect = ({ size }: { size?: string }) => {
  const [modal, setModal] = useState<string | null>(null);
  const [selectedToken, setSelectedToken] = useState<ITokenItem | null>(null);

  const handleTokenSelect = (token: ITokenItem) => {
    setSelectedToken(token);
    setModal(null); 
  };

  return (
    <div className={styles["token"]}>
      <div
        onClick={() => setModal("token-list")}
        className={classNames(styles["selected"], {
          [styles.sm]: size === "sm",
        })}
      >
        {selectedToken ? (
          <>
            <div className={styles["selected__icon"]}>
              <img src={selectedToken.icon} alt={selectedToken.title} />
            </div>
            <p>{selectedToken.token}</p>
          </>
        ) : (
          <p className={styles["selected__placeholder"]}>Select</p>
        )}
        <span>{chevronBottom}</span>
      </div>
      <AnimatePresence>
        {modal === "token-list" && (
          <Modal setModal={setModal} title={"Select a Token"}>
            <TokenList
              onTokenSelect={handleTokenSelect}
              selectedToken={selectedToken}
            />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export { GlobalTokenSelect };
// import styles from "./token-select.module.scss";
// import { chevronBottom } from "@/constants/SVG";
// import { useState } from "react";
// import { AnimatePresence } from "framer-motion";
// import { Modal } from "../modal";
// import classNames from "classnames";
// import { TokenList } from "../token-list";
// import type { ITokenItem } from "@/constants/interface";

// interface TokenSelectProps {
//   size?: string;
//   selectedToken: ITokenItem | null;
//   onTokenSelect: (token: ITokenItem) => void;
// }

// const TokenSelect = ({
//   size,
//   selectedToken,
//   onTokenSelect,
// }: TokenSelectProps) => {
//   const [modal, setModal] = useState<string | null>(null);

//   const handleTokenSelect = (token: ITokenItem) => {
//     onTokenSelect(token);
//     setModal(null); // Close the modal after selection
//   };

//   return (
//     <div className={styles["token"]}>
//       <div
//         onClick={() => setModal("token-list")}
//         className={classNames(styles["selected"], {
//           [styles.sm]: size === "sm",
//         })}
//       >
//         {selectedToken ? (
//           <>
//             <div className={styles["selected__icon"]}>
//               <img src={selectedToken.icon} alt={selectedToken.title} />
//             </div>
//             <p>{selectedToken.token}</p>
//           </>
//         ) : (
//           <p className={styles["selected__placeholder"]}>Select</p>
//         )}
//         <span>{chevronBottom}</span>
//       </div>
//       <AnimatePresence>
//         {modal === "token-list" && (
//           <Modal setModal={setModal} title={"Select a Token"}>
//             <TokenList
//               onTokenSelect={handleTokenSelect}
//               selectedToken={selectedToken}
//             />
//           </Modal>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export { TokenSelect };
