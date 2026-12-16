"use client";

import { useEffect, useRef } from "react";
import { Download, X } from "lucide-react";
import { create as createQrCode } from "qrcode";
import { CAMPAIGN_CONFIG } from "@/config/campaign";
import type { StatsResponse } from "@/lib/db";
import { getDictionary, type Locale } from "@/lib/i18n";

interface ShareImageModalProps {
  open: boolean;
  onClose: () => void;
  stats: StatsResponse;
  locale: Locale;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const lines: string[] = [];
  let current = "";
  for (const char of text) {
    const test = current + char;
    if (ctx.measureText(test).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = char;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function ShareImageModal({
  open,
  onClose,
  stats,
  locale,
}: ShareImageModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dict = getDictionary(locale);

  useEffect(() => {
    if (!open || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 1200;
    const h = 630;
    canvas.width = w;
    canvas.height = h;

    // Dark editorial background
    ctx.fillStyle = "#18171c";
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical grid lines
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.lineWidth = 1;
    for (let x = 80; x < w; x += 120) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    // Subtle yellow radial glow
    const grad = ctx.createRadialGradient(940, 260, 20, 940, 260, 400);
    grad.addColorStop(0, "rgba(255, 204, 0, 0.18)");
    grad.addColorStop(1, "rgba(24, 23, 28, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Top ISC crimson bar
    ctx.fillStyle = "#e2001a";
    ctx.fillRect(0, 0, w, 10);

    // Monogram badge (red + white)
    ctx.fillStyle = "#e2001a";
    ctx.fillRect(64, 58, 46, 46);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 28px sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText(CAMPAIGN_CONFIG.monogram, 77, 82);

    // Brand label
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(CAMPAIGN_CONFIG.brandPrefix, 128, 82);
    const prefixW = ctx.measureText(CAMPAIGN_CONFIG.brandPrefix).width;
    ctx.fillStyle = "#e2001a";
    ctx.fillText(CAMPAIGN_CONFIG.brandAccent, 128 + prefixW, 82);

    // Kicker
    ctx.fillStyle = "#ffcc00";
    ctx.font = "bold 17px monospace";
    ctx.fillText(dict.shareModal.cardKicker, 64, 148);

    // Wrapped Main Headline (left column maxWidth = 650)
    ctx.fillStyle = "#f4f4f6";
    ctx.font = "bold 38px sans-serif";
    const headlineLines = wrapText(ctx, dict.hero.headlineLine1, 650).slice(
      0,
      3
    );
    let y = 205;
    for (const line of headlineLines) {
      ctx.fillText(line, 64, y);
      y += 52;
    }

    // Wrapped Yellow Highlight Pill
    y += 14;
    ctx.font = "bold 28px sans-serif";
    const pillLines = wrapText(ctx, dict.hero.highlightPill, 610).slice(0, 2);
    const pillH = pillLines.length * 40 + 24;
    const maxLineW = Math.max(
      ...pillLines.map((l) => ctx.measureText(l).width)
    );
    const pillW = Math.min(maxLineW + 44, 650);

    ctx.fillStyle = "#ffcc00";
    ctx.fillRect(64, y, pillW, pillH);

    ctx.fillStyle = "#1f1e22";
    let pillY = y + 32;
    for (const line of pillLines) {
      ctx.fillText(line, 86, pillY);
      pillY += 40;
    }

    // Hashtags at bottom left
    ctx.fillStyle = "#b4b2bc";
    ctx.font = "20px monospace";
    ctx.fillText(CAMPAIGN_CONFIG.hashtags, 64, 560);

    // Right stat box
    ctx.fillStyle = "#222127";
    ctx.fillRect(774, 138, 362, 300);
    ctx.strokeStyle = "rgba(255, 204, 0, 0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(774, 138, 362, 300);

    ctx.textBaseline = "middle";
    ctx.fillStyle = "#b4b2bc";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(dict.hero.counterTitle, 808, 182);

    ctx.fillStyle = "#ffcc00";
    ctx.font = "bold 92px sans-serif";
    ctx.fillText(stats.total.toLocaleString(), 808, 268);

    ctx.fillStyle = "#f4f4f6";
    ctx.font = "20px sans-serif";
    ctx.fillText(dict.shareModal.cardCountSuffix, 808, 334);

    ctx.fillStyle = "#ffcc00";
    ctx.font = "16px monospace";
    ctx.fillText(CAMPAIGN_CONFIG.handle, 808, 398);

    // QR panel below stat box
    ctx.fillStyle = "#222127";
    ctx.fillRect(774, 458, 362, 132);
    ctx.strokeStyle = "rgba(255, 204, 0, 0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(774, 458, 362, 132);

    const qrBoxSize = 112;
    const qrX = 788;
    const qrY = 468;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(qrX, qrY, qrBoxSize, qrBoxSize);

    const qrCode = createQrCode(CAMPAIGN_CONFIG.siteUrl, {
      errorCorrectionLevel: "M",
    });
    const qrModules = qrCode.modules;
    const quiet = 2;
    const moduleSize = Math.max(
      1,
      Math.floor(qrBoxSize / (qrModules.size + quiet * 2))
    );
    const qrDrawSize = moduleSize * qrModules.size;
    const qrDrawX = qrX + Math.floor((qrBoxSize - qrDrawSize) / 2);
    const qrDrawY = qrY + Math.floor((qrBoxSize - qrDrawSize) / 2);
    ctx.fillStyle = "#18171c";
    for (let row = 0; row < qrModules.size; row++) {
      for (let col = 0; col < qrModules.size; col++) {
        if (qrModules.get(row, col)) {
          ctx.fillRect(
            qrDrawX + col * moduleSize,
            qrDrawY + row * moduleSize,
            moduleSize,
            moduleSize
          );
        }
      }
    }

    ctx.fillStyle = "#ffcc00";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(dict.shareModal.scanToSign, 918, 510);

    ctx.fillStyle = "#b4b2bc";
    ctx.font = "14px monospace";
    ctx.fillText(
      CAMPAIGN_CONFIG.siteUrl.replace(/^https?:\/\//, ""),
      918,
      540
    );
  }, [open, stats, dict]);

  if (!open) return null;

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "stay-with-chinascc-card.png";
    a.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-3xl bg-white border border-black/15 rounded-sm p-5 sm:p-6 space-y-4 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-xl text-[#2b2a2e]">
              {dict.shareModal.title}
            </h3>
            <p className="text-xs text-[#5c5b61] mt-1">
              {dict.shareModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#5c5b61] hover:text-black cursor-pointer"
            aria-label={dict.shareModal.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="border border-black/10 bg-[#18171c] overflow-hidden rounded-sm">
          <canvas
            ref={canvasRef}
            className="w-full h-auto block aspect-[1200/630]"
          />
        </div>

        <div className="flex justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs border border-black/15 text-[#2b2a2e] hover:bg-black/5 rounded-sm cursor-pointer"
          >
            {dict.shareModal.close}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-5 py-2 text-xs font-bold bg-[#ffcc00] text-[#1f1e22] hover:bg-[#e5b800] rounded-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            {dict.shareModal.downloadPng}
          </button>
        </div>
      </div>
    </div>
  );
}
