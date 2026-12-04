# Changelog

本仓自 1.0.0 起对外（此前只作为本机插件存在，未建仓）。版本号跟 `package.json` 走。

## 1.0.0 - 2026-12-04

**首个公开版本。**

DSH 台面层右下角三件（余额胶囊 / 心情挂件 / 下载胶囊）的**共享锚点表**：一份 `right` / `bottom` / `z` 常量，三件各读它、仍各自 `position:fixed`。

### 当前能力

- 纯常量包：表只有一张，唯一真源 = `client.js` 里一对标记之间那段 JSON。
- 两条读取通道：模块系统 `require(...).ANCHORS`（给余额胶囊 / 下载胶囊）、宿主注入的全局变量 `window.__DSH_TAOMIAN_ANCHORS__`（给纯 IIFE 脚本的心情挂件）。
- 表不在 ⇒ 三件各自回落内置兜底值（= 施工前写死的 px），页面不崩、删包即回滚。

### 说明

- 零 npm 依赖（只用 `node:` 内置模块）；安装 = 把包实体放进 `<DSH_HOME>/profiles/web/node_modules/`，
  并在 profile 的 `dsh.profile.bundles` 里登记（详见 README）。
- 本仓不含依赖本机装配的活体验收脚本（判据写在 README 里，脚本不进仓）。
