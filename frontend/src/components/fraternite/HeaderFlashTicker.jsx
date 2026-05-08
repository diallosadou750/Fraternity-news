import React, { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { AlertTriangle } from "lucide-react";

/**
 * Scrolling flash info ticker embedded in the header top bar.
 * Shows breaking news from /api/breaking if active, otherwise latest articles.
 */
const HeaderFlashTicker = () => {
  const [items, setItems] = useState([]);
  const [breakingText, setBreakingText] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const [b, arts] = await Promise.all([
          api.get("/breaking"),
          api.get("/articles?limit=8"),
        ]);
        if (b.data?.active && b.data?.text) {
          setBreakingText({ text: b.data.text, link: b.data.link });
        }
        setItems(arts.data.map((a) => ({ text: a.title, link: `/article/${a.id}` })));
      } catch {}
    })();
  }, []);

  if (breakingText) {
    // Breaking mode: dramatic scroll with red accent
    return (
      <div className="flex-1 min-w-0 flex items-center gap-2 overflow-hidden">
        <span className="flex-shrink-0 flex items-center gap-1 bg-white text-red-600 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider animate-pulse">
          <AlertTriangle className="w-3 h-3" />
          Flash
        </span>
        <div className="flex-1 min-w-0 overflow-hidden">
          <div className="fm-marquee whitespace-nowrap text-white text-sm font-semibold">
            {breakingText.link ? (
              <a href={breakingText.link} className="hover:underline">
                {breakingText.text} · {breakingText.text} · {breakingText.text}
              </a>
            ) : (
              <span>{breakingText.text} · {breakingText.text} · {breakingText.text}</span>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) return <div className="flex-1 hidden md:block" />;

  // Normal mode: scrolling list of latest article titles
  return (
    <div className="flex-1 min-w-0 items-center gap-2 hidden md:flex overflow-hidden">
      <span className="flex-shrink-0 text-[10px] font-bold text-white/80 uppercase tracking-wider">
        À LA UNE
      </span>
      <div className="flex-1 min-w-0 overflow-hidden">
        <div className="fm-marquee whitespace-nowrap text-white/95 text-sm">
          {[...items, ...items].map((it, i) => (
            <React.Fragment key={i}>
              <a
                href={it.link}
                className="hover:text-white hover:underline mx-3"
              >
                {it.text}
              </a>
              <span className="text-white/40">•</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeaderFlashTicker;
