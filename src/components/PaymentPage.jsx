import React, { useState } from "react";

const Payment = ({ cartItems, grandTotal }) => {
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  
  // Format the grandTotal with ₹ symbol and commas
  const formattedGrandTotal = grandTotal ? `₹${grandTotal.toLocaleString()}` : "₹0";
  
  const handleProceedToPayment = () => {
    setShowPaymentOptions(true);
  };
  
  const handlePaymentOptionSelect = (option) => {
    setSelectedPayment(option);
  };
  
  const handleCashPayment = () => {
    alert("Cash payment selected. Your order will be delivered with cash on delivery option!");
  };
  
  return (
    <div className="payment-section">
      <h2>Review Your Order</h2>
      <div className="cart-list">
        {cartItems.map((item) => {
          // Calculate item total (price * quantity)
          const priceValue = parseInt(item.price.replace(/[₹,]/g, ""), 10);
          const itemTotal = priceValue * item.qty;
          const formattedTotal = itemTotal.toLocaleString();

          return (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt="" className="cart-item-image" />
              <div className="cart-item-details">
                <span>Price: {item.price}</span>
                <div className="cart-controls">
                  <span>Qty: {item.qty}</span>
                </div>
                <span>Total: ₹{formattedTotal}</span>
              </div>
            </div>
          );
        })}
      </div>
      <h3 className="grand-total">Grand Total: {formattedGrandTotal}</h3>
      
      {!showPaymentOptions ? (
        <button className="place-order-button" onClick={handleProceedToPayment}>
          Proceed to Payment
        </button>
      ) : selectedPayment === "UPI" ? (
        <div className="upi-payment-section">
          <h3>Scan QR Code to Pay</h3>
          <div className="qr-code-container" style={{ textAlign: 'center', margin: '20px 0' }}>
            {/* Replace this with your actual QR code image URL */}
            <img 
              src="/qr-code.jpeg.jpeg"
              alt="UPI QR Code" 
              style={{ 
                width: '200px', 
                height: '200px', 
                border: '1px solid #ddd',
                padding: '10px',
                backgroundColor: 'white'
              }} 
            />
          </div>
          <p style={{ textAlign: 'center', margin: '10px 0', fontWeight: 'bold' }}>
            Amount: {formattedGrandTotal}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
            <button 
              onClick={() => setSelectedPayment(null)}
              style={{ 
                backgroundColor: "#6c757d", 
                color: "white",
                padding: "10px 15px",
                borderRadius: "4px",
                border: "none",
                marginRight: "10px",
                cursor: "pointer"
              }}
            >
              Back
            </button>
            <button 
              onClick={() => alert("Payment confirmed! Your order has been placed.")}
              style={{ 
                backgroundColor: "#28a745", 
                color: "white",
                padding: "10px 15px",
                borderRadius: "4px",
                border: "none",
                cursor: "pointer"
              }}
            >
              I've Completed Payment
            </button>
          </div>
        </div>
      ) : selectedPayment === "CASH" ? (
        <div className="cash-payment-section">
          <h3>Cash on Delivery</h3>
          <p style={{ margin: '15px 0' }}>
            You'll pay ₹{grandTotal.toLocaleString()} when your order is delivered.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
            <button 
              onClick={() => setSelectedPayment(null)}
              style={{ 
                backgroundColor: "#6c757d", 
                color: "white",
                padding: "10px 15px",
                borderRadius: "4px",
                border: "none",
                marginRight: "10px",
                cursor: "pointer"
              }}
            >
              Back
            </button>
            <button 
              onClick={handleCashPayment}
              style={{ 
                backgroundColor: "#28a745", 
                color: "white",
                padding: "10px 15px",
                borderRadius: "4px",
                border: "none",
                cursor: "pointer"
              }}
            >
              Confirm Order
            </button>
          </div>
        </div>
      ) : (
        <div className="payment-options">
          <h3>Select Payment Method</h3>
          <div className="payment-buttons">
            <button 
              className="payment-option-button" 
              onClick={() => handlePaymentOptionSelect("CASH")}
              style={{ 
                backgroundColor: "#ffc107", 
                color: "#333",
                padding: "12px 20px",
                margin: "10px",
                borderRadius: "4px",
                border: "none",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              CASH
            </button>
            <button 
              className="payment-option-button" 
              onClick={() => handlePaymentOptionSelect("UPI")}
              style={{ 
                backgroundColor: "#007bff", 
                color: "white",
                padding: "12px 20px",
                margin: "10px",
                borderRadius: "4px",
                border: "none",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              UPI
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;