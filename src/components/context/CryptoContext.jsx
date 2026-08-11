import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const CryptoContext = createContext();

export function CryptoProvider({ children }) {
  const [portfolio, setPortfolio] = useState(() => {
    const saved = localStorage.getItem("cryptoPortfolio");
    return saved ? JSON.parse(saved) : [];
  });

  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Save portfolio whenever it changes
  useEffect(() => {
    localStorage.setItem("cryptoPortfolio", JSON.stringify(portfolio));
  }, [portfolio]);

  // Fetch crypto prices
  const fetchPrices = async () => {
    if (portfolio.length === 0) {
      setPrices({});
      return;
    }

    try {
      setLoading(true);
      setError("");

      const ids = portfolio
        .map((coin) => coin.id)
        .join(",");

      const response = await axios.get(
        `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`
      );

      setPrices(response.data);
    } catch (err) {
      console.error(err);
      setError("Unable to fetch cryptocurrency prices.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();

    const interval = setInterval(() => {
      fetchPrices();
    }, 60000);

    return () => clearInterval(interval);
  }, [portfolio]);

  // Add crypto
  const addCrypto = async (cryptoName, amount) => {
    try {
      setError("");

      const searchResponse = await axios.get(
        `https://api.coingecko.com/api/v3/search?query=${cryptoName}`
      );

      const coins = searchResponse.data.coins;

      if (!coins || coins.length === 0) {
        setError("Cryptocurrency not found.");
        return false;
      }

      const coin = coins[0];

      const newCoin = {
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol.toUpperCase(),
        image: coin.thumb,
        amount: Number(amount),
      };

      setPortfolio((currentPortfolio) => {
        const existing = currentPortfolio.find(
          (item) => item.id === newCoin.id
        );

        if (existing) {
          return currentPortfolio.map((item) =>
            item.id === newCoin.id
              ? {
                  ...item,
                  amount: item.amount + newCoin.amount,
                }
              : item
          );
        }

        return [...currentPortfolio, newCoin];
      });

      return true;
    } catch (err) {
      console.error(err);
      setError("Unable to add cryptocurrency.");
      return false;
    }
  };

  // Remove crypto
  const removeCrypto = (id) => {
    setPortfolio((currentPortfolio) =>
      currentPortfolio.filter((coin) => coin.id !== id)
    );
  };

  // Calculate total portfolio value
  const totalPortfolioValue = portfolio.reduce((total, coin) => {
    const price = prices[coin.id]?.usd || 0;

    return total + coin.amount * price;
  }, 0);

  return (
    <CryptoContext.Provider
      value={{
        portfolio,
        prices,
        loading,
        error,
        addCrypto,
        removeCrypto,
        fetchPrices,
        totalPortfolioValue,
      }}
    >
      {children}
    </CryptoContext.Provider>
  );
}

export function useCrypto() {
  return useContext(CryptoContext);
}