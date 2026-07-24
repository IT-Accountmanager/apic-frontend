import React, { useState, useEffect } from "react";
import "./SalseQuotation.css";

const InquiryComponent = () => {
  // State for inquiries data
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // State for popup visibility and selected inquiry
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  
  // State for view modal
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [viewInquiry, setViewInquiry] = useState(null);

  // State for form data
  const [formData, setFormData] = useState({
    subject: "",
    amount: "",
    validity: "14 days",
    message: "",
    attachment: "",
  });

  // State for sent status
  const [sentInquiries, setSentInquiries] = useState({});

  // View mode: 'grid' or 'table'
  const [viewMode, setViewMode] = useState('grid');

  // Fetch inquiries from API
  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://staging.maamaas.com:8080/protohub/api/user/enquiry/getAll');
        if (!response.ok) {
          throw new Error('Failed to fetch inquiries');
        }
        const data = await response.json();
        // Filter out inquiries with empty project name or null values
        const filteredData = data.filter(item => item.projectName && item.projectName.trim() !== '');
        setInquiries(filteredData);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchInquiries();
  }, []);

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  // Format budget range
  const formatBudget = (budgetRange) => {
    if (!budgetRange) return 'Not specified';
    const budgetMap = {
      'BELOW_50000': 'Below ₹50,000',
      'BETWEEN_50000_AND_100000': '₹50,000 - ₹1,00,000',
      'BETWEEN_100000_AND_500000': '₹1,00,000 - ₹5,00,000',
      'BETWEEN_500000_AND_1000000': '₹5,00,000 - ₹10,00,000',
      'ABOVE_1000000': 'Above ₹10,00,000'
    };
    return budgetMap[budgetRange] || budgetRange || 'Not specified';
  };

  // Format category
  const formatCategory = (category) => {
    if (!category) return 'N/A';
    const categoryMap = {
      'ELECTRONICS': 'Electronics',
      'MANUFACTURING': 'Manufacturing',
      'AEROSPACE': 'Aerospace',
      'ENERGY': 'Energy',
      'OTHER': 'Other'
    };
    return categoryMap[category] || category;
  };

  // Format processes
  const formatProcesses = (processes) => {
    if (!processes || processes.length === 0) return 'N/A';
    const processMap = {
      'PRINTING_3D': '3D Printing',
      'CNC_MACHINING': 'CNC Machining',
      'WELDING_FABRICATION': 'Welding Fabrication',
      'SHEET_METAL_FABRICATION': 'Sheet Metal Fabrication',
      'ELECTRONICS_PCB': 'Electronics PCB Assembly'
    };
    return processes.map(p => processMap[p] || p).join(', ');
  };

  // Format materials
  const formatMaterials = (materials) => {
    if (!materials || materials.length === 0) return 'N/A';
    const materialMap = {
      'PLASTIC': 'Plastic',
      'ALUMINIUM': 'Aluminium',
      'STEEL': 'Steel',
      'METAL': 'Metal',
      'STAINLESS_STEEL': 'Stainless Steel',
      'ABS': 'ABS'
    };
    return materials.map(m => materialMap[m] || m).join(', ');
  };

  // Format stage
  const formatStage = (stage) => {
    if (!stage) return 'N/A';
    const stageMap = {
      'DESIGN': 'Design Phase',
      'WORKING_PROTOTYPE': 'Working Prototype',
      'PRODUCTION': 'Production'
    };
    return stageMap[stage] || stage;
  };

  // Handlers
  const handleOpenPopup = (inquiry) => {
    setSelectedInquiry(inquiry);
    setFormData({
      subject: `Quotation: ${inquiry.projectName}`,
      amount: inquiry.expectedBudgetRange ? '0' : '',
      validity: "14 days",
      message: `Dear Customer,\n\nThank you for your inquiry regarding "${inquiry.projectName}".\n\nWe are pleased to provide you with our quotation. Please find the details below and let us know if you have any questions.\n\nLooking forward to working with you!`,
      attachment: `quotation_${inquiry.id}.pdf`,
    });
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedInquiry(null);
  };

  const handleOpenViewModal = (inquiry) => {
    setViewInquiry(inquiry);
    setIsViewModalOpen(true);
  };

  const handleCloseViewModal = () => {
    setIsViewModalOpen(false);
    setViewInquiry(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `✅ Quotation sent successfully!\n\nTo: ${selectedInquiry.projectName}\nSubject: ${formData.subject}\nAmount: $${formData.amount}\nValidity: ${formData.validity}\nMessage: ${formData.message}\nAttachment: ${formData.attachment || "None"}`
    );
    setSentInquiries((prev) => ({
      ...prev,
      [selectedInquiry.id]: true,
    }));
    handleClosePopup();
  };

  if (loading) {
    return (
      <div className="inquiry-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading inquiries...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="inquiry-container">
        <div className="error-message">
          <i className="fas fa-exclamation-circle"></i>
          <p>Error: {error}</p>
          <button onClick={() => window.location.reload()} className="btn btn-retry">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="inquiry-container">
      {/* Header with View Toggle */}
      <div className="inquiry-page-header">
        <h1 className="page-title">
          <i className="fas fa-file-invoice"></i>
          Customer Inquiries
          <span className="inquiry-count">{inquiries.length} inquiries</span>
        </h1>
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <i className="fas fa-th"></i> Grid
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
          >
            <i className="fas fa-table"></i> Table
          </button>
        </div>
      </div>

      {inquiries.length === 0 ? (
        <div className="no-inquiries">
          <i className="fas fa-inbox"></i>
          <p>No inquiries found</p>
        </div>
      ) : (
        <>
          {/* Grid View */}
          {viewMode === 'grid' && (
            <div className="inquiry-grid">
              {inquiries.map((inquiry) => (
                <div key={inquiry.id} className="inquiry-card">
                  {/* Header */}
                  <div className="inquiry-header">
                    <h3 className="inquiry-title">
                      <i className="fas fa-file-invoice"></i>
                      #{inquiry.id}
                    </h3>
                    <span className="inquiry-badge">
                      <i className="far fa-clock"></i> {inquiry.developmentStage ? formatStage(inquiry.developmentStage) : 'New'}
                    </span>
                  </div>

                  {/* Inquiry Details */}
                  <div className="inquiry-detail">
                    <div className="detail-item">
                      <span className="detail-label">
                        <i className="fas fa-project-diagram"></i> Project
                      </span>
                      <span className="detail-value">{inquiry.projectName}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">
                        <i className="fas fa-boxes"></i> Quantity
                      </span>
                      <span className="detail-value">{inquiry.requiredQuantity || 'N/A'} units</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">
                        <i className="fas fa-calendar-check"></i> Delivery
                      </span>
                      <span className="detail-value">{formatDate(inquiry.targetDeliveryDate)}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">
                        <i className="fas fa-money-bill-wave"></i> Budget
                      </span>
                      <span className="detail-value">{formatBudget(inquiry.expectedBudgetRange)}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">
                        <i className="fas fa-tag"></i> Category
                      </span>
                      <span className="detail-value">{formatCategory(inquiry.productCategory)}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">
                        <i className="fas fa-industry"></i> Process
                      </span>
                      <span className="detail-value">{formatProcesses(inquiry.manufacturingProcesses)}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="action-bar">
                    <button className="btn btn-view" onClick={() => handleOpenViewModal(inquiry)}>
                      <i className="fas fa-eye"></i> View
                    </button>
                    {sentInquiries[inquiry.id] ? (
                      <span className="btn btn-sent">
                        <i className="fas fa-check-circle"></i> Sent
                      </span>
                    ) : (
                      <button className="btn btn-send" onClick={() => handleOpenPopup(inquiry)}>
                        <i className="fas fa-paper-plane"></i> Send Quote
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Table View */}
          {viewMode === 'table' && (
            <div className="table-responsive">
              <table className="inquiry-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Project Name</th>
                    <th>Quantity</th>
                    <th>Category</th>
                    <th>Budget</th>
                    <th>Delivery Date</th>
                    <th>Processes</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.map((inquiry) => (
                    <tr key={inquiry.id}>
                      <td>#{inquiry.id}</td>
                      <td className="project-name-cell">{inquiry.projectName}</td>
                      <td>{inquiry.requiredQuantity || 'N/A'}</td>
                      <td>{formatCategory(inquiry.productCategory)}</td>
                      <td>{formatBudget(inquiry.expectedBudgetRange)}</td>
                      <td>{formatDate(inquiry.targetDeliveryDate)}</td>
                      <td className="processes-cell">{formatProcesses(inquiry.manufacturingProcesses)}</td>
                      <td>
                        <div className="table-actions">
                          <button className="btn btn-view-small" onClick={() => handleOpenViewModal(inquiry)}>
                            <i className="fas fa-eye"></i>
                          </button>
                          {sentInquiries[inquiry.id] ? (
                            <span className="btn btn-sent-small">
                              <i className="fas fa-check-circle"></i>
                            </span>
                          ) : (
                            <button className="btn btn-send-small" onClick={() => handleOpenPopup(inquiry)}>
                              <i className="fas fa-paper-plane"></i>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* View Modal */}
      {isViewModalOpen && viewInquiry && (
        <div className="popup-overlay" onClick={handleCloseViewModal}>
          <div className="popup-card view-modal" onClick={(e) => e.stopPropagation()}>
            <div className="popup-header">
              <h3 className="popup-title">
                <i className="fas fa-file-invoice"></i>
                Inquiry Details #{viewInquiry.id}
              </h3>
              <button className="close-popup" onClick={handleCloseViewModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="view-modal-content">
              <div className="detail-section">
                <h4><i className="fas fa-info-circle"></i> Basic Information</h4>
                <div className="detail-row">
                  <span className="detail-label">Project Name:</span>
                  <span className="detail-value">{viewInquiry.projectName}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Required Quantity:</span>
                  <span className="detail-value">{viewInquiry.requiredQuantity || 'N/A'} units</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Short Description:</span>
                  <span className="detail-value">{viewInquiry.shortDescription || 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Detailed Description:</span>
                  <span className="detail-value">{viewInquiry.detailedProjectDescription || 'N/A'}</span>
                </div>
              </div>

              <div className="detail-section">
                <h4><i className="fas fa-cogs"></i> Project Specifications</h4>
                <div className="detail-row">
                  <span className="detail-label">Category:</span>
                  <span className="detail-value">{formatCategory(viewInquiry.productCategory)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Industry Sector:</span>
                  <span className="detail-value">{viewInquiry.industrySector || 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Development Stage:</span>
                  <span className="detail-value">{formatStage(viewInquiry.developmentStage)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Budget Range:</span>
                  <span className="detail-value">{formatBudget(viewInquiry.expectedBudgetRange)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Target Delivery:</span>
                  <span className="detail-value">{formatDate(viewInquiry.targetDeliveryDate)}</span>
                </div>
              </div>

              <div className="detail-section">
                <h4><i className="fas fa-map-marker-alt"></i> Location & Requirements</h4>
                <div className="detail-row">
                  <span className="detail-label">Preferred Location:</span>
                  <span className="detail-value">{viewInquiry.preferredLocation || 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Manufacturing Processes:</span>
                  <span className="detail-value">{formatProcesses(viewInquiry.manufacturingProcesses)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Required Materials:</span>
                  <span className="detail-value">{formatMaterials(viewInquiry.requiredMaterials)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Manufacturing Requirements:</span>
                  <span className="detail-value">{viewInquiry.manufacturingRequirements || 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Special Requirements:</span>
                  <span className="detail-value">{viewInquiry.specialRequirements || 'N/A'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Additional Notes:</span>
                  <span className="detail-value">{viewInquiry.additionalNotes || 'N/A'}</span>
                </div>
              </div>

              {viewInquiry.enquiryFiles && viewInquiry.enquiryFiles.length > 0 && (
                <div className="detail-section">
                  <h4><i className="fas fa-paperclip"></i> Attachments</h4>
                  <div className="file-list">
                    {viewInquiry.enquiryFiles.map((file, index) => (
                      <a key={index} href={file} target="_blank" rel="noopener noreferrer" className="file-link">
                        <i className="fas fa-file"></i>
                        Attachment {index + 1}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="view-modal-actions">
              <button className="btn btn-cancel" onClick={handleCloseViewModal}>
                Close
              </button>
              {!sentInquiries[viewInquiry.id] && (
                <button className="btn btn-submit" onClick={() => {
                  handleCloseViewModal();
                  handleOpenPopup(viewInquiry);
                }}>
                  <i className="fas fa-paper-plane"></i> Send Quotation
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Send Quotation Popup */}
      {isPopupOpen && selectedInquiry && (
        <div className="popup-overlay" onClick={handleClosePopup}>
          <div className="popup-card" onClick={(e) => e.stopPropagation()}>
            <div className="popup-header">
              <h3 className="popup-title">
                <i className="fas fa-file-signature"></i> Send Quotation
              </h3>
              <button className="close-popup" onClick={handleClosePopup}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            {/* Quotation Preview */}
            <div className="quotation-preview">
              <div className="preview-row">
                <strong><i className="fas fa-arrow-right"></i> Project:</strong>
                <span>{selectedInquiry.projectName}</span>
              </div>
              <div className="preview-row">
                <strong><i className="fas fa-boxes"></i> Quantity:</strong>
                <span>{selectedInquiry.requiredQuantity || 'N/A'} units</span>
              </div>
              <div className="preview-row">
                <strong><i className="fas fa-money-bill-wave"></i> Budget Range:</strong>
                <span>{formatBudget(selectedInquiry.expectedBudgetRange)}</span>
              </div>
              <div className="preview-row">
                <strong><i className="fas fa-calendar-check"></i> Delivery:</strong>
                <span>{formatDate(selectedInquiry.targetDeliveryDate)}</span>
              </div>
              <div className="preview-row">
                <strong><i className="fas fa-tag"></i> Category:</strong>
                <span>{formatCategory(selectedInquiry.productCategory)}</span>
              </div>
              <div className="preview-row">
                <strong><i className="fas fa-industry"></i> Process:</strong>
                <span>{formatProcesses(selectedInquiry.manufacturingProcesses)}</span>
              </div>
              <div className="preview-row note">
                <strong><i className="fas fa-comment-dots"></i> Note:</strong>
                <span>{selectedInquiry.shortDescription || 'No description'}</span>
              </div>
            </div>

            <form className="popup-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-heading"></i> Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Quotation subject"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-dollar-sign"></i> Amount (USD)
                </label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="e.g. 2450"
                  step="0.01"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-clock"></i> Validity
                </label>
                <select
                  name="validity"
                  value={formData.validity}
                  onChange={handleInputChange}
                  className="form-input"
                >
                  <option value="7 days">7 days</option>
                  <option value="14 days">14 days</option>
                  <option value="30 days">30 days</option>
                  <option value="60 days">60 days</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-envelope"></i> Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-input form-textarea"
                  placeholder="Add a note for the client..."
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-paperclip"></i> Attach (optional)
                </label>
                <input
                  type="text"
                  name="attachment"
                  value={formData.attachment}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="PDF, DOC, or link"
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-cancel"
                  onClick={handleClosePopup}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-submit">
                  <i className="fas fa-paper-plane"></i> Send Quotation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InquiryComponent;