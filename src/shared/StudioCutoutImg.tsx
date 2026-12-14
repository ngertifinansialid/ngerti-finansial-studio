import React, { useEffect, useState } from "react";
import { continueRender, delayRender, Img } from "remotion";

const cutoutCache = new Map<string, string>();

/**
 * Strips pure white / neutral off-white exterior background connected to image borders
 * using a fast corner-seeded BFS flood-fill on HTML5 <canvas>.
 * Interior specular highlights on glass or silver metal remain completely intact.
 */
async function processWhiteCutout(src: string): Promise<string> {
  const cached = cutoutCache.get(src);
  if (cached) return cached;

  const img = new window.Image();
  img.crossOrigin = "anonymous";

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = (e) => reject(e);
    img.src = src;
  });

  const maxDim = 680;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
  const w = Math.max(1, Math.round((img.naturalWidth || maxDim) * scale));
  const h = Math.max(1, Math.round((img.naturalHeight || maxDim) * scale));

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return src;

  ctx.drawImage(img, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const isBgPixel = (idx: number) => {
    const o = idx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const minC = Math.min(r, g, b);
    const maxC = Math.max(r, g, b);
    // Exterior white & soft studio shadow neutral gray
    return minC >= 196 && maxC - minC <= 22;
  };

  const pushIfBg = (x: number, y: number) => {
    const idx = y * w + x;
    if (visited[idx]) return;
    if (isBgPixel(idx)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    pushIfBg(0, y);
    pushIfBg(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const o = idx * 4;
    const lum = (data[o] + data[o + 1] + data[o + 2]) / 3;
    // Pure white >= 232 -> alpha 0; soft floor shadow 196..232 -> subtle fade
    data[o + 3] = lum >= 232 ? 0 : Math.round(((232 - lum) / 36) * 55);

    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) pushIfBg(x - 1, y);
    if (x < w - 1) pushIfBg(x + 1, y);
    if (y > 0) pushIfBg(x, y - 1);
    if (y < h - 1) pushIfBg(x, y + 1);
  }

  // Also clear enclosed white background pockets (e.g. inside balance scale triangles or hourglass posts)
  // while preserving tiny bright specular highlights (< 90 px).
  const holeSeen = new Uint8Array(w * h);
  const compPixels = new Int32Array(w * h);
  for (let startIdx = 0; startIdx < w * h; startIdx++) {
    if (visited[startIdx] || holeSeen[startIdx]) continue;
    const so = startIdx * 4;
    const sMin = Math.min(data[so], data[so + 1], data[so + 2]);
    const sMax = Math.max(data[so], data[so + 1], data[so + 2]);
    if (sMin < 246 || sMax - sMin > 10) continue;

    let cHead = 0;
    let cTail = 0;
    holeSeen[startIdx] = 1;
    compPixels[cTail++] = startIdx;
    while (cHead < cTail) {
      const ci = compPixels[cHead++];
      const cx = ci % w;
      const cy = (ci - cx) / w;
      const neighbors = [
        cx > 0 ? ci - 1 : -1,
        cx < w - 1 ? ci + 1 : -1,
        cy > 0 ? ci - w : -1,
        cy < h - 1 ? ci + w : -1,
      ];
      for (const ni of neighbors) {
        if (ni < 0 || visited[ni] || holeSeen[ni]) continue;
        const no = ni * 4;
        const nMin = Math.min(data[no], data[no + 1], data[no + 2]);
        const nMax = Math.max(data[no], data[no + 1], data[no + 2]);
        if (nMin >= 244 && nMax - nMin <= 12) {
          holeSeen[ni] = 1;
          compPixels[cTail++] = ni;
        }
      }
    }
    if (cTail >= 1200) {
      for (let i = 0; i < cTail; i++) {
        visited[compPixels[i]] = 1;
        data[compPixels[i] * 4 + 3] = 0;
      }
    }
  }

  // Soft 1px edge anti-alias halo trim on direct neighbors of visited exterior
  for (let idx = 0; idx < w * h; idx++) {
    if (visited[idx]) continue;
    const x = idx % w;
    const y = (idx - x) / w;
    const touchesBg =
      (x > 0 && visited[idx - 1]) ||
      (x < w - 1 && visited[idx + 1]) ||
      (y > 0 && visited[idx - w]) ||
      (y < h - 1 && visited[idx + w]);
    if (touchesBg) {
      const o = idx * 4;
      const lum = (data[o] + data[o + 1] + data[o + 2]) / 3;
      if (lum > 195 && Math.max(data[o], data[o + 1], data[o + 2]) - Math.min(data[o], data[o + 1], data[o + 2]) < 30) {
        data[o + 3] = Math.min(data[o + 3], Math.round(((245 - lum) / 50) * 190));
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const out = canvas.toDataURL("image/png");
  cutoutCache.set(src, out);
  return out;
}

export const StudioCutoutImg: React.FC<{
  src: string;
  size: number;
  style?: React.CSSProperties;
}> = ({ src, size, style }) => {
  const [resolvedSrc, setResolvedSrc] = useState<string>(() => cutoutCache.get(src) || "");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const cached = cutoutCache.get(src);
    if (cached) {
      setResolvedSrc(cached);
      return;
    }

    let cancelled = false;
    const handle = delayRender(`StudioCutoutImg(${src})`);
    processWhiteCutout(src)
      .then((dataUrl) => {
        if (!cancelled) setResolvedSrc(dataUrl);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      })
      .finally(() => {
        continueRender(handle);
      });

    return () => {
      cancelled = true;
    };
  }, [src]);

  if (failed || !resolvedSrc) return null;

  return (
    <Img
      src={resolvedSrc}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.42))",
        ...style,
      }}
    />
  );
};
