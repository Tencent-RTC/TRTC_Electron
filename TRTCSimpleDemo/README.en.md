_English | [简体中文](README.md)_

# TRTC Electron Simple Demo

This document describes how to configure, run, and package the Tencent Cloud TRTC Electron demo. The demo includes RTC audio/video calls, interactive live streaming, and examples of beauty effects, screen sharing, and custom encryption in RTC rooms.

## Features

- **Device checks**: The home page shows the detection status of the camera, microphone, and speaker.
- **RTC audio/video calls**: Select a camera, toggle the microphone/camera, view remote videos, and share the screen without anchor/audience roles.
- **Interactive live streaming**: Anchors can create rooms and start/stop publishing; audience members can join from the sample room list and watch.
- **Beauty effects and virtual backgrounds**: RTC rooms provide XMagic beauty, makeup, filters, animated effects, and virtual backgrounds.
- **Custom encryption**: RTC rooms provide a custom encryption toggle and prebuilt sample plugins.

> The beauty/virtual-background panel and custom encryption are currently available only in RTC rooms. The live anchor and audience pages do not include these controls. The audience room list depends on a sample service and is for demonstration only.

## Prerequisites

- You have [signed up for a Tencent Cloud account](https://intl.cloud.tencent.com/document/product/378/17985) and completed [identity verification](https://intl.cloud.tencent.com/document/product/378/3629).
- You have installed **Node.js 16.x**. The project requires `>=16 <17` through `engines`; use Node.js 16.x.
- You have installed Git to clone the source code.
- You have a working camera and microphone. Screen sharing also requires the corresponding system permission.

## Quick Start

<span id="step1" name="step1"> </span>

### Step 1. Create an application

1. Log in to the TRTC console and select **Development Assistance** > **[Demo Quick Run](https://console.cloud.tencent.com/trtc/quickstart)**.
2. Click **Start**, enter an application name such as `TestTRTC`, and click **Create**.

<span id="step2" name="step2"> </span>

### Step 2. Download the source code and obtain the key

1. Clone the repository with Git and enter the demo directory:

   ```bash
   git clone https://github.com/Tencent-RTC/TRTC_Electron.git
   cd TRTC_Electron/TRTCSimpleDemo
   ```

   Run all subsequent commands in this directory.
2. Return to the TRTC console and view the application's `SDKAppID` and `SDKSecretKey`.<span id="idandkey" name="idandkey"> </span>

<span id="step3" name="step3"> </span>

### Step 3. Configure the demo

1. Open `src/debug/gen-test-user-sig.js`.
2. Set the following parameters:
   - `SDKAppID`: Set it to the `SDKAppID` obtained in [Step 2](#idandkey).
   - `SDKSecretKey`: Set it to the `SDKSecretKey` obtained in [Step 2](#idandkey).
   - `ExpireTime`: The UserSig validity period. It defaults to `604800` seconds (7 days) and can be adjusted as needed.
3. To use XMagic beauty, makeup, filters, animated effects, or virtual backgrounds in RTC rooms, open `src/constant/beauty.js` and enter your `licenseURL` and `licenseKey` in `XmagicLicense`. These effects require a valid license.

> **Security note**: Configuring `SDKSecretKey` in client code is suitable only for running and debugging the demo locally. Client-side keys can be extracted through reverse engineering, potentially exposing your Tencent Cloud resources to unauthorized use. In production, issue UserSig from your server. For details, see [How do I calculate UserSig during production?](https://intl.cloud.tencent.com/document/product/647/35166).

<span id="step4"> </span>

### Step 4. Install dependencies and run the demo

1. Install dependencies in the project root directory:

   ```bash
   npm install
   ```

   If Electron downloads slowly or times out, see the installation instructions in [FAQs About Electron](https://cloud.tencent.com/developer/article/1616668).

2. Start the development environment on macOS or Windows:

   ```bash
   npm run start
   ```

   `npm run start` starts both the Vue development server and Electron. On the first run, wait for the frontend build to finish; the demo UI will then appear in the Electron window. Electron always loads `http://localhost:8080` in development mode, so make sure this port is not occupied by another program.

## Project Structure

```text
.
├── main.electron.js             Electron main process, windows, and system permissions
├── preload.electron.js          Electron preload script
├── package.json                 Dependencies, scripts, and electron-builder configuration
├── vue.config.js                Vue CLI and Webpack configuration
├── plugin/
│   └── encrypt/                 Sample plugins for RTC custom encryption
├── build-tools/                 Development signing and packaging helper scripts
└── src/
    ├── common/                  Routes, live room service, and shared logic
    ├── components/              Beauty panel, screen sharing, and other components
    ├── constant/beauty.js       XMagic license and beauty resource configuration
    ├── debug/                   Local UserSig generation example
    └── pages/
        ├── trtc/                RTC audio/video call pages
        └── live/                Anchor and audience pages
```

## Project Commands

### Development commands

| Command | Description |
| --- | --- |
| `npm run start` | Start the Vue development server and Electron together on macOS/Windows. |
| `npm run serve` | Start only the Vue development server. |
| `npm run electron` | Start only Electron; run `npm run serve` first. |
| `npm run watch` | Watch frontend source files and rebuild continuously. |
| `npm run lint` | Run code checks. |
| `npm run build:mac` | Build frontend resources for macOS into `dist/`. |
| `npm run build:win` | Build frontend resources for Windows into `dist/`. |

### Packaging commands

The following commands build frontend resources and then package the application with electron-builder. Artifacts are written to `bin/`.

| Command | Platform and artifacts |
| --- | --- |
| `npm run pack:mac` | macOS DMG matching the build machine architecture. |
| `npm run pack:mac-x64` | macOS x64 DMG. |
| `npm run pack:mac-arm64` | macOS ARM64 DMG. |
| `npm run pack:mac-universal` | Universal macOS DMG supporting both x64 and ARM64. |
| `npm run pack:win64` | Windows x64 NSIS installer and ZIP package. |
| `npm run pack:win32` | 32-bit Windows NSIS installer and ZIP package. |

## Platform Notes

### macOS

- On the first run, allow the application to access the camera and microphone. Screen sharing also requires **Screen Recording** permission.
- After changing system permissions, restart the application as prompted.
- After dependency installation, a development signing script applies local ad-hoc signatures to XMagic and Electron Frameworks.

### Windows

- If Windows privacy settings block camera or microphone access, allow desktop applications to access these devices in Settings and restart the demo.

## FAQs

### 1. I can only see public and private key information. How do I get the secret key?

TRTC SDK 6.6 (August 2019) and later use the HMAC-SHA256 signature algorithm. If your application was created earlier, upgrade the signature algorithm to obtain a new key. Without upgrading, you can continue to use the [legacy ECDSA-SHA256 algorithm](https://cloud.tencent.com/document/product/647/17275#.E8.80.81.E7.89.88.E6.9C.AC.E7.AE.97.E6.B3.95).

To upgrade:

1. Log in to the [TRTC console](https://console.cloud.tencent.com/trtc).
2. Select **Application Management**, find your application, and click **Application Info**.
3. Open the **Quick Start** tab and click **Upgrade** in the UserSig key section.

### 2. Why can't two devices running the demo see each other?

Make sure the devices use different `UserID` values. The same `UserID` cannot be used on two devices simultaneously under the same `SDKAppID`.

![img](https://main.qcloudimg.com/raw/209a0d0d5833d68c1ad46ed7e74b97e8.png)

### 3. What firewall restrictions does the SDK have?

The SDK uses UDP for audio/video transmission and may not work on office networks that block UDP. If this occurs, see [How to Deal with Firewall Restrictions](https://cloud.tencent.com/document/product/647/34399).
