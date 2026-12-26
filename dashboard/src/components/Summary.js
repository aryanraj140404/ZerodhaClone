import React, { useState, useEffect } from "react";
import axios from "axios";

const money = (n) => Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const Summary = () => {
  const [funds, setFunds] = useState(null);

  useEffect(() => {
    axios.get("https://zerodha-backend-arwu.onrender.com/funds").then((res) => setFunds(res.data));
  }, []);

  const show = (key) => (funds ? money(funds[key]) : "...");
  const [holdings, setHoldings] = useState([]);

  useEffect(() => {
    axios.get("https://zerodha-backend-arwu.onrender.com/allHoldings").then((res) => setHoldings(res.data));
  }, []);

  const invested = holdings.reduce((t, s) => t + s.avg * s.qty, 0);
  const current = holdings.reduce((t, s) => t + s.price * s.qty, 0);
  const pnl = current - invested;
  const percent = invested ? ((pnl / invested) * 100).toFixed(2) : "0.00";

  return (
    <>
      <div className="username">
        <h6>Hi, {localStorage.getItem("name")}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{show("cash")}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>{show("used")}</span>{" "}
            </p>
            <p>
              Opening balance <span>{show("opening")}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({holdings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={pnl >= 0 ? "profit" : "loss"}>
              {pnl.toFixed(2)} <small>{percent}%</small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{current.toFixed(2)}</span>{" "}
            </p>
            <p>
              Investment <span>{invested.toFixed(2)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
