import React, { useEffect, useState } from "react";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import VideoPlayer from "../../components/fraternite/VideoPlayer";
import { api } from "../../lib/api";
import { Video, Play } from "lucide-react";
import { formatViews } from "./HomePage";

const VideosPage = () => {
  const [videos, setVideos] = useState([]);
  const [selected, setSelected] = useState(null);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    (async () => {
      const [v, c] = await Promise.all([
        api.get("/videos?limit=50"),
        api.get("/categories"),
      ]);
      setVideos(v.data);
      setCategories(c.data);
      setSelected(v.data[0]);
    })();
  }, []);

  const filtered =
    filter === "all" ? videos : videos.filter((v) => v.category === filter);

  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="videos-page">
      <Header />
      <div className="h-[104px]" />

      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Video className="w-8 h-8 text-emerald-500" />
              <h1 className="text-4xl font-bold text-white">Vidéos</h1>
            </div>
            <p className="text-white/60 text-lg">
              Reportages, interviews et documentaires.
            </p>
          </div>

          {selected && (
            <div className="mb-12">
              <VideoPlayer
                src={selected.video_url}
                title={selected.title}
                poster={selected.thumbnail}
              />
              <div className="mt-4">
                <h2 className="text-white text-2xl font-bold">
                  {selected.title}
                </h2>
                <p className="text-white/60 text-sm mt-1">
                  {formatViews(selected.views)} vues · {selected.duration}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === "all"
                  ? "bg-emerald-500 text-white"
                  : "bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              Toutes
            </button>
            {categories.map((c) => (
              <button
                key={c.slug}
                onClick={() => setFilter(c.slug)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === c.slug
                    ? "bg-emerald-500 text-white"
                    : "bg-white/5 text-white/70 hover:bg-white/10"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-testid="videos-grid"
          >
            {filtered.map((v) => (
              <button
                key={v.id}
                onClick={() => {
                  setSelected(v);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                data-testid={`video-card-${v.id}`}
                className="text-left group"
              >
                <div className="relative overflow-hidden rounded-xl mb-3">
                  <img
                    src={v.thumbnail}
                    alt={v.title}
                    className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                    <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg">
                      <Play className="w-6 h-6 text-white ml-1" fill="white" />
                    </div>
                  </div>
                  <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                    {v.duration}
                  </span>
                </div>
                <span className="text-emerald-500 text-xs font-semibold uppercase tracking-wide">
                  {v.category}
                </span>
                <h3 className="text-white font-semibold text-base leading-tight mt-1 group-hover:text-emerald-400 transition-colors line-clamp-2">
                  {v.title}
                </h3>
                <span className="text-white/50 text-xs mt-1.5 block">
                  {formatViews(v.views)} vues
                </span>
              </button>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default VideosPage;
