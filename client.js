// dsh-taomian-anchor client half（AMD bundle，__ModuleLoader__ 格式）
//
// 生态重构 V4 §3.2 甲改：右下角三件（余额 / 心情 / 下载）的**唯一**一份位置表。
// 三件分属 3 个包，谁都不该当"布局 owner" ⇒ 表放这个极小包里，三件各读它、仍各自 position:fixed。
//
// ⚠️ 本文件是**唯一真源**，两条通道读同一份：
//   · 浏览器侧 = AMD factory 直接返回下面那个 ANCHORS 字面量
//   · 宿主侧（A6 心情挂件的 serve 处）读本文件的文本、按字面两端的一对标记抠出同一段 JSON
//   标记刻意起成不会在散文里出现的形态（否则 indexOf 会先命中注释、抠出半个对象）。
//
// 兜底语义（可逆性的来源）：消费者里一律写成
//   try { ANCHORS = require('dsh-taomian-anchor').ANCHORS.xxx } catch { 用自己施工前写死的 px }
// ⇒ 表被删 / 没进 boot 图时，三件的行为与施工前**逐位相同**。
if (typeof window !== 'undefined') {
  // 三件各自的 right/bottom/z（px）。
  //   balance  —— dsh-api-balance 的 .dsh-bal-root（层序一律由 shell.overlay 的 order 给 ⇒ z=null，本件不许写 z-index）
  //   download —— dsh-download-progress 的 .dlp-root（z）/ .dlp-pill、.dlp-card（right+bottom）
  //   mood     —— dsh-feiyu-mood 的 .fm-widget（76×76，z 与位置都需要）
  // 现值来源：2026-11-27 16:44 在 3290 页面上实测三件 getBoundingClientRect（1424×715 视口）。
  //   唯一改过的数是 mood.bottom：施工前 18（那个 76px 的方框会压住贴在 14/14 的余额胶囊，
  //   实测相交 2,052 px²）⇒ 抬到 118 = 下载胶囊顶边(102) + 16 间隙，三件竖向排开、互不相交。
  var ANCHORS = /*__TAOMIAN_ANCHORS_JSON_LITERAL__*/{ "balance": { "right": 14, "bottom": 14, "z": null }, "download": { "right": 16, "bottom": 72, "z": 60 }, "mood": { "right": 18, "bottom": 118, "z": 90 } }/*__TAOMIAN_ANCHORS_JSON_END__*/
  // 🔴 M4-b3 · cordis 插件契约：boot 图里**每一个** entry 都会被当成一个插件去 create
  //   （client-modules: plugins.push({id, inject, immediately}) 对 entries 逐行做）。
  //   factory 返回的对象必须带 `apply`，否则 cordis 不建 fiber ⇒ 每次启动都报
  //     "dsh-taomian-anchor: import failed (see console for the import error)"
  //   而与此同时 require('dsh-taomian-anchor') 又能成功（materialize 只认 factory 返回值）
  //   ⇒ 「表面能用 + 每次启动一条未激活」。对照：dsh-download-progress/lib/client.js:407
  //   与 dsh-api-balance/client.js:229 都是 `return { apply, inject }`。
  //   本包不注册槽、不碰 DOM、无注入 ⇒ apply 是空的。
  function apply() {}
  window.__ModuleLoader__.load({
    id: 'dsh-taomian-anchor',
    factory: function () { return { ANCHORS: ANCHORS, apply: apply } },
  })
}
