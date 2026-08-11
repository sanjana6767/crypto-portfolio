import React from "react";
import { useCrypto } from "./context/CryptoContext";

function AssetCard({ coin }) {
  const {
    prices,
    removeCrypto,
  } = useCrypto();

  const price = prices[coin.id]?.usd || 0;

  const total = coin.amount * price;

  return (
    <div className="asset-card">
      <div className="coin-info">
        {coin.image && (
          <img
            src={coin.image}
            alt={coin.name}
          />
        )}

        <div>
          <h3>{coin.name}</h3>
          <span>{coin.symbol}</span>
        </div>
      </div>

      <div className="asset-details">
        <div>
          <span>Amount</span>
          <strong>{coin.amount}</strong>
        </div>

        <div>
          <span>Price</span>
          <strong>
            $
            {price.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 6,
            })}
          </strong>
        </div>

        <div>
          <span>Total</span>
          <strong>
            $
            {total.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </strong>
        </div>
      </div>

      <button
        className="remove-btn"
        onClick={() => removeCrypto(coin.id)}
      >
        Remove
      </button>
    </div>
  );
}

export default AssetCard;