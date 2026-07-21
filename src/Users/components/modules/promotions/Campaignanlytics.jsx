import React, { useEffect, useState } from "react";
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from "recharts";
import { FaEye, FaChartLine, FaMousePointer, FaUserPlus } from "react-icons/fa";
// import { MAIN_API } from "../../../config/api";
const cardColors = [
    "rgb(255 255 255)",
    "rgb(255 255 255)",
    "rgb(255 255 255)",
    "rgb(255 255 255)",
];

const COLORS = ["#e66d33", "#4caf50"];

const Card = ({ children, bg }) => (
    <div style={{
        width: "100%",
        minHeight: "120px",
        borderRadius: "16px",
        background: bg || "#f3f4f6",
        color: "#111827",   // dark text like image
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",  // soft shadow
        border: "1px solid #e5e7eb" // subtle border like image
    }}>
        {children}
    </div>
);

const CardContent = ({ children }) => (
    <div style={{ padding: "20px", background: "rgb(255 255 255)" }}>{children}</div>
);

export default function MarketingDashboard() {

    const [apiData, setApiData] = useState({});
    const [filterType, setFilterType] = useState("ALL");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [showDatePopup, setShowDatePopup] = useState(false);

    useEffect(() => {
        const fetchData =  () => {
            
        };

        fetchData();
    }, []);

    // 🔥 DATE FILTER
    const isWithinDate = (dateStr) => {
        if (!dateStr) return true;

        const today = new Date();
        const itemDate = new Date(dateStr);

        if (filterType === "TODAY") return itemDate.toDateString() === today.toDateString();

        if (filterType === "YESTERDAY") {
            const yest = new Date();
            yest.setDate(today.getDate() - 1);
            return itemDate.toDateString() === yest.toDateString();
        }

        if (filterType === "WEEK") {
            const weekAgo = new Date();
            weekAgo.setDate(today.getDate() - 7);
            return itemDate >= weekAgo && itemDate <= today;
        }

        if (filterType === "CUSTOM") {
            if (!startDate || !endDate) return true;
            return itemDate >= new Date(startDate) && itemDate <= new Date(endDate);
        }

        return true;
    };
    const statIcons = [
        <FaEye />,           // Total Reach (views)
        <FaChartLine />,     // Views / analytics
        <FaMousePointer />,  // Clicks
        <FaUserPlus />       // Leads
    ];
    const filteredTimeSeries =
        apiData?.timeSeries?.filter((d) => isWithinDate(d.date)) || [];

    const lineData = filteredTimeSeries.map((item) => ({
        name: item.date,
        reach: item.views,
        clicks: item.clicks,
    }));

    const pieData = [
        { name: "Reach", value: lineData.reduce((sum, d) => sum + d.reach, 0) },
        { name: "Clicks", value: lineData.reduce((sum, d) => sum + d.clicks, 0) },
    ];

    const stats = [
        { label: "Total Reach", value: apiData?.totalReach || 0 },
        { label: "Views", value: apiData?.totalViews || 0 },
        { label: "Clicks", value: apiData?.totalClicks || 0 },
        { label: "Leads", value: apiData?.totalLeads || 0 },
    ];

    return (
        <div style={{ padding: "20px", background: "rgb(255 255 255)" }}>

            {/* ✅ FILTER */}
            <div style={{ display: "flex", justifyContent: "flex-end", position: "relative" }}>
                <select
                    value={filterType}
                    onChange={(e) => {
                        const value = e.target.value;
                        setFilterType(value);

                        if (value === "CUSTOM") {
                            setShowDatePopup(true);
                        } else {
                            setShowDatePopup(false);
                        }
                    }}
                    style={{
                        padding: "8px 14px",
                        borderRadius: "6px",
                        fontSize: "16px",
                        height: "35px",
                        border: "1px solid #ccc",
                        cursor: "pointer"
                    }}
                >
                    <option value="ALL">ALL</option>
                    <option value="TODAY">TODAY</option>
                    <option value="YESTERDAY">YESTERDAY</option>
                    <option value="WEEK">WEEK</option>
                    <option value="CUSTOM">CUSTOM</option>
                </select>

                {/* ✅ ONLY ONE POPUP */}
                {showDatePopup && filterType === "CUSTOM" && (
                    <div style={{
                        position: "absolute",
                        top: "45px",
                        right: 0,
                        background: "#fff",
                        padding: "15px",
                        borderRadius: "8px",
                        width: "260px",
                        boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                        zIndex: 100
                    }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                            />
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                            />
                        </div>

                        <div style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            marginTop: "10px",
                            gap: "8px"
                        }}>
                            <button onClick={() => setShowDatePopup(false)}>
                                Cancel
                            </button>

                            <button
                                onClick={() => setShowDatePopup(false)}
                                style={{
                                    background: "#e66d33",
                                    color: "#fff",
                                    border: "none",
                                    padding: "5px 10px",
                                    borderRadius: "4px"
                                }}
                            >
                                Apply
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* ✅ STATS */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "18px",
                margin: "20px 0"
            }}>
                {stats.map((item, i) => (
                    <Card key={i} bg={cardColors[i]}>
                        <CardContent>
                            <div style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            }}>

                                {/* LEFT CONTENT */}
                                <div>
                                    <p style={{
                                        color: "#6b7280",
                                        fontSize: "14px",
                                        marginBottom: "6px"
                                    }}>
                                        {item.label}
                                    </p>

                                    <h2 style={{
                                        fontWeight: "700",
                                        fontSize: "22px",
                                        color: "#111827"
                                    }}>
                                        {item.value}
                                    </h2>
                                </div>

                                {/* RIGHT ICON */}
                                <div style={{
                                    width: "45px",
                                    height: "45px",
                                    borderRadius: "12px",
                                    background: "#fff7ed",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "18px",
                                    color: "#ea580c"
                                }}>
                                    {statIcons[i]}
                                </div>

                            </div>
                        </CardContent>
                    </Card>
                ))}

            </div>

            {/* ✅ CHARTS */}
            <div className="grid-container" style={{ display: "grid", gridTemplateColumns: window.innerWidth < 769 ? " " : "1fr 1fr", gap: "20px", background: "rgb(255 255 255)" }}>
                <Card style=
                    {{ background: "rgb(255 255 255)" }}>
                    <CardContent>
                        <h3>Reach & Clicks</h3>
                        <div style={{ height: "250px" }}>
                            <ResponsiveContainer>
                                <LineChart data={lineData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="reach" strokeWidth={3} />
                                    <Line type="monotone" dataKey="clicks" strokeWidth={3} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent>
                        <h3>Reach vs Clicks</h3>
                        <div style={{ height: "250px" }}>
                            <ResponsiveContainer>
                                <PieChart>
                                    <Pie data={pieData} dataKey="value" outerRadius={80} label>
                                        {pieData.map((entry, index) => (
                                            <Cell key={index} fill={COLORS[index]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

        </div>
    );
}