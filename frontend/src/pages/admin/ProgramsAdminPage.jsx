import React, { useEffect, useState } from "react";
import { api, formatApiError } from "../../lib/api";
import { Plus, Trash2, Edit2, Radio, Tv } from "lucide-react";
import { toast } from "sonner";

const empty = {
  title: "",
  type: "radio",
  description: "",
  time_start: "08:00",
  time_end: "09:00",
  host: "",
  image: "",
  is_live: false,
};

const ProgramsAdminPage = () => {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);

  const load = async () => {
    const { data } = await api.get("/programs");
    setItems(data);
  };

  useEffect(() => {
    load();
  }, []);

  const reset = () => {
    setForm(empty);
    setEditing(null);
    setShowForm(false);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/programs/${editing.id}`, form);
        toast.success("Programme mis à jour");
      } else {
        await api.post("/programs", form);
        toast.success("Programme créé");
      }
      reset();
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm("Supprimer ce programme ?")) return;
    try {
      await api.delete(`/programs/${id}`);
      toast.success("Programme supprimé");
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  return (
    <div data-testid="admin-programs-page">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Programmes</h1>
          <p className="text-white/60 mt-1">{items.length} programme(s)</p>
        </div>
        <button
          onClick={() => {
            reset();
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-500 to-amber-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all"
        >
          <Plus className="w-4 h-4" />
          Nouveau programme
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={onSubmit}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 space-y-4"
        >
          <h2 className="text-white text-lg font-bold">
            {editing ? "Modifier" : "Nouveau"} programme
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              required
              placeholder="Titre"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
            />
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="radio" className="bg-[#0a0a0f]">Radio</option>
              <option value="tv" className="bg-[#0a0a0f]">TV</option>
            </select>
            <input
              type="time"
              required
              value={form.time_start}
              onChange={(e) => setForm({ ...form, time_start: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500"
            />
            <input
              type="time"
              required
              value={form.time_end}
              onChange={(e) => setForm({ ...form, time_end: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-emerald-500"
            />
            <input
              placeholder="Animateur(rice)"
              value={form.host}
              onChange={(e) => setForm({ ...form, host: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
            />
            <input
              placeholder="URL image"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <textarea
            required
            placeholder="Description"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500 resize-none"
          />
          <label className="flex items-center gap-2 text-white/80 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_live}
              onChange={(e) => setForm({ ...form, is_live: e.target.checked })}
              className="w-4 h-4 accent-emerald-500"
            />
            En direct actuellement
          </label>
          <div className="flex gap-3">
            <button
              type="submit"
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((p) => (
          <div key={p.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            {p.image && <img src={p.image} alt={p.title} className="w-full aspect-video object-cover" />}
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                {p.type === "radio" ? (
                  <Radio className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Tv className="w-4 h-4 text-emerald-500" />
                )}
                <span className="text-emerald-500 text-xs font-semibold uppercase">{p.type}</span>
                {p.is_live && (
                  <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded-full font-bold">
                    DIRECT
                  </span>
                )}
              </div>
              <h3 className="text-white font-bold">{p.title}</h3>
              <p className="text-white/60 text-sm mt-1 line-clamp-2">{p.description}</p>
              <p className="text-white/50 text-xs mt-2">
                {p.time_start} - {p.time_end} · {p.host}
              </p>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => {
                    setEditing(p);
                    setForm({
                      title: p.title,
                      type: p.type,
                      description: p.description,
                      time_start: p.time_start,
                      time_end: p.time_end,
                      host: p.host || "",
                      image: p.image || "",
                      is_live: !!p.is_live,
                    });
                    setShowForm(true);
                  }}
                  className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-emerald-500 hover:bg-emerald-500/10 rounded-lg text-sm font-medium transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  Modifier
                </button>
                <button
                  onClick={() => onDelete(p.id)}
                  className="px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgramsAdminPage;
