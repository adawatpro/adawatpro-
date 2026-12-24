(function () {
  const BOT_LINK = "https://t.me";
  const SITE_NAME = "أدوات برو";

  const origToDataURL = HTMLCanvasElement.prototype.toDataURL;
  HTMLCanvasElement.prototype.toDataURL = function (...args) {
    try {
      if (this.width >= 120 && this.height >= 120 && !this.dataset.signed) {
        const ctx = this.getContext("2d");
        if (ctx) {
          this.dataset.signed = "true";
          ctx.save();
          ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
          const barH = Math.max(18, Math.round(this.height * 0.045));
          ctx.fillRect(0, this.height - barH, this.width, barH);
          ctx.fillStyle = "#ffffff";
          ctx.font = `bold ${Math.max(10, Math.round(barH * 0.6))}px sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(`تم الإنشاء عبر ${SITE_NAME} | t.me/AdawatProTools_bot`, this.width / 2, this.height - barH / 2);
          ctx.restore();
        }
      }
    } catch (e) {}
    return origToDataURL.apply(this, args);
  };

  function injectShareButtons() {
    const selectors = [
      "#tafqeetResult", "#result", "#output", "#qrResult",
      ".result-box", ".output-box", "[id*='result' i]", "[id*='output' i]"
    ];
    document.querySelectorAll(selectors.join(",")).forEach((box) => {
      if (box.dataset.hasShareBtn) return;
      const text = box.innerText ? box.innerText.trim() : "";
      if (text.length < 3 || box.offsetParent === null) return;

      box.dataset.hasShareBtn = "true";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = "📤 نسخ ومشاركة النتيجة";
      btn.style.cssText =
        "margin-top:10px;padding:8px 14px;background:#0d9488;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:13px;display:inline-flex;align-items:center;gap:6px;";

      btn.onclick = async () => {
        const cleanText = box.innerText.replace("📤 نسخ ومشاركة النتيجة", "").trim();
        const viralMessage = `${cleanText}\n\n—\n⚡ تمت العملية مجاناً عبر ${SITE_NAME}:\n${BOT_LINK}`;
        if (navigator.share) {
          try {
            await navigator.share({ title: SITE_NAME, text: viralMessage });
            return;
          } catch (e) {}
        }
        await navigator.clipboard.writeText(viralMessage);
        btn.innerHTML = "✅ تم النسخ مع رابط المشاركة!";
        setTimeout(() => (btn.innerHTML = "📤 نسخ ومشاركة النتيجة"), 2500);
      };

      box.appendChild(btn);
    });
  }

  const observer = new MutationObserver(() => injectShareButtons());
  window.addEventListener("DOMContentLoaded", () => {
    injectShareButtons();
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  });
})();
