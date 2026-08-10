import React, { useContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const PlaceOrder = () => {
  const { cartItems, foodList, getTotalCartAmount, token, backendUrl } = useContext(StoreContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    firstName: "", lastName: "", street: "", city: "", phone: "",
  });

  const onChangeHandler = (e) => setData({ ...data, [e.target.name]: e.target.value });
  const deliveryFee = getTotalCartAmount() === 0 ? 0 : 50;

  const placeOrder = async (e) => {
    e.preventDefault();
    if (getTotalCartAmount() === 0) {
      toast.error("Your cart is empty");
      return;
    }

    const orderItems = foodList
      .filter((item) => cartItems[item._id] > 0)
      .map((item) => ({ name: item.name, price: item.price, quantity: cartItems[item._id] }));

    const orderData = {
      items: orderItems,
      amount: getTotalCartAmount() + deliveryFee,
      address: { street: data.street, city: data.city, firstName: data.firstName, lastName: data.lastName },
      phone: data.phone,
    };

    setLoading(true);
    try {
      const res = await axios.post(`${backendUrl}/api/order/place`, orderData, { headers: { token } });
      if (res.data.success) {
        // Redirect to Chapa's hosted checkout page
        window.location.href = res.data.checkout_url;
      } else {
        toast.error(res.data.message);
        setLoading(false);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Error placing order");
      setLoading(false);
    }
  };

  return (
    <form className="place-order" onSubmit={placeOrder}>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input name="firstName" onChange={onChangeHandler} value={data.firstName} placeholder="First name" required />
          <input name="lastName" onChange={onChangeHandler} value={data.lastName} placeholder="Last name" required />
        </div>
        <input name="street" onChange={onChangeHandler} value={data.street} placeholder="Street address" required />
        <input name="city" onChange={onChangeHandler} value={data.city} placeholder="City (e.g. Addis Ababa)" required />
        <input name="phone" onChange={onChangeHandler} value={data.phone} placeholder="Phone (e.g. 0912345678)" required />
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Order Summary</h2>
          <div className="cart-total-details"><p>Subtotal</p><p>{getTotalCartAmount()} ETB</p></div>
          <hr />
          <div className="cart-total-details"><p>Delivery Fee</p><p>{deliveryFee} ETB</p></div>
          <hr />
          <div className="cart-total-details"><b>Total</b><b>{getTotalCartAmount() + deliveryFee} ETB</b></div>
          <button className="pay-btn" type="submit" disabled={loading}>
            {loading ? "Redirecting to payment..." : "Pay with Chapa"}
          </button>
          <p className="payment-note">You'll be redirected to Chapa's secure checkout, where you can pay via Telebirr, CBE Birr, HelloCash, or card.</p>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
