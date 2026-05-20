import type { ReactNode } from "react";

export interface IWhoItem {
  id: string;
  title: string;
  text: string;
}
export interface ISocialItem {
  id: string;
  text: string;
  username: string;
  icon?: ReactNode;
  link?: string;
}
export interface ICallItem {
  id: string;
  title: string;
  text: string;
  icon: string;
}
export interface IFaqItem {
  id: string;
  question: string;
  answer: string;
}
export interface IStepItem {
  id: string;
  title: string;
}
// new
export interface IInfoItem {
  id: string;
  title: string;
  text: string;
  number: string;
  chart: string;
  icon?: ReactNode;
}
export interface IPoolsItem {
  id: string;
  fromTokenIcon: string;
  toTokenIcon: string;
  fromToken: string;
  toToken: string;
  protocol: string;
  percentage?: number;
  apr?: number;
  deposit?: ReactNode;
  blue?: boolean;
}
export interface ITokenItem {
  id: string;
  title: string;
  icon: string;
  token: string;
  blockChain?: string;
  address?: string;
  balance?: number;
}
export interface IRegionItem {
  id: string;
  title: string;
  icon: string;
}
export interface IConnectProps {
  connected: boolean;
  setConnected: (value: boolean) => void;
}
