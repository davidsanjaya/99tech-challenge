import React from "react";

interface WalletRowProps {
  className?: string;
  amount: number;
  usdValue: number;
  formattedAmount: string;
}

const WalletRow: React.FC<WalletRowProps> = ({
  className,
  amount,
  usdValue,
  formattedAmount,
}) => {
  return (
    <div className={className}>
      <span>{formattedAmount}</span>
      <span>{usdValue}</span>
      <span>{amount}</span>
    </div>
  );
};

export default WalletRow;
