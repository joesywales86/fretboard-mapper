// Launches the Electron app without going through the .cmd shim,
// which breaks on Windows paths containing '&' (e.g. "Scitaris GmbH & Co. KG").
const { spawnSync } = require('child_process');
const electron = require('electron');
spawnSync(electron, ['.'], { stdio: 'inherit', windowsHide: false });
