import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const money = (n) => Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const Funds = () => {
  const [funds, setFunds] = useState(null);

  useEffect(() => {
    axios.get("https://zerodha-backend-arwu.onrender.com/funds").then((res) => setFunds(res.data));
  }, []);

  const show = (key) => (funds ? money(funds[key]) : "...");

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI </p>
        <Link className="btn btn-green">Add funds</Link>
        <Link className="btn btn-blue">Withdraw</Link>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{show("cash")}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{show("used")}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{show("cash")}</p>
            </div>
            <div className="data">
              <p>Opening balance</p>
              <p className="">{show("opening")}</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <Link className="btn btn-blue">Open Account</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;
