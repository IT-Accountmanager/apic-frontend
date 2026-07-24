// SalseQuotation.jsx
import React, { useState, useEffect } from "react";
import "./Qutectionaprovel.css";

const SalseQuotation = () => {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Dummy data for professional look
  const dummyQuotations = [
    {
      id: "Q-2026-001",
      projectName: "Skyline Tower Construction",
      quantity: 250,
      category: "Building Materials",
      budget: 125000,
      deliveryDate: "2026-08-15",
      status: "Approved",
      clientName: "ABC Developers",
      location: "Mumbai, India",
    },
    {
      id: "Q-2026-002",
      projectName: "Green Valley Residential",
      quantity: 180,
      category: "Electrical Systems",
      budget: 85000,
      deliveryDate: "2026-09-01",
      status: "Sent",
      clientName: "Green Valley Homes",
      location: "Pune, India",
    },
    {
      id: "Q-2026-003",
      projectName: "Tech Park Office Complex",
      quantity: 320,
      category: "Furniture & Fixtures",
      budget: 210000,
      deliveryDate: "2026-07-30",
      status: "Pending",
      clientName: "Tech Innovations Ltd",
      location: "Bangalore, India",
    },
    {
      id: "Q-2026-004",
      projectName: "Sunset Villa Project",
      quantity: 95,
      category: "Interior Design",
      budget: 45000,
      deliveryDate: "2026-10-10",
      status: "Rejected",
      clientName: "Sunset Properties",
      location: "Goa, India",
    },
    {
      id: "Q-2026-005",
      projectName: "Industrial Warehouse",
      quantity: 420,
      category: "Steel Structures",
      budget: 380000,
      deliveryDate: "2026-08-25",
      status: "Approved",
      clientName: "Industrial Solutions",
      location: "Chennai, India",
    },
  ];

  // Simulate API fetch with delay
  useEffect(() => {
    const fetchQuotations = async () => {
      try {
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setQuotations(dummyQuotations);
        setError(null);
      } catch (err) {
        setError("Failed to fetch quotations. Please try again.");
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuotations();
  }, []);

  // Filter and search logic
  const filteredQuotations = quotations.filter((q) => {
    const matchesFilter = filter === "all" || q.status === filter;
    const matchesSearch =
      q.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Status counts for dashboard
  const statusCounts = {
    all: quotations.length,
    Sent: quotations.filter((q) => q.status === "Sent").length,
    Approved: quotations.filter((q) => q.status === "Approved").length,
    Pending: quotations.filter((q) => q.status === "Pending").length,
    Rejected: quotations.filter((q) => q.status === "Rejected").length,
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "status-badge-approved";
      case "Rejected":
        return "status-badge-rejected";
      case "Sent":
        return "status-badge-sent";
      case "Pending":
        return "status-badge-pending";
      default:
        return "status-badge-default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Approved":
        return "✓";
      case "Rejected":
        return "✗";
      case "Sent":
        return "📤";
      case "Pending":
        return "⏳";
      default:
        return "•";
    }
  };

  const getStatusBarClass = (status) => {
    switch (status) {
      case "all":
        return "status-bar-all";
      case "Sent":
        return "status-bar-sent";
      case "Approved":
        return "status-bar-approved";
      case "Pending":
        return "status-bar-pending";
      case "Rejected":
        return "status-bar-rejected";
      default:
        return "";
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="spinner"></div>
          <p className="loading-text">Loading quotations...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-card">
          <div className="error-icon">⚠️</div>
          <h3 className="error-title">Error Loading Data</h3>
          <p className="error-message">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="retry-button"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quotation-container">
      <div className="quotation-wrapper">
      
        {/* Status Cards */}
        <div className="status-grid">
          {Object.entries(statusCounts).map(([status, count]) => (
            <div
              key={status}
              onClick={() => setFilter(status)}
              className={`status-card ${filter === status ? "active" : ""}`}
            >
              <p className="status-label">
                {status === "all" ? "Total" : status}
              </p>
              <p className="status-count">{count}</p>
              <div className={`status-bar ${getStatusBarClass(status)}`}></div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="table-card">
          <div className="table-wrapper">
            <table className="quotation-table">
              <thead className="table-header">
                <tr>
                  <th>ID</th>
                  <th>Project Name</th>
                  <th className="hide-tablet">Client</th>
                  <th>Quantity</th>
                  <th className="hide-mobile">Category</th>
                  <th>Budget</th>
                  <th className="hide-desktop">Delivery Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredQuotations.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="empty-state">
                      <div className="empty-icon">📭</div>
                      <p>No quotations found matching your criteria</p>
                    </td>
                  </tr>
                ) : (
                  filteredQuotations.map((q, index) => (
                    <tr
                      key={q.id}
                      className={`table-row ${
                        index % 2 === 0 ? "table-row-even" : "table-row-odd"
                      }`}
                    >
                      <td className="table-cell-id">{q.id}</td>
                      <td className="table-cell-project">{q.projectName}</td>
                      <td className="table-cell-client">{q.clientName}</td>
                      <td className="table-cell-quantity">{q.quantity}</td>
                      <td className="table-cell-category">{q.category}</td>
                      <td className="table-cell-budget">
                        ₹{q.budget.toLocaleString()}
                      </td>
                      <td className="table-cell-date">
                        {new Date(q.deliveryDate).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                      <td className="table-cell-status">
                        <span className={`status-badge ${getStatusColor(q.status)}`}>
                          <span>{getStatusIcon(q.status)}</span>
                          {q.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SalseQuotation;