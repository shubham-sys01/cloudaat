import { motion, AnimatePresence } from "framer-motion";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Link, Navigate, Route, Routes, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast, { Toaster } from "react-hot-toast";
import {
  ShieldCheck,
  Vote,
  UserCog,
  ClipboardList,
  LogOut,
  Home,
  BarChart3,
  Users,
  Settings,
  CheckCircle,
  Clock,
  Trophy,
  Lock,
  ArrowRight,
  Sparkles
} from "lucide-react";
import api from "./api";

type ElectionStatus = "UPCOMING" | "ACTIVE" | "COMPLETED";
type Election = { id: number; title: string; description: string; status: ElectionStatus; startsAt: string; endsAt: string };
type Candidate = { id: number; name: string; party: string; constituency: string; electionId: number };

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

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="navbar"
    >
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            className="flex items-center space-x-2"
            whileHover={{ y: -1 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <ShieldCheck className="h-8 w-8 text-soft-blue" />
            <span className="font-heading text-2xl font-bold text-text-primary">
              SecureVote
            </span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to={currentRole === "ADMIN" ? "/admin" : currentRole === "VOTER" ? "/voter" : "/"}
              className="text-text-secondary hover:text-soft-blue transition-colors duration-300 font-medium"
            >
              Dashboard
            </Link>
            {currentRole && (
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-text-secondary hover:text-soft-blue transition-colors duration-300 font-medium"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            )}
            {!currentRole && (
              <>
                <Link
                  to="/auth"
                  className="text-text-secondary hover:text-soft-blue transition-colors duration-300 font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="btn-primary text-sm px-4 py-2"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen pt-20">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(15, 23, 42, 0.9)',
            color: '#F8FAFC',
            border: '1px solid rgba(148, 163, 184, 0.3)',
            backdropFilter: 'blur(10px)',
          },
        }}
      />
    </div>
  );
}

function LandingPage() {
  const features = [
    { label: "End-to-End Encryption", Icon: Lock, description: "Military-grade security for every vote" },
    { label: "Blockchain Verification", Icon: CheckCircle, description: "Immutable audit trail and transparency" },
    { label: "Real-time Analytics", Icon: BarChart3, description: "Live election monitoring and insights" },
    { label: "Role-based Access", Icon: Users, description: "Secure multi-user authentication system" }
  ];

  return (
    <Layout>
      <div className="text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center space-x-2 bg-soft-blue/10 border border-soft-blue/30 rounded-full px-4 py-2 mb-6"
          >
            <Sparkles className="h-4 w-4 text-soft-blue" />
            <span className="text-soft-blue font-medium text-sm">Next-Generation Election Platform</span>
          </motion.div>

          <h1 className="font-heading text-5xl md:text-7xl font-bold text-text-primary leading-tight">
            Secure. Transparent.
            <span className="block text-soft-blue">Democratic.</span>
          </h1>

          <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Experience the future of democratic participation with our premium civic-tech platform.
            Built for institutions that demand excellence in security, transparency, and user experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/signup" className="btn-primary text-lg px-8 py-4">
              <span>Start Your Election</span>
              <ArrowRight className="inline h-5 w-5 ml-2" />
            </Link>
            <Link to="/auth" className="btn-secondary text-lg px-8 py-4">
              Access Dashboard
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="card-premium text-center group"
            >
              <motion.div
                whileHover={{ y: -2, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-soft-blue/10 rounded-2xl mb-4 group-hover:bg-soft-blue/20 transition-colors duration-300"
              >
                <feature.Icon className="h-8 w-8 text-soft-blue" />
              </motion.div>
              <h3 className="font-heading text-xl font-semibold text-text-primary mb-2">
                {feature.label}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Layout>
  );
}

function AuthPage() {
  const navigate = useNavigate();
  const loginMutation = useMutation({
    mutationFn: async (payload: { email: string; password: string }) => (await api.post("/auth/login", payload)).data,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("email", data.email);
      toast.success("Logged in successfully");
      navigate(data.role === "ADMIN" ? "/admin" : "/voter");
    }
  });

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-md"
      >
        <div className="card-premium">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-soft-blue/10 rounded-2xl mb-4"
            >
              <ShieldCheck className="h-8 w-8 text-soft-blue" />
            </motion.div>
            <h2 className="font-heading text-3xl font-bold text-text-primary">Welcome Back</h2>
            <p className="text-text-secondary mt-2">Access your secure voting dashboard</p>
          </div>

          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              loginMutation.mutate({ email: String(f.get("email")), password: String(f.get("password")) });
            }}
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">Email Address</label>
              <input
                className="input-field w-full"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">Password</label>
              <input
                className="input-field w-full"
                name="password"
                type="password"
                placeholder="Enter your password"
                required
              />
            </div>

            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary w-full text-lg py-4"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Signing In...</span>
                </div>
              ) : (
                "Sign In"
              )}
            </motion.button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-text-secondary">
              New to SecureVote?{" "}
              <Link
                className="text-soft-blue hover:text-muted-indigo font-medium transition-colors duration-300"
                to="/signup"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </Layout>
  );
}

function SignupPage() {
  const navigate = useNavigate();
  const signupMutation = useMutation({
    mutationFn: async (payload: { email: string; password: string; fullName: string }) => (await api.post("/auth/register", payload)).data,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("email", data.email);
      toast.success("Account created successfully");
      navigate("/voter");
    }
  });

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-md"
      >
        <div className="card-premium">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gold/10 rounded-2xl mb-4"
            >
              <Users className="h-8 w-8 text-gold" />
            </motion.div>
            <h2 className="font-heading text-3xl font-bold text-text-primary">Join SecureVote</h2>
            <p className="text-text-secondary mt-2">Create your account to participate in secure elections</p>
          </div>

          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              signupMutation.mutate({
                fullName: String(f.get("fullName")),
                email: String(f.get("email")),
                password: String(f.get("password"))
              });
            }}
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">Full Name</label>
              <input
                className="input-field w-full"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">Email Address</label>
              <input
                className="input-field w-full"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">Password</label>
              <input
                className="input-field w-full"
                name="password"
                type="password"
                placeholder="Create a secure password"
                minLength={6}
                required
              />
            </div>

            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary w-full text-lg py-4"
              disabled={signupMutation.isPending}
            >
              {signupMutation.isPending ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Creating Account...</span>
                </div>
              ) : (
                "Create Account"
              )}
            </motion.button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-text-secondary">
              Already have an account?{" "}
              <Link
                className="text-soft-blue hover:text-muted-indigo font-medium transition-colors duration-300"
                to="/auth"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </Layout>
  );
}

function BootstrapAdminPage() {
  const navigate = useNavigate();
  const bootstrapMutation = useMutation({
    mutationFn: async (payload: { setupKey: string; fullName: string; email: string; password: string }) =>
      (await api.post("/auth/bootstrap-admin", payload)).data,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("email", data.email);
      toast.success("Admin created");
      navigate("/admin");
    }
  });
  return (
    <Layout>
      <div className="glass mx-auto max-w-md p-6">
        <h2 className="font-heading text-2xl">Bootstrap Admin</h2>
        <p className="mt-1 text-sm text-slate-300">Use this once with your ADMIN_SETUP_KEY.</p>
        <form className="mt-4 space-y-3" onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          bootstrapMutation.mutate({
            setupKey: String(f.get("setupKey")),
            fullName: String(f.get("fullName")),
            email: String(f.get("email")),
            password: String(f.get("password"))
          });
        }}>
          <input className="w-full rounded bg-slate-800 p-2" name="setupKey" placeholder="Admin Setup Key" required />
          <input className="w-full rounded bg-slate-800 p-2" name="fullName" placeholder="Admin Name" required />
          <input className="w-full rounded bg-slate-800 p-2" name="email" placeholder="Admin Email" type="email" required />
          <input className="w-full rounded bg-slate-800 p-2" name="password" placeholder="Admin Password" type="password" minLength={8} required />
          <button className="w-full rounded bg-gold p-2 text-black">Create Admin</button>
        </form>
      </div>
    </Layout>
  );
}

function VoterDashboard() {
  const queryClient = useQueryClient();
  const { data: elections } = useQuery<Election[]>({ queryKey: ["elections"], queryFn: async () => (await api.get("/elections")).data });
  const { data: votedElectionIds = [] } = useQuery<number[]>({
    queryKey: ["myVotedElectionIds"],
    queryFn: async () => (await api.get("/votes/my-elections")).data
  });
  const { data: candidates = [] } = useQuery<Candidate[]>({
    queryKey: ["candidatesForVoter", elections?.map((election) => election.id).join(",")],
    enabled: !!elections?.length,
    queryFn: async () => {
      const all = await Promise.all(
        (elections || []).map(async (election) => (await api.get(`/candidates/election/${election.id}`)).data as Candidate[])
      );
      return all.flat();
    }
  });
  const voteMutation = useMutation({
    mutationFn: async (payload: { electionId: number; candidateId: number }) => (await api.post("/votes", payload)).data,
    onSuccess: () => {
      toast.success("Vote cast successfully");
      queryClient.invalidateQueries({ queryKey: ["results"] });
      queryClient.invalidateQueries({ queryKey: ["myVotedElectionIds"] });
    }
  });

  const candidatesByElection = candidates.reduce<Record<number, Candidate[]>>((acc, candidate) => {
    if (!acc[candidate.electionId]) {
      acc[candidate.electionId] = [];
    }
    acc[candidate.electionId].push(candidate);
    return acc;
  }, {});

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-text-primary mb-2">
            Voter Dashboard
          </h1>
          <p className="text-text-secondary">Participate in secure, transparent elections</p>
        </div>

        <div className="grid gap-6">
          {elections?.map((e, index) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-premium"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-text-primary mb-1">
                    {e.title}
                  </h3>
                  <p className="text-text-secondary text-sm">{e.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`status-badge ${
                    e.status === 'ACTIVE' ? 'status-active' :
                    e.status === 'UPCOMING' ? 'status-upcoming' : 'status-completed'
                  }`}>
                    {e.status}
                  </span>
                  {votedElectionIds.includes(e.id) && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex items-center gap-2 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm border border-green-500/30"
                    >
                      <CheckCircle className="h-4 w-4" />
                      Voted
                    </motion.div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                {(candidatesByElection[e.id] || []).length === 0 ? (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-text-muted mx-auto mb-3" />
                    <p className="text-text-muted">No candidates added yet.</p>
                  </div>
                ) : (
                  <div className="grid gap-3">
                    {(candidatesByElection[e.id] || []).map((candidate, candidateIndex) => (
                      <motion.div
                        key={candidate.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: candidateIndex * 0.05 }}
                        className="glass glass-hover p-4"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-text-primary text-lg mb-1">
                              {candidate.name}
                            </h4>
                            <div className="flex items-center gap-4 text-sm text-text-secondary">
                              <span className="flex items-center gap-1">
                                <ShieldCheck className="h-4 w-4" />
                                {candidate.party}
                              </span>
                              <span className="flex items-center gap-1">
                                <Home className="h-4 w-4" />
                                {candidate.constituency}
                              </span>
                            </div>
                          </div>
                          <motion.button
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
                              votedElectionIds.includes(e.id)
                                ? 'bg-gray-500/20 text-gray-400 cursor-not-allowed'
                                : e.status !== "ACTIVE"
                                ? 'bg-gray-500/20 text-gray-400 cursor-not-allowed'
                                : 'btn-primary'
                            }`}
                            disabled={e.status !== "ACTIVE" || voteMutation.isPending || votedElectionIds.includes(e.id)}
                            onClick={() => {
                              if (votedElectionIds.includes(e.id)) {
                                toast.error("You have already voted in this election");
                                return;
                              }
                              if (e.status !== "ACTIVE") {
                                toast.error("Voting is only available for active elections");
                                return;
                              }
                              voteMutation.mutate({ electionId: e.id, candidateId: candidate.id });
                            }}
                          >
                            {voteMutation.isPending ? (
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                <span>Voting...</span>
                              </div>
                            ) : votedElectionIds.includes(e.id) ? (
                              "Already Voted"
                            ) : (
                              "Cast Vote"
                            )}
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Layout>
  );
}

function VotingPage() {
  const { id } = useParams();
  const electionId = Number(id);
  const { data: candidates } = useQuery<Candidate[]>({ queryKey: ["candidates", electionId], queryFn: async () => (await api.get(`/candidates/election/${electionId}`)).data });
  const mutation = useMutation({
    mutationFn: async (candidateId: number) => (await api.post("/votes", { electionId, candidateId })).data,
    onSuccess: () => toast.success("Vote cast successfully")
  });

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto space-y-8"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-soft-blue/10 rounded-2xl mb-6"
          >
            <Vote className="h-10 w-10 text-soft-blue" />
          </motion.div>
          <h1 className="font-heading text-4xl font-bold text-text-primary mb-2">
            Cast Your Vote
          </h1>
          <p className="text-text-secondary">Choose your candidate with confidence</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {candidates?.map((c, index) => (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0, 212, 255, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              className="card-premium text-left group relative overflow-hidden"
              onClick={() => mutation.mutate(c.id)}
              disabled={mutation.isPending}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-electric/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-heading text-xl font-semibold text-text-primary mb-2 group-hover:text-soft-blue transition-colors duration-300">
                      {c.name}
                    </h3>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <ShieldCheck className="h-4 w-4 text-gold" />
                        <span>{c.party}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <Home className="h-4 w-4 text-soft-blue" />
                        <span>{c.constituency}</span>
                      </div>
                    </div>
                  </div>
                  <motion.div
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ rotate: 12 }}
                  >
                    <CheckCircle className="h-6 w-6 text-soft-blue" />
                  </motion.div>
                </div>

                <motion.div
                  className="flex items-center justify-center py-3 px-4 bg-soft-blue/10 rounded-xl group-hover:bg-soft-blue/20 transition-colors duration-300"
                  whileHover={{ y: -1 }}
                >
                  <span className="text-soft-blue font-medium text-sm">Select Candidate</span>
                </motion.div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-soft-blue to-muted-indigo transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </motion.button>
          ))}
        </motion.div>

        {mutation.isPending && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="card-premium text-center"
            >
              <div className="w-12 h-12 border-4 border-electric/30 border-t-electric rounded-full animate-spin mx-auto mb-4"></div>
              <h3 className="font-heading text-xl font-semibold text-text-primary mb-2">
                Casting Your Vote
              </h3>
              <p className="text-text-secondary">Please wait while we securely process your vote...</p>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </Layout>
  );
}

function ResultsPage() {
  const [searchParams] = useSearchParams();
  const electionId = Number(searchParams.get("electionId") || 0);
  const { data } = useQuery<Record<string, number>>({
    queryKey: ["results", electionId],
    queryFn: async () => (await api.get(`/votes/results/${electionId}`)).data,
    enabled: !!electionId
  });
  const chartData = Object.entries(data || {}).map(([candidateId, votes]) => ({
    candidateId,
    votes,
    name: `Candidate ${candidateId}`
  }));

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-gold/10 rounded-2xl mb-6"
          >
            <Trophy className="h-10 w-10 text-gold" />
          </motion.div>
          <h1 className="font-heading text-4xl font-bold text-text-primary mb-2">
            Election Results
          </h1>
          <p className="text-text-secondary">Live voting results and analytics</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="card-premium"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-soft-blue/10 rounded-xl">
              <BarChart3 className="h-6 w-6 text-soft-blue" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-text-primary">
              Voting Analytics
            </h3>
          </div>

          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <XAxis
                  dataKey="candidateId"
                  stroke="#94A3B8"
                  fontSize={12}
                />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(148, 163, 184, 0.3)',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                    backdropFilter: 'blur(10px)'
                  }}
                />
                <Bar
                  dataKey="votes"
                  fill="#00D4FF"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {chartData.length === 0 && (
            <div className="text-center py-8">
              <BarChart3 className="h-12 w-12 text-text-muted mx-auto mb-3" />
              <p className="text-text-muted">No results available yet</p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </Layout>
  );
}

function AdminElectionManager() {
  const queryClient = useQueryClient();
  const { data: elections } = useQuery<Election[]>({ queryKey: ["elections"], queryFn: async () => (await api.get("/elections")).data });
  const { data: candidates = [] } = useQuery<Candidate[]>({
    queryKey: ["allCandidatesForAdmin", elections?.map((election) => election.id).join(",")],
    enabled: !!elections?.length,
    queryFn: async () => {
      const all = await Promise.all((elections || []).map(async (election) => (await api.get(`/candidates/election/${election.id}`)).data as Candidate[]));
      return all.flat();
    }
  });

  const createElection = useMutation({
    mutationFn: async (payload: { title: string; description: string; startsAt: string; endsAt: string; status: ElectionStatus }) =>
      (await api.post("/elections", payload)).data,
    onSuccess: () => {
      toast.success("Election created");
      queryClient.invalidateQueries({ queryKey: ["elections"] });
    }
  });

  const updateElection = useMutation({
    mutationFn: async (payload: { id: number; title: string; description: string; startsAt: string; endsAt: string; status: ElectionStatus }) =>
      (await api.put(`/elections/${payload.id}`, payload)).data,
    onSuccess: () => {
      toast.success("Election updated");
      queryClient.invalidateQueries({ queryKey: ["elections"] });
    }
  });

  const createCandidate = useMutation({
    mutationFn: async (payload: { name: string; party: string; constituency: string; electionId: number }) => (await api.post("/candidates", payload)).data,
    onSuccess: () => {
      toast.success("Candidate added");
      queryClient.invalidateQueries({ queryKey: ["allCandidatesForAdmin"] });
    }
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card-premium"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-soft-blue/10 rounded-xl">
              <Vote className="h-6 w-6 text-soft-blue" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-text-primary">
              Create Election
            </h3>
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              createElection.mutate({
                title: String(f.get("title")),
                description: String(f.get("description")),
                startsAt: String(f.get("startsAt")),
                endsAt: String(f.get("endsAt")),
                status: String(f.get("status")) as ElectionStatus
              });
              e.currentTarget.reset();
            }}
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">Election Title</label>
              <input
                className="input-field w-full"
                name="title"
                placeholder="Enter election title"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">Description</label>
              <textarea
                className="input-field w-full resize-none"
                name="description"
                placeholder="Describe the election"
                rows={3}
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">Start Date & Time</label>
                <input
                  className="input-field w-full"
                  name="startsAt"
                  type="datetime-local"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">End Date & Time</label>
                <input
                  className="input-field w-full"
                  name="endsAt"
                  type="datetime-local"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">Status</label>
              <select
                className="input-field w-full"
                name="status"
                defaultValue="UPCOMING"
              >
                <option value="UPCOMING">Upcoming</option>
                <option value="ACTIVE">Active</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>

            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary w-full"
              disabled={createElection.isPending}
            >
              {createElection.isPending ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Creating...</span>
                </div>
              ) : (
                "Create Election"
              )}
            </motion.button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card-premium"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gold/10 rounded-xl">
              <Users className="h-6 w-6 text-gold" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-text-primary">
              Add Candidate
            </h3>
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              createCandidate.mutate({
                name: String(f.get("name")),
                party: String(f.get("party")),
                constituency: String(f.get("constituency")),
                electionId: Number(f.get("electionId"))
              });
              e.currentTarget.reset();
            }}
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">Candidate Name</label>
              <input
                className="input-field w-full"
                name="name"
                placeholder="Enter candidate name"
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">Party</label>
                <input
                  className="input-field w-full"
                  name="party"
                  placeholder="Political party"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">Constituency</label>
                <input
                  className="input-field w-full"
                  name="constituency"
                  placeholder="Constituency name"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">Election</label>
              <select
                className="input-field w-full"
                name="electionId"
                required
              >
                <option value="">Select election</option>
                {elections?.map((election) => (
                  <option key={election.id} value={election.id}>
                    {election.title}
                  </option>
                ))}
              </select>
            </div>

            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary w-full"
              disabled={createCandidate.isPending}
            >
              {createCandidate.isPending ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Adding...</span>
                </div>
              ) : (
                "Add Candidate"
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="card-premium"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-soft-blue/10 rounded-xl">
            <Settings className="h-6 w-6 text-soft-blue" />
          </div>
          <h3 className="font-heading text-xl font-semibold text-text-primary">
            Manage Elections
          </h3>
        </div>

        <div className="space-y-4">
          {elections?.map((election, index) => (
            <motion.form
              key={election.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass glass-hover p-6"
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                updateElection.mutate({
                  id: election.id,
                  title: String(f.get("title")),
                  description: String(f.get("description")),
                  startsAt: String(f.get("startsAt")),
                  endsAt: String(f.get("endsAt")),
                  status: String(f.get("status")) as ElectionStatus
                });
              }}
            >
              <div className="grid gap-4 md:grid-cols-3 mb-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-primary">Title</label>
                  <input
                    className="input-field w-full"
                    name="title"
                    defaultValue={election.title}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-primary">Start Date</label>
                  <input
                    className="input-field w-full"
                    name="startsAt"
                    type="datetime-local"
                    defaultValue={election.startsAt.slice(0, 16)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-primary">End Date</label>
                  <input
                    className="input-field w-full"
                    name="endsAt"
                    type="datetime-local"
                    defaultValue={election.endsAt.slice(0, 16)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <label className="text-sm font-medium text-text-primary">Description</label>
                <textarea
                  className="input-field w-full resize-none"
                  name="description"
                  defaultValue={election.description}
                  rows={2}
                  required
                />
              </div>

              <div className="flex gap-4">
                <div className="flex-1 space-y-2">
                  <label className="text-sm font-medium text-text-primary">Status</label>
                  <select
                    className="input-field w-full"
                    name="status"
                    defaultValue={election.status}
                  >
                    <option value="UPCOMING">Upcoming</option>
                    <option value="ACTIVE">Active</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </div>

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary px-6 py-3 self-end"
                  disabled={updateElection.isPending}
                >
                  {updateElection.isPending ? (
                    <div className="flex items-center justify-center">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    </div>
                  ) : (
                    "Update"
                  )}
                </motion.button>
              </div>
            </motion.form>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="card-premium"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-gold/10 rounded-xl">
            <Users className="h-6 w-6 text-gold" />
          </div>
          <h3 className="font-heading text-xl font-semibold text-text-primary">
            All Candidates
          </h3>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {candidates.map((candidate, index) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass glass-hover p-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-electric/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="h-5 w-5 text-electric" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-text-primary truncate mb-1">
                    {candidate.name}
                  </h4>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                      <ShieldCheck className="h-3 w-3 text-gold" />
                      <span className="truncate">{candidate.party}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                      <Home className="h-3 w-3 text-electric" />
                      <span className="truncate">{candidate.constituency}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          {candidates.length === 0 && (
            <div className="col-span-full text-center py-8">
              <Users className="h-12 w-12 text-text-muted mx-auto mb-3" />
              <p className="text-text-muted">No candidates added yet</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function AdminPanel() {
  const { data: logs } = useQuery({ queryKey: ["audit"], queryFn: async () => (await api.get("/audit")).data });

  const stats = [
    { title: "Total Elections", value: "12", icon: Vote, color: "text-electric" },
    { title: "Active Elections", value: "3", icon: Clock, color: "text-gold" },
    { title: "Total Voters", value: "1,247", icon: Users, color: "text-electric" },
    { title: "Audit Entries", value: logs?.length || "0", icon: ClipboardList, color: "text-gold" }
  ];

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-text-primary mb-2">
            Admin Dashboard
          </h1>
          <p className="text-text-secondary">Manage elections, monitor activity, and ensure security</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="card-premium text-center group"
            >
              <motion.div
                whileHover={{ y: -2, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-electric/10 rounded-2xl mb-4 group-hover:bg-electric/20 transition-colors duration-300"
              >
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </motion.div>
              <h3 className="font-heading text-2xl font-bold text-text-primary mb-1">
                {stat.value}
              </h3>
              <p className="text-text-secondary text-sm">{stat.title}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="card-premium"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading text-2xl font-semibold text-text-primary flex items-center gap-3">
              <ClipboardList className="h-6 w-6 text-electric" />
              Recent Audit Logs
            </h3>
            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              href={`${import.meta.env.VITE_API_URL || "http://localhost:8080/api"}/audit/export`}
              className="btn-secondary text-sm px-4 py-2"
            >
              <BarChart3 className="h-4 w-4 inline mr-2" />
              Export CSV
            </motion.a>
          </div>

          <div className="space-y-3">
            {logs?.slice(0, 10).map((l: any, index: number) => (
              <motion.div
                key={l.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass glass-hover p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-text-primary font-medium mb-1">{l.action}</p>
                    <p className="text-text-secondary text-sm">{l.userEmail}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-text-muted text-xs">
                      {new Date(l.createdAt).toLocaleDateString()}
                    </p>
                    <p className="text-text-muted text-xs">
                      {new Date(l.createdAt).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            {(!logs || logs.length === 0) && (
              <div className="text-center py-8">
                <ClipboardList className="h-12 w-12 text-text-muted mx-auto mb-3" />
                <p className="text-text-muted">No audit logs available</p>
              </div>
            )}
          </div>
        </motion.div>

        <AdminElectionManager />
      </motion.div>
    </Layout>
  );
}

function AuditorPanel() {
  const { data: logs } = useQuery({ queryKey: ["audit"], queryFn: async () => (await api.get("/audit")).data });

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-text-primary mb-2">
            Auditor Dashboard
          </h1>
          <p className="text-text-secondary">Monitor system activity and export audit logs</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center"
        >
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.95 }}
            href={`${import.meta.env.VITE_API_URL || "http://localhost:8080/api"}/audit/export`}
            className="btn-secondary text-lg px-8 py-4"
          >
            <BarChart3 className="h-5 w-5 inline mr-3" />
            Export Audit Logs (CSV)
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="card-premium"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-electric/10 rounded-xl">
              <ClipboardList className="h-6 w-6 text-electric" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-text-primary">
              System Audit Logs
            </h3>
          </div>

          <div className="space-y-3">
            {logs?.map((l: any, index: number) => (
              <motion.div
                key={l.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass glass-hover p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-text-primary font-medium mb-1">{l.action}</p>
                    <p className="text-text-secondary text-sm">{l.userEmail}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-text-muted text-xs">
                      {new Date(l.createdAt).toLocaleDateString()}
                    </p>
                    <p className="text-text-muted text-xs">
                      {new Date(l.createdAt).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            {(!logs || logs.length === 0) && (
              <div className="text-center py-8">
                <ClipboardList className="h-12 w-12 text-text-muted mx-auto mb-3" />
                <p className="text-text-muted">No audit logs available</p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </Layout>
  );
}

function RequireRole({ allow, children }: { allow: string[]; children: React.ReactNode }) {
  return allow.includes(role() || "") ? <>{children}</> : <Navigate to="/auth" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/bootstrap-admin" element={<BootstrapAdminPage />} />
      <Route path="/voter" element={<RequireRole allow={["VOTER"]}><VoterDashboard /></RequireRole>} />
      <Route path="/vote/:id" element={<RequireRole allow={["VOTER"]}><VotingPage /></RequireRole>} />
      <Route path="/results" element={<ResultsPage />} />
      <Route path="/admin" element={<RequireRole allow={["ADMIN"]}><AdminPanel /></RequireRole>} />
      <Route path="/auditor" element={<RequireRole allow={["AUDITOR", "ADMIN"]}><AuditorPanel /></RequireRole>} />
    </Routes>
  );
}
