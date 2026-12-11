_[English](README.en.md) | 简体中文_

# TRTC Electron Simple Demo

本文介绍如何配置、运行和打包腾讯云 TRTC Electron Demo。当前 Demo 包含 RTC 音视频通话、互动直播，以及 RTC 房间中的美颜、屏幕分享和自定义加解密等示例。

## 功能特性

- **设备检测**：首页展示摄像头、麦克风和扬声器的检测状态。
- **RTC 音视频通话**：支持选择摄像头、开关麦克风/摄像头、查看远端画面和屏幕分享，无主播/观众角色区分。
- **互动直播**：主播可创建房间并开始/停止推流，观众可从示例房间列表进入直播间观看。
- **美颜与虚拟背景**：RTC 房间提供美颜、美妆、滤镜、动效和虚拟背景等腾讯特效能力。
- **自定义加解密**：RTC 房间提供自定义加解密开关和预编译示例插件。

> 美颜与虚拟背景面板、自定义加解密目前仅在 RTC 房间提供；互动直播的主播和观众页面不包含这些控制项。观众端房间列表依赖示例服务，仅用于演示。

## 前提条件

- 已[注册腾讯云](https://cloud.tencent.com/document/product/378/17985)账号并完成[实名认证](https://cloud.tencent.com/document/product/378/3629)。
- 已安装 **Node.js 16.x**。工程的 `engines` 要求为 `>=16 <17`，请使用 Node.js 16.x。
- 已安装 Git，用于克隆源码。
- 已准备可用的摄像头和麦克风；使用屏幕分享时还需要相应的系统权限。

## 快速开始

<span id="step1" name="step1"> </span>

### 步骤 1：创建应用

1. 登录实时音视频控制台，选择【开发辅助】>【[快速跑通 Demo](https://console.cloud.tencent.com/trtc/quickstart)】。
2. 单击【立即开始】，输入应用名称，例如 `TestTRTC`，然后单击【创建应用】。

<span id="step2" name="step2"> </span>

### 步骤 2：下载源码并获取密钥

1. 使用 Git 克隆仓库并进入 Demo 目录：

   ```bash
   git clone https://github.com/Tencent-RTC/TRTC_Electron.git
   cd TRTC_Electron/TRTCSimpleDemo
   ```

   后续命令均需在该目录执行。
2. 返回实时音视频控制台，查看应用的 `SDKAppID` 和密钥 `SDKSecretKey`。<span id="idandkey" name="idandkey"> </span>

<span id="step3" name="step3"> </span>

### 步骤 3：配置 Demo

1. 打开 `src/debug/gen-test-user-sig.js`。
2. 配置以下参数：
   - `SDKAppID`：填写[步骤 2](#idandkey)中获取的 `SDKAppID`。
   - `SDKSecretKey`：填写[步骤 2](#idandkey)中获取的密钥 `SDKSecretKey`。
   - `ExpireTime`：UserSig 有效期，默认 `604800` 秒（7 天），可按需调整。
3. 如需使用 RTC 房间中的 XMagic 美颜、美妆、滤镜、动效或虚拟背景，请打开 `src/constant/beauty.js`，在 `XmagicLicense` 中填写申请到的 `licenseURL` 和 `licenseKey`。未配置有效 License 时，相关效果无法正常使用。

> **安全提示**：在客户端配置 `SDKSecretKey` 仅适合本地跑通 Demo 和功能调试。客户端密钥容易被逆向提取，泄露后可能导致腾讯云资源被盗用。生产环境请在服务端签发 UserSig，具体参见[服务端生成 UserSig](https://cloud.tencent.com/document/product/647/17275#Server)。

<span id="step4"> </span>

### 步骤 4：安装依赖并运行

1. 在项目根目录安装依赖：

   ```bash
   npm install
   ```

   如果 Electron 下载较慢或超时，可参考 [Electron 常见问题收录](https://cloud.tencent.com/developer/article/1616668)中的安装说明。

2. 在 macOS 或 Windows 上启动开发环境：

   ```bash
   npm run start
   ```

   `npm run start` 会同时启动 Vue 开发服务器和 Electron。首次运行需要等待前端编译完成，窗口随后会显示 Demo 界面。Electron 开发模式固定加载 `http://localhost:8080`，请确保该端口未被其他程序占用。

## 项目结构

```text
.
├── main.electron.js             Electron 主进程、窗口及系统权限处理
├── preload.electron.js          Electron 预加载脚本
├── package.json                 依赖、运行脚本及 electron-builder 配置
├── vue.config.js                Vue CLI 和 Webpack 配置
├── plugin/
│   └── encrypt/                 RTC 自定义加解密示例插件
├── build-tools/                 开发签名及打包辅助脚本
└── src/
    ├── common/                  路由、直播房间服务和公共逻辑
    ├── components/              美颜面板、屏幕分享等组件
    ├── constant/beauty.js       XMagic License 与美颜资源配置
    ├── debug/                   本地 UserSig 生成示例
    └── pages/
        ├── trtc/                RTC 音视频通话页面
        └── live/                主播与观众页面
```

## 项目命令

### 开发命令

| 命令 | 说明 |
| --- | --- |
| `npm run start` | 同时启动 Vue 开发服务器和 Electron，适用于 macOS/Windows。 |
| `npm run serve` | 仅启动 Vue 开发服务器。 |
| `npm run electron` | 仅启动 Electron；使用前需先运行 `npm run serve`。 |
| `npm run watch` | 监听前端源码变化并持续构建。 |
| `npm run lint` | 执行代码检查。 |
| `npm run build:mac` | 构建 macOS 前端资源到 `dist/`。 |
| `npm run build:win` | 构建 Windows 前端资源到 `dist/`。 |

### 打包命令

以下命令会先构建前端资源，再使用 electron-builder 打包，产物输出到 `bin/`。

| 命令 | 平台与产物 |
| --- | --- |
| `npm run pack:mac` | macOS DMG，架构与构建机器一致。 |
| `npm run pack:mac-x64` | macOS x64 DMG。 |
| `npm run pack:mac-arm64` | macOS ARM64 DMG。 |
| `npm run pack:mac-universal` | 同时支持 x64 和 ARM64 的 macOS 通用 DMG。 |
| `npm run pack:win64` | Windows x64 NSIS 安装包和 ZIP 包。 |
| `npm run pack:win32` | Windows 32 位 NSIS 安装包和 ZIP 包。 |

## 平台注意事项

### macOS

- 首次运行时需要允许应用访问摄像头和麦克风；屏幕分享还需要“屏幕录制”权限。
- 修改系统权限后，请按提示重新启动应用。
- 安装依赖后会执行开发环境签名脚本，对 XMagic 和 Electron Frameworks 进行本地 ad-hoc 签名。

### Windows

- 如果系统隐私设置禁止访问摄像头或麦克风，请在 Windows 设置中允许桌面应用访问，然后重新启动 Demo。

## 常见问题

### 1. 查看密钥时只能获取公钥和私钥信息，要如何获取密钥？

TRTC SDK 6.6（2019 年 8 月）及之后版本使用 HMAC-SHA256 签名算法。如果应用创建于此之前，需要升级签名算法以获取新密钥；不升级时也可以继续使用[旧版 ECDSA-SHA256](https://cloud.tencent.com/document/product/647/17275#.E8.80.81.E7.89.88.E6.9C.AC.E7.AE.97.E6.B3.95)。

升级操作：

1. 登录[实时音视频控制台](https://console.cloud.tencent.com/trtc)。
2. 在左侧导航栏选择【应用管理】，单击目标应用的【应用信息】。
3. 选择【快速上手】页签，在【获取签发 UserSig 的密钥】区域单击【点此升级】。

### 2. 两台设备同时运行 Demo，为什么看不到彼此的画面？

请确保两台设备使用不同的 `UserID`。在同一个 `SDKAppID` 下，不能在两台设备上同时使用相同的 `UserID`。

![img](https://main.qcloudimg.com/raw/209a0d0d5833d68c1ad46ed7e74b97e8.png)

### 3. 防火墙有什么限制？

SDK 使用 UDP 进行音视频传输，在阻止 UDP 的办公网络中可能无法正常使用。如遇此类问题，请参考[应对公司防火墙限制](https://cloud.tencent.com/document/product/647/34399)。
