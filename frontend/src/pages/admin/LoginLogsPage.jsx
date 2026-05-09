import React, { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { Shield, CheckCircle2, XCircle, Lock, Globe } from "lucide-react";

const LoginLogsPage = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/admin/login-logs?limit=200");
        setLogs(data);
      } catch {}
    })();
  }, []);

  const failed = logs.filter((l) => !l.success).length;
  const success = logs.filter((l) => l.success).length;
  const uniqueIps = new Set(logs.map((l) => l.ip)).size;

  return (
    <div data-testid="admin-login-logs-page">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Shield className="w-8 h-8 text-emerald-500" />
          Journal des connexions
        </h1>
        <p className="text-white/60 mt-1">
          Surveillez les tentatives de connexion au backoffice (200 dernières entrées).
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 mb-2" />
          <p className="text-white/60 text-xs">Connexions réussies</p>
          <p className="text-white text-2xl font-bold mt-1">{success}</p>
        </div>
        <div className={`bg-red-500/10 border rounded-2xl p-4 ${failed > 3 ? "border-red-500/50" : "border-red-500/20"}`}>
          <XCircle className="w-5 h-5 text-red-400 mb-2" />
          <p className="text-white/60 text-xs">Tentatives échouées</p>
          <p className={`text-2xl font-bold mt-1 ${failed > 5 ? "text-red-400" : "text-white"}`}>
            {failed}
          </p>
        </div>
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-4">
          <Globe className="w-5 h-5 text-blue-400 mb-2" />
          <p className="text-white/60 text-xs">Adresses IP uniques</p>
          <p className="text-white text-2xl font-bold mt-1">{uniqueIps}</p>
        </div>
      </div>

      {failed > 10 && (
        <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-2xl p-4 flex items-start gap-3">
          <Lock className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-400 font-semibold">Activité suspecte détectée</p>
            <p className="text-white/70 text-sm mt-1">
              Plus de 10 tentatives de connexion échouées récemment. Changez
              vos mots de passe si vous ne reconnaissez pas les IP ci-dessous.
            </p>
          </div>
        </div>
      )}

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-4 py-3">Statut</th>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-4 py-3">Email</th>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-4 py-3">IP</th>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-4 py-3">Navigateur</th>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {logs.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-white/50 py-12">
                  Aucune tentative enregistrée.
                </td>
              </tr>
            )}
            {logs.map((l) => (
              <tr key={l.id} className="hover:bg-white/5">
                <td className="px-4 py-3">
                  {l.success ? (
                    <span className="flex items-center gap-1 text-emerald-400 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      SUCCÈS
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-red-400 text-xs font-bold">
                      <XCircle className="w-3.5 h-3.5" />
                      {l.reason === "locked" ? "BLOQUÉ" : "ÉCHEC"}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-white text-sm">{l.email}</td>
                <td className="px-4 py-3 text-white/70 text-sm font-mono">{l.ip}</td>
                <td className="px-4 py-3 text-white/60 text-xs max-w-xs truncate" title={l.user_agent}>
                  {l.user_agent}
                </td>
                <td className="px-4 py-3 text-white/60 text-xs">
                  {new Date(l.created_at).toLocaleString("fr-FR")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LoginLogsPage;
