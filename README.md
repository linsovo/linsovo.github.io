# LiNSO ARCHIVE 98 — 站点维护手册

> Hexo 8.1 + Butterfly 5.7.2，外覆 **Windows 98 SE × QQ 2005** 千禧复古全站主题（当前版本：**v2.1.3**）。  
> 线上：[https://linsovo.com](https://linsovo.com) · 作者：程泠潇（`linsovo`）· 建站：2026-11-22

---

## 1. 目录与铁律

```text
C:\Blog_v1\
├── _config.yml                # 站点主配置（标题、permalink、部署）
├── _config.butterfly.yml      # 子页主题配置 + inject（异步字体、子页脚本、日夜同步）
├── publish.bat / preview.bat  # 一键发布 / 本地预览
├── scripts/win98-home.js      # ★ Win98 × QQ 2005 动态首页与 404 生成器
├── source/
│   ├── CNAME                  # 自定义域名 linsovo.com
│   ├── _posts/                # 博文（英文/拼音文件名，permalink: posts/:title/）
│   ├── _data/widget.yml       # 子页侧栏友链
│   ├── about/ categories/ tags/ # 独立页（勿删）
│   ├── css/                   # win98-home.css / win98-subpages.css / wmp64.css
│   ├── js/                    # wmp64.js / win98-sfx.js / qq05-aside.js
│   ├── audio/win98/           # 原版 Win95/98 系统音效与 IDE 硬盘读盘声
│   ├── fonts/                 # oppo-sans/ + chill-bitmap/（分片异步加载）
│   └── img/                   # 双尺寸自画像、Win98 图标、covers/ 专辑封面、wallpapers/ 壁纸、badges/ 徽章
└── public/ .deploy_git/       # 【禁止手改】构建与部署产物
```

- **双分支模型**：`source` 存源码（`git push origin source`）；`main` 存静态站点（由 `hexo d` 覆盖，**切勿在 GitHub 网页直改 `main`**）。
- **写作规范**：用 `hexo new my-post-slug` 建文，站内引用用 `{% post_link slug %}`，配图尽量控制在 100 KB 内。

---

## 2. 发布与排错

```powershell
cd C:\Blog_v1
Remove-Item Env:HTTP_PROXY,Env:HTTPS_PROXY,Env:http_proxy,Env:https_proxy,Env:ALL_PROXY,Env:all_proxy -ErrorAction SilentlyContinue

npx hexo clean; npx hexo g   # 本地生成
npx hexo d                   # 部署到 main（GitHub Pages）
git add -A; git commit -m "update"; git push origin source
```

- 部署报 `502` / `Spawn failed`：清除代理变量或检查 VPN 后重试。
- 修改 `.yml` 或 `scripts/` 须重新 `hexo g` 生效。

---

## 3. 核心特性（v2.1.3）

- **全站皮肤与日夜同步**：首页与 404 由 `scripts/win98-home.js` 动态生成，子页沿用 Butterfly + `win98-subpages.css` + 外置 QQ 2005 资料卡（高清头像首次悬停按需加载）；默认跟随系统 `prefers-color-scheme`，手动切换存 `localStorage`，点「重启(R)」清缓存恢复自动。
- **桌面生态与彩蛋**：内置开机进度条、1998 AMIBIOS 自检、二级树设备管理器（一级 32×32 / 二级 16×16）、可拖拽只读 Win98 记事本、右键级联壁纸切换（Win98 默认 / Win95 / Win98 / WinMe / WinXP，本地持久化）、`winver.exe` + `LINSO.VXD` 蓝屏、开始菜单/桌面「欢迎向导」、CRT 扫描线滤镜与 `Ctrl+K` 搜索指令。
- **视听与性能优化**：WMP 6.4 歌单托管于 `r2.linsovo.com`（本地 48×48 静态封面 + 跨页续播）；两套字体 CSS 异步非阻塞加载；音效分级按需加载（仅首页空闲预热轻音效，子页零 MP3 预载）。

---

## 4. 变更记录

| 日期 | 版本 | 摘要 |
|---|---|---|
| 2026-11-22 | v1.0–v1.5 | Hexo 8 + Butterfly 建站上线，历经雾青蓝配色、OPPO Sans 分片字体与杂志风过渡版 |
| 2026-12-18 | v2.0 SE | 全站重构为 Windows 98 SE × QQ 2005 复古主题，上线 WMP 6.4、全套音效与系统彩蛋 |
| 2026-12-18 | v2.1 | 启用独立域名 `linsovo.com`，换装像素自画像与 2005/2026 悬停双头像，新增关机/重启进度页 |
| 2026-12-19 | v2.1.1 | 全面换装官方 Win98/WMP 图标与 1px 像素指针，新增 AMIBIOS 自检、步进窗口动画、IDE 硬盘声与欢迎向导 |
| 2026-12-19 | v2.1.2 | 性能全面减负（异步字体、分级音效、静态 WMP 封面、高清头像按需加载）；新增二级树设备管理器、Win98 只读记事本与右键换壁纸 |
| 2026-12-19 | **v2.1.3** | 壁纸升级为原分辨率锐利位图与独立满屏层（Win98 默认 / 95 / 98 / Me / XP），全站资源升至 `?v=2.1.3` |
