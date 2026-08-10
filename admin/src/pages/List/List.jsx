import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { backendUrl } from "../../App";

const List = ({ token }) => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/food/list`);
      if (res.data.success) setList(res.data.data);
    } catch {
      toast.error("Error fetching food list");
    }
  };

  const removeFood = async (id) => {
    try {
      const res = await axios.post(`${backendUrl}/api/food/remove`, { id }, { headers: { token } });
      if (res.data.success) {
        toast.success(res.data.message);
        fetchList();
      } else {
        toast.error(res.data.message);
      }
    } catch {
      toast.error("Error removing item");
    }
  };

  useEffect(() => { fetchList(); }, []);

  return (
    <div>
      <h1>Food Menu ({list.length} items)</h1>
      <table>
        <thead>
          <tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Action</th></tr>
        </thead>
        <tbody>
          {list.map((item) => (
            <tr key={item._id}>
              <td><img src={`${backendUrl}/images/${item.image}`} alt={item.name} width="50" height="50" style={{ objectFit: "cover", borderRadius: 6 }} /></td>
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>{item.price} ETB</td>
              <td><span className="remove-btn" onClick={() => removeFood(item._id)}>Remove</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default List;
