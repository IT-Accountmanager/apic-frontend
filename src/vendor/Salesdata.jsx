

import React, { useState } from "react";
import "../vendor/SalesManagment/SalesManagment.css";
import SalesManagmentall from "../vendor/SalesManagment/SalesManagmentall.jsx"
import Salsemannger from "../vendor/SalesManagment/Salsemannger.jsx";
// import LeadsOrders from "../Ordermanagment/Caterings/LeadsOrders.js";

/* ---------- Dummy Section Component ---------- */
const DummySection = ({ title }) => {
    return (
        <div className="dummy-box">
            <h2>{title}</h2>
            <p>This is a dummy section for <strong>{title}</strong>.</p>
            <span>Content will be added later 🚧</span>
        </div>
    );
};

/* ---------- Main Company Component ---------- */
const Salesdata = () => {

    const tabs = [
        // { id: 8, name: "Leads Orders", component: () => <LeadsOrders title="LeadsOrders" /> },

        { id: 9, name: "Sales Executive", component: () => <SalesManagmentall title="Newdashbord" /> },
        { id: 7, name: "Manager", component: () => <Salsemannger title="Sourcing" /> },

    ];

    const [activeTab, setActiveTab] = useState(tabs[0].id);
    const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

    return (
        <div className="company-container">

            {/* 🔹 Inline CSS */}
            <style>{`
        .company-scroll-container {
          position: static;
          background: #fff;
          overflow-x: auto;
        }

        .company-buttons-row {
          display: flex;
          flex-wrap: nowrap;
          gap: 8px;
        }

        .company-button {
          padding: 8px 16px;
          border: none;
          background: #f0f0f0;
          cursor: pointer;
          border-radius: 6px;
          white-space: nowrap;
          font-size: 14px;
        }

        .company-button.active {
          background: #4f46e5;
          color: #fff;
        }

        .dummy-box{
          padding:40px;
          text-align:center;
        }

        /* Desktop Sticky */
        @media (min-width: 769px) {
          .company-scroll-container {
            position: sticky;
            top: 0;
          }
        }
      `}</style>

            {/* Tabs */}
            <div className="company-scroll-container">
                <div className="company-buttons-row">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            className={`company-button ${activeTab === tab.id ? "active" : ""}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Active Section */}
            <div className="component-display">
                {ActiveComponent && <ActiveComponent />}
            </div>

        </div>
    );
};

export default Salesdata;


