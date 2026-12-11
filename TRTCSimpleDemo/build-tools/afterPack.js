const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Mach-O / fat binary magics, used to skip non-code resources when scanning Contents.
const MACHO_MAGICS = new Set([
  0xfeedface, 0xcefaedfe, // MH_MAGIC / MH_CIGAM
  0xfeedfacf, 0xcffaedfe, // MH_MAGIC_64 / MH_CIGAM_64
  0xcafebabe, 0xbebafeca, // FAT_MAGIC / FAT_CIGAM
  0xcafebabf, 0xbfbafeca, // FAT_MAGIC_64 / FAT_CIGAM_64
]);

exports.default = async function(context) {
  console.log('--- afterPack.js ---', context.appOutDir, context.packager.appInfo.productName);

  // Delete trtc_electron_sdk.node file from 'dist' directory, not used.
  const filePath = `${context.appOutDir}/${context.packager.appInfo.productName}.app/Contents/Resources/app/dist/trtc_electron_sdk.node`
  console.log('Remove file:', filePath);
  if (fs.existsSync(filePath)) {
    fs.rmSync(filePath, { recursive: true, force: true });
    console.log('Remove file success');
  }

  if (context.electronPlatformName === 'darwin') {
    // Mac universal build, delete x86 Xmagic and encrypt plugin files in separate packages, because they cannot be merged into universal package.
    if (context.appOutDir.endsWith('mac-universal--arm64') || context.appOutDir.endsWith('mac-universal--x64')) {
      const filesToRemove = [
        `${context.appOutDir}/${context.packager.appInfo.productName}.app/Contents/Resources/app/plugin/encrypt/mac`,
        `${context.appOutDir}/${context.packager.appInfo.productName}.app/Contents/Resources/app/plugin/XMagic/mac`
      ];

      filesToRemove.forEach(file => {
        if (fs.existsSync(file)) {
          console.log('Remove dir:', file);
          fs.rmSync(file, { recursive: true, force: true });
        } else {
          console.log('Dir not exists:', file);
        }
      });
    }

    // Build mac universal package, copy x86_64 Xmagic and encrypt plugin files to universal package.
    if (context.appOutDir.endsWith('mac-universal')) {
      let src = path.join(__dirname, "../node_modules/trtc-electron-plugin-xmagic/plugin/XMagic/mac");
      let dest = `${context.appOutDir}/${context.packager.appInfo.productName}.app/Contents/Resources/app/plugin/XMagic/mac`;
      console.log('Copy Xmagic plugin file:', src, dest);
      fs.cpSync(src, dest, { recursive: true });

      src = path.join(__dirname, "../plugin/encrypt/mac");
      dest = `${context.appOutDir}/${context.packager.appInfo.productName}.app/Contents/Resources/app/plugin/encrypt/mac`;
      console.log('Copy encrypt plugin file:', src, dest);
      fs.cpSync(src, dest, { recursive: true });
    }

    // Sign any unsigned Mach-O before electron-builder's doSignAfterPack runs.
    const contentsDir = `${context.appOutDir}/${context.packager.appInfo.productName}.app/Contents`;
    if (process.platform === 'darwin' && fs.existsSync(contentsDir)) {
      adHocSignUnsignedBinaries(contentsDir);
    }
  }
};

/**
 * electron-builder (osx-sign) signs binaries under Contents deepest-first, so
 * an unsigned extraFile placed directly in Contents (trtc_electron_sdk.node)
 * is signed after Contents/MacOS/<app> and codesign refuses to sign the main
 * executable with "code object is not signed at all / In subcomponent: ...".
 * Ad-hoc signing here is enough to satisfy that check; osx-sign then re-signs
 * every binary with the real Developer ID.
 */
function adHocSignUnsignedBinaries(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) continue; // e.g. Framework Versions/Current
    if (entry.isDirectory()) {
      adHocSignUnsignedBinaries(fullPath);
    } else if (entry.isFile() && isMachO(fullPath)) {
      try {
        execFileSync('codesign', ['--verify', '--strict', fullPath], { stdio: 'pipe' });
      } catch {
        execFileSync('codesign', ['--force', '--sign', '-', fullPath], { stdio: 'pipe' });
        console.log('[afterPack] ad-hoc signed:', fullPath);
      }
    }
  }
}

function isMachO(filePath) {
  const fd = fs.openSync(filePath, 'r');
  try {
    const header = Buffer.alloc(4);
    return fs.readSync(fd, header, 0, 4, 0) === 4 && MACHO_MAGICS.has(header.readUInt32BE(0));
  } finally {
    fs.closeSync(fd);
  }
}
