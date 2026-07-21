// CampaignManager.jsx
import React, { useState } from "react";
import {
  Bell,
  Mail,
  MessageCircle,
  Users,
  TrendingUp,
  Calendar,
  Send,
  Edit3,
  Eye,
  Clock,
  Target,
  Zap,
  ChevronDown,
  X,
  Check,
  BarChart3,
  Smartphone,
  Globe,
  User,
} from "lucide-react";
import "./CampaignManager.css";

const CampaignManager = () => {
  const [activeChannel, setActiveChannel] = useState("whatsapp");
  const [selectedAudience, setSelectedAudience] = useState("Repeat customers · Mumbai");
  const [showTemplateBuilder, setShowTemplateBuilder] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [scheduleType, setScheduleType] = useState("schedule");

  // Current date for min date in calendar
  const today = new Date().toISOString().split('T')[0];

  const stats = [
    { label: "Push Notifications", value: "42%", users: "184K", color: "#f59e0b" },
    { label: "SMS Campaigns", value: "28%", users: "92K", color: "#3b82f6" },
    { label: "WhatsApp", value: "71%", users: "64K", color: "#25d366" },
    { label: "Email Marketing", value: "24%", users: "48K", color: "#ef4444" },
  ];

  const channels = [
    { id: "push", label: "Push", icon: Bell },
    { id: "sms", label: "SMS", icon: MessageCircle },
    { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
    { id: "email", label: "Email", icon: Mail },
  ];

  const audienceSegments = [
    "Repeat customers · Mumbai",
    "New users · Delhi",
    "Premium members · All India",
    "Inactive users · Bangalore",
    "Festival shoppers · PAN India",
  ];

  const handleScheduleClick = () => {
    setShowScheduleModal(true);
  };

  const handleScheduleConfirm = () => {
    if (scheduleType === "schedule" && (!selectedDate || !selectedTime)) {
      alert("Please select both date and time for scheduling.");
      return;
    }
    setShowScheduleModal(false);
    // Reset form
    setSelectedDate("");
    setSelectedTime("");
    setScheduleType("schedule");
  };

  return (
    <div className="campaign-manager-container">
      <div className="campaign-manager-wrapper">
        {/* Header */}
        <div className="campaign-header">
          <div className="campaign-header-left">
            <h1 className="campaign-title">
              <BarChart3 className="campaign-title-icon" />
              Campaign Manager
            </h1>
            <p className="campaign-subtitle">Compose, segment and schedule your next blast.</p>
          </div>
          <div className="campaign-header-actions">
            <button className="campaign-btn-outline" onClick={handleScheduleClick}>
              <Calendar className="campaign-btn-icon" />
              Schedule
            </button>
            <button className="campaign-btn-primary" onClick={() => setShowTemplateBuilder(true)}>
              <Zap className="campaign-btn-icon" />
              Template Builder
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="campaign-stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="campaign-stat-card">
              <div className="campaign-stat-header">
                <span className="campaign-stat-label">{stat.label}</span>
                <span className="campaign-stat-value" style={{ color: stat.color }}>
                  {stat.value}
                </span>
              </div>
              <div className="campaign-stat-footer">
                <span className="campaign-stat-users">{stat.users} users</span>
                <div className="campaign-stat-bar">
                  <div 
                    className="campaign-stat-bar-fill" 
                    style={{ width: stat.value, backgroundColor: stat.color }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Campaign Builder */}
        <div className="campaign-builder">
          {/* Left - Template Builder */}
          <div className="campaign-builder-left">
            <div className="campaign-builder-header">
              <h2 className="campaign-builder-title">
                <Edit3 className="campaign-builder-title-icon" />
                Template Builder
              </h2>
              <div className="campaign-builder-time">
                <Clock className="campaign-builder-time-icon" />
                <span>9:41</span>
              </div>
            </div>

            <div className="campaign-builder-body">
              {/* Campaign Preview */}
              <div className="campaign-preview">
                <div className="campaign-preview-header">
                  <div className="campaign-preview-avatar">M</div>
                  <div className="campaign-preview-info">
                    <span className="campaign-preview-name">MAAMAAS</span>
                    <span className="campaign-preview-time">now</span>
                  </div>
                  <ChevronDown className="campaign-preview-more" />
                </div>
                <div className="campaign-preview-content">
                  <h3 className="campaign-preview-title">Diwali Mega Sale—Up to 50% off</h3>
                  <p className="campaign-preview-message">
                    Light up your festival with exclusive savings...
                  </p>
                </div>
              </div>

              {/* Channel Selection */}
              <div className="campaign-channels">
                <span className="campaign-channels-label">Channel</span>
                <div className="campaign-channels-list">
                  {channels.map((channel) => {
                    const Icon = channel.icon;
                    const isActive = activeChannel === channel.id;
                    return (
                      <button
                        key={channel.id}
                        className={`campaign-channel-btn ${isActive ? 'active' : ''}`}
                        onClick={() => setActiveChannel(channel.id)}
                      >
                        <Icon className="campaign-channel-icon" />
                        {channel.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Audience Segment */}
              <div className="campaign-audience">
                <span className="campaign-audience-label">Audience Segment</span>
                <div className="campaign-audience-select">
                  <User className="campaign-audience-icon" />
                  <select 
                    className="campaign-audience-dropdown"
                    value={selectedAudience}
                    onChange={(e) => setSelectedAudience(e.target.value)}
                  >
                    {audienceSegments.map((segment) => (
                      <option key={segment} value={segment}>{segment}</option>
                    ))}
                  </select>
                  <ChevronDown className="campaign-audience-chevron" />
                </div>
              </div>

              {/* WhatsApp Preview */}
              {activeChannel === "whatsapp" && (
                <div className="campaign-whatsapp-preview">
                  <div className="campaign-whatsapp-header">
                    <span className="campaign-whatsapp-badge">WHATSAPP</span>
                    <span className="campaign-whatsapp-title">Title</span>
                  </div>
                  <p className="campaign-whatsapp-message">
                    Hi Aarav! Your favourite biryani is 20% off till midnight
                  </p>
                  <div className="campaign-whatsapp-footer">
                    <span className="campaign-whatsapp-label">Message</span>
                    <p className="campaign-whatsapp-body">
                      Hi {'{{name}}'}, light up your festival with exclusive savings. Tap to shop now → mma.as/diwali
                    </p>
                  </div>
                </div>
              )}

              {/* Schedule Section */}
              <div className="campaign-schedule">
                <div className="campaign-schedule-item">
                  <span className="campaign-schedule-label">Schedule</span>
                  <div className="campaign-schedule-options">
                    <button 
                      className={`campaign-schedule-btn ${scheduleType === 'schedule' ? 'active' : ''}`}
                      onClick={() => setScheduleType('schedule')}
                    >
                      Schedule
                    </button>
                    <button 
                      className={`campaign-schedule-btn ${scheduleType === 'now' ? 'active' : ''}`}
                      onClick={() => setScheduleType('now')}
                    >
                      Send Now
                    </button>
                  </div>
                </div>

                {scheduleType === 'schedule' && (
                  <div className="campaign-schedule-datetime">
                    <div className="campaign-schedule-date">
                      <Calendar className="campaign-schedule-icon" />
                      <input 
                        type="date" 
                        className="campaign-schedule-input"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={today}
                      />
                    </div>
                    <div className="campaign-schedule-time">
                      <Clock className="campaign-schedule-icon" />
                      <input 
                        type="time" 
                        className="campaign-schedule-input"
                        value={selectedTime}
                        onChange={(e) => setSelectedTime(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                <div className="campaign-reach">
                  <div className="campaign-reach-item">
                    <span className="campaign-reach-label">Reach</span>
                    <span className="campaign-reach-value">24,810 users</span>
                  </div>
                  <div className="campaign-reach-item">
                    <span className="campaign-reach-label">Estimated CTR</span>
                    <span className="campaign-reach-value campaign-reach-ctr">7.4%</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="campaign-actions">
                <button className="campaign-action-btn campaign-action-schedule" onClick={handleScheduleClick}>
                  <Calendar className="campaign-action-icon" />
                  Schedule
                </button>
                <button className="campaign-action-btn campaign-action-send">
                  <Send className="campaign-action-icon" />
                  Send Now
                </button>
              </div>
            </div>
          </div>

          {/* Right - Preview */}
          <div className="campaign-builder-right">
            <div className="campaign-preview-card">
              <div className="campaign-preview-card-header">
                <h3 className="campaign-preview-card-title">Preview</h3>
                <button className="campaign-preview-card-btn">
                  <Eye className="campaign-preview-card-icon" />
                </button>
              </div>
              <div className="campaign-preview-card-body">
                <div className="campaign-preview-device">
                  <Smartphone className="campaign-preview-device-icon" />
                  <span>Mobile View</span>
                </div>
                <div className="campaign-preview-mock">
                  <div className="campaign-preview-mock-header">
                    <span className="campaign-preview-mock-time">9:41</span>
                    <div className="campaign-preview-mock-icons">
                      <span>📶</span>
                      <span>📶</span>
                      <span>🔋</span>
                    </div>
                  </div>
                  <div className="campaign-preview-mock-body">
                    <div className="campaign-preview-mock-avatar">M</div>
                    <div className="campaign-preview-mock-content">
                      <div className="campaign-preview-mock-name">MAAMAAS</div>
                      <div className="campaign-preview-mock-time">now</div>
                      <div className="campaign-preview-mock-title">Diwali Mega Sale—Up to 50% off</div>
                      <div className="campaign-preview-mock-message">
                        Light up your festival with exclusive savings...
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="campaign-footer">
          <span>⚡ Campaign Manager · real-time analytics · </span>
          <span className="campaign-footer-version">v3.0</span>
        </div>
      </div>

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="campaign-modal-overlay" onClick={() => setShowScheduleModal(false)}>
          <div className="campaign-modal-content campaign-schedule-modal" onClick={(e) => e.stopPropagation()}>
            <button className="campaign-modal-close" onClick={() => setShowScheduleModal(false)}>
              <X className="campaign-modal-close-icon" />
            </button>
            
            <div className="campaign-modal-header">
              <h2 className="campaign-modal-title">
                <Calendar className="campaign-modal-title-icon" />
                Schedule Campaign
              </h2>
              <p className="campaign-modal-subtitle">Choose when you want to send your campaign.</p>
            </div>

            <div className="campaign-modal-body">
              {/* Schedule Type */}
              <div className="campaign-schedule-type">
                <button 
                  className={`campaign-schedule-type-btn ${scheduleType === 'now' ? 'active' : ''}`}
                  onClick={() => setScheduleType('now')}
                >
                  <Zap className="campaign-schedule-type-icon" />
                  <div>
                    <span className="campaign-schedule-type-label">Send Now</span>
                    <span className="campaign-schedule-type-desc">Send immediately</span>
                  </div>
                </button>
                <button 
                  className={`campaign-schedule-type-btn ${scheduleType === 'schedule' ? 'active' : ''}`}
                  onClick={() => setScheduleType('schedule')}
                >
                  <Calendar className="campaign-schedule-type-icon" />
                  <div>
                    <span className="campaign-schedule-type-label">Schedule</span>
                    <span className="campaign-schedule-type-desc">Choose date & time</span>
                  </div>
                </button>
              </div>

              {/* Date & Time Picker */}
              {scheduleType === 'schedule' && (
                <div className="campaign-schedule-picker">
                  <div className="campaign-schedule-picker-group">
                    <label className="campaign-schedule-picker-label">
                      <Calendar className="campaign-schedule-picker-icon" />
                      Date
                    </label>
                    <input 
                      type="date" 
                      className="campaign-schedule-picker-input"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={today}
                    />
                  </div>
                  <div className="campaign-schedule-picker-group">
                    <label className="campaign-schedule-picker-label">
                      <Clock className="campaign-schedule-picker-icon" />
                      Time
                    </label>
                    <input 
                      type="time" 
                      className="campaign-schedule-picker-input"
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* Campaign Summary */}
              <div className="campaign-schedule-summary">
                <div className="campaign-schedule-summary-item">
                  <span className="campaign-schedule-summary-label">Channel</span>
                  <span className="campaign-schedule-summary-value">
                    {channels.find(c => c.id === activeChannel)?.label || 'WhatsApp'}
                  </span>
                </div>
                <div className="campaign-schedule-summary-item">
                  <span className="campaign-schedule-summary-label">Audience</span>
                  <span className="campaign-schedule-summary-value">{selectedAudience}</span>
                </div>
                <div className="campaign-schedule-summary-item">
                  <span className="campaign-schedule-summary-label">Reach</span>
                  <span className="campaign-schedule-summary-value">24,810 users</span>
                </div>
                {scheduleType === 'schedule' && selectedDate && selectedTime && (
                  <div className="campaign-schedule-summary-item">
                    <span className="campaign-schedule-summary-label">Scheduled for</span>
                    <span className="campaign-schedule-summary-value campaign-schedule-summary-highlight">
                      {new Date(selectedDate + 'T' + selectedTime).toLocaleString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="campaign-modal-form-actions">
                <button className="campaign-modal-btn-secondary" onClick={() => setShowScheduleModal(false)}>
                  Cancel
                </button>
                <button className="campaign-modal-btn-primary" onClick={handleScheduleConfirm}>
                  {scheduleType === 'now' ? (
                    <>
                      <Send className="campaign-modal-btn-icon" />
                      Send Now
                    </>
                  ) : (
                    <>
                      <Calendar className="campaign-modal-btn-icon" />
                      Schedule Campaign
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Template Builder Modal */}
      {showTemplateBuilder && (
        <div className="campaign-modal-overlay" onClick={() => setShowTemplateBuilder(false)}>
          <div className="campaign-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="campaign-modal-close" onClick={() => setShowTemplateBuilder(false)}>
              <X className="campaign-modal-close-icon" />
            </button>
            
            <div className="campaign-modal-header">
              <h2 className="campaign-modal-title">
                <Edit3 className="campaign-modal-title-icon" />
                Template Builder
              </h2>
              <p className="campaign-modal-subtitle">Compose, segment and schedule your next blast.</p>
            </div>

            <div className="campaign-modal-body">
              <div className="campaign-modal-preview">
                <div className="campaign-modal-preview-header">
                  <div className="campaign-modal-preview-avatar">M</div>
                  <div className="campaign-modal-preview-info">
                    <span className="campaign-modal-preview-name">MAAMAAS</span>
                    <span className="campaign-modal-preview-time">now</span>
                  </div>
                </div>
                <div className="campaign-modal-preview-content">
                  <h3 className="campaign-modal-preview-title">Diwali Mega Sale—Up to 50% off</h3>
                  <p className="campaign-modal-preview-message">
                    Light up your festival with exclusive savings...
                  </p>
                </div>
              </div>

              <div className="campaign-modal-form">
                <div className="campaign-modal-form-group">
                  <label className="campaign-modal-form-label">Campaign Name</label>
                  <input 
                    type="text" 
                    className="campaign-modal-form-input" 
                    placeholder="Diwali Mega Sale Campaign"
                    defaultValue="Diwali Mega Sale—Up to 50% off"
                  />
                </div>

                <div className="campaign-modal-form-group">
                  <label className="campaign-modal-form-label">Channel</label>
                  <div className="campaign-modal-channels">
                    {channels.map((channel) => {
                      const Icon = channel.icon;
                      return (
                        <button
                          key={channel.id}
                          className={`campaign-modal-channel-btn ${activeChannel === channel.id ? 'active' : ''}`}
                          onClick={() => setActiveChannel(channel.id)}
                        >
                          <Icon className="campaign-modal-channel-icon" />
                          {channel.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="campaign-modal-form-group">
                  <label className="campaign-modal-form-label">Audience Segment</label>
                  <select className="campaign-modal-form-select" value={selectedAudience} onChange={(e) => setSelectedAudience(e.target.value)}>
                    {audienceSegments.map((segment) => (
                      <option key={segment} value={segment}>{segment}</option>
                    ))}
                  </select>
                </div>

                <div className="campaign-modal-form-group">
                  <label className="campaign-modal-form-label">Message</label>
                  <textarea 
                    className="campaign-modal-form-textarea" 
                    rows="4"
                    placeholder="Hi {{name}}, light up your festival with exclusive savings. Tap to shop now → mma.as/diwali"
                    defaultValue="Hi {{name}}, light up your festival with exclusive savings. Tap to shop now → mma.as/diwali"
                  />
                </div>

                <div className="campaign-modal-form-actions">
                  <button className="campaign-modal-btn-secondary" onClick={() => setShowTemplateBuilder(false)}>
                    Cancel
                  </button>
                  <button className="campaign-modal-btn-primary">
                    <Send className="campaign-modal-btn-icon" />
                    Send Campaign
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CampaignManager;