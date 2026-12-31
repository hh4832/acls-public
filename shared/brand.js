/* ---------- 作者識別：每頁 Footer、授課講師、原創圖表署名 ----------
   設定在 shared/site.js（window.ACLS_SITE），三個版本共用這支程式。
   - 每張投影片底部加一行小字（桌面、全螢幕、手機、列印都保留）
   - 標題頁「教材作者」與「本次授課講師」分開：講師名稱用網址 ?instructor=姓名 帶入
   - 原創 SVG 圖表右下角加低調署名；依 AHA 流程重繪的 svg.flow、標 data-src 或 class="third-party" 的第三方圖不加 */
(function () {
  const S = Object.assign({
    author: "懷顥", authorEn: "Hwai Haw", year: "2026",
    edition: "Public", editionName: "公開版", version: "v1.0",
    origin: "hh4832.github.io/acls-public",
    license: "CC BY-NC-SA 4.0"
  }, window.ACLS_SITE || {});
  const slides = [...document.querySelectorAll(".slide")];
  if (!slides.length) return;
  document.documentElement.setAttribute("data-edition", S.edition);

  /* 1) 每頁 Footer */
  const foot = `© ${S.year} ${S.author} · ACLS 教學投影片 ${S.editionName} ${S.version} · ${S.origin} · ${S.license}`;
  slides.forEach(s => {
    if (s.querySelector(":scope > .slide-foot")) return;
    const d = document.createElement("div");
    d.className = "slide-foot";
    d.textContent = foot;
    s.appendChild(d);
  });

  /* 2) 教材作者 vs 本次授課講師 */
  let who = "";
  try {
    const q = new URLSearchParams(location.search);
    who = (q.get("instructor") || q.get("講師") || "").trim().slice(0, 40);
    if (who) sessionStorage.setItem("acls-instructor", who);
    else who = sessionStorage.getItem("acls-instructor") || "";
  } catch (e) {}
  if (who) {
    const a = document.querySelector(".slide [data-author]");
    if (a) {
      const p = document.createElement("p");
      p.className = a.className + " instr";
      p.setAttribute("style", a.getAttribute("style") || "");
      p.textContent = "本次授課講師：" + who;
      a.insertAdjacentElement("afterend", p);
    }
  }

  /* 3) 原創 SVG 圖表署名 */
  const NS = "http://www.w3.org/2000/svg";
  document.querySelectorAll(".slide svg").forEach(svg => {
    if (svg.closest("[data-src],.third-party,.no-wm") || svg.classList.contains("flow") || svg.querySelector(".wm")) return;
    const vb = svg.viewBox && svg.viewBox.baseVal;
    if (!vb || vb.width < 300 || vb.height < 120) return;
    const t = document.createElementNS(NS, "text");
    t.setAttribute("class", "wm");
    t.setAttribute("x", vb.x + vb.width - 6);
    t.setAttribute("y", vb.y + vb.height - 6);
    t.setAttribute("text-anchor", "end");
    t.setAttribute("font-size", Math.max(10, Math.round(vb.width * 0.014)));
    t.textContent = "© " + S.author;
    svg.appendChild(t);
  });
})();
