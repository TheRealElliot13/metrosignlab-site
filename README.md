# MetroSign Lab 官网

独立的 GitHub Pages 静态站。发布目录为 `dist/`，无需构建或安装依赖。简体中文为默认语言，英文位于 `/en/`。维护时请同时更新两个语言的对应页面。

| 页面 | 简体中文 | English |
| --- | --- | --- |
| 首页（Marketing URL） | `/` | `/en/` |
| 隐私政策（Privacy Policy URL） | `/privacy/` | `/en/privacy/` |
| 帮助与支持（Support URL） | `/support/` | `/en/support/` |
| 联系我们 | `/contact/` | `/en/contact/` |

## 预览和部署

1. 在本目录运行 `python3 -m http.server 8123 --bind 127.0.0.1 --directory dist`，打开 `http://127.0.0.1:8123/`。
2. 将本目录的内容（含 `.github`、`dist/.nojekyll`）提交到独立公开仓库 `TheRealElliot13/metrosignlab-site` 的 `main` 分支。
3. 在 Settings → Pages → Build and deployment → Source 选择 GitHub Actions。到 Actions 运行 **Publish MetroSign Lab website**，以部署成功后显示的 URL 为准。
4. 将部署 URL 与上表路径组合，填入 App Store Connect 对应字段。

## 上架维护清单

- **上架状态**：当前中英文首页显示「即将在 App Store 上架」。正式商品页可用后，替换为指向 Apple 商品页的下载按钮。
- **联系邮箱**：全站及隐私请求入口沿用 `elliotfff@163.com`。发布前请确认可正常收发中英文支持与隐私请求邮件；若更换邮箱，请同步更新中英文页面与 App Store Connect。
- **商业化与内购占位**：当前中英文隐私政策（`#monetization`）及帮助支持页（`#monetization`）已预留商业化说明占位区块。确定买断/订阅/内购方案及 App Store 条款后，同步替换占位文字并核对 App Store 隐私标签。
- **App 实拍截图（可选替换）**：首页目前采用纯矢量互动导视灯箱与标牌样本。若后续补充 iOS 模拟器中英文实拍图，可放入 `dist/assets/screens/zh/` 与 `dist/assets/screens/en/` 并嵌入对应章节。
- **视觉体系**：官网沿用 `DESIGN.md` 定义的 `#F6F5F1` 浅色画布、`#161719` 暗夜灯箱画布与三大内置导视体系色板（关东珐琅 / 海湾网格 / 维港藏蓝），导航与页尾图标来自 `Resources/Assets.xcassets/AppIcon.appiconset/AppIcon.png`。
