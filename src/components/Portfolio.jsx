import React from "react";
import AssetCard from "./AssetCard";
import { useCrypto } from "./context/CryptoContext";

function Portfolio() {
  const {
    portfolio,
    totalPortfolioValue,
  } = useCrypto();

  return (
    <section className="portfolio">
      <div className="portfolio-header">
        <h2>Your Portfolio</h2>

        <div className="portfolio-total">
          Total: $
          {totalPortfolioValue.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
      </div>

      {portfolio.length === 0 ? (
        <div className="empty">
          <h3>No cryptocurrencies added</h3>
          <p>
            Add your first cryptocurrency above.
          </p>
        </div>
      ) : (
        <div className="assets">
          {portfolio.map((coin) => (
            <AssetCard
              key={coin.id}
              coin={coin}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Portfolio;