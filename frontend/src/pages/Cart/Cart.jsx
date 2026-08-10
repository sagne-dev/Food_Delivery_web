import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Cart = () => {
  const { cartItems, foodList, removeFromCart, addToCart, getTotalCartAmount, backendUrl, token } = useContext(StoreContext);
  const navigate = useNavigate();

  const itemsInCart = foodList.filter((item) => cartItems[item._id] > 0);
  const deliveryFee = getTotalCartAmount() === 0 ? 0 : 50;

  return (
    <div className="cart">
      <h1>Your Cart</h1>
      {itemsInCart.length === 0 ? (
        <p className="empty-state">Your cart is empty. Go add some delicious food! 🍽️</p>
      ) : (
        <>
          <div className="cart-items-title">
            <p>Item</p><p>Name</p><p>Price</p><p>Qty</p><p>Total</p><p></p>
          </div>
          <hr />
          {itemsInCart.map((item) => (
            <div className="cart-items-item" key={item._id}>
              <img src={`${backendUrl}/images/${item.image}`} alt={item.name} />
              <p>{item.name}</p>
              <p>{item.price} ETB</p>
              <p>{cartItems[item._id]}</p>
              <p>{item.price * cartItems[item._id]} ETB</p>
              <p className="cart-remove" onClick={() => removeFromCart(item._id)}>✕</p>
            </div>
          ))}
        </>
      )}

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div className="cart-total-details"><p>Subtotal</p><p>{getTotalCartAmount()} ETB</p></div>
          <hr />
          <div className="cart-total-details"><p>Delivery Fee</p><p>{deliveryFee} ETB</p></div>
          <hr />
          <div className="cart-total-details"><b>Total</b><b>{getTotalCartAmount() + deliveryFee} ETB</b></div>
          <button
            className="checkout-btn"
            disabled={itemsInCart.length === 0}
            onClick={() => {
              if (!token) { navigate("/"); return; }
              navigate("/order");
            }}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
