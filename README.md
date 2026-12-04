# dsh-taomian-anchor

右下角三个台面件的**共享锚点表**：位置常量收成一处，三件各读它。据内部生态重构方案（台面层，§3.2）落地。

## 它解决什么

`shell.overlay` 只给「层 + 点击穿透 + `order`」，**不给位置**（V3 读数 10）。所以余额胶囊 / 心情挂件 / 下载胶囊迁进槽之后，各自还得自己写 `position:fixed;right:…;bottom:…` —— 三个手调数（14 / 18 / 72）谁跟谁错开全靠当年调过。

本包把这三个数收成**一份表**，三件各读它、仍各自 `position:fixed`（不动任何一家的渲染结构）。

## 表长什么样（唯一真源 = `client.js` 里 `__TAOMIAN_ANCHORS_JSON_LITERAL__` / `__TAOMIAN_ANCHORS_JSON_END__` 那对标记之间）

| 件 | 归属包 | right | bottom | z |
|---|---|---|---|---|
| `balance` | `dsh-api-balance` | 14 | 14 | `null`（层序一律由 `shell.overlay` 的 `order` 给，本件不许写 `z-index`） |
| `download` | `dsh-download-progress` | 16 | 72 | 60 |
| `mood` | `dsh-feiyu-mood` | 18 | **118** | 90 |

三件竖向排开：balance `14–45` · download `72–102` · mood `118–194`（视口高度无关，故三档窗口宽度都成立）。

**`mood.bottom` 是唯一改过的数**：施工前 18，那个 76×76 的方框会压住贴在 14/14 的余额胶囊（2026-11-27 16:44 在 3290 实测相交 2,052 px²）。抬到 118 = 下载胶囊顶边(102) + 16px 间隙。

## 两条通道（为什么表要能被两种方式读到）

| 通道 | 谁读 | 怎么读 |
|---|---|---|
| 模块系统 | A5 `dsh-api-balance` / A11 `dsh-download-progress` 的 client 半边 | `require('dsh-taomian-anchor').ANCHORS`（两包的 `dsh.client.inject` 各加了本包 ⇒ boot 图把它排在自己的消费者之前） |
| 全局变量 | A6 `dsh-feiyu-mood/assets/widget.js`（**纯 IIFE 普通脚本，没有模块系统，不能 require**） | 宿主 `lib/index.js` serve 这个文件时把常量前缀进响应体：`window.__DSH_TAOMIAN_ANCHORS__ = {…}` |

两条通道读的是**同一个文件**（宿主按标记从 `client.js` 抠 JSON），所以只有一个数源。

## 兜底（可逆性的来源）

三件的读法都写成：

```js
let A = { right: …, bottom: …, z: … }            // = 施工前写死的 px
try { A = require('dsh-taomian-anchor').ANCHORS.x } catch { /* 表不在 ⇒ 用兜底 */ }
```

⇒ 把本包删掉 / 从 `bundles` 去掉 / 从 `inject` 去掉，三件立刻回到施工前的视觉，页面不崩。

## 回滚（三件，各一条命令）

1. profile `package.json`：`dsh.profile.bundles` 去掉 `"dsh-taomian-anchor"`（连线 `dependencies` 那一行一起去）
2. 两个消费者包（`dsh-api-balance` / `dsh-download-progress`）的 `dsh.client.inject` 去掉 `"dsh-taomian-anchor"`
3. 删目录 `<本仓目录>` 与 `<profile>\node_modules\dsh-taomian-anchor`

退完重启目标实例，三件回落兜底值。

## 装法

包实体放进 `<DSH_HOME>/profiles/web/node_modules/dsh-taomian-anchor/`，
在 profile 的 `package.json` 里加两条（`dependencies` 一行 + `dsh.profile.bundles` 一项），
消费者的 `dsh.client.inject` 里加上本包；`.package-map.json` 同步登记。**重启实例才生效**。

## 它不是什么

- 不是布局 owner：三件仍是自己的 DOM 子树，位置仍各自 `position:fixed`
- 不产界面、不注册槽、不碰 DOM、不打任何接口
- 宿主半边（`index.js`）是空插件：只为让本包成为一条 Loader entry（boot 图按 entry 名扫描），机制依据写在该文件注释里
