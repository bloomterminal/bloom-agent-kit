export function getMockWallet() {
  return {
    address: "0xMOCK",
    balances: [
      { asset: "USDC", amount: 1000 },
      { asset: "ETH", amount: 1.25 }
    ]
  };
}
