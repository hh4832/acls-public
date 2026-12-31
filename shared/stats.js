// 公開學習版點閱計數：只送出「哪一頁被開啟」，不記錄 IP、不用 cookie、不辨識身分。
// 同一個瀏覽器分頁工作階段內，同一頁只算一次。只在正式網址運作。
(function () {
  var URL_ = "https://mlxkhzmatjopvycmrjfx.supabase.co";
  var KEY = "sb_publishable_k503kpBlOmVcHFTq2a9kkg_aVeS4d9Z";   // Supabase publishable key（公開金鑰，只能呼叫計數函式）
  try {
    if (!KEY || location.hostname !== "hh4832.github.io") return;
    var seg = location.pathname.split("/").filter(Boolean);   // ["acls-public", "cpr", ...]
    var ch = seg[1] && seg[1].indexOf(".") < 0 ? seg[1] : "hub";
    var k = "acls-pv-" + ch;
    if (sessionStorage.getItem(k)) return;
    sessionStorage.setItem(k, "1");
    fetch(URL_ + "/rest/v1/rpc/record_public_view", {
      method: "POST", keepalive: true,
      headers: { apikey: KEY, "content-type": "application/json" },
      body: JSON.stringify({ p_chapter: ch })
    }).catch(function () {});
  } catch (e) {}
})();
