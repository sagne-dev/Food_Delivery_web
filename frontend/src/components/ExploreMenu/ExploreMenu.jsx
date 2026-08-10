import React from "react";

const categories = [
  { name: "All", emoji: "🍽️" },
  { name: "Traditional Ethiopian", emoji: "🍲" },
  { name: "Vegetarian Fasting (Yetsom)", emoji: "🥗" },
  { name: "Grilled & Meat (Tibs/Kitfo)", emoji: "🥩" },
  { name: "Pizza", emoji: "🍕" },
  { name: "Burger", emoji: "🍔" },
  { name: "Pasta & Sides", emoji: "🍝" },
  { name: "Drinks & Juices", emoji: "🥤" },
  { name: "Desserts", emoji: "🍮" },
];

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore Our Menu</h1>
      <p>Traditional Ethiopian favorites alongside popular adapted dishes — there's something for everyone.</p>
      <div className="explore-list">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className={`explore-list-item ${category === cat.name ? "active" : ""}`}
            onClick={() => setCategory((prev) => (prev === cat.name ? "All" : cat.name))}
          >
            <div className="emoji-box">{cat.emoji}</div>
            <p>{cat.name}</p>
          </div>
        ))}
      </div>
      <hr style={{ marginTop: 24, border: "none", borderTop: "1px solid #eee" }} />
    </div>
  );
};

export default ExploreMenu;
