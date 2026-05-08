import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { motion, AnimatePresence } from "framer-motion";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Link, Navigate, Route, Routes, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast, { Toaster } from "react-hot-toast";
import { ShieldCheck, Vote, ClipboardList, LogOut, Home, BarChart3, Users, Settings, CheckCircle, Clock, Trophy, Lock, ArrowRight, Sparkles } from "lucide-react";
import api from "./api";
function role() {
    return localStorage.getItem("role");
}
function Navbar() {
    const currentRole = role();
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.clear();
        toast.success("Logged out successfully");
        navigate("/");
    };
    return (_jsx(motion.nav, { initial: { y: -100, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 0.6, ease: "easeOut" }, className: "navbar", children: _jsx("div", { className: "mx-auto max-w-7xl px-6 py-4", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs(motion.div, { className: "flex items-center space-x-2", whileHover: { y: -1 }, transition: { type: "spring", stiffness: 400, damping: 25 }, children: [_jsx(ShieldCheck, { className: "h-8 w-8 text-soft-blue" }), _jsx("span", { className: "font-heading text-2xl font-bold text-text-primary", children: "SecureVote" })] }), _jsxs("div", { className: "hidden md:flex items-center space-x-8", children: [_jsx(Link, { to: currentRole === "ADMIN" ? "/admin" : currentRole === "VOTER" ? "/voter" : "/", className: "text-text-secondary hover:text-soft-blue transition-colors duration-300 font-medium", children: "Dashboard" }), currentRole && (_jsxs("button", { onClick: handleLogout, className: "flex items-center space-x-2 text-text-secondary hover:text-soft-blue transition-colors duration-300 font-medium", children: [_jsx(LogOut, { className: "h-4 w-4" }), _jsx("span", { children: "Logout" })] })), !currentRole && (_jsxs(_Fragment, { children: [_jsx(Link, { to: "/auth", className: "text-text-secondary hover:text-soft-blue transition-colors duration-300 font-medium", children: "Login" }), _jsx(Link, { to: "/signup", className: "btn-primary text-sm px-4 py-2", children: "Get Started" })] }))] })] }) }) }));
}
function Layout({ children }) {
    return (_jsxs("div", { className: "min-h-screen pt-20", children: [_jsx(Navbar, {}), _jsx("main", { className: "mx-auto max-w-7xl px-6 py-8", children: _jsx(AnimatePresence, { mode: "wait", children: _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.4, ease: "easeOut" }, children: children }) }) }), _jsx(Toaster, { position: "top-right", toastOptions: {
                    style: {
                        background: 'rgba(15, 23, 42, 0.9)',
                        color: '#F8FAFC',
                        border: '1px solid rgba(148, 163, 184, 0.3)',
                        backdropFilter: 'blur(10px)',
                    },
                } })] }));
}
function LandingPage() {
    const features = [
        { label: "End-to-End Encryption", Icon: Lock, description: "Military-grade security for every vote" },
        { label: "Blockchain Verification", Icon: CheckCircle, description: "Immutable audit trail and transparency" },
        { label: "Real-time Analytics", Icon: BarChart3, description: "Live election monitoring and insights" },
        { label: "Role-based Access", Icon: Users, description: "Secure multi-user authentication system" }
    ];
    return (_jsx(Layout, { children: _jsxs("div", { className: "text-center space-y-12", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: "easeOut" }, className: "space-y-6", children: [_jsxs(motion.div, { initial: { scale: 0.9 }, animate: { scale: 1 }, transition: { duration: 0.6, delay: 0.2 }, className: "inline-flex items-center space-x-2 bg-soft-blue/10 border border-soft-blue/30 rounded-full px-4 py-2 mb-6", children: [_jsx(Sparkles, { className: "h-4 w-4 text-soft-blue" }), _jsx("span", { className: "text-soft-blue font-medium text-sm", children: "Next-Generation Election Platform" })] }), _jsxs("h1", { className: "font-heading text-5xl md:text-7xl font-bold text-text-primary leading-tight", children: ["Secure. Transparent.", _jsx("span", { className: "block text-soft-blue", children: "Democratic." })] }), _jsx("p", { className: "text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed", children: "Experience the future of democratic participation with our premium civic-tech platform. Built for institutions that demand excellence in security, transparency, and user experience." }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center pt-4", children: [_jsxs(Link, { to: "/signup", className: "btn-primary text-lg px-8 py-4", children: [_jsx("span", { children: "Start Your Election" }), _jsx(ArrowRight, { className: "inline h-5 w-5 ml-2" })] }), _jsx(Link, { to: "/auth", className: "btn-secondary text-lg px-8 py-4", children: "Access Dashboard" })] })] }), _jsx(motion.div, { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.4 }, className: "grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-16", children: features.map((feature, index) => (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.6 + index * 0.1 }, className: "card-premium text-center group", children: [_jsx(motion.div, { whileHover: { y: -2, scale: 1.05 }, transition: { type: "spring", stiffness: 400, damping: 25 }, className: "inline-flex items-center justify-center w-16 h-16 bg-soft-blue/10 rounded-2xl mb-4 group-hover:bg-soft-blue/20 transition-colors duration-300", children: _jsx(feature.Icon, { className: "h-8 w-8 text-soft-blue" }) }), _jsx("h3", { className: "font-heading text-xl font-semibold text-text-primary mb-2", children: feature.label }), _jsx("p", { className: "text-text-secondary text-sm leading-relaxed", children: feature.description })] }, feature.label))) })] }) }));
}
function AuthPage() {
    const navigate = useNavigate();
    const loginMutation = useMutation({
        mutationFn: async (payload) => (await api.post("/auth/login", payload)).data,
        onSuccess: (data) => {
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);
            localStorage.setItem("email", data.email);
            toast.success("Logged in successfully");
            navigate(data.role === "ADMIN" ? "/admin" : "/voter");
        }
    });
    return (_jsx(Layout, { children: _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "mx-auto max-w-md", children: _jsxs("div", { className: "card-premium", children: [_jsxs("div", { className: "text-center mb-8", children: [_jsx(motion.div, { initial: { scale: 0.8 }, animate: { scale: 1 }, transition: { duration: 0.5, delay: 0.2 }, className: "inline-flex items-center justify-center w-16 h-16 bg-soft-blue/10 rounded-2xl mb-4", children: _jsx(ShieldCheck, { className: "h-8 w-8 text-soft-blue" }) }), _jsx("h2", { className: "font-heading text-3xl font-bold text-text-primary", children: "Welcome Back" }), _jsx("p", { className: "text-text-secondary mt-2", children: "Access your secure voting dashboard" })] }), _jsxs("form", { className: "space-y-6", onSubmit: (e) => {
                            e.preventDefault();
                            const f = new FormData(e.currentTarget);
                            loginMutation.mutate({ email: String(f.get("email")), password: String(f.get("password")) });
                        }, children: [_jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Email Address" }), _jsx("input", { className: "input-field w-full", name: "email", type: "email", placeholder: "Enter your email", required: true })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Password" }), _jsx("input", { className: "input-field w-full", name: "password", type: "password", placeholder: "Enter your password", required: true })] }), _jsx(motion.button, { whileHover: { y: -1 }, whileTap: { scale: 0.98 }, className: "btn-primary w-full text-lg py-4", disabled: loginMutation.isPending, children: loginMutation.isPending ? (_jsxs("div", { className: "flex items-center justify-center space-x-2", children: [_jsx("div", { className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }), _jsx("span", { children: "Signing In..." })] })) : ("Sign In") })] }), _jsx("div", { className: "mt-8 text-center", children: _jsxs("p", { className: "text-text-secondary", children: ["New to SecureVote?", " ", _jsx(Link, { className: "text-soft-blue hover:text-muted-indigo font-medium transition-colors duration-300", to: "/signup", children: "Create Account" })] }) })] }) }) }));
}
function SignupPage() {
    const navigate = useNavigate();
    const signupMutation = useMutation({
        mutationFn: async (payload) => (await api.post("/auth/register", payload)).data,
        onSuccess: (data) => {
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);
            localStorage.setItem("email", data.email);
            toast.success("Account created successfully");
            navigate("/voter");
        }
    });
    return (_jsx(Layout, { children: _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "mx-auto max-w-md", children: _jsxs("div", { className: "card-premium", children: [_jsxs("div", { className: "text-center mb-8", children: [_jsx(motion.div, { initial: { scale: 0.8 }, animate: { scale: 1 }, transition: { duration: 0.5, delay: 0.2 }, className: "inline-flex items-center justify-center w-16 h-16 bg-gold/10 rounded-2xl mb-4", children: _jsx(Users, { className: "h-8 w-8 text-gold" }) }), _jsx("h2", { className: "font-heading text-3xl font-bold text-text-primary", children: "Join SecureVote" }), _jsx("p", { className: "text-text-secondary mt-2", children: "Create your account to participate in secure elections" })] }), _jsxs("form", { className: "space-y-6", onSubmit: (e) => {
                            e.preventDefault();
                            const f = new FormData(e.currentTarget);
                            signupMutation.mutate({
                                fullName: String(f.get("fullName")),
                                email: String(f.get("email")),
                                password: String(f.get("password"))
                            });
                        }, children: [_jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Full Name" }), _jsx("input", { className: "input-field w-full", name: "fullName", type: "text", placeholder: "Enter your full name", required: true })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Email Address" }), _jsx("input", { className: "input-field w-full", name: "email", type: "email", placeholder: "Enter your email", required: true })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Password" }), _jsx("input", { className: "input-field w-full", name: "password", type: "password", placeholder: "Create a secure password", minLength: 6, required: true })] }), _jsx(motion.button, { whileHover: { y: -1 }, whileTap: { scale: 0.98 }, className: "btn-secondary w-full text-lg py-4", disabled: signupMutation.isPending, children: signupMutation.isPending ? (_jsxs("div", { className: "flex items-center justify-center space-x-2", children: [_jsx("div", { className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }), _jsx("span", { children: "Creating Account..." })] })) : ("Create Account") })] }), _jsx("div", { className: "mt-8 text-center", children: _jsxs("p", { className: "text-text-secondary", children: ["Already have an account?", " ", _jsx(Link, { className: "text-soft-blue hover:text-muted-indigo font-medium transition-colors duration-300", to: "/auth", children: "Sign In" })] }) })] }) }) }));
}
function BootstrapAdminPage() {
    const navigate = useNavigate();
    const bootstrapMutation = useMutation({
        mutationFn: async (payload) => (await api.post("/auth/bootstrap-admin", payload)).data,
        onSuccess: (data) => {
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);
            localStorage.setItem("email", data.email);
            toast.success("Admin created");
            navigate("/admin");
        }
    });
    return (_jsx(Layout, { children: _jsxs("div", { className: "glass mx-auto max-w-md p-6", children: [_jsx("h2", { className: "font-heading text-2xl", children: "Bootstrap Admin" }), _jsx("p", { className: "mt-1 text-sm text-slate-300", children: "Use this once with your ADMIN_SETUP_KEY." }), _jsxs("form", { className: "mt-4 space-y-3", onSubmit: (e) => {
                        e.preventDefault();
                        const f = new FormData(e.currentTarget);
                        bootstrapMutation.mutate({
                            setupKey: String(f.get("setupKey")),
                            fullName: String(f.get("fullName")),
                            email: String(f.get("email")),
                            password: String(f.get("password"))
                        });
                    }, children: [_jsx("input", { className: "w-full rounded bg-slate-800 p-2", name: "setupKey", placeholder: "Admin Setup Key", required: true }), _jsx("input", { className: "w-full rounded bg-slate-800 p-2", name: "fullName", placeholder: "Admin Name", required: true }), _jsx("input", { className: "w-full rounded bg-slate-800 p-2", name: "email", placeholder: "Admin Email", type: "email", required: true }), _jsx("input", { className: "w-full rounded bg-slate-800 p-2", name: "password", placeholder: "Admin Password", type: "password", minLength: 8, required: true }), _jsx("button", { className: "w-full rounded bg-gold p-2 text-black", children: "Create Admin" })] })] }) }));
}
function VoterDashboard() {
    const queryClient = useQueryClient();
    const { data: elections } = useQuery({ queryKey: ["elections"], queryFn: async () => (await api.get("/elections")).data });
    const { data: votedElectionIds = [] } = useQuery({
        queryKey: ["myVotedElectionIds"],
        queryFn: async () => (await api.get("/votes/my-elections")).data
    });
    const { data: candidates = [] } = useQuery({
        queryKey: ["candidatesForVoter", elections?.map((election) => election.id).join(",")],
        enabled: !!elections?.length,
        queryFn: async () => {
            const all = await Promise.all((elections || []).map(async (election) => (await api.get(`/candidates/election/${election.id}`)).data));
            return all.flat();
        }
    });
    const voteMutation = useMutation({
        mutationFn: async (payload) => (await api.post("/votes", payload)).data,
        onSuccess: () => {
            toast.success("Vote cast successfully");
            queryClient.invalidateQueries({ queryKey: ["results"] });
            queryClient.invalidateQueries({ queryKey: ["myVotedElectionIds"] });
        }
    });
    const candidatesByElection = candidates.reduce((acc, candidate) => {
        if (!acc[candidate.electionId]) {
            acc[candidate.electionId] = [];
        }
        acc[candidate.electionId].push(candidate);
        return acc;
    }, {});
    return (_jsx(Layout, { children: _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "space-y-8", children: [_jsxs("div", { className: "text-center", children: [_jsx("h1", { className: "font-heading text-4xl font-bold text-text-primary mb-2", children: "Voter Dashboard" }), _jsx("p", { className: "text-text-secondary", children: "Participate in secure, transparent elections" })] }), _jsx("div", { className: "grid gap-6", children: elections?.map((e, index) => (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: index * 0.1 }, className: "card-premium", children: [_jsxs("div", { className: "flex items-center justify-between mb-6", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-heading text-2xl font-semibold text-text-primary mb-1", children: e.title }), _jsx("p", { className: "text-text-secondary text-sm", children: e.description })] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("span", { className: `status-badge ${e.status === 'ACTIVE' ? 'status-active' :
                                                    e.status === 'UPCOMING' ? 'status-upcoming' : 'status-completed'}`, children: e.status }), votedElectionIds.includes(e.id) && (_jsxs(motion.div, { initial: { scale: 0 }, animate: { scale: 1 }, className: "flex items-center gap-2 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm border border-green-500/30", children: [_jsx(CheckCircle, { className: "h-4 w-4" }), "Voted"] }))] })] }), _jsx("div", { className: "space-y-4", children: (candidatesByElection[e.id] || []).length === 0 ? (_jsxs("div", { className: "text-center py-8", children: [_jsx(Users, { className: "h-12 w-12 text-text-muted mx-auto mb-3" }), _jsx("p", { className: "text-text-muted", children: "No candidates added yet." })] })) : (_jsx("div", { className: "grid gap-3", children: (candidatesByElection[e.id] || []).map((candidate, candidateIndex) => (_jsx(motion.div, { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.4, delay: candidateIndex * 0.05 }, className: "glass glass-hover p-4", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex-1", children: [_jsx("h4", { className: "font-semibold text-text-primary text-lg mb-1", children: candidate.name }), _jsxs("div", { className: "flex items-center gap-4 text-sm text-text-secondary", children: [_jsxs("span", { className: "flex items-center gap-1", children: [_jsx(ShieldCheck, { className: "h-4 w-4" }), candidate.party] }), _jsxs("span", { className: "flex items-center gap-1", children: [_jsx(Home, { className: "h-4 w-4" }), candidate.constituency] })] })] }), _jsx(motion.button, { whileHover: { y: -1 }, whileTap: { scale: 0.95 }, className: `px-6 py-2 rounded-xl font-medium transition-all duration-300 ${votedElectionIds.includes(e.id)
                                                        ? 'bg-gray-500/20 text-gray-400 cursor-not-allowed'
                                                        : e.status !== "ACTIVE"
                                                            ? 'bg-gray-500/20 text-gray-400 cursor-not-allowed'
                                                            : 'btn-primary'}`, disabled: e.status !== "ACTIVE" || voteMutation.isPending || votedElectionIds.includes(e.id), onClick: () => {
                                                        if (votedElectionIds.includes(e.id)) {
                                                            toast.error("You have already voted in this election");
                                                            return;
                                                        }
                                                        if (e.status !== "ACTIVE") {
                                                            toast.error("Voting is only available for active elections");
                                                            return;
                                                        }
                                                        voteMutation.mutate({ electionId: e.id, candidateId: candidate.id });
                                                    }, children: voteMutation.isPending ? (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("div", { className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }), _jsx("span", { children: "Voting..." })] })) : votedElectionIds.includes(e.id) ? ("Already Voted") : ("Cast Vote") })] }) }, candidate.id))) })) })] }, e.id))) })] }) }));
}
function VotingPage() {
    const { id } = useParams();
    const electionId = Number(id);
    const { data: candidates } = useQuery({ queryKey: ["candidates", electionId], queryFn: async () => (await api.get(`/candidates/election/${electionId}`)).data });
    const mutation = useMutation({
        mutationFn: async (candidateId) => (await api.post("/votes", { electionId, candidateId })).data,
        onSuccess: () => toast.success("Vote cast successfully")
    });
    return (_jsx(Layout, { children: _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "max-w-4xl mx-auto space-y-8", children: [_jsxs("div", { className: "text-center", children: [_jsx(motion.div, { initial: { scale: 0.8 }, animate: { scale: 1 }, transition: { duration: 0.5, delay: 0.2 }, className: "inline-flex items-center justify-center w-20 h-20 bg-soft-blue/10 rounded-2xl mb-6", children: _jsx(Vote, { className: "h-10 w-10 text-soft-blue" }) }), _jsx("h1", { className: "font-heading text-4xl font-bold text-text-primary mb-2", children: "Cast Your Vote" }), _jsx("p", { className: "text-text-secondary", children: "Choose your candidate with confidence" })] }), _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.3 }, className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: candidates?.map((c, index) => (_jsxs(motion.button, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.4 + index * 0.1 }, whileHover: {
                            scale: 1.05,
                            boxShadow: "0 20px 40px rgba(0, 212, 255, 0.3)"
                        }, whileTap: { scale: 0.95 }, className: "card-premium text-left group relative overflow-hidden", onClick: () => mutation.mutate(c.id), disabled: mutation.isPending, children: [_jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-electric/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" }), _jsxs("div", { className: "relative z-10", children: [_jsxs("div", { className: "flex items-start justify-between mb-4", children: [_jsxs("div", { className: "flex-1", children: [_jsx("h3", { className: "font-heading text-xl font-semibold text-text-primary mb-2 group-hover:text-soft-blue transition-colors duration-300", children: c.name }), _jsxs("div", { className: "space-y-1", children: [_jsxs("div", { className: "flex items-center gap-2 text-sm text-text-secondary", children: [_jsx(ShieldCheck, { className: "h-4 w-4 text-gold" }), _jsx("span", { children: c.party })] }), _jsxs("div", { className: "flex items-center gap-2 text-sm text-text-secondary", children: [_jsx(Home, { className: "h-4 w-4 text-soft-blue" }), _jsx("span", { children: c.constituency })] })] })] }), _jsx(motion.div, { className: "opacity-0 group-hover:opacity-100 transition-opacity duration-300", whileHover: { rotate: 12 }, children: _jsx(CheckCircle, { className: "h-6 w-6 text-soft-blue" }) })] }), _jsx(motion.div, { className: "flex items-center justify-center py-3 px-4 bg-soft-blue/10 rounded-xl group-hover:bg-soft-blue/20 transition-colors duration-300", whileHover: { y: -1 }, children: _jsx("span", { className: "text-soft-blue font-medium text-sm", children: "Select Candidate" }) })] }), _jsx("div", { className: "absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-soft-blue to-muted-indigo transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" })] }, c.id))) }), mutation.isPending && (_jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50", children: _jsxs(motion.div, { initial: { scale: 0.8 }, animate: { scale: 1 }, className: "card-premium text-center", children: [_jsx("div", { className: "w-12 h-12 border-4 border-electric/30 border-t-electric rounded-full animate-spin mx-auto mb-4" }), _jsx("h3", { className: "font-heading text-xl font-semibold text-text-primary mb-2", children: "Casting Your Vote" }), _jsx("p", { className: "text-text-secondary", children: "Please wait while we securely process your vote..." })] }) }))] }) }));
}
function ResultsPage() {
    const [searchParams] = useSearchParams();
    const electionId = Number(searchParams.get("electionId") || 0);
    const { data } = useQuery({
        queryKey: ["results", electionId],
        queryFn: async () => (await api.get(`/votes/results/${electionId}`)).data,
        enabled: !!electionId
    });
    const chartData = Object.entries(data || {}).map(([candidateId, votes]) => ({
        candidateId,
        votes,
        name: `Candidate ${candidateId}`
    }));
    return (_jsx(Layout, { children: _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "space-y-8", children: [_jsxs("div", { className: "text-center", children: [_jsx(motion.div, { initial: { scale: 0.8 }, animate: { scale: 1 }, transition: { duration: 0.5, delay: 0.2 }, className: "inline-flex items-center justify-center w-20 h-20 bg-gold/10 rounded-2xl mb-6", children: _jsx(Trophy, { className: "h-10 w-10 text-gold" }) }), _jsx("h1", { className: "font-heading text-4xl font-bold text-text-primary mb-2", children: "Election Results" }), _jsx("p", { className: "text-text-secondary", children: "Live voting results and analytics" })] }), _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.3 }, className: "card-premium", children: [_jsxs("div", { className: "flex items-center gap-3 mb-6", children: [_jsx("div", { className: "p-2 bg-soft-blue/10 rounded-xl", children: _jsx(BarChart3, { className: "h-6 w-6 text-soft-blue" }) }), _jsx("h3", { className: "font-heading text-xl font-semibold text-text-primary", children: "Voting Analytics" })] }), _jsx("div", { className: "h-96", children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(BarChart, { data: chartData, margin: { top: 20, right: 30, left: 20, bottom: 5 }, children: [_jsx(XAxis, { dataKey: "candidateId", stroke: "#94A3B8", fontSize: 12 }), _jsx(YAxis, { stroke: "#94A3B8", fontSize: 12 }), _jsx(Tooltip, { contentStyle: {
                                                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                                border: '1px solid rgba(148, 163, 184, 0.3)',
                                                borderRadius: '12px',
                                                color: '#F8FAFC',
                                                backdropFilter: 'blur(10px)'
                                            } }), _jsx(Bar, { dataKey: "votes", fill: "#00D4FF", radius: [4, 4, 0, 0] })] }) }) }), chartData.length === 0 && (_jsxs("div", { className: "text-center py-8", children: [_jsx(BarChart3, { className: "h-12 w-12 text-text-muted mx-auto mb-3" }), _jsx("p", { className: "text-text-muted", children: "No results available yet" })] }))] })] }) }));
}
function AdminElectionManager() {
    const queryClient = useQueryClient();
    const { data: elections } = useQuery({ queryKey: ["elections"], queryFn: async () => (await api.get("/elections")).data });
    const { data: candidates = [] } = useQuery({
        queryKey: ["allCandidatesForAdmin", elections?.map((election) => election.id).join(",")],
        enabled: !!elections?.length,
        queryFn: async () => {
            const all = await Promise.all((elections || []).map(async (election) => (await api.get(`/candidates/election/${election.id}`)).data));
            return all.flat();
        }
    });
    const createElection = useMutation({
        mutationFn: async (payload) => (await api.post("/elections", payload)).data,
        onSuccess: () => {
            toast.success("Election created");
            queryClient.invalidateQueries({ queryKey: ["elections"] });
        }
    });
    const updateElection = useMutation({
        mutationFn: async (payload) => (await api.put(`/elections/${payload.id}`, payload)).data,
        onSuccess: () => {
            toast.success("Election updated");
            queryClient.invalidateQueries({ queryKey: ["elections"] });
        }
    });
    const createCandidate = useMutation({
        mutationFn: async (payload) => (await api.post("/candidates", payload)).data,
        onSuccess: () => {
            toast.success("Candidate added");
            queryClient.invalidateQueries({ queryKey: ["allCandidatesForAdmin"] });
        }
    });
    return (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "space-y-8", children: [_jsxs("div", { className: "grid gap-6 lg:grid-cols-2", children: [_jsxs(motion.div, { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.6, delay: 0.1 }, className: "card-premium", children: [_jsxs("div", { className: "flex items-center gap-3 mb-6", children: [_jsx("div", { className: "p-2 bg-soft-blue/10 rounded-xl", children: _jsx(Vote, { className: "h-6 w-6 text-soft-blue" }) }), _jsx("h3", { className: "font-heading text-xl font-semibold text-text-primary", children: "Create Election" })] }), _jsxs("form", { className: "space-y-4", onSubmit: (e) => {
                                    e.preventDefault();
                                    const f = new FormData(e.currentTarget);
                                    createElection.mutate({
                                        title: String(f.get("title")),
                                        description: String(f.get("description")),
                                        startsAt: String(f.get("startsAt")),
                                        endsAt: String(f.get("endsAt")),
                                        status: String(f.get("status"))
                                    });
                                    e.currentTarget.reset();
                                }, children: [_jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Election Title" }), _jsx("input", { className: "input-field w-full", name: "title", placeholder: "Enter election title", required: true })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Description" }), _jsx("textarea", { className: "input-field w-full resize-none", name: "description", placeholder: "Describe the election", rows: 3, required: true })] }), _jsxs("div", { className: "grid gap-4 md:grid-cols-2", children: [_jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Start Date & Time" }), _jsx("input", { className: "input-field w-full", name: "startsAt", type: "datetime-local", required: true })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "End Date & Time" }), _jsx("input", { className: "input-field w-full", name: "endsAt", type: "datetime-local", required: true })] })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Status" }), _jsxs("select", { className: "input-field w-full", name: "status", defaultValue: "UPCOMING", children: [_jsx("option", { value: "UPCOMING", children: "Upcoming" }), _jsx("option", { value: "ACTIVE", children: "Active" }), _jsx("option", { value: "COMPLETED", children: "Completed" })] })] }), _jsx(motion.button, { whileHover: { y: -1 }, whileTap: { scale: 0.98 }, className: "btn-primary w-full", disabled: createElection.isPending, children: createElection.isPending ? (_jsxs("div", { className: "flex items-center justify-center space-x-2", children: [_jsx("div", { className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }), _jsx("span", { children: "Creating..." })] })) : ("Create Election") })] })] }), _jsxs(motion.div, { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.6, delay: 0.2 }, className: "card-premium", children: [_jsxs("div", { className: "flex items-center gap-3 mb-6", children: [_jsx("div", { className: "p-2 bg-gold/10 rounded-xl", children: _jsx(Users, { className: "h-6 w-6 text-gold" }) }), _jsx("h3", { className: "font-heading text-xl font-semibold text-text-primary", children: "Add Candidate" })] }), _jsxs("form", { className: "space-y-4", onSubmit: (e) => {
                                    e.preventDefault();
                                    const f = new FormData(e.currentTarget);
                                    createCandidate.mutate({
                                        name: String(f.get("name")),
                                        party: String(f.get("party")),
                                        constituency: String(f.get("constituency")),
                                        electionId: Number(f.get("electionId"))
                                    });
                                    e.currentTarget.reset();
                                }, children: [_jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Candidate Name" }), _jsx("input", { className: "input-field w-full", name: "name", placeholder: "Enter candidate name", required: true })] }), _jsxs("div", { className: "grid gap-4 md:grid-cols-2", children: [_jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Party" }), _jsx("input", { className: "input-field w-full", name: "party", placeholder: "Political party", required: true })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Constituency" }), _jsx("input", { className: "input-field w-full", name: "constituency", placeholder: "Constituency name", required: true })] })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Election" }), _jsxs("select", { className: "input-field w-full", name: "electionId", required: true, children: [_jsx("option", { value: "", children: "Select election" }), elections?.map((election) => (_jsx("option", { value: election.id, children: election.title }, election.id)))] })] }), _jsx(motion.button, { whileHover: { y: -1 }, whileTap: { scale: 0.98 }, className: "btn-secondary w-full", disabled: createCandidate.isPending, children: createCandidate.isPending ? (_jsxs("div", { className: "flex items-center justify-center space-x-2", children: [_jsx("div", { className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }), _jsx("span", { children: "Adding..." })] })) : ("Add Candidate") })] })] })] }), _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.3 }, className: "card-premium", children: [_jsxs("div", { className: "flex items-center gap-3 mb-6", children: [_jsx("div", { className: "p-2 bg-soft-blue/10 rounded-xl", children: _jsx(Settings, { className: "h-6 w-6 text-soft-blue" }) }), _jsx("h3", { className: "font-heading text-xl font-semibold text-text-primary", children: "Manage Elections" })] }), _jsx("div", { className: "space-y-4", children: elections?.map((election, index) => (_jsxs(motion.form, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: index * 0.1 }, className: "glass glass-hover p-6", onSubmit: (e) => {
                                e.preventDefault();
                                const f = new FormData(e.currentTarget);
                                updateElection.mutate({
                                    id: election.id,
                                    title: String(f.get("title")),
                                    description: String(f.get("description")),
                                    startsAt: String(f.get("startsAt")),
                                    endsAt: String(f.get("endsAt")),
                                    status: String(f.get("status"))
                                });
                            }, children: [_jsxs("div", { className: "grid gap-4 md:grid-cols-3 mb-4", children: [_jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Title" }), _jsx("input", { className: "input-field w-full", name: "title", defaultValue: election.title, required: true })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Start Date" }), _jsx("input", { className: "input-field w-full", name: "startsAt", type: "datetime-local", defaultValue: election.startsAt.slice(0, 16), required: true })] }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "End Date" }), _jsx("input", { className: "input-field w-full", name: "endsAt", type: "datetime-local", defaultValue: election.endsAt.slice(0, 16), required: true })] })] }), _jsxs("div", { className: "space-y-2 mb-4", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Description" }), _jsx("textarea", { className: "input-field w-full resize-none", name: "description", defaultValue: election.description, rows: 2, required: true })] }), _jsxs("div", { className: "flex gap-4", children: [_jsxs("div", { className: "flex-1 space-y-2", children: [_jsx("label", { className: "text-sm font-medium text-text-primary", children: "Status" }), _jsxs("select", { className: "input-field w-full", name: "status", defaultValue: election.status, children: [_jsx("option", { value: "UPCOMING", children: "Upcoming" }), _jsx("option", { value: "ACTIVE", children: "Active" }), _jsx("option", { value: "COMPLETED", children: "Completed" })] })] }), _jsx(motion.button, { whileHover: { y: -1 }, whileTap: { scale: 0.95 }, className: "btn-secondary px-6 py-3 self-end", disabled: updateElection.isPending, children: updateElection.isPending ? (_jsx("div", { className: "flex items-center justify-center", children: _jsx("div", { className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }) })) : ("Update") })] })] }, election.id))) })] }), _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.4 }, className: "card-premium", children: [_jsxs("div", { className: "flex items-center gap-3 mb-6", children: [_jsx("div", { className: "p-2 bg-gold/10 rounded-xl", children: _jsx(Users, { className: "h-6 w-6 text-gold" }) }), _jsx("h3", { className: "font-heading text-xl font-semibold text-text-primary", children: "All Candidates" })] }), _jsxs("div", { className: "grid gap-4 md:grid-cols-2 lg:grid-cols-3", children: [candidates.map((candidate, index) => (_jsx(motion.div, { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.4, delay: index * 0.05 }, className: "glass glass-hover p-4", children: _jsxs("div", { className: "flex items-start gap-3", children: [_jsx("div", { className: "w-10 h-10 bg-electric/10 rounded-xl flex items-center justify-center flex-shrink-0", children: _jsx(Users, { className: "h-5 w-5 text-electric" }) }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsx("h4", { className: "font-semibold text-text-primary truncate mb-1", children: candidate.name }), _jsxs("div", { className: "space-y-1", children: [_jsxs("div", { className: "flex items-center gap-2 text-sm text-text-secondary", children: [_jsx(ShieldCheck, { className: "h-3 w-3 text-gold" }), _jsx("span", { className: "truncate", children: candidate.party })] }), _jsxs("div", { className: "flex items-center gap-2 text-sm text-text-secondary", children: [_jsx(Home, { className: "h-3 w-3 text-electric" }), _jsx("span", { className: "truncate", children: candidate.constituency })] })] })] })] }) }, candidate.id))), candidates.length === 0 && (_jsxs("div", { className: "col-span-full text-center py-8", children: [_jsx(Users, { className: "h-12 w-12 text-text-muted mx-auto mb-3" }), _jsx("p", { className: "text-text-muted", children: "No candidates added yet" })] }))] })] })] }));
}
function AdminPanel() {
    const { data: logs } = useQuery({ queryKey: ["audit"], queryFn: async () => (await api.get("/audit")).data });
    const stats = [
        { title: "Total Elections", value: "12", icon: Vote, color: "text-electric" },
        { title: "Active Elections", value: "3", icon: Clock, color: "text-gold" },
        { title: "Total Voters", value: "1,247", icon: Users, color: "text-electric" },
        { title: "Audit Entries", value: logs?.length || "0", icon: ClipboardList, color: "text-gold" }
    ];
    return (_jsx(Layout, { children: _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "space-y-8", children: [_jsxs("div", { className: "text-center", children: [_jsx("h1", { className: "font-heading text-4xl font-bold text-text-primary mb-2", children: "Admin Dashboard" }), _jsx("p", { className: "text-text-secondary", children: "Manage elections, monitor activity, and ensure security" })] }), _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.2 }, className: "grid gap-6 md:grid-cols-2 lg:grid-cols-4", children: stats.map((stat, index) => (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.3 + index * 0.1 }, className: "card-premium text-center group", children: [_jsx(motion.div, { whileHover: { y: -2, scale: 1.05 }, transition: { type: "spring", stiffness: 400, damping: 25 }, className: "inline-flex items-center justify-center w-16 h-16 bg-electric/10 rounded-2xl mb-4 group-hover:bg-electric/20 transition-colors duration-300", children: _jsx(stat.icon, { className: `h-8 w-8 ${stat.color}` }) }), _jsx("h3", { className: "font-heading text-2xl font-bold text-text-primary mb-1", children: stat.value }), _jsx("p", { className: "text-text-secondary text-sm", children: stat.title })] }, stat.title))) }), _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.4 }, className: "card-premium", children: [_jsxs("div", { className: "flex items-center justify-between mb-6", children: [_jsxs("h3", { className: "font-heading text-2xl font-semibold text-text-primary flex items-center gap-3", children: [_jsx(ClipboardList, { className: "h-6 w-6 text-electric" }), "Recent Audit Logs"] }), _jsxs(motion.a, { whileHover: { y: -1 }, whileTap: { scale: 0.95 }, href: `${import.meta.env.VITE_API_URL || "http://localhost:8080/api"}/audit/export`, className: "btn-secondary text-sm px-4 py-2", children: [_jsx(BarChart3, { className: "h-4 w-4 inline mr-2" }), "Export CSV"] })] }), _jsxs("div", { className: "space-y-3", children: [logs?.slice(0, 10).map((l, index) => (_jsx(motion.div, { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.4, delay: index * 0.05 }, className: "glass glass-hover p-4", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "text-text-primary font-medium mb-1", children: l.action }), _jsx("p", { className: "text-text-secondary text-sm", children: l.userEmail })] }), _jsxs("div", { className: "text-right", children: [_jsx("p", { className: "text-text-muted text-xs", children: new Date(l.createdAt).toLocaleDateString() }), _jsx("p", { className: "text-text-muted text-xs", children: new Date(l.createdAt).toLocaleTimeString() })] })] }) }, l.id))), (!logs || logs.length === 0) && (_jsxs("div", { className: "text-center py-8", children: [_jsx(ClipboardList, { className: "h-12 w-12 text-text-muted mx-auto mb-3" }), _jsx("p", { className: "text-text-muted", children: "No audit logs available" })] }))] })] }), _jsx(AdminElectionManager, {})] }) }));
}
function AuditorPanel() {
    const { data: logs } = useQuery({ queryKey: ["audit"], queryFn: async () => (await api.get("/audit")).data });
    return (_jsx(Layout, { children: _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "space-y-8", children: [_jsxs("div", { className: "text-center", children: [_jsx("h1", { className: "font-heading text-4xl font-bold text-text-primary mb-2", children: "Auditor Dashboard" }), _jsx("p", { className: "text-text-secondary", children: "Monitor system activity and export audit logs" })] }), _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.2 }, className: "flex justify-center", children: _jsxs(motion.a, { whileHover: { y: -1 }, whileTap: { scale: 0.95 }, href: `${import.meta.env.VITE_API_URL || "http://localhost:8080/api"}/audit/export`, className: "btn-secondary text-lg px-8 py-4", children: [_jsx(BarChart3, { className: "h-5 w-5 inline mr-3" }), "Export Audit Logs (CSV)"] }) }), _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.3 }, className: "card-premium", children: [_jsxs("div", { className: "flex items-center gap-3 mb-6", children: [_jsx("div", { className: "p-2 bg-electric/10 rounded-xl", children: _jsx(ClipboardList, { className: "h-6 w-6 text-electric" }) }), _jsx("h3", { className: "font-heading text-xl font-semibold text-text-primary", children: "System Audit Logs" })] }), _jsxs("div", { className: "space-y-3", children: [logs?.map((l, index) => (_jsx(motion.div, { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.4, delay: index * 0.05 }, className: "glass glass-hover p-4", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "text-text-primary font-medium mb-1", children: l.action }), _jsx("p", { className: "text-text-secondary text-sm", children: l.userEmail })] }), _jsxs("div", { className: "text-right", children: [_jsx("p", { className: "text-text-muted text-xs", children: new Date(l.createdAt).toLocaleDateString() }), _jsx("p", { className: "text-text-muted text-xs", children: new Date(l.createdAt).toLocaleTimeString() })] })] }) }, l.id))), (!logs || logs.length === 0) && (_jsxs("div", { className: "text-center py-8", children: [_jsx(ClipboardList, { className: "h-12 w-12 text-text-muted mx-auto mb-3" }), _jsx("p", { className: "text-text-muted", children: "No audit logs available" })] }))] })] })] }) }));
}
function RequireRole({ allow, children }) {
    return allow.includes(role() || "") ? _jsx(_Fragment, { children: children }) : _jsx(Navigate, { to: "/auth", replace: true });
}
export default function App() {
    return (_jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(LandingPage, {}) }), _jsx(Route, { path: "/auth", element: _jsx(AuthPage, {}) }), _jsx(Route, { path: "/signup", element: _jsx(SignupPage, {}) }), _jsx(Route, { path: "/bootstrap-admin", element: _jsx(BootstrapAdminPage, {}) }), _jsx(Route, { path: "/voter", element: _jsx(RequireRole, { allow: ["VOTER"], children: _jsx(VoterDashboard, {}) }) }), _jsx(Route, { path: "/vote/:id", element: _jsx(RequireRole, { allow: ["VOTER"], children: _jsx(VotingPage, {}) }) }), _jsx(Route, { path: "/results", element: _jsx(ResultsPage, {}) }), _jsx(Route, { path: "/admin", element: _jsx(RequireRole, { allow: ["ADMIN"], children: _jsx(AdminPanel, {}) }) }), _jsx(Route, { path: "/auditor", element: _jsx(RequireRole, { allow: ["AUDITOR", "ADMIN"], children: _jsx(AuditorPanel, {}) }) })] }));
}
