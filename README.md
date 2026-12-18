# LiNSO ARCHIVE 98 — 站点维护手册

> Hexo 8.1 + Butterfly 5.7.2，外覆 **Windows 98 SE × QQ 2005** 千禧复古全站主题。  
> 线上地址：[https://linsovo.com](https://linsovo.com) · 作者：程泠潇（泠潇 / Linso / `linsovo`）· 建站：2026-11-22

---

## 1. 目录与铁律

```text
C:\Blog_v1\
├── _config.yml                # 站点主配置（标题、简介、permalink、部署）
├── _config.butterfly.yml      # 子页主题配置 + inject（全局样式/脚本/日夜同步）
├── publish.bat / preview.bat  # 一键发布 / 本地预览脚本
├── scripts/
│   └── win98-home.js          # ★ Win98 × QQ 2005 动态首页与 404 生成器
├── source/
│   ├── CNAME                  # 自定义域名（linsovo.com，供 GitHub Pages 部署保留）
│   ├── _posts/                # 博文（英文/拼音文件名，permalink: posts/:title/）
│   ├── _data/widget.yml       # 子页侧栏友情链接卡片
│   ├── about/ categories/ tags/ # 独立页（勿删，否则导航 404）
│   ├── css/                   # win98-home.css / win98-subpages.css / wmp64.css
│   ├── js/                    # wmp64.js（R2 音频与封面提取）/ win98-sfx.js（系统音效）
│   ├── audio/win98/           # 10 条原版 Win95/98 系统音效（含经典 START/DING/TADA/CHORD/关机/回收站）
│   ├── fonts/                 # oppo-sans/ + chill-bitmap/（cn-font-split 分片）
│   └── img/                   # 像素自画像 favicon、CRT 程序图标、2005 抖动/高清双头像、win98 图标与 88×31 徽章
└── public/ .deploy_git/       # 【禁止手改】构建与部署产物
```

- **双分支模型**：`source` 存源码（`git push origin source`）；`main` 存静态站点（由 `hexo d` 整份覆盖，**切勿在 GitHub 网页直改 `main`**）。
- **写作规范**：新建文章用 `hexo new my-post-slug`（英文/拼音文件名），站内引用用 `{% post_link slug %}`，图片尽量控制在 100KB 内。

---

## 2. 日常发布与排错

```powershell
cd C:\Blog_v1
# 若本机残留失效代理变量，推送前先清除：
Remove-Item Env:HTTP_PROXY,Env:HTTPS_PROXY,Env:http_proxy,Env:https_proxy,Env:ALL_PROXY,Env:all_proxy -ErrorAction SilentlyContinue

npx hexo clean; npx hexo g   # 本地生成
npx hexo d                   # 部署到 main（GitHub Pages）
git add -A; git commit -m "update"; git push origin source
```

- 部署报 `502` / `Spawn failed`：先清代理变量或检查 VPN，重试一次即可。
- 改了 `.yml` 必须重新 `hexo g` 才会生效。

---

## 3. 核心自定义架构（v2.1）

- **首页与 404**：由 `scripts/win98-home.js` 通过 `after_generate` 覆盖生成，动态读取最新 3 篇文章、真实文章数、不蒜子统计与运行天数；子页（`/posts/*` `/archives/` `/categories/` `/tags/` `/about/`）沿用 Butterfly 并在 `win98-subpages.css` 与 `inject` 中统一 Win98 皮肤与 QQ 2005 侧栏资料卡。
- **专属复古图标与双态头像**：像素 Q 版自画像作浏览器 `favicon.png`；米白 CRT 显像管内嵌同款像素小人作 `LiNSO_ARCHIVE.exe` 专属程序图标（标题栏/桌面/开始菜单/任务栏）；全站 QQ 2005 资料卡默认展示 2005 有序抖动像素头像（`mayadajie-2005.png`），悬停可穿越回 2026 高清原图（`mayadajie.jpg`）。
- **日夜模式**：默认**自动跟随系统 `prefers-color-scheme`**（实时监听切换，兜底按 07:00–19:00 白天）；手动点「开灯/关灯」后锁定偏好至 `localStorage`，点菜单栏「重启(R)」清缓存可恢复自动跟随。
- **WMP 6.4 播放器**：歌单托管于 Cloudflare R2 自定义域 `r2.linsovo.com`（`source/js/wmp64.js`），支持 Range 抠取内嵌 MP3 封面转像素马赛克、25% 柔和渐入、首页右侧停靠 / 子页右下角悬浮与跨页续播。
- **音效与彩蛋**：`win98-sfx.js` 驱动 BIOS 自检滴声与全套原版 Win95/98 音效（`DING`/`TADA`/`CHORD`/关机/回收站等）；开机、关机与重启均配 15px 逐格跳动 Win98 进度条（关机卡点切换橙字黑屏）；内置 `winver.exe`（「清理内存」联动回收站音效）、`LINSO.VXD` 蓝屏、最小化至 Win98 任务栏、CRT 显像管扫描线徽章、桌面右键菜单与 `Ctrl+K` 搜索指令（`winver`/`bsod`/`tada`/`cmd`）。

---

## 4. 变更记录

| 日期 | 版本 | 摘要 |
|---|---|---|
| 2026-11-22 | v1.0 | Hexo 8 + Butterfly 5.7.2 建站上线；站内搜索/统计/关于页；自定义技能/设备/友链卡；permalink 与日期解耦 |
| 2026-11-23 | v1.0.1 | 修复 favicon 404、Luxon 部署提交时间乱码、首篇 HTML 标签闭合；补齐维护手册 |
| 2026-11-29 | v1.1 | 全站切换低饱和雾青蓝（`#5FA8B0`）；自托管 `OPPO Sans 4.0` 分片字体；重绘技能与设备卡片 |
| 2026-12-16 | v1.2 | 调整深色页脚与公告卡配色；关闭侧栏「最新文章」卡片 |
| 2026-12-17 | v1.5 | 过渡版「轻头图独立数码杂志（方案 3）」：220px 横幅、1360px 宽屏、双面关于卡 |
| 2026-12-18 | v2.0 SE | 全站重构为 Windows 98 SE × QQ 2005 主题：动态 MDI 首页与 404、`ChillBitmap16` 混搭 `OPPO Sans`、R2 版 WMP 6.4、全套 Win98 音效与彩蛋、自动跟随系统日夜模式、站名升级 `LiNSO ARCHIVE 98` 并发布 `v2-se-changelog.md` |
| 2026-12-18 | **v2.1** | **视听与细节精修 + 独立域名上线**：正式启用 `linsovo.com` 自定义域名并配置 `CNAME`；新增像素 Q 版自画像 `favicon.png`、CRT 内嵌同款小人程序图标 `linso-app-icon.png`、QQ 2005 抖动像素头像（悬停还原 2026 高清图）；开机进度条改为 15px 逐格跳动，并新增同款关机/重启进度界面（卡点切橙字黑屏）；全套换装原版 `DING`/`TADA`/`CHORD`/关机/回收站音效（`winver` 清理内存联动回收站音效）；修复桌面图标重复监听与反斜杠转义、清理 v1.5 历史配置与隐藏卡片、同步友链向导站名并新增友链「Clover Yan 的小屋」 |
