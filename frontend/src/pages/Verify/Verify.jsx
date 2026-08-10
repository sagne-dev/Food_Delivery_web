import React, { useContext, useEffect, useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";

// Chapa redirects the customer back here (return_url) after they finish paying.
// We call our backend to double-check the real payment status before trusting it.
const Verify = () => {
  const [searchParams] = useSearchParams();
  const txRef = searchParams.get("tx_ref");
  const { backendUrl } = useContext(StoreContext);
  const [status, setStatus] = useState("checking"); // checking | success | failed
  const navigate = useNavigate();

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await axios.get(`${backendUrl}/api/order/verify`, { params: { tx_ref: txRef } });
        setStatus(res.data.success ? "success" : "failed");
      } catch {
        setStatus("failed");
      }
    };
    if (txRef) verify();
    else setStatus("failed");
  }, [txRef]);

  return (
    <div style={{ minHeight: "50vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 40 }}>
      {status === "checking" && <h2>Confirming your payment...</h2>}
      {status === "success" && (
        <>
          <h2>✅ Payment successful!</h2>
          <p>Your order is being prepared.</p>
          <button className="pay-btn" style={{ width: 200 }} onClick={() => navigate("/myorders")}>View My Orders</button>
        </>
      )}
      {status === "failed" && (
        <>
          <h2>❌ Payment not completed</h2>
          <p>If you were charged, please contact support with your reference: {txRef}</p>
          <Link to="/cart"><button className="pay-btn" style={{ width: 200 }}>Back to Cart</button></Link>
        </>
      )}
    </div>
  );
};

export default Verify;
