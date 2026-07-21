import React, { useState, useMemo } from "react";
import "./LeadGeneration.css";

import AddIcon from "@mui/icons-material/Add";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import PhoneForwardedOutlinedIcon from "@mui/icons-material/PhoneForwardedOutlined";
import CurrencyRupeeOutlinedIcon from "@mui/icons-material/CurrencyRupeeOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

const leadData = [
    {
        initials: "AS",
        name: "Aarav Sharma",
        phone: "+91 98•••32",
        interested: "Wedding Catering",
        city: "Mumbai",
        source: "WhatsApp",
        status: "Hot",
        assigned: "Priya",
    },
    {
        initials: "DM",
        name: "Diya Mehta",
        phone: "+91 90•••11",
        interested: "Salon Combo",
        city: "Pune",
        source: "App Banner",
        status: "Warm",
        assigned: "Rohan",
    },
    {
        initials: "KI",
        name: "Karan Iyer",
        phone: "+91 99•••70",
        interested: "Biryani Family Pack",
        city: "Hyderabad",
        source: "QR Campaign",
        status: "Hot",
        assigned: "Priya",
    },
    {
        initials: "NK",
        name: "Neha Kapoor",
        phone: "+91 87•••45",
        interested: "Home Cleaning",
        city: "Bengaluru",
        source: "Popup",
        status: "Cold",
        assigned: "Aditya",
    },
    {
        initials: "RV",
        name: "Rahul Verma",
        phone: "+91 95•••18",
        interested: "AC Service",
        city: "Delhi",
        source: "Nearby Ad",
        status: "Warm",
        assigned: "Rohan",
    },
    {
        initials: "SR",
        name: "Sneha Rao",
        phone: "+91 96•••82",
        interested: "Birthday Cake",
        city: "Chennai",
        source: "WhatsApp",
        status: "Hot",
        assigned: "Aditya",
    },
];

export default function LeadGenerationDashboard({
    onNavigate,
}) {
    const [searchTerm, setSearchTerm] = useState("");






    const filteredLeads = useMemo(() => {
        return leadData.filter((lead) =>
            `${lead.name} ${lead.phone} ${lead.city} ${lead.interested}`
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    const handleCall = (phone) => {
        const cleanPhone = phone.replace(/\D/g, "");
        window.location.href = `tel:${cleanPhone}`;
    };

    const handleWhatsApp = (phone, name) => {
        const cleanPhone = phone.replace(/\D/g, "");

        const message = encodeURIComponent(
            `Hello ${name}, Thank you for your interest.`
        );

        window.open(
            `https://wa.me/${cleanPhone}?text=${message}`,
            "_blank"
        );
    };

    const handleExport = () => {
        const headers = [
            "Name",
            "Phone",
            "Interested In",
            "City",
            "Source",
            "Status",
            "Assigned",
        ];

        const rows = filteredLeads.map((lead) => [
            lead.name,
            lead.phone,
            lead.interested,
            lead.city,
            lead.source,
            lead.status,
            lead.assigned,
        ]);

        const csvContent = [
            headers.join(","),
            ...rows.map((row) => row.join(",")),
        ].join("\n");

        const blob = new Blob(
            [csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const link = document.createElement("a");

        link.href = URL.createObjectURL(blob);
        link.download = "Lead_Report.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    return (
        <div className="leadDashRoot">

            <div className="leadDashHeader">
                <div>
                    <span className="leadDashBadge">LEADS</span>


                </div>

                <button
                    className="leadDashAddBtn"
                    onClick={() =>
                        onNavigate && onNavigate("CREATE CAMPAIGN")
                    }
                >
                    <AddIcon />
                    New Lead Campaign
                </button>
            </div>

            <div className="leadDashStatsGrid">

                <div className="leadDashCard">
                    <div className="leadDashCardTop">
                        <div>
                            <h5>TOTAL LEADS</h5>
                            <h2>1,284</h2>
                        </div>

                        {/* <div className="leadDashIcon orange">
                            <PeopleOutlineIcon />
                        </div> */}
                    </div>

                    <span className="leadDashGrowth">
                        ↗ +12%
                    </span>
                </div>

                <div className="leadDashCard">
                    <div className="leadDashCardTop">
                        <div>
                            <h5>HOT LEADS</h5>
                            <h2>312</h2>
                        </div>

                        <div className="leadDashIcon gray">
                            <LocalFireDepartmentOutlinedIcon />
                        </div>
                    </div>

                    <span className="leadDashGrowth">
                        ↗ +24%
                    </span>
                </div>

                <div className="leadDashCard">
                    <div className="leadDashCardTop">
                        <div>
                            <h5>CONVERSION</h5>
                            <h2>34%</h2>
                        </div>

                        <div className="leadDashIcon green">
                            <TrendingUpOutlinedIcon />
                        </div>
                    </div>

                    <span className="leadDashGrowth">
                        ↗ +6%
                    </span>
                </div>

                <div className="leadDashCard">
                    <div className="leadDashCardTop">
                        <div>
                            <h5>FOLLOW-UPS</h5>
                            <h2>48</h2>
                        </div>

                        <div className="leadDashIcon blue">
                            <PhoneForwardedOutlinedIcon />
                        </div>
                    </div>

                    <span className="leadDashLoss">
                        ↘ -4
                    </span>
                </div>

                <div className="leadDashCard">
                    <div className="leadDashCardTop">
                        <div>
                            <h5>REVENUE</h5>
                            <h2>₹4.2L</h2>
                        </div>

                        <div className="leadDashIcon green">
                            <CurrencyRupeeOutlinedIcon />
                        </div>
                    </div>

                    <span className="leadDashGrowth">
                        ↗ +18%
                    </span>
                </div>

            </div>

            <div className="leadDashTableCard">



                <div className="leadDashTableWrapper">

                    <table className="leadDashTable">

                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Interested In</th>
                                <th>City</th>
                                <th>Source</th>
                                <th>Status</th>
                                <th>Assigned</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {leadData.map((lead, index) => (
                                <tr key={index}>
                                    <td>
                                        <div className="leadDashUser">
                                            <div className="leadDashAvatar">
                                                {lead.initials}
                                            </div>

                                            <div>
                                                <h4>{lead.name}</h4>
                                                <p>{lead.phone}</p>
                                            </div>
                                        </div>
                                    </td>

                                    <td>{lead.interested}</td>
                                    <td>{lead.city}</td>

                                    <td>
                                        <span className="leadDashSourceTag">
                                            {lead.source}
                                        </span>
                                    </td>

                                    <td>
                                        <span
                                            className={`leadDashStatus ${lead.status.toLowerCase()}`}
                                        >
                                            {lead.status}
                                        </span>
                                    </td>

                                    <td>{lead.assigned}</td>

                                    <td>
                                        <div className="leadDashActionIcons">

                                            <CallOutlinedIcon
                                                onClick={() => handleCall(lead.phone)}
                                                style={{
                                                    cursor: "pointer",
                                                }}
                                            />

                                            <WhatsAppIcon
                                                onClick={() =>
                                                    handleWhatsApp(
                                                        lead.phone,
                                                        lead.name
                                                    )
                                                }
                                                style={{
                                                    cursor: "pointer",
                                                    color: "#25D366",
                                                }}
                                            />

                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}