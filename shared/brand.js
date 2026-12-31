/* ---------- 作者識別與授課設定（三個版本共用）----------
   設定在 shared/site.js（window.ACLS_SITE）。
   投影片頁：
     - 每張投影片底部加作者 Footer（桌面、全螢幕、手機、列印都保留）
     - 標題頁「教材作者」由設定統一產生；有設定授課講師才多一行「本次授課講師」
     - 原創 SVG 圖表右下角加低調署名；依 AHA 流程重繪的 svg.flow、標 data-src 或 class="third-party" 的第三方圖不加
   總目錄頁（<script src="shared/brand.js" data-teach-ui="選擇器" data-theme="light|dark">）：
     - 在指定區塊右上角放「授課設定」按鈕與設定視窗
   授課講師姓名的讀取順序：網址 ?instructor= → sessionStorage → localStorage → 未設定。
   姓名只存在瀏覽器，不上傳；一律用 textContent 寫入。 */
(function () {
  const S = Object.assign({
    author: "懷顥", authorEn: "Hwai Haw", year: "2026",
    affiliation: "台北市立聯合醫院陽明院區 急診主治醫師",
    edition: "Public", editionName: "公開版", version: "v1.0",
    origin: "hh4832.github.io/acls-public",
    license: "CC BY-NC-SA 4.0"
  }, window.ACLS_SITE || {});
  const me = document.currentScript;
  /* 受保護版本由伺服器在 HTML 加上 <meta name="acls-license">（只有授權編號，不含 email） */
  const licMeta = document.querySelector('meta[name="acls-license"]');
  const LIC = licMeta ? licMeta.getAttribute("content") || "" : "";

  /* ---- 授課講師姓名 ---- */
  const KEY = "acls-instructor", MAX = 40;
  const clean = (v) => String(v || "").replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069<>]/g, "").replace(/\s+/g, " ").trim().slice(0, MAX);
  const ss = { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} }, del: k => { try { sessionStorage.removeItem(k); } catch (e) {} } };
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }, del: k => { try { localStorage.removeItem(k); } catch (e) {} } };
  function urlName() { try { const q = new URLSearchParams(location.search); return q.has("instructor") ? clean(q.get("instructor")) : null; } catch (e) { return null; } }
  const Instructor = {
    /* 網址參數只當本次授課用：寫進這個分頁的 sessionStorage，切換章節時沿用，不寫進 localStorage */
    get() {
      const u = urlName();
      if (u) { ss.set(KEY, u); return u; }
      return clean(ss.get(KEY)) || clean(ls.get(KEY)) || "";
    },
    remembered: () => !!clean(ls.get(KEY)),
    apply(name, remember) {
      const n = clean(name);
      if (!n) return Instructor.clear();
      ss.set(KEY, n);
      if (remember) ls.set(KEY, n); else ls.del(KEY);
      dropUrlParam();
      return n;
    },
    clear() { ss.del(KEY); ls.del(KEY); dropUrlParam(); return ""; }
  };
  function dropUrlParam() {
    try { const u = new URL(location.href); if (u.searchParams.has("instructor")) { u.searchParams.delete("instructor"); history.replaceState(history.state, "", u.pathname + u.search + u.hash); } } catch (e) {}
  }
  window.ACLSInstructor = Instructor;

  const slides = [...document.querySelectorAll(".slide")];
  if (slides.length) decorateDeck(); else if (me && me.dataset.teachUi) teachUI(me.dataset.teachUi, me.dataset.theme || "light");

  /* ---------- 投影片 ---------- */
  function decorateDeck() {
    document.documentElement.setAttribute("data-edition", S.edition);
    /* 1) 每頁 Footer */
    const foot = `© ${S.year} ${S.author} · ACLS 教學投影片 ${S.editionName} ${S.version} · ${S.origin} · ${S.license}` + (LIC ? ` · 授權編號 ${LIC}` : "");
    slides.forEach(s => {
      if (s.querySelector(":scope > .slide-foot")) return;
      const d = document.createElement("div");
      d.className = "slide-foot"; d.textContent = foot; s.appendChild(d);
    });
    /* 2) 教材作者（統一文字）與本次授課講師 */
    const a = document.querySelector(".slide [data-author]");
    if (a) {
      a.textContent = `教材作者：${S.author}（${S.authorEn}）　${S.affiliation}`;
      const who = Instructor.get();
      if (who) {
        const p = document.createElement("p");
        p.className = a.className + " instr";
        p.setAttribute("style", a.getAttribute("style") || "");
        p.style.marginTop = "10px"; p.style.overflowWrap = "anywhere";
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
  }

  /* ---------- 總目錄：授課設定 ---------- */
  function teachUI(sel, theme) {
    const host = document.querySelector(sel) || document.body;
    host.classList.add("acls-teach-anchor");
    const css = document.createElement("style");
    css.textContent = `
.acls-teach-anchor{position:relative}
.acls-teach-btn{position:absolute;top:18px;right:18px;z-index:20;display:inline-flex;align-items:center;gap:7px;max-width:min(62vw,340px);font-family:inherit;font-size:15px;font-weight:500;line-height:1.2;padding:8px 15px;border-radius:999px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.acls-teach-btn span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.acls-teach-btn svg{flex:none;width:17px;height:17px}
.acls-teach-btn.dark{background:rgba(255,255,255,.06);color:#e4eaf5;border:1px solid rgba(255,255,255,.28)}
.acls-teach-btn.dark:hover{background:rgba(255,255,255,.14)}
.acls-teach-btn.light{background:rgba(255,255,255,.75);color:#14284b;border:1px solid #d9d4c7}
.acls-teach-btn.light:hover{background:#fff}
.acls-teach-btn.on.light{border-color:#0f6e6e;color:#0f6e6e}
.acls-teach-btn.on.dark{border-color:#7fd1c2;color:#bfeee4}
.acls-teach-bg{position:fixed;inset:0;z-index:100;background:rgba(14,22,38,.55);display:none;align-items:center;justify-content:center;padding:16px}
.acls-teach-bg.open{display:flex}
.acls-teach-dlg{background:#fff;color:#1b2333;border-radius:16px;width:min(420px,100%);padding:24px 22px 20px;box-shadow:0 20px 60px rgba(0,0,0,.35);font-family:inherit;text-align:left}
.acls-teach-dlg h2{font-size:20px;color:#14284b;margin:0 0 4px}
.acls-teach-dlg .sub{font-size:14px;color:#5d6678;margin:0 0 16px;line-height:1.55}
.acls-teach-dlg label.f{display:block;font-size:14px;font-weight:700;color:#14284b;margin-bottom:6px}
.acls-teach-dlg input[type=text]{width:100%;box-sizing:border-box;font:inherit;font-size:17px;padding:10px 12px;border:1px solid #ccd;border-radius:9px}
.acls-teach-dlg .rm{display:flex;align-items:flex-start;gap:8px;margin:14px 0 4px;font-size:15px;cursor:pointer}
.acls-teach-dlg .rm input{margin-top:3px;width:17px;height:17px}
.acls-teach-dlg .hint{font-size:13px;color:#7a8191;margin:0 0 18px 25px;line-height:1.5}
.acls-teach-dlg .row{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap}
.acls-teach-dlg .row button{font:inherit;font-size:15px;padding:10px 16px;border-radius:9px;cursor:pointer;border:1px solid #d0d4dc;background:#fff;color:#1b2333}
.acls-teach-dlg .row button.pri{background:#14284b;border-color:#14284b;color:#fff}
.acls-teach-dlg button.x{border:0;background:none;font-size:22px;line-height:1;padding:2px 6px;color:#7a8191;float:right;margin:-8px -6px 0 0;cursor:pointer}
.acls-teach-dlg .st{font-size:13px;color:#0f6e6e;min-height:18px;margin:10px 0 0}
.acls-acct{margin-top:14px!important;font-size:13px!important;opacity:.85}.acls-acct a{color:inherit}
@media(max-width:560px){.acls-teach-anchor{padding-top:64px!important}.acls-teach-btn{top:14px;right:14px;font-size:14px}}
`;
    document.head.appendChild(css);
    const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>';
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "acls-teach-btn " + (theme === "dark" ? "dark" : "light");
    btn.innerHTML = ICON + "<span></span>";
    host.appendChild(btn);

    const bg = document.createElement("div");
    bg.className = "acls-teach-bg";
    bg.innerHTML = `<div class="acls-teach-dlg" role="dialog" aria-modal="true" aria-labelledby="acls-teach-t">
<button type="button" class="x" aria-label="關閉">×</button>
<h2 id="acls-teach-t">授課設定</h2>
<p class="sub">設定後，各章投影片標題頁會在「教材作者」下方顯示「本次授課講師」。學生自行閱讀時不需要設定。</p>
<label class="f" for="acls-teach-n">授課講師姓名</label>
<input type="text" id="acls-teach-n" maxlength="${MAX}" autocomplete="off" placeholder="例如：王小明">
<label class="rm"><input type="checkbox" id="acls-teach-r"><span>記住我的姓名</span></label>
<p class="hint">不勾選：只在這個分頁有效，關掉就清除。勾選：存在這台裝置的瀏覽器，下次開網站也會沿用。姓名不會上傳。</p>
<div class="row"><button type="button" class="clr">清除設定</button><button type="button" class="pri">套用設定</button></div>
<p class="st" aria-live="polite"></p></div>`;
    document.body.appendChild(bg);
    const $ = s => bg.querySelector(s), inp = $("#acls-teach-n"), rem = $("#acls-teach-r"), st = $(".st");

    function render() {
      const n = Instructor.get();
      btn.classList.toggle("on", !!n);
      btn.querySelector("span").textContent = n ? "授課講師：" + n : "授課設定";
      btn.setAttribute("aria-label", n ? "授課設定，目前授課講師：" + n : "授課設定");
    }
    function open() { inp.value = Instructor.get(); rem.checked = Instructor.remembered(); st.textContent = ""; bg.classList.add("open"); setTimeout(() => inp.focus(), 30); }
    function close() { bg.classList.remove("open"); btn.focus(); }
    btn.addEventListener("click", open);
    $(".x").addEventListener("click", close);
    bg.addEventListener("click", e => { if (e.target === bg) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && bg.classList.contains("open")) close(); });
    inp.addEventListener("keydown", e => { if (e.key === "Enter") $(".pri").click(); });
    $(".pri").addEventListener("click", () => {
      const n = Instructor.apply(inp.value, rem.checked);
      render(); st.textContent = n ? "已套用：" + n : "已清除";
      setTimeout(close, 500);
    });
    $(".clr").addEventListener("click", () => { Instructor.clear(); inp.value = ""; rem.checked = false; render(); st.textContent = "已清除"; });
    render();
    if (LIC) {                                   /* 授權帳號資訊：授權編號、登出、（管理員）授權管理 */
      const acct = document.createElement("p");
      acct.className = "acls-acct";
      const t = document.createElement("span"); t.textContent = "授權編號 " + LIC; acct.appendChild(t);
      const links = [["/auth/logout", "登出"]];
      if (licMeta.dataset.admin === "1") links.unshift(["/admin", "授權管理"]);
      for (const [h, x] of links) { acct.appendChild(document.createTextNode(" · ")); const a = document.createElement("a"); a.href = h; a.textContent = x; acct.appendChild(a); }
      (host.querySelector(".wrap") || host).appendChild(acct);
    }
  }
})();
