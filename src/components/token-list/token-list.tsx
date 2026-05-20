import { chartIcon, closeIcon, searchSolid, starIcon } from "@/constants/SVG";
import styles from "./token-list.module.scss";
import { Networks } from "../networks";
import { useState } from "react";
import { tokenList } from "@/constants/modul";
import classNames from "classnames";
import type { ITokenItem } from "@/constants/interface";
import { useTranslation } from "react-i18next";

interface TokenListProps {
  onTokenSelect: (token: ITokenItem) => void;
  selectedToken: ITokenItem | null;
}

const FavoriteItem = ({
  itemData,
  onRemove,
}: {
  itemData: ITokenItem;
  onRemove: (item: ITokenItem) => void;
}) => {
  return (
    <div className={styles["favorite__item"]}>
      <div className={styles["favorite__item-icon"]}>
        <img src={itemData.icon} alt="" />
      </div>
      <div className={styles["favorite__item-token"]}>{itemData.token}</div>
      <div
        className={styles["favorite__item-delete"]}
        onClick={() => onRemove(itemData)}
      >
        {closeIcon}
      </div>
    </div>
  );
};

const TokenItem = ({
  itemData,
  isFavorite,
  onToggleFavorite,
  isSelected,
  onSelect,
}: {
  itemData: ITokenItem;
  isFavorite: boolean;
  onToggleFavorite: (item: ITokenItem) => void;
  isSelected: boolean;
  onSelect: (item: ITokenItem) => void;
}) => {
  const handleItemClick = (e: React.MouseEvent) => {
    if ((e.target as Element).closest(`.${styles["item__favorite"]}`)) {
      return;
    }
    onSelect(itemData);
  };

  return (
    <div
      className={classNames(styles["item"], {
        [styles.selected]: isSelected,
      })}
      onClick={handleItemClick}
    >
      <div className={styles["item__inner"]}>
        <div className={styles["item__icon"]}>
          <img src={itemData.icon} alt="icon" />
          {itemData.blockChain && (
            <img
              className={styles["chain"]}
              src={itemData.blockChain}
              alt="block chain"
            />
          )}
        </div>
        <div className={styles["item__content"]}>
          <div className={styles["item__content-token"]}>{itemData.title}</div>
          <div className={styles["item__content-info"]}>
            {itemData.token}
            {itemData.address && <small>{itemData.address}</small>}
          </div>
        </div>
      </div>

      <button
        className={classNames(styles["item__favorite"], {
          [styles.active]: isFavorite,
        })}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(itemData);
        }}
      >
        {starIcon}
      </button>
    </div>
  );
};

const TokenList = ({ onTokenSelect, selectedToken }: TokenListProps) => {
  const [favorites, setFavorites] = useState<ITokenItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [tokens] = useState<ITokenItem[]>(tokenList);

  const addToFavorites = (item: ITokenItem) => {
    if (!favorites.some((fav) => fav.id === item.id)) {
      setFavorites([...favorites, item]);
    }
  };

  const removeFromFavorites = (item: ITokenItem) => {
    setFavorites(favorites.filter((fav) => fav.id !== item.id));
  };

  const toggleFavorite = (item: ITokenItem) => {
    if (favorites.some((fav) => fav.id === item.id)) {
      removeFromFavorites(item);
    } else {
      addToFavorites(item);
    }
  };

  const filteredTokens = tokens.filter(
    (token) =>
      token.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.token.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const { t } = useTranslation();
  return (
    <div className={styles["list"]}>
      <div className={styles["search"]}>
        <div className={styles["search__input"]}>
          <span>{searchSolid}</span>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            type="text"
            placeholder={t("swap.search_placeholder")}
          />
        </div>
        <div className={styles["search__networks"]}>
          <Networks />
        </div>
      </div>

      {favorites.length > 0 && (
        <div className={styles["favorite-section"]}>
          <div className={styles["favorite"]}>
            {favorites.map((item) => (
              <FavoriteItem
                key={item.id}
                itemData={item}
                onRemove={removeFromFavorites}
              />
            ))}
          </div>
        </div>
      )}

      <div className={styles["list__title"]}>
        {chartIcon} {t("swap.tokens_24h")}
      </div>

      <div className={styles["tokens-list"]}>
        {filteredTokens.map((item) => (
          <TokenItem
            key={item.id}
            itemData={item}
            isFavorite={favorites.some((fav) => fav.id === item.id)}
            onToggleFavorite={toggleFavorite}
            isSelected={selectedToken?.id === item.id}
            onSelect={onTokenSelect}
          />
        ))}
      </div>
    </div>
  );
};

export { TokenList };
