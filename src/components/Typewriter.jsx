import { useEffect, useState, memo } from "react";

function TypewriterComponent({ words }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [erasing, setErasing] = useState(false);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduced || !words || words.length === 0) return;
    const word = words[i];
    const full = !erasing && n === word.length;
    const t = setTimeout(() => {
      if (!erasing && n < word.length) setN(n + 1);
      else if (!erasing) setErasing(true);
      else if (n > 0) setN(n - 1);
      else { setErasing(false); setI((i + 1) % words.length); }
    }, full ? 1500 : erasing ? 35 : 75);
    return () => clearTimeout(t);
  }, [n, erasing, i, words, reduced]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">{reduced ? words[0] : words[i].slice(0, n)}<span className="caret" /></span>
    </>
  );
}

export default memo(TypewriterComponent);
