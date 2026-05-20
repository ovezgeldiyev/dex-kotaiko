import React from "react";
import styles from "../market.module.scss";
import { upDownIcon } from "@/constants/SVG";
import { transactionsList } from "@/constants/modul";
import classNames from "classnames";

interface Transaction {
  id: string;
  time: string;
  fromToken: string;
  toToken: string;
  fromTokenIcon?: string;
  toTokenIcon?: string;
  amountFrom: string;
  amountTo: string;
  wallet: string;
  usd?: string;
}

const TransactionsTable: React.FC = () => {
  return (
    <table className={classNames(styles["table"], styles["last"])}>
      <thead>
        <tr>
          <th>#</th>
          <th>Time</th>
          <th>
            <div className={styles["table__tvl"]}>{upDownIcon} Type</div>
          </th>
          <th>USD</th>
          <th>Token Amount</th>
          <th>Token Amount</th>
          <th>Wallet</th>
        </tr>
      </thead>
      <tbody>
        {transactionsList.map((item, index) => (
          <TableItem key={index} itemData={item} />
        ))}
      </tbody>
    </table>
  );
};

interface TableItemProps {
  itemData: Transaction;
}

const TableItem: React.FC<TableItemProps> = ({ itemData }) => {
  return (
    <tr>
      <td>{String(itemData.id).padStart(2, "0")}</td>
      <td>{itemData.time}</td>
      <td>
        <div className={styles["table__type"]}>
          <p>
            Swap <b>{itemData.fromToken}</b>
          </p>
          <span>
            <img src={itemData.fromTokenIcon} alt={itemData.fromToken} />
          </span>
          <p>
            for <b>{itemData.toToken}</b>
          </p>
          <span className={styles["big"]}>
            <img src={itemData.toTokenIcon} alt={itemData.toToken} />
          </span>
        </div>
      </td>
      <td>{itemData.usd || "-"}</td>
      <td>
        <div className={styles["table__amount"]}>
          <p>
            {itemData.amountFrom} {itemData.fromToken}
          </p>
          <span>
            <img src={itemData.fromTokenIcon} alt={itemData.fromToken} />
          </span>
        </div>
      </td>
      <td>
        <div className={styles["table__amount"]}>
          <p>
            {itemData.amountTo} {itemData.toToken}
          </p>
          <span className={styles["big"]}>
            <img src={itemData.toTokenIcon} alt={itemData.toToken} />
          </span>
        </div>
      </td>
      <td>{itemData.wallet}</td>
    </tr>
  );
};

export default TransactionsTable;
