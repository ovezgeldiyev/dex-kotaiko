import {
  chainIcon,
  discordIcon,
  infoIcon1,
  infoIcon2,
  infoIcon3,
  infoIcon4,
  listBig,
  telegramIcon,
  xIcon,
  youtubeIcon,
} from "./SVG";
import infoChart1 from "@/assets/images/market/info/1.svg";
import infoChart2 from "@/assets/images/market/info/2.svg";
import infoChart3 from "@/assets/images/market/info/3.svg";
import infoChart4 from "@/assets/images/market/info/4.svg";
import callIcon1 from "@/assets/images/call/1.svg";
import callIcon2 from "@/assets/images/call/2.svg";
import callIcon3 from "@/assets/images/call/3.svg";
import ethNet from "@/assets/images/networks/eth.svg";
import uniNet from "@/assets/images/networks/chain.svg";
import baseNet from "@/assets/images/networks/base.svg";
import bnbNet from "@/assets/images/networks/bnb.svg";
import arbNet from "@/assets/images/networks/arb.svg";
import avalanche from "@/assets/images/networks/avalanche.svg";
import ethToken from "@/assets/images/tokens/eth.svg";
import ethMToken from "@/assets/images/tokens/ethM.svg";
import usdtToken from "@/assets/images/tokens/usdt.svg";
import uEthToken from "@/assets/images/tokens/ueth.svg";
import usdcToken from "@/assets/images/tokens/usdc.svg";
import wbtcToken from "@/assets/images/tokens/wbtc.svg";
import chart1 from "@/assets/images/market/charts/1.svg";
import chart2 from "@/assets/images/market/charts/2.svg";
import ethB from "@/assets/images/tokens/ethB.svg";
import uniswap from "@/assets/images/market/uniswap.svg";
import solana from "@/assets/images/market/solana.svg";

import hex from "@/assets/images/market/hex.svg";
import polygon from "@/assets/images/tokens/polygon.svg";

import benefitsToken1 from "@/assets/images/benefits/slider/1.svg";
import benefitsToken2 from "@/assets/images/benefits/slider/2.svg";
import benefitsToken3 from "@/assets/images/benefits/slider/3.svg";
import benefitsToken4 from "@/assets/images/benefits/slider/4.svg";
import benefitsToken5 from "@/assets/images/benefits/slider/5.svg";

import metamask from "@/assets/images/connect/metamask.svg";
import walletC from "@/assets/images/connect/walletcoonect.svg";
import coinbase from "@/assets/images/connect/coinbase.svg";
import binance from "@/assets/images/connect/binance.svg";

import usFlag from "@/assets/images/regions/us.svg";
import auFlag from "@/assets/images/regions/au.svg";
import siFlag from "@/assets/images/regions/si.svg";
import brFlag from "@/assets/images/regions/br.svg";
import denFlag from "@/assets/images/regions/den.svg";
import argFlag from "@/assets/images/regions/arg.svg";
import isFlag from "@/assets/images/regions/is.svg";

import type { TFunction } from "i18next";

export const getWhoList = (t: TFunction<"translation", undefined>) => [
  {
    id: "1",
    title: t("landing.who.items.advanced_trading.title"),
    text: t("landing.who.items.advanced_trading.text"),
  },
  {
    id: "2",
    title: t("landing.who.items.p2p_deals.title"),
    text: t("landing.who.items.p2p_deals.text"),
  },
  {
    id: "3",
    title: t("landing.who.items.ecosystem_liquidity.title"),
    text: t("landing.who.items.ecosystem_liquidity.text"),
  },
];
export const getCallList = (t: TFunction<"translation", undefined>) => [
  {
    id: "1",
    title: t("landing.call.wallet.title"),
    text: t("landing.call.wallet.text"),
    icon: callIcon1,
  },
  {
    id: "2",
    title: t("landing.call.payments.title"),
    text: t("landing.call.payments.text"),
    icon: callIcon2,
  },
  {
    id: "3",
    title: t("landing.call.marketplace.title"),
    text: t("landing.call.marketplace.text"),
    icon: callIcon3,
  },
];
export const socialList = [
  {
    id: "1",
    text: "A marketplace with direct chat, crypto payments and decentralized access? This is what Web3 should be.",
    username: "@cryptopunkBR",
    icon: xIcon,
    link: "google.com",
  },
  {
    id: "2",
    text: "If these guys actually deliver everything in the litepaper... it's going to be a game changer.",
    username: "Anonymous",
    icon: telegramIcon,
    link: "google.com",
  },
  {
    id: "3",
    text: "inally a Brazilian project with a real ecosystem vision. This is something I want to follow.",
    username: "@web3lady.eth",
    icon: chainIcon,
    link: "google.com",
  },
  {
    id: "4",
    text: "If I can list and sell accepting only KOTAI, I'm in to be a validator. I want to see this token circulating in practice.",
    username: "comment on YouTube video",
    icon: youtubeIcon,
    link: "google.com",
  },
  {
    id: "5",
    text: "Even without purchases yet, just being able to promote my services here and connect via wallet is already revolutionary.",
    username: "@nftfreela",
    icon: discordIcon,
    link: "google.com",
  },
  {
    id: "6",
    text: "Finally a Web3 project that delivers something usable from day 1.",
    username: " Lucas M., dev",
  },
];

export const faqList = [
  {
    id: "1",
    question: "What can I do now?",
    answer:
      "Tokens will be allocated equally (or according to criteria you define) to approved validators. KTI market value may vary; the reward does not constitute a promise of financial return.",
  },
  {
    id: "2",
    question: "Do I need to understand crypto?",
    answer:
      "Tokens will be allocated equally (or according to criteria you define) to approved validators. KTI market value may vary; the reward does not constitute a promise of financial return.",
  },
  {
    id: "3",
    question: "How much does it cost to list?",
    answer:
      "Tokens will be allocated equally (or according to criteria you define) to approved validators. KTI market value may vary; the reward does not constitute a promise of financial return.",
  },
  {
    id: "4",
    question: "What can I do now?",
    answer:
      "Tokens will be allocated equally (or according to criteria you define) to approved validators. KTI market value may vary; the reward does not constitute a promise of financial return.",
  },
];
export const stepList = [
  {
    id: "1",
    title: "Create your account in seconds.",
  },
  {
    id: "2",
    title: "Create your account in seconds.",
  },
  {
    id: "3",
    title: "Create your account in seconds.",
  },
  {
    id: "4",
    title: "Create your account in seconds.",
  },
  {
    id: "5",
    title: "Create your account in seconds.",
  },
];
// new
export const marketInfoList = [
  {
    id: "1",
    number: "$3.04B",
    title: "1D Volume",
    text: "9.65% last week",
    chart: infoChart1,
    icon: infoIcon1,
  },
  {
    id: "2",
    number: "$4.01B",
    title: "Total Uniswap TVL",
    text: "6.07% last week",
    chart: infoChart2,
    icon: infoIcon2,
  },
  {
    id: "3",
    number: "$4.01B",
    title: "v2 TVL",
    text: "7.54% last week",
    chart: infoChart3,
    icon: infoIcon3,
  },
  {
    id: "4",
    number: "$4.04B",
    title: "TVL",
    text: "6.98% last week",
    chart: infoChart3,
    icon: infoIcon4,
  },
  {
    id: "5",
    number: "$4.01B",
    title: "v4 TVL",
    text: "0.94% last week",
    chart: infoChart4,
    icon: infoIcon1,
  },
];

// token list
export const addressList = [
  {
    id: "1",
    title: "ETH",
    icon: ethNet,
    address: "0x1235...67891",
  },
  {
    id: "2",
    title: "Unichain",
    icon: uniNet,
    address: "0x1425...67812",
  },
  {
    id: "3",
    title: "Base",
    icon: baseNet,
    address: "0x1555...64312",
  },
  {
    id: "4",
    title: "Arbitrum",
    address: "0x16545...12412",
    icon: arbNet,
  },
];
export const networkList = [
  {
    id: "1",
    title: "ETH",
    icon: ethNet,
  },
  {
    id: "2",
    title: "Unichain",
    icon: uniNet,
  },
  {
    id: "3",
    title: "Base",
    icon: baseNet,
  },
  {
    id: "4",
    title: "Arbitrum",
    icon: arbNet,
  },
];
export const tokenList = [
  {
    id: "1",
    token: "ETH",
    title: "Ethereum",
    icon: ethToken,
    balance: 1.92341,
  },
  {
    id: "2",
    token: "USDT",
    title: "Tether",
    address: "0xdACI...1ec7",
    icon: usdtToken,
    balance: 140,
  },
  {
    id: "3",
    token: "USDC",
    title: "USDC",
    address: "0xA0b8...eB48",
    balance: 140,
    icon: usdcToken,
  },
  {
    id: "4",
    token: "USDC",
    title: "USDC",
    blockChain: uniNet,
    address: "0xA0b8...eB48",
    icon: usdcToken,
  },
  {
    id: "5",
    token: "USDT",
    title: "Binance Bridged USDT (BNB Smart Chain)",
    address: "0xdACI...1ec7",
    blockChain: bnbNet,
    balance: 140,
    icon: usdtToken,
  },
  {
    id: "6",
    token: "UETH",
    title: "Unichain ETH",
    balance: 0,
    blockChain: uniNet,
    icon: uEthToken,
  },
];
export const regionList = [
  {
    id: "1",
    title: "Aland Islands",
    icon: isFlag,
  },
  {
    id: "2",
    title: "United States",
    icon: usFlag,
  },
  {
    id: "3",
    title: "Australia",
    icon: auFlag,
  },
  {
    id: "4",
    title: "Solomon Islands",
    icon: siFlag,
  },
  {
    id: "5",
    title: "Brazil",
    icon: brFlag,
  },
  {
    id: "6",
    title: "Denmark",
    icon: denFlag,
  },
  {
    id: "7",
    title: "Argentina",
    icon: argFlag,
  },
  {
    id: "8",
    title: "Brazil",
    icon: brFlag,
  },
  {
    id: "9",
    title: "Denmark",
    icon: denFlag,
  },
  {
    id: "10",
    title: "Argentina",
    icon: argFlag,
  },
];
export const tokensList = [
  {
    id: "1",
    name: "Tether Usd",
    symbol: "USDT",
    token: usdtToken,
    price: "$1.00",
    hourly: "$1.00",
    daily: "0.00%",
    minus: false,
    fdv: "$164.1B",
    volume: "$994.6M",
    chart: chart1,
  },
  {
    id: "2",
    name: "USD COin",
    symbol: "USDC",
    token: usdcToken,
    price: "$1.00",
    hourly: "$1.00",
    daily: "0.00%",
    minus: false,
    fdv: "$164.1B",
    volume: "$994.6M",
    chart: chart1,
  },
  {
    id: "3",
    name: "Base ETH",
    symbol: "ETH",
    token: ethB,
    network: baseNet,
    price: "$1.00",
    hourly: "$1.00",
    daily: "0.00%",
    minus: true,
    fdv: "$164.1B",
    volume: "$994.6M",
    chart: chart2,
  },
  {
    id: "4",
    name: "Bitcoin BTC",
    symbol: "BNB",
    token: bnbNet,
    network: baseNet,
    price: "$1.00",
    hourly: "$1.00",
    daily: "0.00%",
    minus: true,
    fdv: "$164.1B",
    volume: "$994.6M",
    chart: chart1,
  },
  {
    id: "5",
    name: "USD COin",
    symbol: "USDC",
    token: usdcToken,
    price: "$1.00",
    hourly: "$1.00",
    daily: "0.00%",
    minus: false,
    fdv: "$164.1B",
    volume: "$994.6M",
    chart: chart1,
  },
  {
    id: "6",
    name: "USD COin",
    symbol: "USDC",
    token: usdcToken,
    price: "$1.00",
    hourly: "$1.00",
    daily: "0.00%",
    minus: false,
    fdv: "$164.1B",
    volume: "$994.6M",
    chart: chart1,
  },
  {
    id: "7",
    name: "USD COin",
    symbol: "USDC",
    token: usdcToken,
    price: "$1.00",
    hourly: "$1.00",
    daily: "0.00%",
    minus: false,
    fdv: "$164.1B",
    volume: "$994.6M",
    chart: chart1,
  },
];
export const poolsList = [
  {
    id: "1",
    name: "wstETH/ETH",
    token1: wbtcToken,
    token2: ethMToken,
    protocol: "V2",
    feetier: "0.3%",
    tvl: "$269.1M",
    poolApr: "0.00%",
    volume1d: "$7.5k",
    volume30d: "$439.4k",
    volTvlRatio: "<0.01",
  },
  {
    id: "2",
    name: "USD COin",
    symbol: "USDC",
    token1: usdcToken,
    token2: ethMToken,
    protocol: "V2",
    feetier: "0.3%",
    tvl: "$269.1M",
    poolApr: "0.00%",
    volume1d: "$7.5k",
    volume30d: "$439.4k",
    volTvlRatio: "<0.01",
  },
  {
    id: "3",
    name: "Base ETH",
    symbol: "ETH",
    token1: ethMToken,
    token2: usdcToken,
    protocol: "V2",
    feetier: "0.3%",
    tvl: "$269.1M",
    poolApr: "0.00%",
    volume1d: "$7.5k",
    volume30d: "$439.4k",
    volTvlRatio: "<0.01",
    network: avalanche,
  },
  {
    id: "4",
    name: "Bitcoin BTC",
    symbol: "BNB",
    token1: usdcToken,
    token2: ethMToken,
    protocol: "V2",
    feetier: "0.3%",
    tvl: "$269.1M",
    poolApr: "0.00%",
    rewardApr: "10.48%",
    rewardIcon: uniswap,
    volume1d: "$7.5k",
    volume30d: "$439.4k",
    volTvlRatio: "<0.01",
  },
  {
    id: "5",
    name: "USD Coin",
    symbol: "USDC",
    token1: ethMToken,
    token2: usdtToken,
    protocol: "V2",
    feetier: "0.3%",
    tvl: "$269.1M",
    poolApr: "0.00%",
    volume1d: "-",
    volume30d: "$439.4k",
    volTvlRatio: "<0.01",
  },
  {
    id: "6",
    name: "Tether Usd",
    symbol: "USDT",
    token1: ethMToken,
    token2: usdcToken,
    protocol: "V2",
    feetier: "0.3%",
    tvl: "$269.1M",
    poolApr: "0.00%",
    volume1d: "-",
    volume30d: "$439.4k",
    volTvlRatio: "<0.01",
    network: avalanche,
  },
  {
    id: "7",
    name: "Zora",
    symbol: "ZORA",
    token1: ethMToken,
    token2: usdcToken,
    protocol: "V2",
    feetier: "0.3%",
    tvl: "$269.1M",
    poolApr: "0.00%",
    volume1d: "-",
    volume30d: "$439.4k",
    volTvlRatio: "<0.01",
    network: avalanche,
  },
];
export const transactionsList = [
  {
    id: "1",
    time: "16s",
    fromToken: "ETH",
    toToken: "Hex",
    fromTokenIcon: ethMToken,
    toTokenIcon: hex,
    usd: "$42.73",
    amountFrom: "<0.01",
    amountTo: "<0.01",
    wallet: "0xE258..A0Cd",
  },
  {
    id: "2",
    time: "16s",
    fromToken: "ETH",
    toToken: "Hex",
    fromTokenIcon: ethMToken,
    toTokenIcon: hex,
    usd: "$42.73",
    amountFrom: "<0.01",
    amountTo: "<0.01",
    wallet: "0xE258..A0Cd",
  },
  {
    id: "3",
    time: "16s",
    fromToken: "ETH",
    toToken: "Hex",
    fromTokenIcon: ethMToken,
    toTokenIcon: hex,
    usd: "$42.73",
    amountFrom: "<0.01",
    amountTo: "<0.01",
    wallet: "0xE258..A0Cd",
  },
  {
    id: "4",
    time: "16s",
    fromToken: "ETH",
    toToken: "Hex",
    fromTokenIcon: ethMToken,
    toTokenIcon: hex,
    usd: "$42.73",
    amountFrom: "<0.01",
    amountTo: "<0.01",
    wallet: "0xE258..A0Cd",
  },
  {
    id: "5",
    time: "16s",
    fromToken: "ETH",
    toToken: "Hex",
    fromTokenIcon: ethMToken,
    toTokenIcon: hex,
    usd: "$42.73",
    amountFrom: "<0.01",
    amountTo: "<0.01",
    wallet: "0xE258..A0Cd",
  },
  {
    id: "6",
    time: "16s",
    fromToken: "ETH",
    toToken: "Hex",
    fromTokenIcon: ethMToken,
    toTokenIcon: hex,
    usd: "$42.73",
    amountFrom: "<0.01",
    amountTo: "<0.01",
    wallet: "0xE258..A0Cd",
  },
  {
    id: "7",
    time: "16s",
    fromToken: "ETH",
    toToken: "Hex",
    fromTokenIcon: ethMToken,
    toTokenIcon: hex,
    usd: "$42.73",
    amountFrom: "<0.01",
    amountTo: "<0.01",
    wallet: "0xE258..A0Cd",
  },
];
export const transactionsDetailsList = [
  {
    id: "1",
    time: "54s",
    type: "Buy",
    eth: 0.081,
    toToken: "SOL",
    toTokenIcon: solana,
    usd: 326.67,
    wallet: "0X0045...f8B3",
  },
  {
    id: "2",
    time: "54s",
    type: "Buy",
    eth: 0.081,
    toToken: "SOL",
    toTokenIcon: solana,
    usd: 326.67,
    wallet: "0X0045...f8B3",
  },
  {
    id: "3",
    time: "54s",
    type: "Buy",
    eth: 0.081,
    toToken: "SOL",
    toTokenIcon: solana,
    usd: 326.67,
    wallet: "0X0045...f8B3",
  },
  {
    id: "4",
    time: "54s",
    type: "Buy",
    eth: 0.081,
    toToken: "SOL",
    toTokenIcon: solana,
    usd: 326.67,
    wallet: "0X0045...f8B3",
  },
  {
    id: "5",
    time: "54s",
    type: "Buy",
    eth: 0.081,
    toToken: "SOL",
    toTokenIcon: solana,
    usd: 326.67,
    wallet: "0X0045...f8B3",
  },
  {
    id: "6",
    time: "54s",
    type: "Buy",
    eth: 0.081,
    toToken: "SOL",
    toTokenIcon: solana,
    usd: 326.67,
    wallet: "0X0045...f8B3",
  },
];
export const poolsDetailsList = [
  {
    id: "1",
    time: "40s",
    type: "Buy",
    eth: 0.12,
    toToken: "SOL",
    toTokenIcon: solana,
    usd: 326.67,
    wallet: "0X0045...f8B3",
  },
  {
    id: "2",
    time: "40s",
    type: "Buy",
    eth: 0.12,
    toToken: "SOL",
    toTokenIcon: solana,
    usd: 326.67,
    wallet: "0X0045...f8B3",
  },
  {
    id: "3",
    time: "40s",
    type: "Buy",
    eth: 0.12,
    toToken: "SOL",
    toTokenIcon: solana,
    usd: 326.67,
    wallet: "0X0045...f8B3",
  },
  {
    id: "4",
    time: "40s",
    type: "Buy",
    eth: 0.12,
    toToken: "SOL",
    toTokenIcon: solana,
    usd: 326.67,
    wallet: "0X0045...f8B3",
  },
  {
    id: "5",
    time: "40s",
    type: "Buy",
    eth: 0.12,
    toToken: "SOL",
    toTokenIcon: solana,
    usd: 326.67,
    wallet: "0X0045...f8B3",
  },
  {
    id: "6",
    time: "40s",
    type: "Buy",
    eth: 0.12,
    toToken: "SOL",
    toTokenIcon: solana,
    usd: 326.67,
    wallet: "0X0045...f8B3",
  },
];
export const volumeList = [
  {
    id: "1",
    value: "1D Volume",
  },
  {
    id: "2",
    value: "1H Volume",
  },
  {
    id: "3",
    value: "1M Volume",
  },
];
export const rewardPools = [
  {
    id: "1",
    fromTokenIcon: ethMToken,
    toTokenIcon: wbtcToken,
    fromToken: "ETH",
    toToken: "WBTC",
    protocol: "v4",
    percentage: 0.0569,
    apr: 6.71,
    deposit: "+11.81%",
  },
  {
    id: "2",
    fromTokenIcon: wbtcToken,
    toTokenIcon: usdtToken,
    fromToken: "WBTC",
    toToken: "USDT",
    protocol: "v4",
    percentage: 0.05,
    apr: 27.72,
    deposit: "+9.87%",
  },
  {
    id: "3",
    fromTokenIcon: ethMToken,
    toTokenIcon: usdtToken,
    fromToken: "ETH",
    toToken: "USDT",
    protocol: "v4",
    percentage: 0.05,
    apr: 36.74,
    deposit: "+7.71%",
  },
  {
    id: "4",
    fromTokenIcon: wbtcToken,
    toTokenIcon: usdtToken,
    fromToken: "WBTC",
    toToken: "USDT",
    protocol: "v4",
    percentage: 0.05,
    apr: 27.72,
    deposit: "+9.87%",
  },
  {
    id: "5",
    fromTokenIcon: wbtcToken,
    toTokenIcon: usdtToken,
    fromToken: "WBTC",
    toToken: "USDT",
    protocol: "v4",
    percentage: 0.05,
    apr: 27.72,
    deposit: "+9.87%",
  },
  {
    id: "6",
    fromTokenIcon: ethMToken,
    toTokenIcon: wbtcToken,
    fromToken: "ETH",
    toToken: "WBTC",
    protocol: "v4",
    percentage: 0.0569,
    apr: 6.71,
    deposit: "+11.81%",
  },
];
export const rewardPools2 = [
  {
    id: "1",
    fromTokenIcon: ethMToken,
    toTokenIcon: wbtcToken,
    fromToken: "ETH",
    toToken: "WBTC",
    protocol: "v4",
    percentage: 0.0569,
    apr: 6.71,
    deposit: "+11.81%",
    blue: true,
  },
  {
    id: "2",
    fromTokenIcon: wbtcToken,
    toTokenIcon: usdtToken,
    fromToken: "WBTC",
    toToken: "USDT",
    protocol: "v4",
    percentage: 0.05,
    apr: 27.72,
    deposit: "+9.87%",
    blue: true,
  },
  {
    id: "3",
    fromTokenIcon: ethMToken,
    toTokenIcon: usdtToken,
    fromToken: "ETH",
    toToken: "USDT",
    protocol: "v4",
    percentage: 0.05,
    apr: 36.74,
    deposit: "+7.71%",
    blue: true,
  },
];
export const topPools = [
  {
    id: "1",
    fromTokenIcon: ethMToken,
    toTokenIcon: wbtcToken,
    fromToken: "ETH",
    toToken: "WBTC",
    protocol: "v4",
    percentage: 0.0569,
    apr: 6.71,
    deposit: "+11.81%",
    blue: true,
  },
  {
    id: "2",
    fromTokenIcon: wbtcToken,
    toTokenIcon: usdtToken,
    fromToken: "WBTC",
    toToken: "USDT",
    protocol: "v4",
    percentage: 0.05,
    apr: 27.72,
    deposit: "+9.87%",
    blue: true,
  },
  {
    id: "3",
    fromTokenIcon: ethMToken,
    toTokenIcon: usdtToken,
    fromToken: "ETH",
    toToken: "USDT",
    protocol: "v4",
    percentage: 0.05,
    apr: 36.74,
    deposit: "+7.71%",
    blue: true,
  },
  {
    id: "4",
    fromTokenIcon: wbtcToken,
    toTokenIcon: usdtToken,
    fromToken: "WBTC",
    toToken: "USDT",
    protocol: "v4",
    percentage: 0.05,
    apr: 27.72,
    deposit: "+9.87%",
    blue: true,
  },
];
export const tokenSlider = [
  {
    id: "1",
    image: benefitsToken1,
  },
  {
    id: "2",
    image: benefitsToken2,
  },
  {
    id: "3",
    image: benefitsToken3,
  },
  {
    id: "4",
    image: benefitsToken4,
  },
  {
    id: "5",
    image: benefitsToken5,
  },
  {
    id: "1",
    image: benefitsToken1,
  },
  {
    id: "2",
    image: benefitsToken2,
  },
  {
    id: "3",
    image: benefitsToken3,
  },
  {
    id: "4",
    image: benefitsToken4,
  },
  {
    id: "5",
    image: benefitsToken5,
  },
];
export const positionList = [
  {
    id: "1",
    value: "v4 position",
  },
  {
    id: "2",
    value: "v2 position",
  },
  {
    id: "3",
    value: "v6 position",
  },
];
export const pairTokens = [
  {
    id: "1",
    value: "ETH",
    icon: ethB,
  },
  {
    id: "2",
    value: "USDC",
    icon: usdcToken,
  },
  {
    id: "3",
    value: "BNB",
    icon: bnbNet,
  },
];
export const pairTokens2 = [
  {
    id: "1",

    value: "USDC",
    icon: usdcToken,
  },
  {
    id: "2",
    value: "ETH",
    icon: ethB,
  },
  {
    id: "3",
    value: "BNB",
    icon: bnbNet,
  },
];
export const statusList = [
  {
    id: "1",
    value: "Status",
  },
  {
    id: "2",
    value: "lorem",
  },
  {
    id: "3",
    value: "lorem2",
  },
];
export const protocolList = [
  {
    id: "1",
    value: "Protocol",
  },
  {
    id: "2",
    value: "lorem",
  },
  {
    id: "3",
    value: "lorem2",
  },
];
export const walletList = [
  {
    id: "1",
    name: "MetaMask",
    icon: metamask,
    recent: true,
  },
  {
    id: "2",
    name: "WalletCoonect",
    icon: walletC,
  },
  {
    id: "3",
    name: "Coinbase Wallet",
    icon: coinbase,
  },
  {
    id: "4",
    name: "Binance Wallet",
    icon: binance,
  },
];
export const showList = [
  {
    id: "1",
    value: "Show",
  },
  {
    id: "2",
    value: "Hide",
  },
];
export const profileTokenList = [
  {
    id: "1",
    name: "Tether",
    symbol: "USD",
    tokenIcon: usdtToken,
    network: avalanche,
    amount: 23.0,
    price: 23.01,
    percentage: 1.0,
  },
  {
    id: "2",
    name: "Polygon",
    symbol: "POL",
    tokenIcon: polygon,
    network: avalanche,
    amount: 92.3,
    price: 23.01,
    percentage: 0.0,
  },
  {
    id: "3",
    name: "Binance",
    symbol: "BNB",
    tokenIcon: bnbNet,
    network: avalanche,
    amount: 92.3,
    price: 23.01,
    percentage: 0.0,
  },
];
export const profileActivityList = [
  {
    id: "1",
    title: "Send",
    text: "105.00 USDT to 0x2eF07255a9fB916aeCF16c...",
    date: "3d",
    tokenIcon: usdtToken,
  },
  {
    id: "2",
    title: "Approved",
    text: "USDC",
    date: "3d",
    tokenIcon: usdcToken,
    network: avalanche,
  },
  {
    id: "3",
    title: "Approved",
    text: "USDC",
    date: "3d",
    tokenIcon: usdcToken,
    network: avalanche,
  },
  {
    id: "4",
    title: "Approved",
    text: "USDC",
    date: "3d",
    tokenIcon: usdcToken,
  },
];
export const profileActivityList2 = [
  {
    id: "1",
    title: "Contract Interaction",
    text: "105.00 USDT to 0x2eF07255a9fB916aeCF16c...",
    date: "27d",
    icon: listBig,
  },
  {
    id: "2",
    title: "Contract Interaction",
    text: "105.00 USDT to 0x2eF07255a9fB916aeCF16c...",
    date: "27d",
    icon: listBig,
  },
  {
    id: "3",
    title: "Contract Interaction",
    text: "105.00 USDT to 0x2eF07255a9fB916aeCF16c...",
    date: "27d",
    icon: listBig,
  },
];

export const searchPoolsList = [
  {
    id: "1",
    fromTokenIcon: ethMToken,
    toTokenIcon: wbtcToken,
    fromToken: "ETH",
    toToken: "WBTC",
    protocol: "v4",
    percentage: 0.0569,
    apr: 6.71,
    deposit: "+11.81%",
  },
  {
    id: "2",
    fromTokenIcon: wbtcToken,
    toTokenIcon: usdtToken,
    fromToken: "WBTC",
    toToken: "USDT",
    protocol: "v4",
    percentage: 0.05,
    apr: 27.72,
    deposit: "+9.87%",
  },
];
export const searchTokensList = [
  {
    id: "1",
    fromTokenIcon: ethMToken,
    toTokenIcon: wbtcToken,
    fromToken: "ETH",
    toToken: "WBTC",
    protocol: "v4",
    percentage: 0.0569,
    apr: 6.71,
    deposit: "+11.81%",
  },
];
// bar chart data example
export type ChartDataType = {
  [key: string]: {
    labels: string[];
    volume: number[];
    marketCap: number[]; // Changed from 'difference' to 'marketCap'
  };
};

export const chartData: ChartDataType = {
  "1H": {
    labels: [
      "12:00",
      "13:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
    ],
    volume: [100, 150, 200, 180, 220, 300, 280, 250],
    marketCap: [5000, 5100, 5200, 5150, 5300, 5400, 5350, 5500], // Example market cap values (in millions)
  },
  "1D": {
    labels: [
      "Aug 7",
      "Aug 8",
      "Aug 9",
      "Aug 10",
      "Aug 11",
      "Aug 12",
      "Aug 13",
      "Aug 14",
    ],
    volume: [0, 123, 2222, 1242, 3422, 2134, 4200, 24],
    marketCap: [10000, 9800, 10500, 9500, 11000, 10200, 11500, 9700], // Example market cap values (in millions)
  },
  "1W": {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    volume: [5000, 6000, 5500, 7000],
    marketCap: [50000, 52000, 51000, 53000], // Example market cap values (in millions)
  },
  "1M": {
    labels: ["Jan", "Feb", "Mar", "Apr"],
    volume: [15000, 17000, 16000, 18000],
    marketCap: [150000, 155000, 152000, 160000], // Example market cap values (in millions)
  },
  "1Y": {
    labels: ["2023", "2024", "2025"],
    volume: [50000, 60000, 55000],
    marketCap: [500000, 520000, 510000], // Example market cap values (in millions)
  },
};
