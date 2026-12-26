import React, { useState, useEffect } from "react";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    axios
      .get("https://zerodha-backend-arwu.onrender.com/allOrders")
      .then((res) => setOrders(res.data))
      .catch(() => setOrders([]));
  }, []);

  if (!orders) return <p>Loading orders...</p>;
  if (!orders.length) return <p>No orders yet. Buy a stock from the watchlist.</p>;

  return (
    <>
      <h3 className="title">Orders ({orders.length})</h3>
      <div className="order-table">
        <table>
          <tbody>
            <tr><th>Instrument</th><th>Type</th><th>Qty.</th><th>Price</th></tr>
            {orders.map((o) => (
              <tr key={o._id}>
                <td>{o.name}</td><td>{o.mode}</td><td>{o.qty}</td><td>{o.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Orders;
