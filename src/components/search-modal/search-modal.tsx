import { useState } from "react";
import { arrowBig, plusIcon, searchIcon } from "@/constants/SVG";
import styles from "./search-modal.module.scss";
import { Networks } from "../networks";
import type { IPoolsItem } from "@/constants/interface";
import { searchPoolsList, searchTokensList } from "@/constants/modul";
import FadeIn from "../fade-in";

const PoolsItem = ({ itemData }: { itemData: IPoolsItem }) => {
  return (
    <div className={styles["poolsItem"]}>
      <div className={styles["poolsItem__content"]}>
        <div className={styles["poolsItem__icon"]}>
          <span>
            <img src={itemData.fromTokenIcon} alt="token" />
          </span>
          <span>
            <img src={itemData.toTokenIcon} alt="token" />
          </span>
        </div>
        <div className={styles["poolsItem__title"]}>
          <h6>
            {itemData.fromToken} / {itemData.toToken}
          </h6>
          <div className={styles["poolsItem__tags"]}>
            <span>{itemData.protocol}</span>
            <span>{itemData.percentage}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const SearchModal = () => {
  const [activeTab, setActiveTab] = useState<"all" | "tokens" | "pools">("all");

  return (
    <div className={styles["search"]}>
      <div className={styles["search__head"]}>
        <div className={styles["search__top"]}>
          <div className={styles["input"]}>
            <button type="button">{plusIcon}</button>
            <input type="search" placeholder="Search for coins and pools" />
            <span>{searchIcon}</span>
          </div>
          <div className={styles["search__networks"]}>
            <div className={styles["search__networks-inner"]}>
              <Networks />
            </div>
          </div>
        </div>
        <div className={styles["search__tabs"]}>
          <button
            type="button"
            className={activeTab === "all" ? styles["active"] : ""}
            onClick={() => setActiveTab("all")}
          >
            All
          </button>
          <button
            type="button"
            className={activeTab === "tokens" ? styles["active"] : ""}
            onClick={() => setActiveTab("tokens")}
          >
            Tokens
          </button>
          <button
            type="button"
            className={activeTab === "pools" ? styles["active"] : ""}
            onClick={() => setActiveTab("pools")}
          >
            Polls
          </button>
        </div>
      </div>

      <div className={styles["search__body"]}>
        {activeTab === "all" || activeTab === "pools" ? (
          <FadeIn className={styles["searchContent"]}>
            <button type="button" className={styles["searchContent__more"]}>
              Explore more pools {arrowBig}
            </button>
            <div className={styles["searchContent__col"]}>
              {searchPoolsList.map((item, index) => (
                <PoolsItem itemData={item} key={index} />
              ))}
            </div>
          </FadeIn>
        ) : null}

        {activeTab === "all" || activeTab === "tokens" ? (
          <FadeIn className={styles["searchContent"]}>
            <button type="button" className={styles["searchContent__more"]}>
              Explore more tokens {arrowBig}
            </button>
            <div className={styles["searchContent__col"]}>
              {searchTokensList.map((item, index) => (
                <PoolsItem itemData={item} key={index} />
              ))}
            </div>
          </FadeIn>
        ) : null}
      </div>
    </div>
  );
};

export { SearchModal };
