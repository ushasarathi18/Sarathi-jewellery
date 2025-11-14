
import React, { useState } from "react";
import NavigationBar from "./components/NavigationBar";
import CategoriesNavbar from "./components/CategoriesNavbar";
import Product from "./components/Product";
import RegisterPage from "./components/RegisterPage";
import LoginPage from "./components/LoginPage";
import PaymentPage from "./components/PaymentPage";
import ForgotPasswordPage from "./components/ForgotPasswordPage";
import "./global.css";

const App = () => {
  const [selectedType, setSelectedType] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null); // Added for category tracking
  const [screen, setScreen] = useState("home");
  const [cartItems, setCartItems] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);

  // New functions for cart management
  const addToCart = (product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item => 
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        return [...prev, { ...product, qty: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => {
      const item = prev.find(item => item.id === productId);
      if (item && item.qty > 1) {
        return prev.map(item => 
          item.id === productId ? { ...item, qty: item.qty - 1 } : item
        );
      } else {
        return prev.filter(item => item.id !== productId);
      }
    });
  };

  // New function for going back to cart
  const handleBackToCart = () => {
    setScreen("home");
  };

  const handlePlaceOrder = (items) => {
    // Calculate the grand total based on cart items
    let total = 0;
    items.forEach(item => {
      // Extract the numeric value from price (remove ₹ and commas)
      const priceValue = parseInt(item.price.replace(/[₹,]/g, ""), 10);
      // Add item total to grand total (price * quantity)
      total += priceValue * item.qty;
    });
    
    setCartItems(items);
    setGrandTotal(total);
    setScreen("register");
  };

  const handleGoToLogin = () => {
    setScreen("login");
  };

  const handleGoToRegister = () => {
    setScreen("register");
  };

  const handleLoginSuccess = () => {
    setScreen("payment");
  };

  // New handler for forgot password
  const handleGoToForgotPassword = () => {
    setScreen("forgotPassword");
  };

  return (
    <div>
      {screen === "home" && (
        <>
          <NavigationBar />
          <CategoriesNavbar 
            onSelectType={(type, category) => {
              setSelectedType(type);
              setSelectedCategory(category);  
            }} 
          />
          <Product 
            selectedType={selectedType} 
            selectedCategory={selectedCategory}
            cartItems={cartItems}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            onPlaceOrder={handlePlaceOrder} 
          />
        </>
      )}
      {screen === "register" && (
        <RegisterPage 
          onGoToLogin={handleGoToLogin} 
          onBackToCart={handleBackToCart} // Add back to cart button
        />
      )}
      {screen === "login" && (
        <LoginPage 
          onLoginSuccess={handleLoginSuccess} 
          onGoToRegister={handleGoToRegister}
          onGoToForgotPassword={handleGoToForgotPassword}
        />
      )}
      {screen === "payment" && <PaymentPage cartItems={cartItems} grandTotal={grandTotal} />}
      {screen === "forgotPassword" && <ForgotPasswordPage onGoToLogin={handleGoToLogin} />}
    </div>
  );
};

export default App;