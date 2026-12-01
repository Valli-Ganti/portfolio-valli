"use client";
import { useEffect, useState } from "react";

export default function Typewriter({ words }) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(words[0]);
      return;
    }
    let wi = 0, t = "", del = false, timer;
    const tick = () => {
      const w = words[wi];
      let d = del ? 40 : 85;
      if (!del && t === w) { del = true; d = 1400; }
      else if (del && t === "") { del = false; wi = (wi + 1) % words.length; d = 300; }
      else t = w.slice(0, t.length + (del ? -1 : 1));
      setText(t);
      timer = setTimeout(tick, d);
    };
    tick();
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <>
      <span>{text}</span>
      <span className="caret">_</span>
    </>
  );
}
