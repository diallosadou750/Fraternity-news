import React, { useEffect, useState } from "react";
import { api, formatApiError } from "../../lib/api";
import { Mail, Trash2, MessageCircle, Phone, Check } from "lucide-react";
import { toast } from "sonner";

const MessagesAdminPage = () => {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    try {
      const { data } = await api.get("/admin/messages");
      setItems(data);
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id) => {
    await api.put(`/admin/messages/${id}/read`);
    load();
  };

  const remove = async (id) => {
    if (!window.confirm("Supprimer ce message ?")) return;
    await api.delete(`/admin/messages/${id}`);
    setSelected(null);
    load();
  };

  return (
    <div data-testid="admin-messages-page">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Mail className="w-8 h-8 text-emerald-500" />
          Messages des auditeurs
        </h1>
        <p className="text-white/60 mt-1">
          {items.filter((m) => !m.read).length} non lu(s) sur {items.length}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2 space-y-2 max-h-[70vh] overflow-y-auto">
          {items.length === 0 && (
            <p className="text-white/50 text-center py-8">Aucun message.</p>
          )}
          {items.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setSelected(m);
                if (!m.read) markRead(m.id);
              }}
              className={`w-full text-left p-4 rounded-xl border transition-colors ${
                selected?.id === m.id
                  ? "bg-emerald-500/10 border-emerald-500"
                  : m.read
                  ? "bg-white/5 border-white/10 hover:bg-white/10"
                  : "bg-emerald-500/5 border-emerald-500/20 hover:bg-emerald-500/10"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                {!m.read && <span className="w-2 h-2 bg-emerald-500 rounded-full" />}
                <p className="text-white font-semibold text-sm flex-1 truncate">{m.name}</p>
                <p className="text-white/40 text-xs">
                  {new Date(m.created_at).toLocaleDateString("fr-FR")}
                </p>
              </div>
              <p className="text-white/70 text-sm line-clamp-1">{m.subject}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-3">
          {selected ? (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-2">{selected.subject}</h2>
              <div className="flex flex-wrap items-center gap-3 text-white/60 text-sm mb-4 pb-4 border-b border-white/10">
                <span className="font-medium text-white">{selected.name}</span>
                {selected.email && (
                  <a href={`mailto:${selected.email}`} className="hover:text-emerald-500">
                    {selected.email}
                  </a>
                )}
                {selected.phone && (
                  <a
                    href={`https://wa.me/${selected.phone.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-green-400 hover:text-green-300"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    {selected.phone}
                  </a>
                )}
                <span className="ml-auto">
                  {new Date(selected.created_at).toLocaleString("fr-FR")}
                </span>
              </div>
              <p className="text-white/80 whitespace-pre-wrap leading-relaxed">
                {selected.content}
              </p>
              <div className="flex gap-3 mt-6 pt-4 border-t border-white/10">
                {selected.email && (
                  <a
                    href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold rounded-xl transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Répondre
                  </a>
                )}
                {selected.phone && (
                  <a
                    href={`https://wa.me/${selected.phone.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                )}
                <button
                  onClick={() => remove(selected.id)}
                  className="ml-auto flex items-center gap-2 px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-xl text-sm transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Supprimer
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
              <Mail className="w-12 h-12 text-white/30 mx-auto mb-3" />
              <p className="text-white/60">Sélectionnez un message pour le lire.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagesAdminPage;
