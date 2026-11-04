"use client";

import { useEffect } from "react";

export function CopyCodeManager() {
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = (e.target as HTMLElement).closest(".copy-code-btn") as HTMLButtonElement | null;
      if (!target) return;
      const code = decodeURIComponent(target.dataset.code || "");
      if (code) {
        navigator.clipboard.writeText(code).then(() => {
          const original = target.innerText;
          target.innerText = "Copied!";
          target.classList.add("text-[#34D399]");
          setTimeout(() => {
            target.innerText = original;
            target.classList.remove("text-[#34D399]");
          }, 1800);
        });
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
