"use client";

import { useState } from "react";

function nameHash(name = ""): number {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  return hash;
}

export default function RecipeImage({
  src,
  emoji,
  name = "",
  className = "",
  showName = true,
}: {
  src?: string;
  emoji: string;
  name?: string;
  className?: string;
  showName?: boolean;
}) {
  // Track which photo failed so a new recipe (and a new src) still shows its image.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = !src || failedSrc === src;

  if (failed || !src) {
    const hue = nameHash(name) % 360;
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${className}`}
        style={{
          backgroundImage: `linear-gradient(135deg, hsl(${hue} 85% 93%), hsl(${(hue + 38) % 360} 80% 84%))`,
        }}
      >
        <span className="text-4xl drop-shadow-sm">{emoji}</span>
        {showName && name && (
          <span className="absolute bottom-1.5 left-2 right-2 truncate text-[9px] font-bold uppercase tracking-wide text-black/35">
            {name}
          </span>
        )}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name}
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(src ?? null)}
      className={`object-cover ${className}`}
    />
  );
}
