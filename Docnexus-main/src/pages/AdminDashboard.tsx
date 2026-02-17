import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
    Users,
    FileText,
    BarChart3,
    Settings,
    LogOut,
    Shield,
    Activity,
    TrendingUp,
    Clock,
    Download,
    Upload,
    Database,
    Key,
    Bell,
    ChevronRight,
} from "lucide-react";

// Stat Card Component
function StatCard({
    icon: Icon,
    title,
    value,
    change,
    trend,
}: {
    icon: any;
    title: string;
    value: string;
    change: string;
    trend: "up" | "down";
}) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-card border rounded-xl p-6 shadow-sm hover:shadow-elevated transition-all"
        >
            <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10">
                    <Icon className="w-6 h-6 text-primary" />
                </div>
                <span
                    className={`text-sm font-medium flex items-center gap-1 ${trend === "up" ? "text-green-600" : "text-red-600"
                        }`}
                >
                    <TrendingUp
                        className={`w-4 h-4 ${trend === "down" ? "rotate-180" : ""}`}
                    />
                    {change}
                </span>
            </div>
            <h3 className="text-2xl font-bold mb-1">{value}</h3>
            <p className="text-sm text-muted-foreground">{title}</p>
        </motion.div>
    );
}

// Recent Activity Item
function ActivityItem({
    action,
    user,
    time,
}: {
    action: string;
    user: string;
    time: string;
}) {
    return (
        <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent/5 transition-colors">
            <div className="w-2 h-2 rounded-full bg-primary mt-2" />
            <div className="flex-1">
                <p className="text-sm">
                    <span className="font-medium">{user}</span> {action}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{time}</p>
            </div>
        </div>
    );
}

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("overview");

    useEffect(() => {
        // Check authentication
        const token = localStorage.getItem("adminToken");
        if (!token) {
            navigate("/admin/login");
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
    };

    const tabs = [
        { id: "overview", label: "Overview", icon: BarChart3 },
        { id: "users", label: "Users", icon: Users },
        { id: "documents", label: "Documents", icon: FileText },
        { id: "api", label: "API Keys", icon: Key },
        { id: "settings", label: "Settings", icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur-sm">
                <div className="container-fluid py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <Shield className="w-6 h-6 text-primary" />
                                <h1 className="font-heading text-xl font-bold">Admin Dashboard</h1>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="relative p-2 rounded-lg hover:bg-accent/10 transition-colors">
                                <Bell className="w-5 h-5" />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                            </button>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors text-sm font-medium"
                            >
                                <LogOut className="w-4 h-4" />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container-fluid py-8">
                {/* Tabs */}
                <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${activeTab === tab.id
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-card border hover:bg-accent/10"
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Overview Tab */}
                {activeTab === "overview" && (
                    <motion.div
                        key="overview"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <StatCard
                                icon={Users}
                                title="Total Users"
                                value="12,458"
                                change="+12.5%"
                                trend="up"
                            />
                            <StatCard
                                icon={FileText}
                                title="Documents Processed"
                                value="89,342"
                                change="+8.2%"
                                trend="up"
                            />
                            <StatCard
                                icon={Activity}
                                title="API Calls Today"
                                value="23,891"
                                change="-2.4%"
                                trend="down"
                            />
                            <StatCard
                                icon={Database}
                                title="Storage Used"
                                value="156 GB"
                                change="+15.3%"
                                trend="up"
                            />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Recent Activity */}
                            <div className="lg:col-span-2 bg-card border rounded-xl p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="font-heading text-xl font-bold">Recent Activity</h2>
                                    <button className="text-sm text-primary hover:underline">
                                        View All
                                    </button>
                                </div>
                                <div className="space-y-2">
                                    <ActivityItem
                                        user="John Doe"
                                        action="uploaded 5 PDF documents"
                                        time="2 minutes ago"
                                    />
                                    <ActivityItem
                                        user="Sarah Smith"
                                        action="generated API key"
                                        time="15 minutes ago"
                                    />
                                    <ActivityItem
                                        user="Mike Johnson"
                                        action="converted 12 documents to CSV"
                                        time="1 hour ago"
                                    />
                                    <ActivityItem
                                        user="Emma Wilson"
                                        action="created new template"
                                        time="2 hours ago"
                                    />
                                    <ActivityItem
                                        user="David Brown"
                                        action="updated account settings"
                                        time="3 hours ago"
                                    />
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="bg-card border rounded-xl p-6">
                                <h2 className="font-heading text-xl font-bold mb-6">Quick Actions</h2>
                                <div className="space-y-3">
                                    <button className="w-full flex items-center justify-between p-3 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors group">
                                        <div className="flex items-center gap-3">
                                            <Users className="w-5 h-5 text-primary" />
                                            <span className="font-medium">Add User</span>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                                    </button>
                                    <button className="w-full flex items-center justify-between p-3 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors group">
                                        <div className="flex items-center gap-3">
                                            <Download className="w-5 h-5 text-accent" />
                                            <span className="font-medium">Export Data</span>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                                    </button>
                                    <button className="w-full flex items-center justify-between p-3 rounded-lg bg-green-500/10 hover:bg-green-500/20 transition-colors group">
                                        <div className="flex items-center gap-3">
                                            <Key className="w-5 h-5 text-green-600" />
                                            <span className="font-medium">Generate API Key</span>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                                    </button>
                                    <button className="w-full flex items-center justify-between p-3 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 transition-colors group">
                                        <div className="flex items-center gap-3">
                                            <Settings className="w-5 h-5 text-blue-600" />
                                            <span className="font-medium">System Settings</span>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Users Tab */}
                {activeTab === "users" && (
                    <motion.div
                        key="users"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-card border rounded-xl p-6"
                    >
                        <h2 className="font-heading text-xl font-bold mb-6">User Management</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left py-3 px-4 font-medium">Name</th>
                                        <th className="text-left py-3 px-4 font-medium">Email</th>
                                        <th className="text-left py-3 px-4 font-medium">Role</th>
                                        <th className="text-left py-3 px-4 font-medium">Status</th>
                                        <th className="text-left py-3 px-4 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {[
                                        { name: "John Doe", email: "john@example.com", role: "Admin", status: "Active" },
                                        { name: "Sarah Smith", email: "sarah@example.com", role: "User", status: "Active" },
                                        { name: "Mike Johnson", email: "mike@example.com", role: "User", status: "Inactive" },
                                    ].map((user, index) => (
                                        <tr key={index} className="hover:bg-accent/5">
                                            <td className="py-3 px-4">{user.name}</td>
                                            <td className="py-3 px-4 text-muted-foreground">{user.email}</td>
                                            <td className="py-3 px-4">
                                                <span className="px-2 py-1 rounded-md bg-primary/10 text-primary text-sm">
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4">
                                                <span
                                                    className={`px-2 py-1 rounded-md text-sm ${user.status === "Active"
                                                            ? "bg-green-500/10 text-green-600"
                                                            : "bg-gray-500/10 text-gray-600"
                                                        }`}
                                                >
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4">
                                                <button className="text-primary hover:underline text-sm">Edit</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}

                {/* Other tabs - placeholder content */}
                {activeTab === "documents" && (
                    <motion.div
                        key="documents"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-card border rounded-xl p-6"
                    >
                        <h2 className="font-heading text-xl font-bold mb-4">Document Management</h2>
                        <p className="text-muted-foreground">Manage all documents processed through the system.</p>
                    </motion.div>
                )}

                {activeTab === "api" && (
                    <motion.div
                        key="api"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-card border rounded-xl p-6"
                    >
                        <h2 className="font-heading text-xl font-bold mb-4">API Key Management</h2>
                        <p className="text-muted-foreground">Generate and manage API keys for system access.</p>
                    </motion.div>
                )}

                {activeTab === "settings" && (
                    <motion.div
                        key="settings"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-card border rounded-xl p-6"
                    >
                        <h2 className="font-heading text-xl font-bold mb-4">System Settings</h2>
                        <p className="text-muted-foreground">Configure system-wide settings and preferences.</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
