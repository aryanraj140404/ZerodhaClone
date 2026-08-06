import React from "react";

function Hero() {
  return (
    <div
      className="text-white py-5"
      style={{ backgroundColor: "#387ed1", minHeight: "450px" }}
      id="supportWrapper"
    >
      {/* Container to center align everything like Zerodha */}
      <div className="container py-4">
        
        {/* Top Header Row */}
        <div className="d-flex justify-content-between align-items-center mb-5 pb-3">
          <h4 className="fs-4 fw-normal m-0">Support Portal</h4>
          <a
            href="#track-tickets"
            className="text-white fs-6 text-decoration-underline"
          >
            Track Tickets
          </a>
        </div>

        {/* Main Content Grid */}
        <div className="row">
          
          {/* Left Column */}
          <div className="col-md-7 pe-md-5">
            <h1 className="fs-3 fw-normal lh-base mb-4" style={{ maxWidth: "500px" }}>
              Search for an answer or browse help topics to create a ticket
            </h1>

            {/* Input Box */}
            <div className="mb-3">
              <input
                type="text"
                className="form-control form-control-lg border-0 rounded-1 fs-6 py-3 px-3"
                placeholder="Eg: how do i activate F&O, why is my order getting rejected.."
                style={{ backgroundColor: "#ffffff", color: "#444" }}
              />
            </div>

            {/* Quick Links */}
            <div className="d-flex flex-wrap gap-3 mt-3">
              <a href="#track-account" className="text-white text-decoration-underline fs-6">
                Track account opening
              </a>
              <a href="#track-segment" className="text-white text-decoration-underline fs-6">
                Track segment activation
              </a>
              <a href="#intraday-margins" className="text-white text-decoration-underline fs-6">
                Intraday margins
              </a>
              <a href="#kite-manual" className="text-white text-decoration-underline fs-6">
                Kite user manual
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-md-5 ps-md-5 mt-4 mt-md-0">
            <h2 className="fs-3 fw-normal mb-3">Featured</h2>
            <ol className="ps-3 lh-lg fs-6">
              <li className="mb-2">
                <a href="#takeovers" className="text-white text-decoration-underline">
                  Current Takeovers and Delisting - January 2024
                </a>
              </li>
              <li>
                <a href="#leverages" className="text-white text-decoration-underline">
                  Latest Intraday leverages - MIS & CO
                </a>
              </li>
            </ol>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Hero;