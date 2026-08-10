import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart, backendUrl } = useContext(StoreContext);
  const qty = cartItems[id] || 0;

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img className="food-item-image" src={`${backendUrl}/images/${image}`} alt={name} />
        {qty === 0 ? (
          <div className="add-btn" onClick={() => addToCart(id)}>+</div>
        ) : (
          <div className="food-item-qty-counter">
            <span onClick={() => removeFromCart(id)}>−</span>
            {qty}
            <span onClick={() => addToCart(id)}>+</span>
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">{price} ETB</p>
      </div>
    </div>
  );
};

export default FoodItem;
