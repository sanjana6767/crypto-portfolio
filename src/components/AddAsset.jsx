import React, { useState } from "react";
import { useCrypto } from "./context/CryptoContext";

function AddAsset() {
  const [cryptoName, setCryptoName] = useState("");
  const [amount, setAmount] = useState("");

  const {
    addCrypto,
    error,
  } = useCrypto();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cryptoName.trim()) {
      return;
    }

    if (!amount || Number(amount) <= 0) {
      return;
    }

    const success = await addCrypto(
      cryptoName.trim(),
      Number(amount)
    );

    if (success) {
      setCryptoName("");
      setAmount("");
    }
  };

  return (
    <section className="add-section">
      <h2>Add Cryptocurrency</h2>

      <form onSubmit={handleSubmit} className="add-form">
        <input
          type="text"
          placeholder="Crypto Name (bitcoin)"
          value={cryptoName}
          onChange={(e) => setCryptoName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          min="0"
          step="any"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button type="submit">
          Add
        </button>
      </form>

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      <p className="example">
        Example: bitcoin, ethereum, solana
      </p>
    </section>
  );
}

export default AddAsset;