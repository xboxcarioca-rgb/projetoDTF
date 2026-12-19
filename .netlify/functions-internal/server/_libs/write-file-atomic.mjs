import { r as requireGracefulFs } from "./graceful-fs.mjs";
import { r as requireSlide } from "./slide.mjs";
import { r as requireImurmurhash } from "./imurmurhash.mjs";
import require$$1 from "util";
var writeFileAtomic = { exports: {} };
var hasRequiredWriteFileAtomic;
function requireWriteFileAtomic() {
  if (hasRequiredWriteFileAtomic) return writeFileAtomic.exports;
  hasRequiredWriteFileAtomic = 1;
  writeFileAtomic.exports = writeFile;
  writeFileAtomic.exports.sync = writeFileSync;
  writeFileAtomic.exports._getTmpname = getTmpname;
  var fs = requireGracefulFs();
  var chain = requireSlide().chain;
  var MurmurHash3 = requireImurmurhash();
  var extend = Object.assign || require$$1._extend;
  var invocations = 0;
  function getTmpname(filename) {
    return filename + "." + MurmurHash3(__filename).hash(String(process.pid)).hash(String(++invocations)).result();
  }
  function writeFile(filename, data, options, callback) {
    if (options instanceof Function) {
      callback = options;
      options = null;
    }
    if (!options) options = {};
    fs.realpath(filename, function(_, realname) {
      _writeFile(realname || filename, data, options, callback);
    });
  }
  function _writeFile(filename, data, options, callback) {
    var tmpfile = getTmpname(filename);
    if (options.mode && options.chown) {
      return thenWriteFile();
    } else {
      return fs.stat(filename, function(err, stats) {
        if (err || !stats) return thenWriteFile();
        options = extend({}, options);
        if (!options.mode) {
          options.mode = stats.mode;
        }
        if (!options.chown && process.getuid) {
          options.chown = { uid: stats.uid, gid: stats.gid };
        }
        return thenWriteFile();
      });
    }
    function thenWriteFile() {
      chain([
        [writeFileAsync, tmpfile, data, options.mode, options.encoding || "utf8"],
        options.chown && [fs, fs.chown, tmpfile, options.chown.uid, options.chown.gid],
        options.mode && [fs, fs.chmod, tmpfile, options.mode],
        [fs, fs.rename, tmpfile, filename]
      ], function(err) {
        err ? fs.unlink(tmpfile, function() {
          callback(err);
        }) : callback();
      });
    }
    function writeFileAsync(file, data2, mode, encoding, cb) {
      fs.open(file, "w", options.mode, function(err, fd) {
        if (err) return cb(err);
        if (Buffer.isBuffer(data2)) {
          return fs.write(fd, data2, 0, data2.length, 0, syncAndClose);
        } else if (data2 != null) {
          return fs.write(fd, String(data2), 0, String(encoding), syncAndClose);
        } else {
          return syncAndClose();
        }
        function syncAndClose(err2) {
          if (err2) return cb(err2);
          fs.fsync(fd, function(err3) {
            if (err3) return cb(err3);
            fs.close(fd, cb);
          });
        }
      });
    }
  }
  function writeFileSync(filename, data, options) {
    if (!options) options = {};
    try {
      filename = fs.realpathSync(filename);
    } catch (ex) {
    }
    var tmpfile = getTmpname(filename);
    try {
      if (!options.mode || !options.chown) {
        try {
          var stats = fs.statSync(filename);
          options = extend({}, options);
          if (!options.mode) {
            options.mode = stats.mode;
          }
          if (!options.chown && process.getuid) {
            options.chown = { uid: stats.uid, gid: stats.gid };
          }
        } catch (ex) {
        }
      }
      var fd = fs.openSync(tmpfile, "w", options.mode);
      if (Buffer.isBuffer(data)) {
        fs.writeSync(fd, data, 0, data.length, 0);
      } else if (data != null) {
        fs.writeSync(fd, String(data), 0, String(options.encoding || "utf8"));
      }
      fs.fsyncSync(fd);
      fs.closeSync(fd);
      if (options.chown) fs.chownSync(tmpfile, options.chown.uid, options.chown.gid);
      if (options.mode) fs.chmodSync(tmpfile, options.mode);
      fs.renameSync(tmpfile, filename);
    } catch (err) {
      try {
        fs.unlinkSync(tmpfile);
      } catch (e) {
      }
      throw err;
    }
  }
  return writeFileAtomic.exports;
}
export {
  requireWriteFileAtomic as r
};
