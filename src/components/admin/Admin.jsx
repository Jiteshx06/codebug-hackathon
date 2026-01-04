import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const API_BASE = "https://codebug-backend.vercel.app/api";

const SECTION_SCHEMAS = {
    schedule: [
        { key: "day", label: "Day", type: "text" },
        { key: "title", label: "Title", type: "text" },
        { key: "details", label: "Details", type: "textarea" }
    ],
    agenda: [
        { key: "title", label: "Title", type: "text" },
        { key: "details", label: "Details", type: "textarea" }
    ],
    sponsors: [
        { key: "name", label: "Name", type: "text" },
        { key: "details", label: "Details", type: "text" },
        { key: "photo_url", label: "Logo URL", type: "text" }
    ],
    technical_coordinators: [
        { key: "name", label: "Name", type: "text" },
        { key: "role", label: "Role", type: "text" },
        { key: "phone", label: "Phone", type: "text" },
        { key: "email", label: "Email", type: "text" },
        { key: "photo_url", label: "Photo URL", type: "text" }
    ],
    conveners: [
        { key: "name", label: "Name", type: "text" },
        { key: "role", label: "Role", type: "text" },
        { key: "photo_url", label: "Photo URL", type: "text" }
    ],
    developers: [
        { key: "name", label: "Name", type: "text" },
        { key: "role", label: "Role", type: "text" },
        { key: "photo_url", label: "Photo URL", type: "text" }
    ],
    faqs: [
        { key: "question", label: "Question", type: "text" },
        { key: "answer", label: "Answer", type: "textarea" }
    ]
};

const SectionEditor = ({ sectionName, items, onRefresh }) => {
    const schema = SECTION_SCHEMAS[sectionName];
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({});

    // Initialize form with empty values
    useEffect(() => {
        const initialData = {};
        schema.forEach(field => initialData[field.key] = "");
        setFormData(initialData);
    }, [schema]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleEdit = (item) => {
        setEditingId(item._id);
        const editData = {};
        schema.forEach(field => editData[field.key] = item[field.key] || "");
        setFormData(editData);
    };

    const handleCancel = () => {
        setEditingId(null);
        const initialData = {};
        schema.forEach(field => initialData[field.key] = "");
        setFormData(initialData);
    };

    const handleSubmit = async () => {
        const endpoint = editingId
            ? `${API_BASE}/website-data/section/update`
            : `${API_BASE}/website-data/section/create`;

        const payload = {
            section: sectionName,
            item: formData
        };
        if (editingId) payload.id = editingId;

        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (data.success) {
                onRefresh();
                handleCancel();
            } else {
                alert("Error: " + data.message);
            }
        } catch (err) {
            alert("Network error");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            const res = await fetch(`${API_BASE}/website-data/section/delete`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ section: sectionName, id })
            });
            const data = await res.json();
            if (data.success) {
                onRefresh();
            } else {
                alert("Error: " + data.message);
            }
        } catch (err) {
            alert("Network error");
        }
    };

    return (
        <div className="mb-12">
            <h3 className="text-2xl text-[#a9e93f] mb-6 capitalize font-['Press_Start_2P'] border-b-2 border-[#a9e93f] pb-2">
                {sectionName.replace('_', ' ')}
            </h3>

            {/* Form */}
            <div className="bg-[#0b0b1e] border border-[#5c6eea] p-6 mb-8 shadow-[4px_4px_0_#5c6eea]">
                <h4 className="text-white mb-4 text-xl">{editingId ? "Edit Item" : "Add New Item"}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {schema.map(field => (
                        <div key={field.key} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                            <label className="block text-[#a9e93f] mb-2 text-sm uppercase">{field.label}</label>
                            {field.type === 'textarea' ? (
                                <textarea
                                    name={field.key}
                                    value={formData[field.key] || ""}
                                    onChange={handleChange}
                                    className="w-full bg-[#1a1a1a] text-white p-3 border border-[#5c6eea] focus:border-[#ce4df0] outline-none h-24"
                                />
                            ) : (
                                <input
                                    type="text"
                                    name={field.key}
                                    value={formData[field.key] || ""}
                                    onChange={handleChange}
                                    className="w-full bg-[#1a1a1a] text-white p-3 border border-[#5c6eea] focus:border-[#ce4df0] outline-none"
                                />
                            )}
                        </div>
                    ))}
                </div>
                <div className="flex gap-4">
                    <button onClick={handleSubmit} className="px-6 py-2 bg-[#ce4df0] text-white hover:bg-[#b035d0] transition-colors">
                        {editingId ? "Update" : "Add"}
                    </button>
                    {editingId && (
                        <button onClick={handleCancel} className="px-6 py-2 bg-gray-600 text-white hover:bg-gray-500 transition-colors">
                            Cancel
                        </button>
                    )}
                </div>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 gap-4">
                {items?.map(item => (
                    <div key={item._id} className="bg-[#1a1a1a] p-4 border-l-4 border-[#a9e93f] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="flex-1">
                            {schema.map(field => (
                                <div key={field.key} className="mb-1">
                                    <span className="text-gray-400 text-sm mr-2">{field.label}:</span>
                                    <span className="text-white">{item[field.key]}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => handleEdit(item)} className="px-4 py-2 border border-[#5c6eea] text-[#5c6eea] hover:bg-[#5c6eea] hover:text-white transition-colors text-sm">
                                Edit
                            </button>
                            <button onClick={() => handleDelete(item._id)} className="px-4 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-colors text-sm">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Admin = () => {
    const [token, setToken] = useState(localStorage.getItem("adminToken"));
    const [activeTab, setActiveTab] = useState("teams");
    const [teams, setTeams] = useState([]);
    const [websiteData, setWebsiteData] = useState({});
    const [loading, setLoading] = useState(false);

    // Auth State
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    // Website Details State
    const [detailsForm, setDetailsForm] = useState({
        title: "",
        short_details: "",
        date_time: ""
    });

    useEffect(() => {
        if (token) {
            if (activeTab === "teams") fetchTeams();
            else fetchWebsiteData();
        }
    }, [activeTab, token]);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("https://codebug-backend.vercel.app/api/admin/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            if (data.success) {
                localStorage.setItem("adminToken", data.token);
                setToken(data.token);
            } else {
                alert(data.message);
            }
        } catch (err) {
            alert("Login failed");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        setToken(null);
    };

    const fetchTeams = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/team/get-all`, { method: "POST" });
            const data = await res.json();
            if (data.success) setTeams(data.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const fetchWebsiteData = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/website-data/get`, { method: "POST" });
            const data = await res.json();
            if (data.success) {
                setWebsiteData(data.data);
                setDetailsForm({
                    title: data.data.title || "",
                    short_details: data.data.short_details || "",
                    date_time: data.data.date_time || ""
                });
            }
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const handleDetailsUpdate = async () => {
        try {
            const res = await fetch(`${API_BASE}/website-data/update`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(detailsForm)
            });
            const data = await res.json();
            if (data.success) alert("Website details updated!");
        } catch (err) { alert("Error updating details"); }
    };

    if (!token) {
        return (
            <div className="min-h-screen bg-[#030402] flex items-center justify-center font-['VT323']">
                <div className="bg-[#0b0b1e] p-8 border-2 border-[#5c6eea] shadow-[8px_8px_0_#5c6eea] max-w-md w-full">
                    <h1 className="text-3xl text-white mb-6 font-['Press_Start_2P'] text-center text-[#ce4df0]">
                        Admin Login
                    </h1>
                    <form onSubmit={handleLogin} className="flex flex-col gap-4">
                        <div>
                            <label className="text-[#a9e93f] block mb-2">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-[#1a1a1a] text-white p-3 border border-white outline-none focus:border-[#ce4df0]"
                            />
                        </div>
                        <div>
                            <label className="text-[#a9e93f] block mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#1a1a1a] text-white p-3 border border-white outline-none focus:border-[#ce4df0]"
                            />
                        </div>
                        <button type="submit" className="mt-4 bg-[#ce4df0] text-white py-3 font-['Press_Start_2P'] text-sm hover:bg-[#b035d0] border-2 border-white shadow-[4px_4px_0_white] active:translate-y-1 active:shadow-none transition-all">
                            LOGIN
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#030402] p-4 md:p-8 mt-20 font-['VT323']">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-white font-['Press_Start_2P'] text-[#ce4df0]">
                    Admin Dashboard
                </h1>
                <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 font-bold font-['Press_Start_2P'] text-xs border-2 border-white shadow-[4px_4px_0_white] hover:bg-red-700">
                    LOGOUT
                </button>
            </div>

            <div className="flex justify-center flex-wrap gap-4 mb-8">
                <button
                    onClick={() => setActiveTab("teams")}
                    className={`px-6 py-3 border-2 ${activeTab === "teams" ? "bg-[#5c6eea] border-white text-white shadow-[4px_4px_0_white]" : "bg-black border-[#5c6eea] text-[#5c6eea]"} font-['Press_Start_2P'] text-xs transition-all`}
                >
                    Registered Teams
                </button>
                <button
                    onClick={() => setActiveTab("content")}
                    className={`px-6 py-3 border-2 ${activeTab === "content" ? "bg-[#a9e93f] border-white text-black shadow-[4px_4px_0_white]" : "bg-black border-[#a9e93f] text-[#a9e93f]"} font-['Press_Start_2P'] text-xs transition-all`}
                >
                    Website Content
                </button>
            </div>

            {loading && <div className="text-center text-white text-2xl animate-pulse">Loading...</div>}

            {!loading && activeTab === "teams" && (
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-[#5c6eea] text-xl bg-[#0b0b1e] text-white">
                        <thead>
                            <tr className="bg-[#1a1a1a] text-[#a9e93f]">
                                <th className="border border-[#5c6eea] p-4">Team</th>
                                <th className="border border-[#5c6eea] p-4">Leader</th>
                                <th className="border border-[#5c6eea] p-4">College</th>
                                <th className="border border-[#5c6eea] p-4">Members</th>
                                <th className="border border-[#5c6eea] p-4">Contact</th>
                            </tr>
                        </thead>
                        <tbody>
                            {teams.map((team) => (
                                <tr key={team._id} className="hover:bg-[#2a2a2a]">
                                    <td className="border border-[#5c6eea] p-4">{team.team_name}</td>
                                    <td className="border border-[#5c6eea] p-4">{team.leader.name}</td>
                                    <td className="border border-[#5c6eea] p-4">{team.college_name}</td>
                                    <td className="border border-[#5c6eea] p-4 text-sm">
                                        {[team.member2?.name, team.member3?.name, team.member4?.name].filter(Boolean).join(", ")}
                                    </td>
                                    <td className="border border-[#5c6eea] p-4 text-sm">
                                        {team.leader.phone}<br />{team.leader.email}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {!loading && activeTab === "content" && (
                <div className="max-w-5xl mx-auto">
                    {/* General Details */}
                    <div className="bg-[#0b0b1e] border-2 border-white p-6 mb-12 shadow-[8px_8px_0_white]">
                        <h3 className="text-2xl text-white mb-6 font-['Press_Start_2P']">General Info</h3>
                        <div className="grid gap-4">
                            <div>
                                <label className="text-[#a9e93f]">Event Title</label>
                                <input
                                    value={detailsForm.title}
                                    onChange={(e) => setDetailsForm({ ...detailsForm, title: e.target.value })}
                                    className="w-full bg-[#1a1a1a] text-white p-3 border border-gray-600 mt-2"
                                />
                            </div>
                            <div>
                                <label className="text-[#a9e93f]">Short Details</label>
                                <textarea
                                    value={detailsForm.short_details}
                                    onChange={(e) => setDetailsForm({ ...detailsForm, short_details: e.target.value })}
                                    className="w-full bg-[#1a1a1a] text-white p-3 border border-gray-600 mt-2"
                                />
                            </div>
                            <button onClick={handleDetailsUpdate} className="bg-[#5c6eea] text-white px-6 py-2 w-fit font-bold hover:bg-[#4a5bc4]">
                                Update General Info
                            </button>
                        </div>
                    </div>

                    {/* Dynamic Sections */}
                    {Object.keys(SECTION_SCHEMAS).map(section => (
                        <SectionEditor
                            key={section}
                            sectionName={section}
                            items={websiteData[section]}
                            onRefresh={fetchWebsiteData}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Admin;
