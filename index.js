// dsh-taomian-anchor 宿主半边（Node/ESM）。
//
// 它**不做任何事** —— 存在的唯一理由在机制上：
//   dsh-client-modules 组装 window.__DSH_BOOT__.entries 时，是**按 Loader entry 名**去
//   解析各包的 package.json、再看它有没有 `dsh.client`（见
//   @deepseek-ai/dsh-client-modules/lib/index.js resolveMeta():783-803 与 :602-615）。
//   ⇒ 一个包要被扫成 boot 图的一行，它必须先是一条 Loader entry；
//   ⇒ 一条 entry 来自 bundles 里的 `dsh.bundle` 或 patch 的 insert（dsh-app-boot:1805-1820）。
//   ⇒ 所以本包必须同时有 `dsh.bundle`（一个只 insert 自己的 patch）+ 一个合法插件模块。
//
// 真正的"表"在 client.js（那是唯一真源，见该文件头注释）。这里刻意不导出第二份常量，
// 免得出现"两份数"漂移。
export const name = 'dsh-taomian-anchor'

export function apply() {}
