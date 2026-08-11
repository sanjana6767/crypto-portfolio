import React from "react";
import { useCrypto } from "./context/CryptoContext";

function Navbar() {
  const {
    totalPortfolioValue,
    fetchPrices,
    loading,
  } = useCrypto();

  return (
    <nav className="navbar">
      <div>
        <h1>💰 Crypto Portfolio Tracker</h1>
        <p>Track your cryptocurrency investments</p>
      </div>

      <div className="navbar-right">
        <div>
          <span>Total Portfolio</span>
          <strong>
            $
            {totalPortfolioValue.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </strong>
        </div>

        <button onClick={fetchPrices} disabled={loading}>
          {loading ? "Updating..." : "↻ Refresh"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;