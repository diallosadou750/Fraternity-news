import React, { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { AlertTriangle, X } from "lucide-react";

const BreakingBanner = () => {
  const [data, setData] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/breaking");
        setData(data);
      } catch {}
    })();
  }, []);

  if (!data?.active || !data.text || dismissed) return null;

  return (
    <div
      data-testid="breaking-banner"
      className="sticky top-[104px] z-30 bg-gradient-to-r from-red-700 via-red-600 to-red-700 border-y border-red-900 shadow-lg animate-pulse"
    >
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-white flex-shrink-0" />
        <span className="flex-shrink-0 bg-white text-red-700 text-xs font-black px-2 py-0.5 rounded uppercase tracking-wider">
          Flash
        </span>
        {data.link ? (
          <a href={data.link} className="text-white font-semibold flex-1 hover:underline line-clamp-1">
            {data.text}
          </a>
        ) : (
          <span className="text-white font-semibold flex-1 line-clamp-1">{data.text}</span>
        )}
        <button
          onClick={() => setDismissed(true)}
          className="flex-shrink-0 p-1 text-white/70 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default BreakingBanner;
