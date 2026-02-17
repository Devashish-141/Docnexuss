import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    Users,
    FileText,
    BarChart3,
    Settings,
    LogOut,
    Shield,
    Activity,
    TrendingUp,
    Download,
    Database,
    Key,
    Bell,
    ChevronRight,
    Edit,
    Trash2,
    X,
    Check,
    Crown,
    Zap,
} from "lucide-react";

// User interface
interface User {
    id: string;
    name: string;
    email: string;
    role: "Admin" | "User" | "Developer";
    status: "Active" | "Inactive" | "Suspended";
    plan: "Free" | "Pro" | "Enterprise";
    apiCalls: number;
    apiLimit: number;
    storage: number;
    storageLimit: number;
    joinedDate: string;
}

// Mock user data
const initialUsers: User[] = [
    {
        id: "1",
        name: "John Doe",
        email: "john@example.com",
        role: "Admin",
        status: "Active",
        plan: "Enterprise",
        apiCalls: 12500,
        apiLimit: 50000,
        storage: 45.2,
        storageLimit: 100,
        joinedDate: "2024-01-15",
    },
    {
        id: "2",
        name: "Sarah Smith",
        email: "sarah@example.com",
        role: "User",
        status: "Active",
        plan: "Pro",
        apiCalls: 3400,
        apiLimit: 10000,
        storage: 12.5,
        storageLimit: 50,
        joinedDate: "2024-02-20",
    },
    {
        id: "3",
        name: "Mike Johnson",
        email: "mike@example.com",
        role: "User",
        status: "Inactive",
        plan: "Free",
        apiCalls: 450,
        apiLimit: 1000,
        storage: 2.1,
        storageLimit: 5,
        joinedDate: "2024-03-10",
    },
    {
        id: "4",
        name: "Emma Wilson",
        email: "emma@example.com",
        role: "Developer",
        status: "Active",
        plan: "Pro",
        apiCalls: 7800,
        apiLimit: 10000,
        storage: 28.3,
        storageLimit: 50,
        joinedDate: "2024-01-28",
    },
];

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

// Edit User Modal
function EditUserModal({
    user,
    onClose,
    onSave,
}: {
    user: User;
    onClose: () => void;
    onSave: (updatedUser: User) => void;
}) {
    const [editedUser, setEditedUser] = useState<User>(user);

    const handleSave = () => {
        onSave(editedUser);
        onClose();
    };

    const plans = ["Free", "Pro", "Enterprise"] as const;
    const roles = ["User", "Developer", "Admin"] as const;
    const statuses = ["Active", "Inactive", "Suspended"] as const;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-card border rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
                {/* Header */}
                <div className="sticky top-0 bg-card border-b p-6 flex items-center justify-between">
                    <div>
                        <h2 className="font-heading text-2xl font-bold">Edit User</h2>
                        <p className="text-sm text-muted-foreground mt-1">
                            Update user settings and permissions
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-accent/10 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Basic Info */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Basic Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Name</label>
                                <input
                                    type="text"
                                    value={editedUser.name}
                                    onChange={(e) =>
                                        setEditedUser({ ...editedUser, name: e.target.value })
                                    }
                                    className="w-full px-3 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Email</label>
                                <input
                                    type="email"
                                    value={editedUser.email}
                                    onChange={(e) =>
                                        setEditedUser({ ...editedUser, email: e.target.value })
                                    }
                                    className="w-full px-3 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Access Control */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Access Control</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Role</label>
                                <select
                                    value={editedUser.role}
                                    onChange={(e) =>
                                        setEditedUser({
                                            ...editedUser,
                                            role: e.target.value as User["role"],
                                        })
                                    }
                                    className="w-full px-3 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                                >
                                    {roles.map((role) => (
                                        <option key={role} value={role}>
                                            {role}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Status</label>
                                <select
                                    value={editedUser.status}
                                    onChange={(e) =>
                                        setEditedUser({
                                            ...editedUser,
                                            status: e.target.value as User["status"],
                                        })
                                    }
                                    className="w-full px-3 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                                >
                                    {statuses.map((status) => (
                                        <option key={status} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Plan</label>
                                <select
                                    value={editedUser.plan}
                                    onChange={(e) =>
                                        setEditedUser({
                                            ...editedUser,
                                            plan: e.target.value as User["plan"],
                                        })
                                    }
                                    className="w-full px-3 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                                >
                                    {plans.map((plan) => (
                                        <option key={plan} value={plan}>
                                            {plan}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Usage Limits */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Usage Limits</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    API Calls Limit (per month)
                                </label>
                                <input
                                    type="number"
                                    value={editedUser.apiLimit}
                                    onChange={(e) =>
                                        setEditedUser({
                                            ...editedUser,
                                            apiLimit: parseInt(e.target.value),
                                        })
                                    }
                                    className="w-full px-3 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                                />
                                <p className="text-xs text-muted-foreground mt-1">
                                    Current usage: {editedUser.apiCalls.toLocaleString()} calls
                                </p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Storage Limit (GB)
                                </label>
                                <input
                                    type="number"
                                    value={editedUser.storageLimit}
                                    onChange={(e) =>
                                        setEditedUser({
                                            ...editedUser,
                                            storageLimit: parseInt(e.target.value),
                                        })
                                    }
                                    className="w-full px-3 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                                />
                                <p className="text-xs text-muted-foreground mt-1">
                                    Current usage: {editedUser.storage} GB
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Usage Statistics */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Usage Statistics</h3>
                        <div className="space-y-3">
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span>API Calls</span>
                                    <span className="font-medium">
                                        {editedUser.apiCalls.toLocaleString()} /{" "}
                                        {editedUser.apiLimit.toLocaleString()}
                                    </span>
                                </div>
                                <div className="w-full bg-accent/20 rounded-full h-2">
                                    <div
                                        className="bg-primary h-2 rounded-full transition-all"
                                        style={{
                                            width: `${Math.min(
                                                (editedUser.apiCalls / editedUser.apiLimit) * 100,
                                                100
                                            )}%`,
                                        }}
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span>Storage</span>
                                    <span className="font-medium">
                                        {editedUser.storage} GB / {editedUser.storageLimit} GB
                                    </span>
                                </div>
                                <div className="w-full bg-accent/20 rounded-full h-2">
                                    <div
                                        className="bg-green-500 h-2 rounded-full transition-all"
                                        style={{
                                            width: `${Math.min(
                                                (editedUser.storage / editedUser.storageLimit) * 100,
                                                100
                                            )}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-card border-t p-6 flex gap-3 justify-end">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg border hover:bg-accent/10 transition-colors font-medium"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium flex items-center gap-2"
                    >
                        <Check className="w-4 h-4" />
                        Save Changes
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("overview");
    const [users, setUsers] = useState<User[]>(initialUsers);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [searchQuery, setSearchQuery] = useState("");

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

    const handleSaveUser = (updatedUser: User) => {
        setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    };

    const handleDeleteUser = (userId: string) => {
        if (confirm("Are you sure you want to delete this user?")) {
            setUsers(users.filter((u) => u.id !== userId));
        }
    };

    const filteredUsers = users.filter(
        (user) =>
            user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getPlanIcon = (plan: string) => {
        switch (plan) {
            case "Free":
                return <Zap className="w-4 h-4" />;
            case "Pro":
                return <Crown className="w-4 h-4" />;
            case "Enterprise":
                return <Shield className="w-4 h-4" />;
            default:
                return null;
        }
    };

    const getPlanColor = (plan: string) => {
        switch (plan) {
            case "Free":
                return "bg-gray-500/10 text-gray-600";
            case "Pro":
                return "bg-blue-500/10 text-blue-600";
            case "Enterprise":
                return "bg-purple-500/10 text-purple-600";
            default:
                return "bg-gray-500/10 text-gray-600";
        }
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
                                value={users.length.toString()}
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
                                value={`${users.reduce((acc, u) => acc + u.storage, 0).toFixed(1)} GB`}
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
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-heading text-xl font-bold">User Management</h2>
                            <div className="flex items-center gap-3">
                                <input
                                    type="text"
                                    placeholder="Search users..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="px-4 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                                />
                                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                                    Add User
                                </button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left py-3 px-4 font-medium">User</th>
                                        <th className="text-left py-3 px-4 font-medium">Role</th>
                                        <th className="text-left py-3 px-4 font-medium">Plan</th>
                                        <th className="text-left py-3 px-4 font-medium">Status</th>
                                        <th className="text-left py-3 px-4 font-medium">API Usage</th>
                                        <th className="text-left py-3 px-4 font-medium">Storage</th>
                                        <th className="text-left py-3 px-4 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {filteredUsers.map((user) => (
                                        <tr key={user.id} className="hover:bg-accent/5">
                                            <td className="py-3 px-4">
                                                <div>
                                                    <p className="font-medium">{user.name}</p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {user.email}
                                                    </p>
                                                </div>
                                            </td>
                                            <td className="py-3 px-4">
                                                <span className="px-2 py-1 rounded-md bg-primary/10 text-primary text-sm">
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4">
                                                <span
                                                    className={`px-2 py-1 rounded-md text-sm flex items-center gap-1 w-fit ${getPlanColor(
                                                        user.plan
                                                    )}`}
                                                >
                                                    {getPlanIcon(user.plan)}
                                                    {user.plan}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4">
                                                <span
                                                    className={`px-2 py-1 rounded-md text-sm ${user.status === "Active"
                                                            ? "bg-green-500/10 text-green-600"
                                                            : user.status === "Inactive"
                                                                ? "bg-gray-500/10 text-gray-600"
                                                                : "bg-red-500/10 text-red-600"
                                                        }`}
                                                >
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="flex-1 min-w-[100px]">
                                                        <div className="text-xs text-muted-foreground mb-1">
                                                            {user.apiCalls.toLocaleString()} /{" "}
                                                            {user.apiLimit.toLocaleString()}
                                                        </div>
                                                        <div className="w-full bg-accent/20 rounded-full h-1.5">
                                                            <div
                                                                className="bg-primary h-1.5 rounded-full"
                                                                style={{
                                                                    width: `${Math.min(
                                                                        (user.apiCalls / user.apiLimit) * 100,
                                                                        100
                                                                    )}%`,
                                                                }}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 px-4">
                                                <div className="text-sm">
                                                    {user.storage} / {user.storageLimit} GB
                                                </div>
                                            </td>
                                            <td className="py-3 px-4">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => setEditingUser(user)}
                                                        className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                                                        title="Edit User"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteUser(user.id)}
                                                        className="p-2 rounded-lg hover:bg-red-500/10 text-red-600 transition-colors"
                                                        title="Delete User"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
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

            {/* Edit User Modal */}
            <AnimatePresence>
                {editingUser && (
                    <EditUserModal
                        user={editingUser}
                        onClose={() => setEditingUser(null)}
                        onSave={handleSaveUser}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
