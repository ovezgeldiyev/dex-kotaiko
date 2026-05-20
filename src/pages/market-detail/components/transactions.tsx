import React from "react";
import styles from "../market-detail.module.scss";
import { arrowBottom } from "@/constants/SVG";
import { transactionsDetailsList } from "@/constants/modul";
import classNames from "classnames";

interface Transaction {
  id: string;
  time: string;
  type: string;
  toToken: string;
  toTokenIcon?: string;
  wallet: string;
  eth?: number;
  usd?: number;
}
interface ItemProp {
  itemData: Transaction;
}

const Item: React.FC<ItemProp> = ({ itemData }) => {
  return (
    <tr>
      <td>{itemData.time}</td>
      <td>{itemData.type}</td>
      <td> {itemData.eth}</td>
      <td>
        <div className={styles["table__for"]}>
          <span>
            <img src={itemData.toTokenIcon} alt="token" />
          </span>
          <p>{itemData.toToken}</p>
        </div>
      </td>
      <td> ${itemData.usd}</td>
      <td> {itemData.wallet}</td>
    </tr>
  );
};

const Transactions: React.FC = () => {
  return (
    <table className={classNames(styles["table"], styles["sm"])}>
      <thead>
        <tr>
          <th>Time</th>
          <th>
            <div className={styles["table__types"]}> Type {arrowBottom} </div>
          </th>
          <th>$ETH</th>
          <th>For</th>
          <th>USD</th>
          <th>Wallet</th>
        </tr>
      </thead>
      <tbody>
        {transactionsDetailsList.map((item, index) => (
          <Item key={index} itemData={item} />
        ))}
      </tbody>
    </table>
  );
};

export default Transactions;
