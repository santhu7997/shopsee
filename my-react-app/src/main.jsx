import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/global.css";


import AuthProvider from "./Context/AuthContext/AuthContext";
import CartProvider from "./context/CartContext/CartContext";



ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </AuthProvider>
  </React.StrictMode>
);
