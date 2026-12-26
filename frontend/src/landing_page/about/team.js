import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-5 mt-5">
        <h1 className="text-center">People</h1>
      </div>

      <div className="row p-5">
        <div className="col-12 col-md-6 p-5 text-center">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="Nithin Kamath"
            className="rounded-circle"
            style={{ width: "300px", height: "300px", objectFit: "cover" }}
          />
          <h3 className="mt-3">Nithin Kamath</h3>
          <p className="text-muted">Founder, CEO</p>
        </div>

        <div className="col-12 col-md-6 p-5">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on <a href="https://twitter.com/Nithin0dha">Homepage</a> /{" "}
            <a href="https://tradingqna.com">TradingQnA</a> /{" "}
            <a href="https://twitter.com/Nithin0dha">Twitter</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;