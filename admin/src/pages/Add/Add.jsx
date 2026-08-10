import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { backendUrl } from "../../App";

const categories = [
  "Traditional Ethiopian",
  "Vegetarian Fasting (Yetsom)",
  "Grilled & Meat (Tibs/Kitfo)",
  "Pizza",
  "Burger",
  "Pasta & Sides",
  "Drinks & Juices",
  "Desserts",
];

const Add = ({ token }) => {
  const [image, setImage] = useState(null);
  const [data, setData] = useState({ name: "", description: "", price: "", category: categories[0] });

  const onChangeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!image) {
      toast.error("Please upload an image");
      return;
    }
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", Number(data.price));
    formData.append("category", data.category);
    formData.append("image", image);

    try {
      const res = await axios.post(`${backendUrl}/api/food/add`, formData, { headers: { token } });
      if (res.data.success) {
        toast.success(res.data.message);
        setData({ name: "", description: "", price: "", category: categories[0] });
        setImage(null);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Error adding item");
    }
  };

  return (
    <div>
      <h1>Add Menu Item</h1>
      <form className="add-form" onSubmit={onSubmitHandler}>
        <div>
          <label>Item Image</label>
          <br />
          <label htmlFor="image" className="upload-box" style={{ marginTop: 8 }}>
            {image ? <img src={URL.createObjectURL(image)} alt="preview" /> : "Click to upload"}
          </label>
          <input type="file" id="image" hidden accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        </div>
        <div>
          <label>Item Name</label>
          <input name="name" value={data.name} onChange={onChangeHandler} placeholder="e.g. Doro Wat" required />
        </div>
        <div>
          <label>Description</label>
          <textarea name="description" rows="3" value={data.description} onChange={onChangeHandler} placeholder="Short description" required />
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1 }}>
            <label>Category</label>
            <select name="category" value={data.category} onChange={onChangeHandler}>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label>Price (ETB)</label>
            <input name="price" type="number" min="1" value={data.price} onChange={onChangeHandler} placeholder="e.g. 250" required />
          </div>
        </div>
        <button type="submit" className="submit-btn">Add Item</button>
      </form>
    </div>
  );
};

export default Add;
