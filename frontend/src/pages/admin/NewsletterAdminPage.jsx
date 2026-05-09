import React, { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { Mail, Download } from "lucide-react";

const NewsletterAdminPage = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/admin/newsletter");
        setItems(data);
      } catch {}
    })();
  }, []);

  const exportCsv = () => {
    const csv = "email,date\n" + items.map((i) => `${i.email},${i.created_at}`).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `newsletter-fraternitefm-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div data-testid="admin-newsletter-page">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Mail className="w-8 h-8 text-emerald-500" />
            Newsletter
          </h1>
          <p className="text-white/60 mt-1">{items.length} abonné(s)</p>
        </div>
        <button
          onClick={exportCsv}
          disabled={items.length === 0}
          className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          Exporter CSV
        </button>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-6 py-4">Email</th>
              <th className="text-left text-white/60 text-xs font-semibold uppercase px-6 py-4">Inscrit le</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {items.length === 0 ? (
              <tr>
                <td colSpan="2" className="text-center text-white/50 py-12">
                  Aucun abonné pour le moment.
                </td>
              </tr>
            ) : (
              items.map((i) => (
                <tr key={i.id} className="hover:bg-white/5">
                  <td className="px-6 py-3 text-white">{i.email}</td>
                  <td className="px-6 py-3 text-white/60 text-sm">
                    {new Date(i.created_at).toLocaleString("fr-FR")}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NewsletterAdminPage;
