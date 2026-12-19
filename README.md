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
│   ├── js/                    # wmp64.js（R2 音频与封面）/ win98-sfx.js（系统音效）/ qq05-aside.js（子页 QQ 资料卡）
│   ├── audio/win98/           # 原版 Win95/98 系统音效（含 START/IR_BEGIN/IR_END/DING/TADA/关机/回收站/IDE 硬盘启转读盘声）
│   ├── fonts/                 # oppo-sans/ + chill-bitmap/（cn-font-split 分片）
│   └── img/                   # 双尺寸像素自画像、2005 抖动/高清双头像、48×48/16×16 官方 Win98 图标、像素化原版 QQ 等级与状态灯、完整 AMIBIOS/EPA 自检标与 88×31 徽章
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

## 3. 核心自定义架构（v2.2.0）

- **首页与 404**：由 `scripts/win98-home.js` 通过 `after_generate` 覆盖生成，动态读取最新 3 篇文章、全部文章池（供「随机一篇」与 MS-DOS `dir`/`open` 使用）、真实文章数、不蒜子统计与运行天数；子页（`/posts/*` `/archives/` `/categories/` `/tags/` `/about/`）沿用 Butterfly 并在 `win98-subpages.css`、`qq05-aside.js` 与 `inject` 中统一 Win98 皮肤、QQ 2005 侧栏资料卡及全套带官标/可折叠的 Win98 矩形侧栏窗口。
- **官方 Win98 图标、双尺寸 Favicon 与精细指针**：全站统一使用官包 48×48 / 32×32 / 16×16 原版 Win98 图标、WMP 2000 官方图标与 1px 描边 Win98 箭头 / IE5 小手指针；32×32 像素 Q 版自画像 `favicon.png` 作为默认大图标（标签页 / 桌面 `LiNSO_ARCHIVE.exe` / 友链向导），16×16 居中无手版 `favicon-16.png` 专供顶栏标题、底栏任务栏与子页 QQ 资料卡；全站 QQ 2005 资料卡采用像素化原版 QQ 等级图标（皇冠/月亮/星星）与 4 态经典状态灯（在线/忙碌/离开/隐身），保留 2005 抖动头像悬停穿越 2026 高清原图并支持「窗口抖动」彩蛋。
- **日夜模式**：默认**自动跟随系统 `prefers-color-scheme`**（实时监听切换，兜底按 07:00–19:00 白天）；手动点标题栏「开灯/关灯」或开始菜单切换后锁定偏好至 `localStorage` 并纯 Win98 硬切，点「重启(R)」清缓存可恢复自动跟随。
- **WMP 6.4 播放器**：歌单托管于 Cloudflare R2 自定义域 `r2.linsovo.com`（`source/js/wmp64.js`），内置本地静态 48×48 像素封面、10×10 统一像素控制键、可折叠 13 曲点歌单（附 Win98 复古滚动条与子页 `#rightside` 防重叠偏移）、25% 柔和渐入、首页右侧停靠 / 子页默认折叠悬浮、跨页续播以及首页任务栏托盘小喇叭双向静音同步。
- **复古动效、音效与彩蛋**：`win98-sfx.js` 驱动 PC 蜂鸣器自检 `滴!`、原版 `START.WAV` 轻击、`ir_begin`/`ir_end` 交替提示音及真实 IDE 硬盘启转读盘声 `hdd_boot.mp3`；内置桌面「欢迎向导」、只读记事本、满/空双状态「回收站」（清空揉纸音效）、可交互 `MS-DOS 方式` 终端（`help`/`dir`/`open`/`neofetch`/`ping`/`matrix`/`screensaver`，配 16px Win98 复古滚动条）、Canvas「星空穿越」屏保（手动预览 + 3 分钟闲置触发）、托盘 56K 拨号双闪小电脑与原版小喇叭；主窗口、记事本、回收站、MS-DOS 与子页悬浮 WMP 6.4 均配备灰边黑条步进最小化/最大化缩放动画，配合最小化后桌面图标自上而下逐个刷新、开始菜单上下切入动画、完整版 `American Megatrends` + EPA 像素自检画面、`winver.exe`（经典 Win98 SE CD-KEY + 清理内存 + `LINSO.VXD` 蓝屏）、CRT 显像管扫描线徽章与 `Ctrl+K` 搜索指令。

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
| 2026-12-18 | v2.1 | 视听与细节精修 + 独立域名上线：正式启用 `linsovo.com` 自定义域名并配置 `CNAME`；新增像素 Q 版自画像 `favicon.png`、QQ 2005 抖动像素头像（悬停还原 2026 高清图）；开机进度条改为 15px 逐格跳动，并新增同款关机/重启进度界面；全套换装原版音效并新增友链「Clover Yan 的小屋」 |
| 2026-12-19 | v2.1.1 | Win98 细节终极抛光：全站资源版本号收敛为 `?v=2.1.1`；新增首次访问原味 `WELCOME.EXE` 欢迎界面；换装官方 48×48/32×32 Win98 图标、WMP 2000 官标、同套 3 颗开始菜单电源 CRT 图标、去白边 macOS Finder 与 32×32 像素 Scratch 橙猫；双尺寸像素头像（32×32 默认 + 16×16 无手顶底栏）；全站 1px 精细 Win98 指针清零原生 `pointer`；补齐 `START.WAV` + `ir_begin`/`ir_end` 交替音效与真实 IDE 硬盘启转读盘声；新增 1998 AMIBIOS（官方横纹红三角 + 136×84 EPA）重启/唤醒自检画面、灰边黑条最小化/最大化步进动画、桌面图标自上而下逐个刷新、开始菜单上下切入动画、QQ 联系方式悬停动画、`winver` 经典 Win98 SE CD-KEY 与 WMP 6.4 48×48 封面及 10×10 统一控制键 |
| 2026-12-19 | v2.1.2 | 全面性能减负 + 原味设备管理器/记事本/壁纸切换：两套字体 `result.css` 改非阻塞异步加载；`win98-sfx.js` 改按需分级加载（仅首页空闲预热轻音效，子页零 MP3 预载）；WMP 6.4 13 首曲目封面静态化至 `source/img/covers/`（48×48 PNG，消除切页 256KB Range 请求）；`ps-7.svg`/`ppt-1994.svg` 压为 48×48 PNG、高清头像改为首次悬停加载、时钟静盘离屏缓存并清理全站与工作区冗余文件；取消首访 `WELCOME` 自动弹窗并在桌面新增「欢迎向导」图标；设备管理器升级正宗 Win98 二级树（一级保留 32×32 官标，二级采用 16×16 独立 CPU/方形 SoC/PCI 显卡/镜头/麦克风图标）；`README_2005.txt` 重构为真正可拖拽/最大化/进任务栏的 Win98 只读记事本窗口；右键空白桌面新增级联「更换壁纸」菜单 |
| 2026-12-19 | v2.1.3 | **高清满屏壁纸引擎与资源版本号升级**：将 4 张 SVG 降采样壁纸替换为原分辨率锐利位图（`wp-win95.png` / `wp-win98.jpg` / `wp-winme.jpg` / `wp-winxp.jpg`，总计 130 KB）；改用任务栏上方独立 `.w98-wp-layer` `<img>` 层配合 `image-rendering: crisp-edges/pixelated` 与横屏满幅拉伸渲染（无裁切、不遮挡任务栏）；壁纸菜单统一命名为 `Windows 98 默认 / Windows 95 / Windows 98 / Windows Me / Windows XP`，全站缓存版本号升至 `?v=2.1.3` |
| 2026-12-19 | v2.1.4 | 全站体验与兼容性专项修复：修复首页搜索触发 `winver` / `bsod` 后搜索框锁死的问题；修复自动播放被拦截时 BIOS 蜂鸣在后续点击突兀补响及记事本菜单双音效；重构子页「阅读模式」浅/深色样式并将退出按钮置顶右上角（`z-index: 980`），解决移动端被 WMP 6.4 遮挡的问题；WMP 6.4 切歌改为同步起播（兼容 iOS Safari 手势限制）并修复报错后点 `▶` 无法重试与提示折行遮挡 `#rightside`；修复首页浅色模式首屏黑闪（FOUC）、浅色设备管理器标签对比度过低、触屏点击桌面图标穿透误关弹窗、矮屏图标截断、小屏任务栏溢出及记事本触屏拖拽与最大化 2px 压边；同步子页默认静态头像为 2005 像素版以彻底落实现有按需加载优化、补齐子页 QQ 在线状态切换与 404 页中文路径解码/无历史回退首页；全站缓存版本号升至 `?v=2.1.4` |
| 2026-12-20 | **v2.2.0** | **千禧桌面互动生态全面补完与子页侧栏 Win98 窗口化**：WMP 6.4 新增可折叠 13 曲点歌单（`multimedia-0.png`）、子页悬浮折叠黑条缩放动画与跨组件静音/播放同步接口，同步优化子页展开歌单时的 `#rightside` 防重叠偏移；首页任务栏托盘新增 56K 拨号双闪小电脑（`network_cool_two_pcs-0.png`）与原版小喇叭音量控制（`loudspeaker_rays-1.png` / `loudspeaker_muted-1.png`）；全站 QQ 2005 资料卡换装像素化原版 QQ 等级图标（`lvl-crown`/`lvl-moon`/`lvl-star`）与 4 态经典状态灯（`st-online`/`st-busy`/`st-away`/`st-invisible`），首页并新增「窗口抖动」彩蛋（`telephony-0.png` / 双击头像）；「我的文档」标题栏新增「随机一篇」按钮（`web_file_set-0.png`）；最小化桌面按 `exe / 我的电脑 / 网上邻居 / 回收站 / 欢迎向导 / WMP / 2005txt` 重排并补齐原生满/空双状态「回收站」（`recycle_bin_full_cool-0.png` / `recycle_bin_empty_cool-0.png`，含 3 份怀旧草稿与清空揉纸音效）；新增可交互浮动 `MS-DOS 方式` 终端（支持 `help`/`dir`/`open`/`neofetch`/`ping`/`matrix`/`screensaver` 与历史指令，搜索 `cmd` 直接唤起）及 Canvas「星空穿越」屏幕保护程序（支持手动预览与 3 分钟闲置自动触发）；记事本 / 回收站 / MS-DOS 全部接入主站同款 11 步灰边黑条最小化/还原/最大化缩放动画与点击置顶管理；AMIBIOS 自检画面升级完整版像素化 `American Megatrends` Logo（`180×48`）并将版本文字排至下一行；统一 CMD / 记事本 / 回收站 / 搜索 / WMP 歌单 / 子页目录的 Win98 复古滚动条，修复模板字符串中 `/\s+/` 正则转义问题并去除菜单栏与 QQ 底部按钮切灯过渡错拍；子页右侧全部侧栏卡片（公告 / 友情链接 / 目录 / 网站信息 / QQ 资料卡）统一改造为带原生 Win98 16×16 / 48×48 左上角官标、右上角可折叠 `_` 按钮与内凹窗口区的纯正 Win98 矩形窗口并修复目录负边距错位；全站缓存版本号升至 `?v=2.2.0` |
