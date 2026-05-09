import React, { useState, useEffect } from "react";
import { Volume2, VolumeX, Heart, Share2 } from "lucide-react";
import { toast } from "sonner";

const ArticleActions = ({ article }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("fm_favorites") || "[]");
    setIsFav(favs.some((f) => f.id === article.id));
  }, [article.id]);

  const toggleSpeak = () => {
    const synth = window.speechSynthesis;
    if (!synth) {
      toast.error("Synthèse vocale non supportée par votre navigateur");
      return;
    }
    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }
    const text = `${article.title}. ${article.excerpt}. ${article.body?.replace(/[#*_>`[\]()]/g, " ") || ""}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "fr-FR";
    utter.rate = 1.0;
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    synth.speak(utter);
    setIsSpeaking(true);
  };

  const toggleFav = () => {
    const favs = JSON.parse(localStorage.getItem("fm_favorites") || "[]");
    if (isFav) {
      const next = favs.filter((f) => f.id !== article.id);
      localStorage.setItem("fm_favorites", JSON.stringify(next));
      setIsFav(false);
      toast.success("Retiré des favoris");
    } else {
      const compact = {
        id: article.id,
        title: article.title,
        image: article.image,
        category_slug: article.category_slug,
        author: article.author,
        created_at: article.created_at,
      };
      localStorage.setItem("fm_favorites", JSON.stringify([compact, ...favs]));
      setIsFav(true);
      toast.success("Ajouté à vos favoris");
    }
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: article.title, text: article.excerpt, url });
      } catch {}
    } else {
      navigator.clipboard.writeText(url);
      toast.success("Lien copié");
    }
  };

  return (
    <div className="flex items-center gap-2" data-testid="article-actions">
      <button
        onClick={toggleSpeak}
        data-testid="tts-btn"
        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
          isSpeaking
            ? "bg-emerald-500 text-white"
            : "bg-white/5 text-white/80 hover:bg-white/10"
        }`}
      >
        {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        {isSpeaking ? "Stop" : "Écouter"}
      </button>
      <button
        onClick={toggleFav}
        data-testid="fav-btn"
        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
          isFav
            ? "bg-red-500/20 text-red-400"
            : "bg-white/5 text-white/80 hover:bg-white/10"
        }`}
      >
        <Heart className={`w-4 h-4 ${isFav ? "fill-current" : ""}`} />
        {isFav ? "Favori" : "Sauver"}
      </button>
      <button
        onClick={share}
        data-testid="share-btn"
        className="flex items-center gap-2 px-4 py-2 bg-white/5 text-white/80 hover:bg-white/10 rounded-xl text-sm font-medium transition-colors"
      >
        <Share2 className="w-4 h-4" />
        Partager
      </button>
    </div>
  );
};

export default ArticleActions;
