import React from "react";
import Navbar from "./components/Navbar";
import AddAsset from "./components/AddAsset";
import Portfolio from "./components/Portfolio";
import { CryptoProvider } from "./components/context/CryptoContext";
import "./App.css";

function App() {
  return (
    <CryptoProvider>
      <div className="app">
        <Navbar />

        <main>
          <AddAsset />
          <Portfolio />
        </main>
      </div>
    </CryptoProvider>
  );
}

export default App;