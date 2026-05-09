import React, { useState } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { LogIn, Lock, Mail } from "lucide-react";

const LoginPage = () => {
  const { login, user, ready } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (ready && user) return <Navigate to="/admin" replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (res.ok) {
      navigate("/admin", { replace: true });
    } else {
      setError(res.error);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4"
      data-testid="admin-login-page"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 via-transparent to-amber-600/10 pointer-events-none" />
      <div className="w-full max-w-md relative">
        <Link to="/" className="flex items-center justify-center gap-3 mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/25">
            <span className="text-white font-black text-xl">FM</span>
          </div>
          <div>
            <h1 className="text-white font-bold text-2xl">Fraternité Médias</h1>
            <p className="text-emerald-500 text-sm font-medium -mt-1">MAMOU · 94.9 MHz</p>
          </div>
        </Link>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white">Espace Administration</h2>
            <p className="text-white/60 text-sm mt-1">
              Connectez-vous pour accéder au tableau de bord
            </p>
          </div>

          {error && (
            <div
              data-testid="login-error"
              className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3 mb-4"
            >
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="email"
                required
                data-testid="login-email"
                placeholder="admin@fraternitemedia.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="password"
                required
                data-testid="login-password"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              data-testid="login-submit"
              className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-emerald-500 to-amber-600 hover:shadow-lg hover:shadow-emerald-500/25 text-white font-semibold rounded-xl transition-all disabled:opacity-60"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  Se connecter
                </>
              )}
            </button>
          </form>

          <p className="text-white/40 text-xs text-center mt-6">
            Réservé aux journalistes, éditeurs et administrateurs.
          </p>
        </div>

        <Link
          to="/"
          className="block text-center text-white/60 hover:text-emerald-500 text-sm mt-6 transition-colors"
        >
          ← Retour au site public
        </Link>
      </div>
    </div>
  );
};

export default LoginPage;
