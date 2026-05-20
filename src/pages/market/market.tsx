import React, { useState } from "react";
import styles from "./market.module.scss";
import { chevronLeft, plusIcon, searchBase } from "@/constants/SVG";
import { Networks } from "@/components/networks";
import TokensTable from "./components/tokens-table";
import PoolsTable from "./components/pools-table";
import TransactionsTable from "./components/transactions-table";
import { CustomSelect } from "@/components/custom-select";
import { volumeList } from "@/constants/modul";

const Market: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "tokens" | "pools" | "transactions"
  >("tokens");

  return (
    <div className={styles["market"]}>
      <div className="auto__container uniq">
        <div className={styles["market__inner"]}>
          <div className={styles["market__inner-main"]}>
            <div className={styles["head"]}>
              <div className={styles["head__tabs"]}>
                <button
                  type="button"
                  className={activeTab === "tokens" ? styles["active"] : ""}
                  onClick={() => setActiveTab("tokens")}
                >
                  <span>Tokens</span>
                </button>
                <button
                  type="button"
                  className={activeTab === "pools" ? styles["active"] : ""}
                  onClick={() => setActiveTab("pools")}
                >
                  <span>Pools</span>
                </button>
                <button
                  type="button"
                  className={
                    activeTab === "transactions" ? styles["active"] : ""
                  }
                  onClick={() => setActiveTab("transactions")}
                >
                  <span>Transactions</span>
                </button>
              </div>

              <div className={styles["head__buttons"]}>
                {activeTab === "tokens" ? (
                  ""
                ) : (
                  <button type="button" className={styles["head__add"]}>
                    <span>
                      {plusIcon} <b>Add</b> liquidity
                    </span>
                  </button>
                )}
                <div className={styles["head__networks"]}>
                  <div className={styles["head__networks-inner"]}>
                    <Networks />
                  </div>
                </div>
                <div className={styles["head__select"]}>
                  <CustomSelect list={volumeList} selected={volumeList[0]} />
                </div>

                <button type="button" className={styles["search"]}>
                  <span>{searchBase}</span>
                </button>
              </div>
            </div>
            <div className={styles["market__table"]}>
              {activeTab === "tokens" && <TokensTable />}
              {activeTab === "pools" && <PoolsTable />}
              {activeTab === "transactions" && <TransactionsTable />}
            </div>

            <div className={styles["pagination"]}>
              <button type="button" className={styles["prev"]}>
                <span>{chevronLeft}</span>
              </button>
              <button type="button" className={styles["active"]}>
                <span>01</span>
              </button>
              <button type="button">
                <span>02</span>
              </button>
              <button type="button">
                <span>03</span>
              </button>
              <button type="button">
                <span>04</span>
              </button>
              <button type="button" className={styles["next"]}>
                <span>{chevronLeft}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Market;
