import child_process from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import stream from 'node:stream';

import fsp from 'node:fs/promises';
import { deleteSync } from 'del';
import semver from 'semver';
import axios from 'axios';
import AdmZip from 'adm-zip';
import https from "https";

let platform = process.platform;
platform = /^win/.test(platform) ? 'win' : /^darwin/.test(platform) ? 'mac' : 'linux' + (process.arch == 'ia32' ? '32' : '64');

function fetchManifest(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { "User-Agent": "haxballcito-updater" } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        return resolve(fetchManifest(res.headers.location));
      }
      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error(`HTTP error: ${res.statusCode}`));
      }
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => {
        try {
          resolve(JSON.parse(body));
        } catch (e) {
          reject(new Error(`Invalid manifest JSON: ${e.message}`));
        }
      });
    }).on("error", reject);
  });
}

/**
 * @typedef {object} Platform
 * @property {string} url - The URL to the package
 * @property {string} execPath - The path to the executable
 */

/**
 * @typedef {object} Packages
 * @property {Platform} win - The Windows package
 * @property {Platform} mac - The macOS package
 * @property {Platform} linux32 - The Linux 32-bit package
 * @property {Platform} linux64 - The Linux 64-bit package
 */

/**
 * @typedef {object} Manifest
 * @property {string} name - The name of the application
 * @property {string} version - The current version of the application
 * @property {string} manifestUrl - The URL to the remote manifest file
 * @property {Packages} packages - The packages for the application
 */

/**
 * Points the shortcuts (desktop, Start menu, pinned to the taskbar) whose target exe passes the
 * PowerShell function Test-Ours (defined in `test`) at `newExec`. Windows only; failures are logged.
 */
function retargetShortcuts(newExec, test, cb) {
  if (platform !== 'win') return cb();
  const quote = (value) => `'${String(value).replace(/'/g, "''")}'`;
  const script = `
    ${test}
    $new = ${quote(path.resolve(newExec))}
    $shell = New-Object -ComObject WScript.Shell
    $dirs = @([Environment]::GetFolderPath('Desktop'), [Environment]::GetFolderPath('CommonDesktopDirectory'),
      [Environment]::GetFolderPath('Programs'), (Join-Path $env:APPDATA 'Microsoft\\Internet Explorer\\Quick Launch'))
    $fixed = 0
    foreach ($dir in $dirs) {
      if (-not $dir -or -not (Test-Path $dir)) { continue }
      foreach ($file in Get-ChildItem $dir -Filter *.lnk -Recurse -ErrorAction SilentlyContinue) {
        try {
          $link = $shell.CreateShortcut($file.FullName)
          $target = $link.TargetPath
          if (-not $target -or -not $target.ToLower().EndsWith('.exe') -or $target -eq $new) { continue }
          if (-not (Test-Ours $target)) { continue }
          $oldDir = (Split-Path $target).ToLower()
          $link.TargetPath = $new
          $link.WorkingDirectory = Split-Path $new
          if ($link.IconLocation -and $link.IconLocation.ToLower().StartsWith($oldDir)) { $link.IconLocation = $new + ',0' }
          $link.Save()
          $fixed++
        } catch { }
      }
    }
    [Console]::Out.Write($fixed)`;
  child_process.execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', script],
    { windowsHide: true, timeout: 20000 }, (err, stdout) => {
      if (err) console.warn('Could not update the shortcuts:', err.message);
      else if (Number(stdout) > 0) console.log(`Shortcuts pointed at ${newExec}: ${Number(stdout)}`);
      cb(err ?? undefined);
    });
}

/**
 * @typedef {object} UpdaterOptions
 * @property {string} temporaryDirectory - The path to a directory to download the updates to and unpack them in. Defaults to [`os.tmpdir()`](https://nodejs.org/api/os.html#os_os_tmpdir)
 */

class Updater {

  #manifest = {
    name: '',
    version: '',
    manifestUrl: '',
    packages: {}
  };

  /**
   * Creates new instance of Updater.
   * 
   * @constructor
   * @param {Manifest} manifest - See the [manifest schema](https://github.com/nwutils/updater?tab=readme-ov-file#manifest-schema).
   * @param {UpdaterOptions} options - Optional
   */
  constructor(manifest, options) {
    this.#manifest = manifest;
    this.options = {
      temporaryDirectory: options && options.temporaryDirectory || os.tmpdir()
    };
  }

  /**
  * Check the latest available version of the application by requesting the manifest specified in `manifestUrl`.
  *
  * @async
  * @method
  * @param {(error: Error|null, newerVersionExists: boolean, remoteManifest: object|null) => void} cb
  * @returns {void}
  */
  checkNewVersion(cb) {
    const currentVersion = this.#manifest.version;
    
    fetchManifest(this.#manifest.manifestUrl)
    .then((data) => {
      const latestVersion = data.version;
      cb(null, semver.gt(latestVersion, currentVersion), data);
    })
    .catch((error) => {
      cb(error, false, null);
    });
    /*fetch(this.#manifest.manifestUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        const latestVersion = data.version;

        cb(null, semver.gt(latestVersion, currentVersion), data);
      })
      .catch((error) => {
        cb(error, false, null);
      });*/
  }

  /**
   * Downloads the new app to a temorary folder.
   * 
   * @async
   * @method
   * @param {Manifest} newManifest - see [manifest schema](https://github.com/nwutils/updater?tab=readme-ov-file#manifest-schema) below
   * @returns {Promise.<string>}
   */
  async download(newManifest, onProgress) {
    const manifest = newManifest ?? this.#manifest;
    const url = manifest.packages[platform].url;
    const filename = decodeURI(path.basename(url))
    const destinationPath = path.resolve(this.options.temporaryDirectory, filename);

    const writeStream = fs.createWriteStream(destinationPath);

    const response = await axios({
      method: 'get',
      url: url,
      responseType: 'stream',
      adapter: 'http'
    });
    const totalBytes = parseInt(response.headers['content-length'], 10) || 0;
    let receivedBytes = 0;

    if (onProgress) {
      response.data.on('data', (chunk) => {
        receivedBytes += chunk.length;
        if (totalBytes > 0) {
          const percent = Math.round((receivedBytes * 100) / totalBytes);
          onProgress(percent);
        }
      });
    }

    await stream.promises.pipeline(response.data, writeStream);

    return destinationPath;
  }

  /**
   * Returns executed application path.
   * 
   * @returns {string}
   */
  getAppPath() {
    let appPath = {
      mac: path.join(process.cwd(), '../../..'),
      win: path.dirname(process.execPath)
    };
    appPath.linux32 = appPath.win;
    appPath.linux64 = appPath.win;
    return appPath[platform];
  }

  /**
   * Returns current application executable.
   * 
   * @returns {string}
   */
  getAppExec() {
    return this.getAppExecAt(this.getAppPath());
  }

  /**
   * Returns the application executable path, assuming the app lives at `basePath`.
   * Useful after an install/copy, when the running process's own execPath
   * still points at the old (temp) location.
   *
   * @param {string} basePath
   * @returns {string}
   */
  getAppExecAt(basePath) {
    let exec = {
      mac: '',
      win: path.basename(process.execPath),
      linux32: path.basename(process.execPath),
      linux64: path.basename(process.execPath)
    };
    return path.join(basePath, exec[platform]);
  }

  /**
   * After an install, renames the app folder so its name carries the new version, e.g.
   * "haxballcito-win" or "haxballcito-2.0.2-win" -> "haxballcito-2.0.3-win".
   * Only folders already named after the app (or its previous name) are renamed; any other name the
   * user chose is kept.
   * Returns the folder the app now lives in (the original one if nothing was renamed).
   *
   * @param {string} appDir
   * @param {string} version
   * @returns {string}
   */
  renameAppDirForVersion(appDir, version) {
    const name = this.#manifest.name;
    if (!name || !version || platform === 'mac') return appDir;
    const base = path.basename(appDir);
    // Also folders named after the app's previous names (package.json "previousNames"), e.g.
    // "node-haxball-client-fork-2.0.1-win" -> "haxballcito-2.0.2-win".
    const names = [name, ...(this.#manifest.previousNames ?? []), this.#manifest.previousName].filter(Boolean)
      .map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const match = base.match(new RegExp(`^(?:${names})(?:-\\d+\\.\\d+\\.\\d+)?(-(?:win|linux))?$`, 'i'));
    if (!match) return appDir;
    const target = path.join(path.dirname(appDir), `${name}-${version}${match[1] || ''}`);
    if (path.resolve(target).toLowerCase() === path.resolve(appDir).toLowerCase() || fs.existsSync(target)) return appDir;
    // This process inherited the old app's working directory (the folder being renamed), and the
    // old app may still be closing (its GPU and renderer processes too): step out of the folder and
    // retry for 15 seconds.
    try { process.chdir(path.dirname(appDir)); } catch { /* keep the current directory */ }
    for (let attempt = 0; ; attempt++) {
      try {
        fs.renameSync(appDir, target);
        return target;
      } catch (err) {
        if (attempt >= 60 || !['EBUSY', 'EPERM', 'EACCES'].includes(err.code)) {
          console.warn(`Could not rename ${appDir} to ${target}: ${err.message}`);
          return appDir;
        }
        const until = Date.now() + 250;
        try { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } catch { while (Date.now() < until) { /* wait */ } }
      }
    }
  }

  /**
   * Deletes, from the folder of the running exe, the exes earlier versions left there (an update
   * installs over the old files, and each version's exe carries its version in its name): the app's
   * name or a previous one, with or without a version, other than the running exe. Windows only.
   * An exe still closing is retried a few times; anything else is only logged.
   *
   * @param {string} currentExec  the running exe
   * @param {string[]} names       the app's name, then its previous names
   * @param {(removed: string[]) => void} [cb]
   */
  removeOldExecs(currentExec, names, cb = () => {}) {
    if (platform !== 'win') return cb([]);
    const dir = path.dirname(currentExec);
    const keep = path.basename(currentExec).toLowerCase();
    const pattern = names.filter(Boolean).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    if (!pattern) return cb([]);
    const ours = new RegExp(`^(?:${pattern})(?:-\\d+(?:\\.\\d+)*)?\\.exe$`, 'i');
    let files;
    try {
      files = fs.readdirSync(dir).filter((file) => ours.test(file) && file.toLowerCase() !== keep);
    } catch (err) {
      console.warn(`Could not list ${dir}: ${err.message}`);
      return cb([]);
    }
    const removed = [];
    const attempt = (left, tries) => {
      const busy = [];
      for (const file of left) {
        try {
          fs.unlinkSync(path.join(dir, file));
          removed.push(file);
        } catch (err) {
          if (['EBUSY', 'EPERM', 'EACCES'].includes(err.code)) busy.push(file);
          else if (err.code !== 'ENOENT') console.warn(`Could not delete ${file}: ${err.message}`);
        }
      }
      if (busy.length && tries < 10) return setTimeout(() => attempt(busy, tries + 1), 3000);
      if (busy.length) console.warn(`Could not delete ${busy.join(', ')}: in use`);
      if (removed.length) console.log(`Deleted old exes: ${removed.join(', ')}`);
      cb(removed);
    };
    attempt(files, 0);
  }

  /**
   * After an update renamed the app folder and its exe, points the user's shortcuts (desktop,
   * Start menu, pinned to the taskbar) that opened an exe of the old folder at the new exe, so they
   * keep working. Windows only; any failure is only logged.
   *
   * @param {string} oldDir   the folder the app was in
   * @param {string} newExec  the installed exe
   * @param {(err?: Error) => void} [cb]
   */
  fixShortcuts(oldDir, newExec, cb = () => {}) {
    const quote = (value) => `'${String(value).replace(/'/g, "''")}'`;
    retargetShortcuts(newExec, `
      $old = ${quote(path.resolve(oldDir).toLowerCase() + path.sep)}
      function Test-Ours($target) { $target.ToLower().StartsWith($old) }`, cb);
  }

  /**
   * Repairs, at every start, the shortcuts left pointing at an exe of this app that no longer exists
   * (an update moved the app before the updater fixed shortcuts, or that fix could not run): their
   * target is a missing exe named like this app (its name, or a previous one with a version, e.g.
   * haxballcito-2.0.1.exe or node-haxball-client-1.3.21.exe), and they now open `currentExec`.
   * Windows only; runs in the background and only logs failures.
   *
   * @param {string} currentExec  the running exe
   * @param {string[]} names      this app's name and its previous names
   * @param {(err?: Error) => void} [cb]
   */
  repairShortcuts(currentExec, names, cb = () => {}) {
    // The current name in any form (haxballcito.exe, haxballcito-2.0.2.exe); previous names only with
    // a version (node-haxball-client-1.3.21.exe), so the official client's shortcuts stay untouched.
    const escape = (name) => String(name).toLowerCase().replace(/[^a-z0-9]/g, (c) => `\\${c}`);
    const [current, ...previous] = names.filter(Boolean);
    if (!current) return cb();
    const pattern = [`^${escape(current)}([-.]|$)`, ...previous.map((name) => `^${escape(name)}-\\d`)].join('|');
    retargetShortcuts(currentExec, `
      function Test-Ours($target) {
        (-not (Test-Path -LiteralPath $target)) -and ([IO.Path]::GetFileName($target).ToLower() -match '${pattern}')
      }`, cb);
  }

  /**
     * Will unpack the `filename` in temporary folder.
     * For Windows, [unzip](https://www.mkssoftware.com/docs/man1/unzip.1.asp) is used (which is [not signed](https://github.com/nwutils/updater/issues/68)).
     *
     * @param {string} filename
     * @param {function} cb - Callback arguments: error, unpacked directory
     * @param {object} manifest
     */
  unpack(filename, cb, manifest) {
    pUnpack[platform](filename, cb, manifest, this.options.temporaryDirectory);
  }
  /**
     * Runs installer
     * @param {string} appPath
     * @param {array} args - Arguments which will be passed when running the new app
     * @param {object} options - Optional
     * @returns {function}
     */
  runInstaller(appPath, args, options) {
    return pRun[platform].apply(this, arguments);
  }
  /**
     * Installs the app (copies current application to `copyPath`)
     * @param {string} copyPath
     * @param {function} cb - Callback arguments: error
     */
  install(copyPath, cb) {
    pInstall[platform].apply(this, arguments);
  }
  /**
     * Runs the app from original app executable path.
     * @param {string} execPath
     * @param {array} args - Arguments passed to the app being ran.
     * @param {object} options - Optional. See `spawn` from nodejs docs.
     *
     * Note: if this doesn't work, try `gui.Shell.openItem(execPath)` (see [node-webkit Shell](https://github.com/rogerwang/node-webkit/wiki/Shell)).
     */
  run(execPath, args, options) {
    var arg = arguments;
    if (platform.indexOf('linux') === 0) arg[0] = path.dirname(arg[0]);
    pRun[platform].apply(this, arg);
  }
}

/**
 * @private
 * @param {string} zipPath
 * @param {string} temporaryDirectory
 * @return {string}
 */
var getZipDestinationDirectory = function (zipPath, temporaryDirectory) {
  return path.join(temporaryDirectory, path.basename(zipPath, path.extname(zipPath)));
},

  /**
   * @private
   * @param {object} manifest
   * @return {string}
   */
  getExecPathRelativeToPackage = function (manifest) {
    var execPath = manifest.packages[platform] && manifest.packages[platform].execPath;

    if (execPath) {
      return execPath;
    }
    else {
      var suffix = {
        win: '.exe',
        mac: '.app'
      };
      return manifest.name + (suffix[platform] || '');
    }
  };

  function chmodRecursive(dir, mode) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        chmodRecursive(fullPath, mode);
      } else if (entry.isFile()) {
        try { fs.chmodSync(fullPath, mode); } catch(e) {}
      }
    }
  }


var pUnpack = {
  /**
   * @private
   */
  mac: function (filename, cb, manifest, temporaryDirectory) {
    var args = arguments,
      extension = path.extname(filename),
      destination = path.join(temporaryDirectory, path.basename(filename, extension));

    if (!fs.existsSync(destination)) {
      fs.mkdirSync(destination);
    }

    if (extension === ".zip") {
      child_process.exec('unzip -xo "' + filename + '" >/dev/null', { cwd: destination }, function (err) {
        if (err) {
          console.log(err);
          return cb(err);
        }
        var appPath = path.join(destination, getExecPathRelativeToPackage(manifest));
        cb(null, appPath);
      })

    }
    else if (extension === ".dmg") {
      // just in case if something was wrong during previous mount
      child_process.exec('hdiutil unmount /Volumes/' + path.basename(filename, '.dmg'), function (err) {
        // create a CDR from the DMG to bypass any steps which require user interaction
        var cdrPath = filename.replace(/.dmg$/, '.cdr');
        child_process.exec('hdiutil convert "' + filename + '" -format UDTO -o "' + cdrPath + '"', function (err) {
          child_process.exec('hdiutil attach "' + cdrPath + '" -nobrowse', function (err) {
            if (err) {
              if (err.code == 1) {
                pUnpack.mac.apply(this, args);
              }
              return cb(err);
            }
            findMountPoint(path.basename(filename, '.dmg'), cb);
          });
        });
      });

      function findMountPoint(dmg_name, callback) {
        child_process.exec('hdiutil info', function (err, stdout) {
          if (err) return callback(err);
          var results = stdout.split("\n");
          var dmgExp = new RegExp(dmg_name + '$');
          for (var i = 0, l = results.length; i < l; i++) {
            if (results[i].match(dmgExp)) {
              var mountPoint = results[i].split("\t").pop();
              var fileToRun = path.join(mountPoint, dmg_name + ".app");
              return callback(null, fileToRun);
            }
          }
          callback(Error("Mount point not found"));
        })
      }
    }
  },
  /**
   * @private
   */
  win: function (filename, cb, manifest, temporaryDirectory) {
    var destinationDirectory = getZipDestinationDirectory(filename, temporaryDirectory)
    try {
      if (fs.existsSync(destinationDirectory)) {
        deleteSync(destinationDirectory, { force: true });
      }

      const zip = new AdmZip(filename);
      zip.extractAllTo(destinationDirectory, true);

      const execPath = path.join(destinationDirectory, getExecPathRelativeToPackage(manifest));
      cb(null, execPath);
    } catch (err) {
      cb(err);
    }
  },
  /**
   * @private
   */
  linux32: function (filename, cb, manifest, temporaryDirectory) {
    var destinationDirectory = getZipDestinationDirectory(filename, temporaryDirectory)
    try {
      if (fs.existsSync(destinationDirectory)) {
        deleteSync(destinationDirectory, { force: true });
      }

      const zip = new AdmZip(filename);
      zip.extractAllTo(destinationDirectory, true);

      chmodRecursive(destinationDirectory, '755');

      const execPath = path.join(destinationDirectory, getExecPathRelativeToPackage(manifest));
      //fs.chmodSync(execPath, '755');
      cb(null, execPath);
    } catch (err) {
      cb(err);
    }
  }
};
pUnpack.linux64 = pUnpack.linux32;



var pRun = {
  /**
   * @private
   */
  mac: function (appPath, args, options, cb) {
    //spawn
    if (args && args.length) {
      args = [appPath].concat('--args', args);
    } else {
      args = [appPath];
    }
    return run('open', args, options, cb);
  },
  /**
   * @private
   */
  win: function (appPath, args, options, cb) {
    // Windows-specific: retry on EBUSY, since this is commonly called
    // right after the exe was freshly copied by install().
    return runWithRetry(appPath, args, options, cb);
  },
  /**
   * @private
   */
  linux32: function (appPath, args, options, cb) {
    var appExec = path.join(appPath, path.basename(this.getAppExec()));
    fs.chmodSync(appExec, '755')
    if (!options) options = {};
    options.cwd = appPath;
    return run(appPath + "/" + path.basename(this.getAppExec()), args, options, cb);
  }
};

pRun.linux64 = pRun.linux32;

/**
 * @private
 */
function run(path, args, options, cb) {
  var opts = {
    detached: true
  };
  for (var key in options) {
    opts[key] = options[key];
  }

  // On Windows, spawn() can throw *synchronously* (instead of emitting
  // 'error') for errors like EBUSY/EACCES, e.g. right after a file was
  // just copied and is briefly locked by the OS/AV. Catch that too.
  var sp;
  try {
    sp = child_process.spawn(path, args, opts);
  } catch (err) {
    if (cb) cb(err);
    return null;
  }

  if (cb) {
    var called = false;
    sp.once('error', function (err) {
      if (called) return;
      called = true;
      cb(err);
    });
    // 'spawn' fires once the child process has actually started.
    sp.once('spawn', function () {
      if (called) return;
      called = true;
      cb(null, sp);
    });
  }

  sp.unref();
  return sp;
}

/**
 * Same as `run`, but retries on transient "file is busy" errors
 * (EBUSY/ETXTBSY), which commonly happen on Windows right after a
 * freshly-copied executable is spawned — the OS or an antivirus's
 * real-time scan of the new, unsigned binary can hold a lock on it
 * for several seconds before releasing it.
 *
 * Uses exponential backoff so it resolves quickly on fast machines
 * but still tolerates slow ones: starts at ~250ms between attempts,
 * grows up to a 2s cap, and keeps trying for up to `maxWaitMs`
 * (default 20s) of total elapsed wait time before giving up.
 *
 * @private
 */
function runWithRetry(path, args, options, cb, retryOpts) {
  retryOpts = retryOpts || {};
  var maxWaitMs = retryOpts.maxWaitMs !== undefined ? retryOpts.maxWaitMs : 20000;
  var delayMs = retryOpts.delayMs !== undefined ? retryOpts.delayMs : 250;
  var maxDelayMs = retryOpts.maxDelayMs !== undefined ? retryOpts.maxDelayMs : 2000;
  var elapsedMs = retryOpts.elapsedMs !== undefined ? retryOpts.elapsedMs : 0;

  run(path, args, options, function (err, sp) {
    if (err) {
      if ((err.code === 'EBUSY' || err.code === 'ETXTBSY') && elapsedMs < maxWaitMs) {
        setTimeout(function () {
          runWithRetry(path, args, options, cb, {
            maxWaitMs: maxWaitMs,
            delayMs: Math.min(Math.round(delayMs * 1.4), maxDelayMs),
            maxDelayMs: maxDelayMs,
            elapsedMs: elapsedMs + delayMs
          });
        }, delayMs);
        return;
      }
      if (cb) cb(err);
      return;
    }
    if (cb) cb(null, sp);
  });
}

/**
 * @private
 * Recursively copies `from` into `to`, resolving only once every file has
 * actually finished being written to disk (unlike the old `ncp`-based
 * implementation, which could invoke its callback before all copies
 * completed on directories with many files).
 *
 * @param {string} from
 * @param {string} to
 * @param {function} cb - Callback arguments: error
 */
function copyAppDir(from, to, cb) {
  fsp.cp(from, to, { recursive: true, force: true, errorOnExist: false })
    .then(() => cb())
    .catch((err) => cb(err));
}

var pInstall = {
  /**
   * @private
   */
  mac: function (to, cb) {
    copyAppDir(this.getAppPath(), to, cb);
  },
  /**
   * @private
   */
  win: function (to, cb) {
    var self = this;
    var errCounter = 50;
    deleteApp(appDeleted);

    function appDeleted(err) {
      if (err) {
        errCounter--;
        if (errCounter > 0) {
          setTimeout(function () {
            deleteApp(appDeleted);
          }, 100);
        } else {
          return cb(err);
        }
      }
      else {
        copyAppDir(self.getAppPath(), to, appCopied);
      }
    }
    function deleteApp(cb) {
      try {
        deleteSync(to + '/**/*', { force: true });
        cb(null);
      } catch (err) {
        cb(err);
      }
    }
    function appCopied(err) {
      if (err) {
        setTimeout(deleteApp, 100, appDeleted);
        return
      }
      cb();
    }
  },
  /**
   * @private
   */
  linux32: function (to, cb) {
    copyAppDir(this.getAppPath(), to, cb);
  }
};
pInstall.linux64 = pInstall.linux32;

export default Updater;