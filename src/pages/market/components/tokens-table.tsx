import React from "react";
import styles from "../market.module.scss";
import { arrowBottom, triangleTop } from "@/constants/SVG";
import classNames from "classnames";
import { tokensList } from "@/constants/modul";
import { useNavigate } from "react-router-dom";

interface TokenData {
  id: string;
  name: string;
  symbol: string;
  token: string;
  network?: string;
  price: string;
  hourly: string;
  daily: string;
  minus?: boolean;
  fdv: string;
  volume: string;
  chart: string;
}

const TokensTable: React.FC = () => {
  return (
    <table className={styles["table"]}>
      <thead>
        <tr>
          <th>#</th>
          <th>Token name</th>
          <th>Price</th>
          <th>1H</th>
          <th>1D</th>
          <th>FDV</th>
          <th>
            <div className={styles["table__volume"]}>
              Volume
              {arrowBottom}
            </div>
          </th>
          <th>1D chart</th>
        </tr>
      </thead>
      <tbody>
        {tokensList.map((item, index) => (
          <TableItem key={index} itemData={item} />
        ))}
      </tbody>
    </table>
  );
};

interface TableItemProps {
  itemData: TokenData;
}

const TableItem: React.FC<TableItemProps> = ({ itemData }) => {
  const navigate = useNavigate();
  return (
    <tr onClick={() => navigate("/market/1")}>
      <td>{String(itemData.id).padStart(2, "0")}</td>
      <td>
        <div className={styles["tableProfile"]}>
          <div className={styles["tableProfile__icon"]}>
            <img src={itemData.token} alt="token" />
            {itemData.network && (
              <div className={styles["tableProfile__network"]}>
                <img src={itemData.network} alt="network" />
              </div>
            )}
          </div>
          <div className={styles["tableProfile__name"]}>
            <h6>{itemData.name}</h6>
            <p>{itemData.symbol}</p>
          </div>
        </div>
      </td>
      <td>{itemData.price}</td>
      <td>
        <div
          className={classNames(
            styles["table__info"],
            itemData.minus && styles["minus"]
          )}
        >
          {triangleTop}
          {itemData.hourly}
        </div>
      </td>
      <td>
        <div
          className={classNames(
            styles["table__info"],
            itemData.minus && styles["minus"]
          )}
        >
          {triangleTop}
          {itemData.daily}
        </div>
      </td>
      <td>{itemData.fdv}</td>
      <td>{itemData.volume}</td>
      <td>
        <div className={styles["table__chart"]}>
          <img src={itemData.chart} alt="chart" />
        </div>
      </td>
    </tr>
  );
};

export default TokensTable;
