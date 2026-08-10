import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ category }) => {
  const { foodList } = useContext(StoreContext);
  const filtered = foodList.filter((item) => category === "All" || category === item.category);

  return (
    <div className="food-display">
      <h2>{category === "All" ? "Top Picks For You" : category}</h2>
      {filtered.length === 0 ? (
        <p className="empty-state">No items in this category yet.</p>
      ) : (
        <div className="food-display-list">
          {filtered.map((item) => (
            <FoodItem key={item._id} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FoodDisplay;
