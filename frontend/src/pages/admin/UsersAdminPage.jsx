import React, { useEffect, useState } from "react";
import { api, formatApiError } from "../../lib/api";
import { Plus, Trash2, Edit2, Shield } from "lucide-react";
import { toast } from "sonner";

const ROLES = ["admin", "editor", "journalist", "reader"];
const ROLE_COLORS = {
  admin: "bg-red-500/20 text-red-400",
  editor: "bg-emerald-500/20 text-emerald-400",
  journalist: "bg-blue-500/20 text-blue-400",
  reader: "bg-white/10 text-white/60",
};

const UsersAdminPage = () => {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ email: "", password: "", name: "", role: "reader" });

  const load = async () => {
    try {
      const { data } = await api.get("/users");
      setUsers(data);
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const reset = () => {
    setForm({ email: "", password: "", name: "", role: "reader" });
    setEditing(null);
    setShowForm(false);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        const update = { name: form.name, role: form.role };
        if (form.password) update.password = form.password;
        await api.put(`/users/${editing.id}`, update);
        toast.success("Utilisateur mis à jour");
      } else {
        await api.post("/users", form);
        toast.success("Utilisateur créé");
      }
      reset();
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet utilisateur ?")) return;
    try {
      await api.delete(`/users/${id}`);
      toast.success("Utilisateur supprimé");
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  return (
    <div data-testid="admin-users-page">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Shield className="w-8 h-8 text-emerald-500" />
            Gestion des utilisateurs & RBAC
          </h1>
          <p className="text-white/60 mt-1">{users.length} utilisateur(s)</p>
        </div>
        <button
          onClick={() => {
            reset();
            setShowForm(true);
          }}
          data-testid="new-user-btn"
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-500 to-amber-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
        >
          <Plus className="w-4 h-4" />
          Nouvel utilisateur
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={onSubmit}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 space-y-4"
          data-testid="user-form"
        >
          <h2 className="text-white text-lg font-bold">
            {editing ? "Modifier" : "Nouvel utilisateur"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              required
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              disabled={!!editing}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500 disabled:opacity-60"
              data-testid="user-email"
            />
            <input
              required
              placeholder="Nom complet"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
              data-testid="user-name"
            />
            <input
              required={!editing}
              type="password"
              placeholder={editing ? "Nouveau mot de passe (optionnel)" : "Mot de passe"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
              data-testid="user-password"
            />
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500"
              data-testid="user-role"
            >
              {ROLES.map((r) => (
                <option key={r} value={r} className="bg-[#0a0a0f]">
                  {r}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              data-testid="user-save"
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors"
            >
              {editing ? "Mettre à jour" : "Créer"}
            </button>
            <button
              type="button"
              onClick={reset}
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors"
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-6 py-4">
                Utilisateur
              </th>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-4 py-4">
                Rôle
              </th>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-4 py-4">
                Créé le
              </th>
              <th className="text-right text-white/60 text-xs font-semibold uppercase px-6 py-4">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                      {u.name?.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-medium">{u.name}</p>
                      <p className="text-white/50 text-xs">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase ${
                      ROLE_COLORS[u.role]
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-4 text-white/60 text-sm">
                  {new Date(u.created_at).toLocaleDateString("fr-FR")}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => {
                        setEditing(u);
                        setForm({ email: u.email, password: "", name: u.name, role: u.role });
                        setShowForm(true);
                      }}
                      className="p-2 text-emerald-500 hover:bg-emerald-500/10 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(u.id)}
                      className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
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
    </div>
  );
};

export default UsersAdminPage;
