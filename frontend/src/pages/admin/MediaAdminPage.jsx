import React, { useEffect, useState } from "react";
import { api, formatApiError } from "../../lib/api";
import { Upload, Trash2, Copy, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

const MediaAdminPage = () => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const BACKEND = process.env.REACT_APP_BACKEND_URL;

  const load = async () => {
    try {
      const { data } = await api.get("/files");
      setFiles(data);
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const upload = async (file) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      await api.post("/uploads", fd, { headers: { "Content-Type": "multipart/form-data" } });
      toast.success("Fichier uploadé");
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    } finally {
      setUploading(false);
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm("Supprimer ce fichier ?")) return;
    try {
      await api.delete(`/files/${id}`);
      toast.success("Fichier supprimé");
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const copyUrl = (url) => {
    navigator.clipboard.writeText(url);
    toast.success("URL copiée");
  };

  return (
    <div data-testid="admin-media-page">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <ImageIcon className="w-8 h-8 text-emerald-500" />
            Médiathèque
          </h1>
          <p className="text-white/60 mt-1">{files.length} fichier(s) — stockage Emergent</p>
        </div>
        <label
          data-testid="media-upload-btn"
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-500 to-amber-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          {uploading ? "Upload..." : "Uploader"}
          <input
            type="file"
            className="hidden"
            onChange={(e) => e.target.files[0] && upload(e.target.files[0])}
          />
        </label>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {files.length === 0 && (
          <p className="text-white/50 col-span-full text-center py-12">
            Aucun fichier. Cliquez sur "Uploader" pour commencer.
          </p>
        )}
        {files.map((f) => {
          const fullUrl = `${BACKEND}${f.url}`;
          const isImage = (f.content_type || "").startsWith("image/");
          return (
            <div
              key={f.id}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden group"
            >
              <div className="aspect-square bg-black/40 flex items-center justify-center overflow-hidden">
                {isImage ? (
                  <img src={fullUrl} alt={f.original_filename} className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="w-12 h-12 text-white/30" />
                )}
              </div>
              <div className="p-3">
                <p className="text-white text-sm font-medium truncate" title={f.original_filename}>
                  {f.original_filename}
                </p>
                <p className="text-white/40 text-xs mt-0.5">
                  {Math.round((f.size || 0) / 1024)} Ko
                </p>
                <div className="flex gap-1 mt-2">
                  <button
                    onClick={() => copyUrl(fullUrl)}
                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 text-emerald-500 hover:bg-emerald-500/10 rounded-lg text-xs transition-colors"
                  >
                    <Copy className="w-3 h-3" />
                    Copier
                  </button>
                  <button
                    onClick={() => onDelete(f.id)}
                    className="px-2 py-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MediaAdminPage;
