import require$$2$1 from "url";
import require$$0$1 from "buffer";
import { d as commonjsGlobal } from "./react.mjs";
import require$$2 from "events";
import { r as requireSrc } from "./debug.mjs";
import require$$0$2 from "util";
import crypto__default from "crypto";
import { r as requireBufferutil } from "./bufferutil.mjs";
import { r as requireUtf8Validate } from "./utf-8-validate.mjs";
import http___default from "http";
import https___default from "https";
import { r as requireTypedarrayToBuffer } from "./typedarray-to-buffer.mjs";
import { r as requireYaeti } from "./yaeti.mjs";
var utils = {};
var hasRequiredUtils;
function requireUtils() {
  if (hasRequiredUtils) return utils;
  hasRequiredUtils = 1;
  var noop = utils.noop = function() {
  };
  utils.extend = function extend(dest, source) {
    for (var prop in source) {
      dest[prop] = source[prop];
    }
  };
  utils.eventEmitterListenerCount = require$$2.EventEmitter.listenerCount || function(emitter, type) {
    return emitter.listeners(type).length;
  };
  utils.bufferAllocUnsafe = Buffer.allocUnsafe ? Buffer.allocUnsafe : function oldBufferAllocUnsafe(size) {
    return new Buffer(size);
  };
  utils.bufferFromString = Buffer.from ? Buffer.from : function oldBufferFromString(string, encoding) {
    return new Buffer(string, encoding);
  };
  utils.BufferingLogger = function createBufferingLogger(identifier, uniqueID) {
    var logFunction = requireSrc()(identifier);
    if (logFunction.enabled) {
      var logger = new BufferingLogger(identifier, uniqueID, logFunction);
      var debug = logger.log.bind(logger);
      debug.printOutput = logger.printOutput.bind(logger);
      debug.enabled = logFunction.enabled;
      return debug;
    }
    logFunction.printOutput = noop;
    return logFunction;
  };
  function BufferingLogger(identifier, uniqueID, logFunction) {
    this.logFunction = logFunction;
    this.identifier = identifier;
    this.uniqueID = uniqueID;
    this.buffer = [];
  }
  BufferingLogger.prototype.log = function() {
    this.buffer.push([/* @__PURE__ */ new Date(), Array.prototype.slice.call(arguments)]);
    return this;
  };
  BufferingLogger.prototype.clear = function() {
    this.buffer = [];
    return this;
  };
  BufferingLogger.prototype.printOutput = function(logFunction) {
    if (!logFunction) {
      logFunction = this.logFunction;
    }
    var uniqueID = this.uniqueID;
    this.buffer.forEach(function(entry) {
      var date = entry[0].toLocaleString();
      var args = entry[1].slice();
      var formatString = args[0];
      if (formatString !== void 0 && formatString !== null) {
        formatString = "%s - %s - " + formatString.toString();
        args.splice(0, 1, formatString, date, uniqueID);
        logFunction.apply(commonjsGlobal, args);
      }
    });
  };
  return utils;
}
var WebSocketFrame_1;
var hasRequiredWebSocketFrame;
function requireWebSocketFrame() {
  if (hasRequiredWebSocketFrame) return WebSocketFrame_1;
  hasRequiredWebSocketFrame = 1;
  var bufferUtil = requireBufferutil();
  var bufferAllocUnsafe = requireUtils().bufferAllocUnsafe;
  const DECODE_HEADER = 1;
  const WAITING_FOR_16_BIT_LENGTH = 2;
  const WAITING_FOR_64_BIT_LENGTH = 3;
  const WAITING_FOR_MASK_KEY = 4;
  const WAITING_FOR_PAYLOAD = 5;
  const COMPLETE = 6;
  function WebSocketFrame(maskBytes, frameHeader, config) {
    this.maskBytes = maskBytes;
    this.frameHeader = frameHeader;
    this.config = config;
    this.maxReceivedFrameSize = config.maxReceivedFrameSize;
    this.protocolError = false;
    this.frameTooLarge = false;
    this.invalidCloseFrameLength = false;
    this.parseState = DECODE_HEADER;
    this.closeStatus = -1;
  }
  WebSocketFrame.prototype.addData = function(bufferList) {
    if (this.parseState === DECODE_HEADER) {
      if (bufferList.length >= 2) {
        bufferList.joinInto(this.frameHeader, 0, 0, 2);
        bufferList.advance(2);
        var firstByte = this.frameHeader[0];
        var secondByte = this.frameHeader[1];
        this.fin = Boolean(firstByte & 128);
        this.rsv1 = Boolean(firstByte & 64);
        this.rsv2 = Boolean(firstByte & 32);
        this.rsv3 = Boolean(firstByte & 16);
        this.mask = Boolean(secondByte & 128);
        this.opcode = firstByte & 15;
        this.length = secondByte & 127;
        if (this.opcode >= 8) {
          if (this.length > 125) {
            this.protocolError = true;
            this.dropReason = "Illegal control frame longer than 125 bytes.";
            return true;
          }
          if (!this.fin) {
            this.protocolError = true;
            this.dropReason = "Control frames must not be fragmented.";
            return true;
          }
        }
        if (this.length === 126) {
          this.parseState = WAITING_FOR_16_BIT_LENGTH;
        } else if (this.length === 127) {
          this.parseState = WAITING_FOR_64_BIT_LENGTH;
        } else {
          this.parseState = WAITING_FOR_MASK_KEY;
        }
      }
    }
    if (this.parseState === WAITING_FOR_16_BIT_LENGTH) {
      if (bufferList.length >= 2) {
        bufferList.joinInto(this.frameHeader, 2, 0, 2);
        bufferList.advance(2);
        this.length = this.frameHeader.readUInt16BE(2);
        this.parseState = WAITING_FOR_MASK_KEY;
      }
    } else if (this.parseState === WAITING_FOR_64_BIT_LENGTH) {
      if (bufferList.length >= 8) {
        bufferList.joinInto(this.frameHeader, 2, 0, 8);
        bufferList.advance(8);
        var lengthPair = [
          this.frameHeader.readUInt32BE(2),
          this.frameHeader.readUInt32BE(2 + 4)
        ];
        if (lengthPair[0] !== 0) {
          this.protocolError = true;
          this.dropReason = "Unsupported 64-bit length frame received";
          return true;
        }
        this.length = lengthPair[1];
        this.parseState = WAITING_FOR_MASK_KEY;
      }
    }
    if (this.parseState === WAITING_FOR_MASK_KEY) {
      if (this.mask) {
        if (bufferList.length >= 4) {
          bufferList.joinInto(this.maskBytes, 0, 0, 4);
          bufferList.advance(4);
          this.parseState = WAITING_FOR_PAYLOAD;
        }
      } else {
        this.parseState = WAITING_FOR_PAYLOAD;
      }
    }
    if (this.parseState === WAITING_FOR_PAYLOAD) {
      if (this.length > this.maxReceivedFrameSize) {
        this.frameTooLarge = true;
        this.dropReason = "Frame size of " + this.length.toString(10) + " bytes exceeds maximum accepted frame size";
        return true;
      }
      if (this.length === 0) {
        this.binaryPayload = bufferAllocUnsafe(0);
        this.parseState = COMPLETE;
        return true;
      }
      if (bufferList.length >= this.length) {
        this.binaryPayload = bufferList.take(this.length);
        bufferList.advance(this.length);
        if (this.mask) {
          bufferUtil.unmask(this.binaryPayload, this.maskBytes);
        }
        if (this.opcode === 8) {
          if (this.length === 1) {
            this.binaryPayload = bufferAllocUnsafe(0);
            this.invalidCloseFrameLength = true;
          }
          if (this.length >= 2) {
            this.closeStatus = this.binaryPayload.readUInt16BE(0);
            this.binaryPayload = this.binaryPayload.slice(2);
          }
        }
        this.parseState = COMPLETE;
        return true;
      }
    }
    return false;
  };
  WebSocketFrame.prototype.throwAwayPayload = function(bufferList) {
    if (bufferList.length >= this.length) {
      bufferList.advance(this.length);
      this.parseState = COMPLETE;
      return true;
    }
    return false;
  };
  WebSocketFrame.prototype.toBuffer = function(nullMask) {
    var maskKey;
    var headerLength = 2;
    var data;
    var outputPos;
    var firstByte = 0;
    var secondByte = 0;
    if (this.fin) {
      firstByte |= 128;
    }
    if (this.rsv1) {
      firstByte |= 64;
    }
    if (this.rsv2) {
      firstByte |= 32;
    }
    if (this.rsv3) {
      firstByte |= 16;
    }
    if (this.mask) {
      secondByte |= 128;
    }
    firstByte |= this.opcode & 15;
    if (this.opcode === 8) {
      this.length = 2;
      if (this.binaryPayload) {
        this.length += this.binaryPayload.length;
      }
      data = bufferAllocUnsafe(this.length);
      data.writeUInt16BE(this.closeStatus, 0);
      if (this.length > 2) {
        this.binaryPayload.copy(data, 2);
      }
    } else if (this.binaryPayload) {
      data = this.binaryPayload;
      this.length = data.length;
    } else {
      this.length = 0;
    }
    if (this.length <= 125) {
      secondByte |= this.length & 127;
    } else if (this.length > 125 && this.length <= 65535) {
      secondByte |= 126;
      headerLength += 2;
    } else if (this.length > 65535) {
      secondByte |= 127;
      headerLength += 8;
    }
    var output = bufferAllocUnsafe(this.length + headerLength + (this.mask ? 4 : 0));
    output[0] = firstByte;
    output[1] = secondByte;
    outputPos = 2;
    if (this.length > 125 && this.length <= 65535) {
      output.writeUInt16BE(this.length, outputPos);
      outputPos += 2;
    } else if (this.length > 65535) {
      output.writeUInt32BE(0, outputPos);
      output.writeUInt32BE(this.length, outputPos + 4);
      outputPos += 8;
    }
    if (this.mask) {
      maskKey = nullMask ? 0 : Math.random() * 4294967295 >>> 0;
      this.maskBytes.writeUInt32BE(maskKey, 0);
      this.maskBytes.copy(output, outputPos);
      outputPos += 4;
      if (data) {
        bufferUtil.mask(data, this.maskBytes, output, outputPos, this.length);
      }
    } else if (data) {
      data.copy(output, outputPos);
    }
    return output;
  };
  WebSocketFrame.prototype.toString = function() {
    return "Opcode: " + this.opcode + ", fin: " + this.fin + ", length: " + this.length + ", hasPayload: " + Boolean(this.binaryPayload) + ", masked: " + this.mask;
  };
  WebSocketFrame_1 = WebSocketFrame;
  return WebSocketFrame_1;
}
var FastBufferList = { exports: {} };
var hasRequiredFastBufferList;
function requireFastBufferList() {
  if (hasRequiredFastBufferList) return FastBufferList.exports;
  hasRequiredFastBufferList = 1;
  var Buffer2 = require$$0$1.Buffer;
  var EventEmitter = require$$2.EventEmitter;
  var bufferAllocUnsafe = requireUtils().bufferAllocUnsafe;
  FastBufferList.exports = BufferList;
  FastBufferList.exports.BufferList = BufferList;
  function BufferList(opts) {
    if (!(this instanceof BufferList)) return new BufferList(opts);
    EventEmitter.call(this);
    var self = this;
    if (typeof opts == "undefined") opts = {};
    self.encoding = opts.encoding;
    var head = { next: null, buffer: null };
    var last = { next: null };
    var length = 0;
    self.__defineGetter__("length", function() {
      return length;
    });
    var offset = 0;
    self.write = function(buf) {
      if (!head.buffer) {
        head.buffer = buf;
        last = head;
      } else {
        last.next = { next: null, buffer: buf };
        last = last.next;
      }
      length += buf.length;
      self.emit("write", buf);
      return true;
    };
    self.end = function(buf) {
      if (Buffer2.isBuffer(buf)) self.write(buf);
    };
    self.push = function() {
      var args = [].concat.apply([], arguments);
      args.forEach(self.write);
      return self;
    };
    self.forEach = function(fn) {
      if (!head.buffer) return bufferAllocUnsafe(0);
      if (head.buffer.length - offset <= 0) return self;
      var firstBuf = head.buffer.slice(offset);
      var b = { buffer: firstBuf, next: head.next };
      while (b && b.buffer) {
        var r = fn(b.buffer);
        if (r) break;
        b = b.next;
      }
      return self;
    };
    self.join = function(start, end) {
      if (!head.buffer) return bufferAllocUnsafe(0);
      if (start == void 0) start = 0;
      if (end == void 0) end = self.length;
      var big = bufferAllocUnsafe(end - start);
      var ix = 0;
      self.forEach(function(buffer) {
        if (start < ix + buffer.length && ix < end) {
          buffer.copy(
            big,
            Math.max(0, ix - start),
            Math.max(0, start - ix),
            Math.min(buffer.length, end - ix)
          );
        }
        ix += buffer.length;
        if (ix > end) return true;
      });
      return big;
    };
    self.joinInto = function(targetBuffer, targetStart, sourceStart, sourceEnd) {
      if (!head.buffer) return new bufferAllocUnsafe(0);
      if (sourceStart == void 0) sourceStart = 0;
      if (sourceEnd == void 0) sourceEnd = self.length;
      var big = targetBuffer;
      if (big.length - targetStart < sourceEnd - sourceStart) {
        throw new Error("Insufficient space available in target Buffer.");
      }
      var ix = 0;
      self.forEach(function(buffer) {
        if (sourceStart < ix + buffer.length && ix < sourceEnd) {
          buffer.copy(
            big,
            Math.max(targetStart, targetStart + ix - sourceStart),
            Math.max(0, sourceStart - ix),
            Math.min(buffer.length, sourceEnd - ix)
          );
        }
        ix += buffer.length;
        if (ix > sourceEnd) return true;
      });
      return big;
    };
    self.advance = function(n) {
      offset += n;
      length -= n;
      while (head.buffer && offset >= head.buffer.length) {
        offset -= head.buffer.length;
        head = head.next ? head.next : { buffer: null, next: null };
      }
      if (head.buffer === null) last = { next: null, buffer: null };
      self.emit("advance", n);
      return self;
    };
    self.take = function(n, encoding) {
      if (n == void 0) n = self.length;
      else if (typeof n !== "number") {
        encoding = n;
        n = self.length;
      }
      if (!encoding) encoding = self.encoding;
      if (encoding) {
        var acc = "";
        self.forEach(function(buffer) {
          if (n <= 0) return true;
          acc += buffer.toString(
            encoding,
            0,
            Math.min(n, buffer.length)
          );
          n -= buffer.length;
        });
        return acc;
      } else {
        return self.join(0, n);
      }
    };
    self.toString = function() {
      return self.take("binary");
    };
  }
  require$$0$2.inherits(BufferList, EventEmitter);
  return FastBufferList.exports;
}
var WebSocketConnection_1;
var hasRequiredWebSocketConnection;
function requireWebSocketConnection() {
  if (hasRequiredWebSocketConnection) return WebSocketConnection_1;
  hasRequiredWebSocketConnection = 1;
  var util = require$$0$2;
  var utils2 = requireUtils();
  var EventEmitter = require$$2.EventEmitter;
  var WebSocketFrame = requireWebSocketFrame();
  var BufferList = requireFastBufferList();
  var isValidUTF8 = requireUtf8Validate();
  var bufferAllocUnsafe = utils2.bufferAllocUnsafe;
  var bufferFromString = utils2.bufferFromString;
  const STATE_OPEN = "open";
  const STATE_PEER_REQUESTED_CLOSE = "peer_requested_close";
  const STATE_ENDING = "ending";
  const STATE_CLOSED = "closed";
  var setImmediateImpl = "setImmediate" in commonjsGlobal ? commonjsGlobal.setImmediate.bind(commonjsGlobal) : process.nextTick.bind(process);
  var idCounter = 0;
  function WebSocketConnection(socket, extensions, protocol, maskOutgoingPackets, config) {
    this._debug = utils2.BufferingLogger("websocket:connection", ++idCounter);
    this._debug("constructor");
    if (this._debug.enabled) {
      instrumentSocketForDebugging(this, socket);
    }
    EventEmitter.call(this);
    this._pingListenerCount = 0;
    this.on("newListener", function(ev) {
      if (ev === "ping") {
        this._pingListenerCount++;
      }
    }).on("removeListener", function(ev) {
      if (ev === "ping") {
        this._pingListenerCount--;
      }
    });
    this.config = config;
    this.socket = socket;
    this.protocol = protocol;
    this.extensions = extensions;
    this.remoteAddress = socket.remoteAddress;
    this.closeReasonCode = -1;
    this.closeDescription = null;
    this.closeEventEmitted = false;
    this.maskOutgoingPackets = maskOutgoingPackets;
    this.maskBytes = bufferAllocUnsafe(4);
    this.frameHeader = bufferAllocUnsafe(10);
    this.bufferList = new BufferList();
    this.currentFrame = new WebSocketFrame(this.maskBytes, this.frameHeader, this.config);
    this.fragmentationSize = 0;
    this.frameQueue = [];
    this.connected = true;
    this.state = STATE_OPEN;
    this.waitingForCloseResponse = false;
    this.receivedEnd = false;
    this.closeTimeout = this.config.closeTimeout;
    this.assembleFragments = this.config.assembleFragments;
    this.maxReceivedMessageSize = this.config.maxReceivedMessageSize;
    this.outputBufferFull = false;
    this.inputPaused = false;
    this.receivedDataHandler = this.processReceivedData.bind(this);
    this._closeTimerHandler = this.handleCloseTimer.bind(this);
    this.socket.setNoDelay(this.config.disableNagleAlgorithm);
    this.socket.setTimeout(0);
    if (this.config.keepalive && !this.config.useNativeKeepalive) {
      if (typeof this.config.keepaliveInterval !== "number") {
        throw new Error("keepaliveInterval must be specified and numeric if keepalive is true.");
      }
      this._keepaliveTimerHandler = this.handleKeepaliveTimer.bind(this);
      this.setKeepaliveTimer();
      if (this.config.dropConnectionOnKeepaliveTimeout) {
        if (typeof this.config.keepaliveGracePeriod !== "number") {
          throw new Error("keepaliveGracePeriod  must be specified and numeric if dropConnectionOnKeepaliveTimeout is true.");
        }
        this._gracePeriodTimerHandler = this.handleGracePeriodTimer.bind(this);
      }
    } else if (this.config.keepalive && this.config.useNativeKeepalive) {
      if (!("setKeepAlive" in this.socket)) {
        throw new Error("Unable to use native keepalive: unsupported by this version of Node.");
      }
      this.socket.setKeepAlive(true, this.config.keepaliveInterval);
    }
    this.socket.removeAllListeners("error");
  }
  WebSocketConnection.CLOSE_REASON_NORMAL = 1e3;
  WebSocketConnection.CLOSE_REASON_GOING_AWAY = 1001;
  WebSocketConnection.CLOSE_REASON_PROTOCOL_ERROR = 1002;
  WebSocketConnection.CLOSE_REASON_UNPROCESSABLE_INPUT = 1003;
  WebSocketConnection.CLOSE_REASON_RESERVED = 1004;
  WebSocketConnection.CLOSE_REASON_NOT_PROVIDED = 1005;
  WebSocketConnection.CLOSE_REASON_ABNORMAL = 1006;
  WebSocketConnection.CLOSE_REASON_INVALID_DATA = 1007;
  WebSocketConnection.CLOSE_REASON_POLICY_VIOLATION = 1008;
  WebSocketConnection.CLOSE_REASON_MESSAGE_TOO_BIG = 1009;
  WebSocketConnection.CLOSE_REASON_EXTENSION_REQUIRED = 1010;
  WebSocketConnection.CLOSE_REASON_INTERNAL_SERVER_ERROR = 1011;
  WebSocketConnection.CLOSE_REASON_TLS_HANDSHAKE_FAILED = 1015;
  WebSocketConnection.CLOSE_DESCRIPTIONS = {
    1e3: "Normal connection closure",
    1001: "Remote peer is going away",
    1002: "Protocol error",
    1003: "Unprocessable input",
    1004: "Reserved",
    1005: "Reason not provided",
    1006: "Abnormal closure, no further detail available",
    1007: "Invalid data received",
    1008: "Policy violation",
    1009: "Message too big",
    1010: "Extension requested by client is required",
    1011: "Internal Server Error",
    1015: "TLS Handshake Failed"
  };
  function validateCloseReason(code) {
    if (code < 1e3) {
      return false;
    }
    if (code >= 1e3 && code <= 2999) {
      return [1e3, 1001, 1002, 1003, 1007, 1008, 1009, 1010, 1011, 1012, 1013, 1014, 1015].indexOf(code) !== -1;
    }
    if (code >= 3e3 && code <= 3999) {
      return true;
    }
    if (code >= 4e3 && code <= 4999) {
      return true;
    }
    if (code >= 5e3) {
      return false;
    }
  }
  util.inherits(WebSocketConnection, EventEmitter);
  WebSocketConnection.prototype._addSocketEventListeners = function() {
    this.socket.on("error", this.handleSocketError.bind(this));
    this.socket.on("end", this.handleSocketEnd.bind(this));
    this.socket.on("close", this.handleSocketClose.bind(this));
    this.socket.on("drain", this.handleSocketDrain.bind(this));
    this.socket.on("pause", this.handleSocketPause.bind(this));
    this.socket.on("resume", this.handleSocketResume.bind(this));
    this.socket.on("data", this.handleSocketData.bind(this));
  };
  WebSocketConnection.prototype.setKeepaliveTimer = function() {
    this._debug("setKeepaliveTimer");
    if (!this.config.keepalive || this.config.useNativeKeepalive) {
      return;
    }
    this.clearKeepaliveTimer();
    this.clearGracePeriodTimer();
    this._keepaliveTimeoutID = setTimeout(this._keepaliveTimerHandler, this.config.keepaliveInterval);
  };
  WebSocketConnection.prototype.clearKeepaliveTimer = function() {
    if (this._keepaliveTimeoutID) {
      clearTimeout(this._keepaliveTimeoutID);
    }
  };
  WebSocketConnection.prototype.handleKeepaliveTimer = function() {
    this._debug("handleKeepaliveTimer");
    this._keepaliveTimeoutID = null;
    this.ping();
    if (this.config.dropConnectionOnKeepaliveTimeout) {
      this.setGracePeriodTimer();
    } else {
      this.setKeepaliveTimer();
    }
  };
  WebSocketConnection.prototype.setGracePeriodTimer = function() {
    this._debug("setGracePeriodTimer");
    this.clearGracePeriodTimer();
    this._gracePeriodTimeoutID = setTimeout(this._gracePeriodTimerHandler, this.config.keepaliveGracePeriod);
  };
  WebSocketConnection.prototype.clearGracePeriodTimer = function() {
    if (this._gracePeriodTimeoutID) {
      clearTimeout(this._gracePeriodTimeoutID);
    }
  };
  WebSocketConnection.prototype.handleGracePeriodTimer = function() {
    this._debug("handleGracePeriodTimer");
    this._gracePeriodTimeoutID = null;
    this.drop(WebSocketConnection.CLOSE_REASON_ABNORMAL, "Peer not responding.", true);
  };
  WebSocketConnection.prototype.handleSocketData = function(data) {
    this._debug("handleSocketData");
    this.setKeepaliveTimer();
    this.bufferList.write(data);
    this.processReceivedData();
  };
  WebSocketConnection.prototype.processReceivedData = function() {
    this._debug("processReceivedData");
    if (!this.connected) {
      return;
    }
    if (this.inputPaused) {
      return;
    }
    var frame = this.currentFrame;
    if (!frame.addData(this.bufferList)) {
      this._debug("-- insufficient data for frame");
      return;
    }
    var self = this;
    if (frame.protocolError) {
      this._debug("-- protocol error");
      process.nextTick(function() {
        self.drop(WebSocketConnection.CLOSE_REASON_PROTOCOL_ERROR, frame.dropReason);
      });
      return;
    } else if (frame.frameTooLarge) {
      this._debug("-- frame too large");
      process.nextTick(function() {
        self.drop(WebSocketConnection.CLOSE_REASON_MESSAGE_TOO_BIG, frame.dropReason);
      });
      return;
    }
    if (frame.rsv1 || frame.rsv2 || frame.rsv3) {
      this._debug("-- illegal rsv flag");
      process.nextTick(function() {
        self.drop(
          WebSocketConnection.CLOSE_REASON_PROTOCOL_ERROR,
          "Unsupported usage of rsv bits without negotiated extension."
        );
      });
      return;
    }
    if (!this.assembleFragments) {
      this._debug("-- emitting frame");
      process.nextTick(function() {
        self.emit("frame", frame);
      });
    }
    process.nextTick(function() {
      self.processFrame(frame);
    });
    this.currentFrame = new WebSocketFrame(this.maskBytes, this.frameHeader, this.config);
    if (this.bufferList.length > 0) {
      setImmediateImpl(this.receivedDataHandler);
    }
  };
  WebSocketConnection.prototype.handleSocketError = function(error) {
    this._debug("handleSocketError: %j", error);
    if (this.state === STATE_CLOSED) {
      this._debug("  --- Socket 'error' after 'close'");
      return;
    }
    this.closeReasonCode = WebSocketConnection.CLOSE_REASON_ABNORMAL;
    this.closeDescription = "Socket Error: " + error.syscall + " " + error.code;
    this.connected = false;
    this.state = STATE_CLOSED;
    this.fragmentationSize = 0;
    if (utils2.eventEmitterListenerCount(this, "error") > 0) {
      this.emit("error", error);
    }
    this.socket.destroy();
    this._debug.printOutput();
  };
  WebSocketConnection.prototype.handleSocketEnd = function() {
    this._debug("handleSocketEnd: received socket end.  state = %s", this.state);
    this.receivedEnd = true;
    if (this.state === STATE_CLOSED) {
      this._debug("  --- Socket 'end' after 'close'");
      return;
    }
    if (this.state !== STATE_PEER_REQUESTED_CLOSE && this.state !== STATE_ENDING) {
      this._debug("  --- UNEXPECTED socket end.");
      this.socket.end();
    }
  };
  WebSocketConnection.prototype.handleSocketClose = function(hadError) {
    this._debug("handleSocketClose: received socket close");
    this.socketHadError = hadError;
    this.connected = false;
    this.state = STATE_CLOSED;
    if (this.closeReasonCode === -1) {
      this.closeReasonCode = WebSocketConnection.CLOSE_REASON_ABNORMAL;
      this.closeDescription = "Connection dropped by remote peer.";
    }
    this.clearCloseTimer();
    this.clearKeepaliveTimer();
    this.clearGracePeriodTimer();
    if (!this.closeEventEmitted) {
      this.closeEventEmitted = true;
      this._debug("-- Emitting WebSocketConnection close event");
      this.emit("close", this.closeReasonCode, this.closeDescription);
    }
  };
  WebSocketConnection.prototype.handleSocketDrain = function() {
    this._debug("handleSocketDrain: socket drain event");
    this.outputBufferFull = false;
    this.emit("drain");
  };
  WebSocketConnection.prototype.handleSocketPause = function() {
    this._debug("handleSocketPause: socket pause event");
    this.inputPaused = true;
    this.emit("pause");
  };
  WebSocketConnection.prototype.handleSocketResume = function() {
    this._debug("handleSocketResume: socket resume event");
    this.inputPaused = false;
    this.emit("resume");
    this.processReceivedData();
  };
  WebSocketConnection.prototype.pause = function() {
    this._debug("pause: pause requested");
    this.socket.pause();
  };
  WebSocketConnection.prototype.resume = function() {
    this._debug("resume: resume requested");
    this.socket.resume();
  };
  WebSocketConnection.prototype.close = function(reasonCode, description) {
    if (this.connected) {
      this._debug("close: Initating clean WebSocket close sequence.");
      if ("number" !== typeof reasonCode) {
        reasonCode = WebSocketConnection.CLOSE_REASON_NORMAL;
      }
      if (!validateCloseReason(reasonCode)) {
        throw new Error("Close code " + reasonCode + " is not valid.");
      }
      if ("string" !== typeof description) {
        description = WebSocketConnection.CLOSE_DESCRIPTIONS[reasonCode];
      }
      this.closeReasonCode = reasonCode;
      this.closeDescription = description;
      this.setCloseTimer();
      this.sendCloseFrame(this.closeReasonCode, this.closeDescription);
      this.state = STATE_ENDING;
      this.connected = false;
    }
  };
  WebSocketConnection.prototype.drop = function(reasonCode, description, skipCloseFrame) {
    this._debug("drop");
    if (typeof reasonCode !== "number") {
      reasonCode = WebSocketConnection.CLOSE_REASON_PROTOCOL_ERROR;
    }
    if (typeof description !== "string") {
      description = WebSocketConnection.CLOSE_DESCRIPTIONS[reasonCode];
    }
    this._debug(
      "Forcefully dropping connection. skipCloseFrame: %s, code: %d, description: %s",
      skipCloseFrame,
      reasonCode,
      description
    );
    this.closeReasonCode = reasonCode;
    this.closeDescription = description;
    this.frameQueue = [];
    this.fragmentationSize = 0;
    if (!skipCloseFrame) {
      this.sendCloseFrame(reasonCode, description);
    }
    this.connected = false;
    this.state = STATE_CLOSED;
    this.clearCloseTimer();
    this.clearKeepaliveTimer();
    this.clearGracePeriodTimer();
    if (!this.closeEventEmitted) {
      this.closeEventEmitted = true;
      this._debug("Emitting WebSocketConnection close event");
      this.emit("close", this.closeReasonCode, this.closeDescription);
    }
    this._debug("Drop: destroying socket");
    this.socket.destroy();
  };
  WebSocketConnection.prototype.setCloseTimer = function() {
    this._debug("setCloseTimer");
    this.clearCloseTimer();
    this._debug("Setting close timer");
    this.waitingForCloseResponse = true;
    this.closeTimer = setTimeout(this._closeTimerHandler, this.closeTimeout);
  };
  WebSocketConnection.prototype.clearCloseTimer = function() {
    this._debug("clearCloseTimer");
    if (this.closeTimer) {
      this._debug("Clearing close timer");
      clearTimeout(this.closeTimer);
      this.waitingForCloseResponse = false;
      this.closeTimer = null;
    }
  };
  WebSocketConnection.prototype.handleCloseTimer = function() {
    this._debug("handleCloseTimer");
    this.closeTimer = null;
    if (this.waitingForCloseResponse) {
      this._debug("Close response not received from client.  Forcing socket end.");
      this.waitingForCloseResponse = false;
      this.state = STATE_CLOSED;
      this.socket.end();
    }
  };
  WebSocketConnection.prototype.processFrame = function(frame) {
    this._debug("processFrame");
    this._debug(" -- frame: %s", frame);
    if (this.frameQueue.length !== 0 && (frame.opcode > 0 && frame.opcode < 8)) {
      this.drop(
        WebSocketConnection.CLOSE_REASON_PROTOCOL_ERROR,
        "Illegal frame opcode 0x" + frame.opcode.toString(16) + " received in middle of fragmented message."
      );
      return;
    }
    switch (frame.opcode) {
      case 2:
        this._debug("-- Binary Frame");
        if (this.assembleFragments) {
          if (frame.fin) {
            this._debug("---- Emitting 'message' event");
            this.emit("message", {
              type: "binary",
              binaryData: frame.binaryPayload
            });
          } else {
            this.frameQueue.push(frame);
            this.fragmentationSize = frame.length;
          }
        }
        break;
      case 1:
        this._debug("-- Text Frame");
        if (this.assembleFragments) {
          if (frame.fin) {
            if (!isValidUTF8(frame.binaryPayload)) {
              this.drop(
                WebSocketConnection.CLOSE_REASON_INVALID_DATA,
                "Invalid UTF-8 Data Received"
              );
              return;
            }
            this._debug("---- Emitting 'message' event");
            this.emit("message", {
              type: "utf8",
              utf8Data: frame.binaryPayload.toString("utf8")
            });
          } else {
            this.frameQueue.push(frame);
            this.fragmentationSize = frame.length;
          }
        }
        break;
      case 0:
        this._debug("-- Continuation Frame");
        if (this.assembleFragments) {
          if (this.frameQueue.length === 0) {
            this.drop(
              WebSocketConnection.CLOSE_REASON_PROTOCOL_ERROR,
              "Unexpected Continuation Frame"
            );
            return;
          }
          this.fragmentationSize += frame.length;
          if (this.fragmentationSize > this.maxReceivedMessageSize) {
            this.drop(
              WebSocketConnection.CLOSE_REASON_MESSAGE_TOO_BIG,
              "Maximum message size exceeded."
            );
            return;
          }
          this.frameQueue.push(frame);
          if (frame.fin) {
            var bytesCopied = 0;
            var binaryPayload = bufferAllocUnsafe(this.fragmentationSize);
            var opcode = this.frameQueue[0].opcode;
            this.frameQueue.forEach(function(currentFrame) {
              currentFrame.binaryPayload.copy(binaryPayload, bytesCopied);
              bytesCopied += currentFrame.binaryPayload.length;
            });
            this.frameQueue = [];
            this.fragmentationSize = 0;
            switch (opcode) {
              case 2:
                this.emit("message", {
                  type: "binary",
                  binaryData: binaryPayload
                });
                break;
              case 1:
                if (!isValidUTF8(binaryPayload)) {
                  this.drop(
                    WebSocketConnection.CLOSE_REASON_INVALID_DATA,
                    "Invalid UTF-8 Data Received"
                  );
                  return;
                }
                this.emit("message", {
                  type: "utf8",
                  utf8Data: binaryPayload.toString("utf8")
                });
                break;
              default:
                this.drop(
                  WebSocketConnection.CLOSE_REASON_PROTOCOL_ERROR,
                  "Unexpected first opcode in fragmentation sequence: 0x" + opcode.toString(16)
                );
                return;
            }
          }
        }
        break;
      case 9:
        this._debug("-- Ping Frame");
        if (this._pingListenerCount > 0) {
          var cancelled = false;
          var cancel = function() {
            cancelled = true;
          };
          this.emit("ping", cancel, frame.binaryPayload);
          if (!cancelled) {
            this.pong(frame.binaryPayload);
          }
        } else {
          this.pong(frame.binaryPayload);
        }
        break;
      case 10:
        this._debug("-- Pong Frame");
        this.emit("pong", frame.binaryPayload);
        break;
      case 8:
        this._debug("-- Close Frame");
        if (this.waitingForCloseResponse) {
          this._debug("---- Got close response from peer.  Completing closing handshake.");
          this.clearCloseTimer();
          this.waitingForCloseResponse = false;
          this.state = STATE_CLOSED;
          this.socket.end();
          return;
        }
        this._debug("---- Closing handshake initiated by peer.");
        this.state = STATE_PEER_REQUESTED_CLOSE;
        var respondCloseReasonCode;
        if (frame.invalidCloseFrameLength) {
          this.closeReasonCode = 1005;
          respondCloseReasonCode = WebSocketConnection.CLOSE_REASON_PROTOCOL_ERROR;
        } else if (frame.closeStatus === -1 || validateCloseReason(frame.closeStatus)) {
          this.closeReasonCode = frame.closeStatus;
          respondCloseReasonCode = WebSocketConnection.CLOSE_REASON_NORMAL;
        } else {
          this.closeReasonCode = frame.closeStatus;
          respondCloseReasonCode = WebSocketConnection.CLOSE_REASON_PROTOCOL_ERROR;
        }
        if (frame.binaryPayload.length > 1) {
          if (!isValidUTF8(frame.binaryPayload)) {
            this.drop(
              WebSocketConnection.CLOSE_REASON_INVALID_DATA,
              "Invalid UTF-8 Data Received"
            );
            return;
          }
          this.closeDescription = frame.binaryPayload.toString("utf8");
        } else {
          this.closeDescription = WebSocketConnection.CLOSE_DESCRIPTIONS[this.closeReasonCode];
        }
        this._debug(
          "------ Remote peer %s - code: %d - %s - close frame payload length: %d",
          this.remoteAddress,
          this.closeReasonCode,
          this.closeDescription,
          frame.length
        );
        this._debug("------ responding to remote peer's close request.");
        this.sendCloseFrame(respondCloseReasonCode, null);
        this.connected = false;
        break;
      default:
        this._debug("-- Unrecognized Opcode %d", frame.opcode);
        this.drop(
          WebSocketConnection.CLOSE_REASON_PROTOCOL_ERROR,
          "Unrecognized Opcode: 0x" + frame.opcode.toString(16)
        );
        break;
    }
  };
  WebSocketConnection.prototype.send = function(data, cb) {
    this._debug("send");
    if (Buffer.isBuffer(data)) {
      this.sendBytes(data, cb);
    } else if (typeof data["toString"] === "function") {
      this.sendUTF(data, cb);
    } else {
      throw new Error("Data provided must either be a Node Buffer or implement toString()");
    }
  };
  WebSocketConnection.prototype.sendUTF = function(data, cb) {
    data = bufferFromString(data.toString(), "utf8");
    this._debug("sendUTF: %d bytes", data.length);
    var frame = new WebSocketFrame(this.maskBytes, this.frameHeader, this.config);
    frame.opcode = 1;
    frame.binaryPayload = data;
    this.fragmentAndSend(frame, cb);
  };
  WebSocketConnection.prototype.sendBytes = function(data, cb) {
    this._debug("sendBytes");
    if (!Buffer.isBuffer(data)) {
      throw new Error("You must pass a Node Buffer object to WebSocketConnection.prototype.sendBytes()");
    }
    var frame = new WebSocketFrame(this.maskBytes, this.frameHeader, this.config);
    frame.opcode = 2;
    frame.binaryPayload = data;
    this.fragmentAndSend(frame, cb);
  };
  WebSocketConnection.prototype.ping = function(data) {
    this._debug("ping");
    var frame = new WebSocketFrame(this.maskBytes, this.frameHeader, this.config);
    frame.opcode = 9;
    frame.fin = true;
    if (data) {
      if (!Buffer.isBuffer(data)) {
        data = bufferFromString(data.toString(), "utf8");
      }
      if (data.length > 125) {
        this._debug("WebSocket: Data for ping is longer than 125 bytes.  Truncating.");
        data = data.slice(0, 124);
      }
      frame.binaryPayload = data;
    }
    this.sendFrame(frame);
  };
  WebSocketConnection.prototype.pong = function(binaryPayload) {
    this._debug("pong");
    var frame = new WebSocketFrame(this.maskBytes, this.frameHeader, this.config);
    frame.opcode = 10;
    if (Buffer.isBuffer(binaryPayload) && binaryPayload.length > 125) {
      this._debug("WebSocket: Data for pong is longer than 125 bytes.  Truncating.");
      binaryPayload = binaryPayload.slice(0, 124);
    }
    frame.binaryPayload = binaryPayload;
    frame.fin = true;
    this.sendFrame(frame);
  };
  WebSocketConnection.prototype.fragmentAndSend = function(frame, cb) {
    this._debug("fragmentAndSend");
    if (frame.opcode > 7) {
      throw new Error("You cannot fragment control frames.");
    }
    var threshold = this.config.fragmentationThreshold;
    var length = frame.binaryPayload.length;
    if (!this.config.fragmentOutgoingMessages || frame.binaryPayload && length <= threshold) {
      frame.fin = true;
      this.sendFrame(frame, cb);
      return;
    }
    var numFragments = Math.ceil(length / threshold);
    var sentFragments = 0;
    var sentCallback = function fragmentSentCallback(err) {
      if (err) {
        if (typeof cb === "function") {
          cb(err);
          cb = null;
        }
        return;
      }
      ++sentFragments;
      if (sentFragments === numFragments && typeof cb === "function") {
        cb();
      }
    };
    for (var i = 1; i <= numFragments; i++) {
      var currentFrame = new WebSocketFrame(this.maskBytes, this.frameHeader, this.config);
      currentFrame.opcode = i === 1 ? frame.opcode : 0;
      currentFrame.fin = i === numFragments;
      var currentLength = i === numFragments ? length - threshold * (i - 1) : threshold;
      var sliceStart = threshold * (i - 1);
      currentFrame.binaryPayload = frame.binaryPayload.slice(sliceStart, sliceStart + currentLength);
      this.sendFrame(currentFrame, sentCallback);
    }
  };
  WebSocketConnection.prototype.sendCloseFrame = function(reasonCode, description, cb) {
    if (typeof reasonCode !== "number") {
      reasonCode = WebSocketConnection.CLOSE_REASON_NORMAL;
    }
    this._debug("sendCloseFrame state: %s, reasonCode: %d, description: %s", this.state, reasonCode, description);
    if (this.state !== STATE_OPEN && this.state !== STATE_PEER_REQUESTED_CLOSE) {
      return;
    }
    var frame = new WebSocketFrame(this.maskBytes, this.frameHeader, this.config);
    frame.fin = true;
    frame.opcode = 8;
    frame.closeStatus = reasonCode;
    if (typeof description === "string") {
      frame.binaryPayload = bufferFromString(description, "utf8");
    }
    this.sendFrame(frame, cb);
    this.socket.end();
  };
  WebSocketConnection.prototype.sendFrame = function(frame, cb) {
    this._debug("sendFrame");
    frame.mask = this.maskOutgoingPackets;
    var flushed = this.socket.write(frame.toBuffer(), cb);
    this.outputBufferFull = !flushed;
    return flushed;
  };
  WebSocketConnection_1 = WebSocketConnection;
  function instrumentSocketForDebugging(connection, socket) {
    if (!connection._debug.enabled) {
      return;
    }
    var originalSocketEmit = socket.emit;
    socket.emit = function(event) {
      connection._debug("||| Socket Event  '%s'", event);
      originalSocketEmit.apply(this, arguments);
    };
    for (var key in socket) {
      if ("function" !== typeof socket[key]) {
        continue;
      }
      if (["emit"].indexOf(key) !== -1) {
        continue;
      }
      (function(key2) {
        var original = socket[key2];
        if (key2 === "on") {
          socket[key2] = function proxyMethod__EventEmitter__On() {
            connection._debug("||| Socket method called:  %s (%s)", key2, arguments[0]);
            return original.apply(this, arguments);
          };
          return;
        }
        socket[key2] = function proxyMethod() {
          connection._debug("||| Socket method called:  %s", key2);
          return original.apply(this, arguments);
        };
      })(key);
    }
  }
  return WebSocketConnection_1;
}
var WebSocketRequest_1;
var hasRequiredWebSocketRequest;
function requireWebSocketRequest() {
  if (hasRequiredWebSocketRequest) return WebSocketRequest_1;
  hasRequiredWebSocketRequest = 1;
  var crypto = crypto__default;
  var util = require$$0$2;
  var url = require$$2$1;
  var EventEmitter = require$$2.EventEmitter;
  var WebSocketConnection = requireWebSocketConnection();
  var headerValueSplitRegExp = /,\s*/;
  var headerParamSplitRegExp = /;\s*/;
  var headerSanitizeRegExp = /[\r\n]/g;
  var xForwardedForSeparatorRegExp = /,\s*/;
  var separators = [
    "(",
    ")",
    "<",
    ">",
    "@",
    ",",
    ";",
    ":",
    "\\",
    '"',
    "/",
    "[",
    "]",
    "?",
    "=",
    "{",
    "}",
    " ",
    String.fromCharCode(9)
  ];
  var cookieNameValidateRegEx = /([\x00-\x20\x22\x28\x29\x2c\x2f\x3a-\x3f\x40\x5b-\x5e\x7b\x7d\x7f])/;
  var cookieValueValidateRegEx = /[^\x21\x23-\x2b\x2d-\x3a\x3c-\x5b\x5d-\x7e]/;
  var cookieValueDQuoteValidateRegEx = /^"[^"]*"$/;
  var controlCharsAndSemicolonRegEx = /[\x00-\x20\x3b]/g;
  var cookieSeparatorRegEx = /[;,] */;
  var httpStatusDescriptions = {
    100: "Continue",
    101: "Switching Protocols",
    200: "OK",
    201: "Created",
    203: "Non-Authoritative Information",
    204: "No Content",
    205: "Reset Content",
    206: "Partial Content",
    300: "Multiple Choices",
    301: "Moved Permanently",
    302: "Found",
    303: "See Other",
    304: "Not Modified",
    305: "Use Proxy",
    307: "Temporary Redirect",
    400: "Bad Request",
    401: "Unauthorized",
    402: "Payment Required",
    403: "Forbidden",
    404: "Not Found",
    406: "Not Acceptable",
    407: "Proxy Authorization Required",
    408: "Request Timeout",
    409: "Conflict",
    410: "Gone",
    411: "Length Required",
    412: "Precondition Failed",
    413: "Request Entity Too Long",
    414: "Request-URI Too Long",
    415: "Unsupported Media Type",
    416: "Requested Range Not Satisfiable",
    417: "Expectation Failed",
    426: "Upgrade Required",
    500: "Internal Server Error",
    501: "Not Implemented",
    502: "Bad Gateway",
    503: "Service Unavailable",
    504: "Gateway Timeout",
    505: "HTTP Version Not Supported"
  };
  function WebSocketRequest(socket, httpRequest, serverConfig) {
    EventEmitter.call(this);
    this.socket = socket;
    this.httpRequest = httpRequest;
    this.resource = httpRequest.url;
    this.remoteAddress = socket.remoteAddress;
    this.remoteAddresses = [this.remoteAddress];
    this.serverConfig = serverConfig;
    this._socketIsClosing = false;
    this._socketCloseHandler = this._handleSocketCloseBeforeAccept.bind(this);
    this.socket.on("end", this._socketCloseHandler);
    this.socket.on("close", this._socketCloseHandler);
    this._resolved = false;
  }
  util.inherits(WebSocketRequest, EventEmitter);
  WebSocketRequest.prototype.readHandshake = function() {
    var self = this;
    var request = this.httpRequest;
    this.resourceURL = url.parse(this.resource, true);
    this.host = request.headers["host"];
    if (!this.host) {
      throw new Error("Client must provide a Host header.");
    }
    this.key = request.headers["sec-websocket-key"];
    if (!this.key) {
      throw new Error("Client must provide a value for Sec-WebSocket-Key.");
    }
    this.webSocketVersion = parseInt(request.headers["sec-websocket-version"], 10);
    if (!this.webSocketVersion || isNaN(this.webSocketVersion)) {
      throw new Error("Client must provide a value for Sec-WebSocket-Version.");
    }
    switch (this.webSocketVersion) {
      case 8:
      case 13:
        break;
      default:
        var e = new Error("Unsupported websocket client version: " + this.webSocketVersion + "Only versions 8 and 13 are supported.");
        e.httpCode = 426;
        e.headers = {
          "Sec-WebSocket-Version": "13"
        };
        throw e;
    }
    if (this.webSocketVersion === 13) {
      this.origin = request.headers["origin"];
    } else if (this.webSocketVersion === 8) {
      this.origin = request.headers["sec-websocket-origin"];
    }
    var protocolString = request.headers["sec-websocket-protocol"];
    this.protocolFullCaseMap = {};
    this.requestedProtocols = [];
    if (protocolString) {
      var requestedProtocolsFullCase = protocolString.split(headerValueSplitRegExp);
      requestedProtocolsFullCase.forEach(function(protocol) {
        var lcProtocol = protocol.toLocaleLowerCase();
        self.requestedProtocols.push(lcProtocol);
        self.protocolFullCaseMap[lcProtocol] = protocol;
      });
    }
    if (!this.serverConfig.ignoreXForwardedFor && request.headers["x-forwarded-for"]) {
      var immediatePeerIP = this.remoteAddress;
      this.remoteAddresses = request.headers["x-forwarded-for"].split(xForwardedForSeparatorRegExp);
      this.remoteAddresses.push(immediatePeerIP);
      this.remoteAddress = this.remoteAddresses[0];
    }
    if (this.serverConfig.parseExtensions) {
      var extensionsString = request.headers["sec-websocket-extensions"];
      this.requestedExtensions = this.parseExtensions(extensionsString);
    } else {
      this.requestedExtensions = [];
    }
    if (this.serverConfig.parseCookies) {
      var cookieString = request.headers["cookie"];
      this.cookies = this.parseCookies(cookieString);
    } else {
      this.cookies = [];
    }
  };
  WebSocketRequest.prototype.parseExtensions = function(extensionsString) {
    if (!extensionsString || extensionsString.length === 0) {
      return [];
    }
    var extensions = extensionsString.toLocaleLowerCase().split(headerValueSplitRegExp);
    extensions.forEach(function(extension, index, array) {
      var params = extension.split(headerParamSplitRegExp);
      var extensionName = params[0];
      var extensionParams = params.slice(1);
      extensionParams.forEach(function(rawParam, index2, array2) {
        var arr = rawParam.split("=");
        var obj2 = {
          name: arr[0],
          value: arr[1]
        };
        array2.splice(index2, 1, obj2);
      });
      var obj = {
        name: extensionName,
        params: extensionParams
      };
      array.splice(index, 1, obj);
    });
    return extensions;
  };
  WebSocketRequest.prototype.parseCookies = function(str) {
    if (!str || typeof str !== "string") {
      return [];
    }
    var cookies = [];
    var pairs = str.split(cookieSeparatorRegEx);
    pairs.forEach(function(pair) {
      var eq_idx = pair.indexOf("=");
      if (eq_idx === -1) {
        cookies.push({
          name: pair,
          value: null
        });
        return;
      }
      var key = pair.substr(0, eq_idx).trim();
      var val = pair.substr(++eq_idx, pair.length).trim();
      if ('"' === val[0]) {
        val = val.slice(1, -1);
      }
      cookies.push({
        name: key,
        value: decodeURIComponent(val)
      });
    });
    return cookies;
  };
  WebSocketRequest.prototype.accept = function(acceptedProtocol, allowedOrigin, cookies) {
    this._verifyResolution();
    var protocolFullCase;
    if (acceptedProtocol) {
      protocolFullCase = this.protocolFullCaseMap[acceptedProtocol.toLocaleLowerCase()];
      if (typeof protocolFullCase === "undefined") {
        protocolFullCase = acceptedProtocol;
      }
    } else {
      protocolFullCase = acceptedProtocol;
    }
    this.protocolFullCaseMap = null;
    var sha1 = crypto.createHash("sha1");
    sha1.update(this.key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11");
    var acceptKey = sha1.digest("base64");
    var response = "HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + acceptKey + "\r\n";
    if (protocolFullCase) {
      for (var i = 0; i < protocolFullCase.length; i++) {
        var charCode = protocolFullCase.charCodeAt(i);
        var character = protocolFullCase.charAt(i);
        if (charCode < 33 || charCode > 126 || separators.indexOf(character) !== -1) {
          this.reject(500);
          throw new Error('Illegal character "' + String.fromCharCode(character) + '" in subprotocol.');
        }
      }
      if (this.requestedProtocols.indexOf(acceptedProtocol) === -1) {
        this.reject(500);
        throw new Error("Specified protocol was not requested by the client.");
      }
      protocolFullCase = protocolFullCase.replace(headerSanitizeRegExp, "");
      response += "Sec-WebSocket-Protocol: " + protocolFullCase + "\r\n";
    }
    this.requestedProtocols = null;
    if (allowedOrigin) {
      allowedOrigin = allowedOrigin.replace(headerSanitizeRegExp, "");
      if (this.webSocketVersion === 13) {
        response += "Origin: " + allowedOrigin + "\r\n";
      } else if (this.webSocketVersion === 8) {
        response += "Sec-WebSocket-Origin: " + allowedOrigin + "\r\n";
      }
    }
    if (cookies) {
      if (!Array.isArray(cookies)) {
        this.reject(500);
        throw new Error('Value supplied for "cookies" argument must be an array.');
      }
      var seenCookies = {};
      cookies.forEach((function(cookie) {
        if (!cookie.name || !cookie.value) {
          this.reject(500);
          throw new Error('Each cookie to set must at least provide a "name" and "value"');
        }
        cookie.name = cookie.name.replace(controlCharsAndSemicolonRegEx, "");
        cookie.value = cookie.value.replace(controlCharsAndSemicolonRegEx, "");
        if (seenCookies[cookie.name]) {
          this.reject(500);
          throw new Error("You may not specify the same cookie name twice.");
        }
        seenCookies[cookie.name] = true;
        var invalidChar = cookie.name.match(cookieNameValidateRegEx);
        if (invalidChar) {
          this.reject(500);
          throw new Error("Illegal character " + invalidChar[0] + " in cookie name");
        }
        if (cookie.value.match(cookieValueDQuoteValidateRegEx)) {
          invalidChar = cookie.value.slice(1, -1).match(cookieValueValidateRegEx);
        } else {
          invalidChar = cookie.value.match(cookieValueValidateRegEx);
        }
        if (invalidChar) {
          this.reject(500);
          throw new Error("Illegal character " + invalidChar[0] + " in cookie value");
        }
        var cookieParts = [cookie.name + "=" + cookie.value];
        if (cookie.path) {
          invalidChar = cookie.path.match(controlCharsAndSemicolonRegEx);
          if (invalidChar) {
            this.reject(500);
            throw new Error("Illegal character " + invalidChar[0] + " in cookie path");
          }
          cookieParts.push("Path=" + cookie.path);
        }
        if (cookie.domain) {
          if (typeof cookie.domain !== "string") {
            this.reject(500);
            throw new Error("Domain must be specified and must be a string.");
          }
          invalidChar = cookie.domain.match(controlCharsAndSemicolonRegEx);
          if (invalidChar) {
            this.reject(500);
            throw new Error("Illegal character " + invalidChar[0] + " in cookie domain");
          }
          cookieParts.push("Domain=" + cookie.domain.toLowerCase());
        }
        if (cookie.expires) {
          if (!(cookie.expires instanceof Date)) {
            this.reject(500);
            throw new Error('Value supplied for cookie "expires" must be a vaild date object');
          }
          cookieParts.push("Expires=" + cookie.expires.toGMTString());
        }
        if (cookie.maxage) {
          var maxage = cookie.maxage;
          if (typeof maxage === "string") {
            maxage = parseInt(maxage, 10);
          }
          if (isNaN(maxage) || maxage <= 0) {
            this.reject(500);
            throw new Error('Value supplied for cookie "maxage" must be a non-zero number');
          }
          maxage = Math.round(maxage);
          cookieParts.push("Max-Age=" + maxage.toString(10));
        }
        if (cookie.secure) {
          if (typeof cookie.secure !== "boolean") {
            this.reject(500);
            throw new Error('Value supplied for cookie "secure" must be of type boolean');
          }
          cookieParts.push("Secure");
        }
        if (cookie.httponly) {
          if (typeof cookie.httponly !== "boolean") {
            this.reject(500);
            throw new Error('Value supplied for cookie "httponly" must be of type boolean');
          }
          cookieParts.push("HttpOnly");
        }
        response += "Set-Cookie: " + cookieParts.join(";") + "\r\n";
      }).bind(this));
    }
    this._resolved = true;
    this.emit("requestResolved", this);
    response += "\r\n";
    var connection = new WebSocketConnection(this.socket, [], acceptedProtocol, false, this.serverConfig);
    connection.webSocketVersion = this.webSocketVersion;
    connection.remoteAddress = this.remoteAddress;
    connection.remoteAddresses = this.remoteAddresses;
    var self = this;
    if (this._socketIsClosing) {
      cleanupFailedConnection(connection);
    } else {
      this.socket.write(response, "ascii", function(error) {
        if (error) {
          cleanupFailedConnection(connection);
          return;
        }
        self._removeSocketCloseListeners();
        connection._addSocketEventListeners();
      });
    }
    this.emit("requestAccepted", connection);
    return connection;
  };
  WebSocketRequest.prototype.reject = function(status, reason, extraHeaders) {
    this._verifyResolution();
    this._resolved = true;
    this.emit("requestResolved", this);
    if (typeof status !== "number") {
      status = 403;
    }
    var response = "HTTP/1.1 " + status + " " + httpStatusDescriptions[status] + "\r\nConnection: close\r\n";
    if (reason) {
      reason = reason.replace(headerSanitizeRegExp, "");
      response += "X-WebSocket-Reject-Reason: " + reason + "\r\n";
    }
    if (extraHeaders) {
      for (var key in extraHeaders) {
        var sanitizedValue = extraHeaders[key].toString().replace(headerSanitizeRegExp, "");
        var sanitizedKey = key.replace(headerSanitizeRegExp, "");
        response += sanitizedKey + ": " + sanitizedValue + "\r\n";
      }
    }
    response += "\r\n";
    this.socket.end(response, "ascii");
    this.emit("requestRejected", this);
  };
  WebSocketRequest.prototype._handleSocketCloseBeforeAccept = function() {
    this._socketIsClosing = true;
    this._removeSocketCloseListeners();
  };
  WebSocketRequest.prototype._removeSocketCloseListeners = function() {
    this.socket.removeListener("end", this._socketCloseHandler);
    this.socket.removeListener("close", this._socketCloseHandler);
  };
  WebSocketRequest.prototype._verifyResolution = function() {
    if (this._resolved) {
      throw new Error("WebSocketRequest may only be accepted or rejected one time.");
    }
  };
  function cleanupFailedConnection(connection) {
    process.nextTick(function() {
      connection.drop(1006, "TCP connection lost before handshake completed.", true);
    });
  }
  WebSocketRequest_1 = WebSocketRequest;
  return WebSocketRequest_1;
}
var WebSocketServer_1;
var hasRequiredWebSocketServer;
function requireWebSocketServer() {
  if (hasRequiredWebSocketServer) return WebSocketServer_1;
  hasRequiredWebSocketServer = 1;
  var extend = requireUtils().extend;
  var utils2 = requireUtils();
  var util = require$$0$2;
  var debug = requireSrc()("websocket:server");
  var EventEmitter = require$$2.EventEmitter;
  var WebSocketRequest = requireWebSocketRequest();
  var WebSocketServer = function WebSocketServer2(config) {
    EventEmitter.call(this);
    this._handlers = {
      upgrade: this.handleUpgrade.bind(this),
      requestAccepted: this.handleRequestAccepted.bind(this),
      requestResolved: this.handleRequestResolved.bind(this)
    };
    this.connections = [];
    this.pendingRequests = [];
    if (config) {
      this.mount(config);
    }
  };
  util.inherits(WebSocketServer, EventEmitter);
  WebSocketServer.prototype.mount = function(config) {
    this.config = {
      // The http server instance to attach to.  Required.
      httpServer: null,
      // 64KiB max frame size.
      maxReceivedFrameSize: 65536,
      // 1MiB max message size, only applicable if
      // assembleFragments is true
      maxReceivedMessageSize: 1048576,
      // Outgoing messages larger than fragmentationThreshold will be
      // split into multiple fragments.
      fragmentOutgoingMessages: true,
      // Outgoing frames are fragmented if they exceed this threshold.
      // Default is 16KiB
      fragmentationThreshold: 16384,
      // If true, the server will automatically send a ping to all
      // clients every 'keepaliveInterval' milliseconds.  The timer is
      // reset on any received data from the client.
      keepalive: true,
      // The interval to send keepalive pings to connected clients if the
      // connection is idle.  Any received data will reset the counter.
      keepaliveInterval: 2e4,
      // If true, the server will consider any connection that has not
      // received any data within the amount of time specified by
      // 'keepaliveGracePeriod' after a keepalive ping has been sent to
      // be dead, and will drop the connection.
      // Ignored if keepalive is false.
      dropConnectionOnKeepaliveTimeout: true,
      // The amount of time to wait after sending a keepalive ping before
      // closing the connection if the connected peer does not respond.
      // Ignored if keepalive is false.
      keepaliveGracePeriod: 1e4,
      // Whether to use native TCP keep-alive instead of WebSockets ping
      // and pong packets.  Native TCP keep-alive sends smaller packets
      // on the wire and so uses bandwidth more efficiently.  This may
      // be more important when talking to mobile devices.
      // If this value is set to true, then these values will be ignored:
      //   keepaliveGracePeriod
      //   dropConnectionOnKeepaliveTimeout
      useNativeKeepalive: false,
      // If true, fragmented messages will be automatically assembled
      // and the full message will be emitted via a 'message' event.
      // If false, each frame will be emitted via a 'frame' event and
      // the application will be responsible for aggregating multiple
      // fragmented frames.  Single-frame messages will emit a 'message'
      // event in addition to the 'frame' event.
      // Most users will want to leave this set to 'true'
      assembleFragments: true,
      // If this is true, websocket connections will be accepted
      // regardless of the path and protocol specified by the client.
      // The protocol accepted will be the first that was requested
      // by the client.  Clients from any origin will be accepted.
      // This should only be used in the simplest of cases.  You should
      // probably leave this set to 'false' and inspect the request
      // object to make sure it's acceptable before accepting it.
      autoAcceptConnections: false,
      // Whether or not the X-Forwarded-For header should be respected.
      // It's important to set this to 'true' when accepting connections
      // from untrusted clients, as a malicious client could spoof its
      // IP address by simply setting this header.  It's meant to be added
      // by a trusted proxy or other intermediary within your own
      // infrastructure.
      // See:  http://en.wikipedia.org/wiki/X-Forwarded-For
      ignoreXForwardedFor: false,
      // If this is true, 'cookie' headers are parsed and exposed as WebSocketRequest.cookies
      parseCookies: true,
      // If this is true, 'sec-websocket-extensions' headers are parsed and exposed as WebSocketRequest.requestedExtensions
      parseExtensions: true,
      // The Nagle Algorithm makes more efficient use of network resources
      // by introducing a small delay before sending small packets so that
      // multiple messages can be batched together before going onto the
      // wire.  This however comes at the cost of latency, so the default
      // is to disable it.  If you don't need low latency and are streaming
      // lots of small messages, you can change this to 'false'
      disableNagleAlgorithm: true,
      // The number of milliseconds to wait after sending a close frame
      // for an acknowledgement to come back before giving up and just
      // closing the socket.
      closeTimeout: 5e3
    };
    extend(this.config, config);
    if (this.config.httpServer) {
      if (!Array.isArray(this.config.httpServer)) {
        this.config.httpServer = [this.config.httpServer];
      }
      var upgradeHandler = this._handlers.upgrade;
      this.config.httpServer.forEach(function(httpServer) {
        httpServer.on("upgrade", upgradeHandler);
      });
    } else {
      throw new Error("You must specify an httpServer on which to mount the WebSocket server.");
    }
  };
  WebSocketServer.prototype.unmount = function() {
    var upgradeHandler = this._handlers.upgrade;
    this.config.httpServer.forEach(function(httpServer) {
      httpServer.removeListener("upgrade", upgradeHandler);
    });
  };
  WebSocketServer.prototype.closeAllConnections = function() {
    this.connections.forEach(function(connection) {
      connection.close();
    });
    this.pendingRequests.forEach(function(request) {
      process.nextTick(function() {
        request.reject(503);
      });
    });
  };
  WebSocketServer.prototype.broadcast = function(data) {
    if (Buffer.isBuffer(data)) {
      this.broadcastBytes(data);
    } else if (typeof data.toString === "function") {
      this.broadcastUTF(data);
    }
  };
  WebSocketServer.prototype.broadcastUTF = function(utfData) {
    this.connections.forEach(function(connection) {
      connection.sendUTF(utfData);
    });
  };
  WebSocketServer.prototype.broadcastBytes = function(binaryData) {
    this.connections.forEach(function(connection) {
      connection.sendBytes(binaryData);
    });
  };
  WebSocketServer.prototype.shutDown = function() {
    this.unmount();
    this.closeAllConnections();
  };
  WebSocketServer.prototype.handleUpgrade = function(request, socket) {
    var self = this;
    var wsRequest = new WebSocketRequest(socket, request, this.config);
    try {
      wsRequest.readHandshake();
    } catch (e) {
      wsRequest.reject(
        e.httpCode ? e.httpCode : 400,
        e.message,
        e.headers
      );
      debug("Invalid handshake: %s", e.message);
      this.emit("upgradeError", e);
      return;
    }
    this.pendingRequests.push(wsRequest);
    wsRequest.once("requestAccepted", this._handlers.requestAccepted);
    wsRequest.once("requestResolved", this._handlers.requestResolved);
    socket.once("close", function() {
      self._handlers.requestResolved(wsRequest);
    });
    if (!this.config.autoAcceptConnections && utils2.eventEmitterListenerCount(this, "request") > 0) {
      this.emit("request", wsRequest);
    } else if (this.config.autoAcceptConnections) {
      wsRequest.accept(wsRequest.requestedProtocols[0], wsRequest.origin);
    } else {
      wsRequest.reject(404, "No handler is configured to accept the connection.");
    }
  };
  WebSocketServer.prototype.handleRequestAccepted = function(connection) {
    var self = this;
    connection.once("close", function(closeReason, description) {
      self.handleConnectionClose(connection, closeReason, description);
    });
    this.connections.push(connection);
    this.emit("connect", connection);
  };
  WebSocketServer.prototype.handleConnectionClose = function(connection, closeReason, description) {
    var index = this.connections.indexOf(connection);
    if (index !== -1) {
      this.connections.splice(index, 1);
    }
    this.emit("close", connection, closeReason, description);
  };
  WebSocketServer.prototype.handleRequestResolved = function(request) {
    var index = this.pendingRequests.indexOf(request);
    if (index !== -1) {
      this.pendingRequests.splice(index, 1);
    }
  };
  WebSocketServer_1 = WebSocketServer;
  return WebSocketServer_1;
}
var WebSocketClient_1;
var hasRequiredWebSocketClient;
function requireWebSocketClient() {
  if (hasRequiredWebSocketClient) return WebSocketClient_1;
  hasRequiredWebSocketClient = 1;
  var utils2 = requireUtils();
  var extend = utils2.extend;
  var util = require$$0$2;
  var EventEmitter = require$$2.EventEmitter;
  var http = http___default;
  var https = https___default;
  var url = require$$2$1;
  var crypto = crypto__default;
  var WebSocketConnection = requireWebSocketConnection();
  var bufferAllocUnsafe = utils2.bufferAllocUnsafe;
  var protocolSeparators = [
    "(",
    ")",
    "<",
    ">",
    "@",
    ",",
    ";",
    ":",
    "\\",
    '"',
    "/",
    "[",
    "]",
    "?",
    "=",
    "{",
    "}",
    " ",
    String.fromCharCode(9)
  ];
  var excludedTlsOptions = ["hostname", "port", "method", "path", "headers"];
  function WebSocketClient(config) {
    EventEmitter.call(this);
    this.config = {
      // 1MiB max frame size.
      maxReceivedFrameSize: 1048576,
      // 8MiB max message size, only applicable if
      // assembleFragments is true
      maxReceivedMessageSize: 8388608,
      // Outgoing messages larger than fragmentationThreshold will be
      // split into multiple fragments.
      fragmentOutgoingMessages: true,
      // Outgoing frames are fragmented if they exceed this threshold.
      // Default is 16KiB
      fragmentationThreshold: 16384,
      // Which version of the protocol to use for this session.  This
      // option will be removed once the protocol is finalized by the IETF
      // It is only available to ease the transition through the
      // intermediate draft protocol versions.
      // At present, it only affects the name of the Origin header.
      webSocketVersion: 13,
      // If true, fragmented messages will be automatically assembled
      // and the full message will be emitted via a 'message' event.
      // If false, each frame will be emitted via a 'frame' event and
      // the application will be responsible for aggregating multiple
      // fragmented frames.  Single-frame messages will emit a 'message'
      // event in addition to the 'frame' event.
      // Most users will want to leave this set to 'true'
      assembleFragments: true,
      // The Nagle Algorithm makes more efficient use of network resources
      // by introducing a small delay before sending small packets so that
      // multiple messages can be batched together before going onto the
      // wire.  This however comes at the cost of latency, so the default
      // is to disable it.  If you don't need low latency and are streaming
      // lots of small messages, you can change this to 'false'
      disableNagleAlgorithm: true,
      // The number of milliseconds to wait after sending a close frame
      // for an acknowledgement to come back before giving up and just
      // closing the socket.
      closeTimeout: 5e3,
      // Options to pass to https.connect if connecting via TLS
      tlsOptions: {}
    };
    if (config) {
      var tlsOptions;
      if (config.tlsOptions) {
        tlsOptions = config.tlsOptions;
        delete config.tlsOptions;
      } else {
        tlsOptions = {};
      }
      extend(this.config, config);
      extend(this.config.tlsOptions, tlsOptions);
    }
    this._req = null;
    switch (this.config.webSocketVersion) {
      case 8:
      case 13:
        break;
      default:
        throw new Error("Requested webSocketVersion is not supported. Allowed values are 8 and 13.");
    }
  }
  util.inherits(WebSocketClient, EventEmitter);
  WebSocketClient.prototype.connect = function(requestUrl, protocols, origin, headers, extraRequestOptions) {
    var self = this;
    if (typeof protocols === "string") {
      if (protocols.length > 0) {
        protocols = [protocols];
      } else {
        protocols = [];
      }
    }
    if (!(protocols instanceof Array)) {
      protocols = [];
    }
    this.protocols = protocols;
    this.origin = origin;
    if (typeof requestUrl === "string") {
      this.url = url.parse(requestUrl);
    } else {
      this.url = requestUrl;
    }
    if (!this.url.protocol) {
      throw new Error("You must specify a full WebSocket URL, including protocol.");
    }
    if (!this.url.host) {
      throw new Error("You must specify a full WebSocket URL, including hostname. Relative URLs are not supported.");
    }
    this.secure = this.url.protocol === "wss:";
    this.protocols.forEach(function(protocol) {
      for (var i2 = 0; i2 < protocol.length; i2++) {
        var charCode = protocol.charCodeAt(i2);
        var character = protocol.charAt(i2);
        if (charCode < 33 || charCode > 126 || protocolSeparators.indexOf(character) !== -1) {
          throw new Error('Protocol list contains invalid character "' + String.fromCharCode(charCode) + '"');
        }
      }
    });
    var defaultPorts = {
      "ws:": "80",
      "wss:": "443"
    };
    if (!this.url.port) {
      this.url.port = defaultPorts[this.url.protocol];
    }
    var nonce = bufferAllocUnsafe(16);
    for (var i = 0; i < 16; i++) {
      nonce[i] = Math.round(Math.random() * 255);
    }
    this.base64nonce = nonce.toString("base64");
    var hostHeaderValue = this.url.hostname;
    if (this.url.protocol === "ws:" && this.url.port !== "80" || this.url.protocol === "wss:" && this.url.port !== "443") {
      hostHeaderValue += ":" + this.url.port;
    }
    var reqHeaders = {};
    if (this.secure && this.config.tlsOptions.hasOwnProperty("headers")) {
      extend(reqHeaders, this.config.tlsOptions.headers);
    }
    if (headers) {
      extend(reqHeaders, headers);
    }
    extend(reqHeaders, {
      "Upgrade": "websocket",
      "Connection": "Upgrade",
      "Sec-WebSocket-Version": this.config.webSocketVersion.toString(10),
      "Sec-WebSocket-Key": this.base64nonce,
      "Host": reqHeaders.Host || hostHeaderValue
    });
    if (this.protocols.length > 0) {
      reqHeaders["Sec-WebSocket-Protocol"] = this.protocols.join(", ");
    }
    if (this.origin) {
      if (this.config.webSocketVersion === 13) {
        reqHeaders["Origin"] = this.origin;
      } else if (this.config.webSocketVersion === 8) {
        reqHeaders["Sec-WebSocket-Origin"] = this.origin;
      }
    }
    var pathAndQuery;
    if (this.url.pathname) {
      pathAndQuery = this.url.path;
    } else if (this.url.path) {
      pathAndQuery = "/" + this.url.path;
    } else {
      pathAndQuery = "/";
    }
    function handleRequestError(error) {
      self._req = null;
      self.emit("connectFailed", error);
    }
    var requestOptions = {
      agent: false
    };
    if (extraRequestOptions) {
      extend(requestOptions, extraRequestOptions);
    }
    extend(requestOptions, {
      hostname: this.url.hostname,
      port: this.url.port,
      method: "GET",
      path: pathAndQuery,
      headers: reqHeaders
    });
    if (this.secure) {
      var tlsOptions = this.config.tlsOptions;
      for (var key in tlsOptions) {
        if (tlsOptions.hasOwnProperty(key) && excludedTlsOptions.indexOf(key) === -1) {
          requestOptions[key] = tlsOptions[key];
        }
      }
    }
    var req = this._req = (this.secure ? https : http).request(requestOptions);
    req.on("upgrade", function handleRequestUpgrade(response, socket, head) {
      self._req = null;
      req.removeListener("error", handleRequestError);
      self.socket = socket;
      self.response = response;
      self.firstDataChunk = head;
      self.validateHandshake();
    });
    req.on("error", handleRequestError);
    req.on("response", function(response) {
      self._req = null;
      if (utils2.eventEmitterListenerCount(self, "httpResponse") > 0) {
        self.emit("httpResponse", response, self);
        if (response.socket) {
          response.socket.end();
        }
      } else {
        var headerDumpParts = [];
        for (var headerName in response.headers) {
          headerDumpParts.push(headerName + ": " + response.headers[headerName]);
        }
        self.failHandshake(
          "Server responded with a non-101 status: " + response.statusCode + " " + response.statusMessage + "\nResponse Headers Follow:\n" + headerDumpParts.join("\n") + "\n"
        );
      }
    });
    req.end();
  };
  WebSocketClient.prototype.validateHandshake = function() {
    var headers = this.response.headers;
    if (this.protocols.length > 0) {
      this.protocol = headers["sec-websocket-protocol"];
      if (this.protocol) {
        if (this.protocols.indexOf(this.protocol) === -1) {
          this.failHandshake("Server did not respond with a requested protocol.");
          return;
        }
      } else {
        this.failHandshake("Expected a Sec-WebSocket-Protocol header.");
        return;
      }
    }
    if (!(headers["connection"] && headers["connection"].toLocaleLowerCase() === "upgrade")) {
      this.failHandshake("Expected a Connection: Upgrade header from the server");
      return;
    }
    if (!(headers["upgrade"] && headers["upgrade"].toLocaleLowerCase() === "websocket")) {
      this.failHandshake("Expected an Upgrade: websocket header from the server");
      return;
    }
    var sha1 = crypto.createHash("sha1");
    sha1.update(this.base64nonce + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11");
    var expectedKey = sha1.digest("base64");
    if (!headers["sec-websocket-accept"]) {
      this.failHandshake("Expected Sec-WebSocket-Accept header from server");
      return;
    }
    if (headers["sec-websocket-accept"] !== expectedKey) {
      this.failHandshake("Sec-WebSocket-Accept header from server didn't match expected value of " + expectedKey);
      return;
    }
    this.succeedHandshake();
  };
  WebSocketClient.prototype.failHandshake = function(errorDescription) {
    if (this.socket && this.socket.writable) {
      this.socket.end();
    }
    this.emit("connectFailed", new Error(errorDescription));
  };
  WebSocketClient.prototype.succeedHandshake = function() {
    var connection = new WebSocketConnection(this.socket, [], this.protocol, true, this.config);
    connection.webSocketVersion = this.config.webSocketVersion;
    connection._addSocketEventListeners();
    this.emit("connect", connection);
    if (this.firstDataChunk.length > 0) {
      connection.handleSocketData(this.firstDataChunk);
    }
    this.firstDataChunk = null;
  };
  WebSocketClient.prototype.abort = function() {
    if (this._req) {
      this._req.abort();
    }
  };
  WebSocketClient_1 = WebSocketClient;
  return WebSocketClient_1;
}
var WebSocketRouterRequest_1;
var hasRequiredWebSocketRouterRequest;
function requireWebSocketRouterRequest() {
  if (hasRequiredWebSocketRouterRequest) return WebSocketRouterRequest_1;
  hasRequiredWebSocketRouterRequest = 1;
  var util = require$$0$2;
  var EventEmitter = require$$2.EventEmitter;
  function WebSocketRouterRequest(webSocketRequest, resolvedProtocol) {
    EventEmitter.call(this);
    this.webSocketRequest = webSocketRequest;
    if (resolvedProtocol === "____no_protocol____") {
      this.protocol = null;
    } else {
      this.protocol = resolvedProtocol;
    }
    this.origin = webSocketRequest.origin;
    this.resource = webSocketRequest.resource;
    this.resourceURL = webSocketRequest.resourceURL;
    this.httpRequest = webSocketRequest.httpRequest;
    this.remoteAddress = webSocketRequest.remoteAddress;
    this.webSocketVersion = webSocketRequest.webSocketVersion;
    this.requestedExtensions = webSocketRequest.requestedExtensions;
    this.cookies = webSocketRequest.cookies;
  }
  util.inherits(WebSocketRouterRequest, EventEmitter);
  WebSocketRouterRequest.prototype.accept = function(origin, cookies) {
    var connection = this.webSocketRequest.accept(this.protocol, origin, cookies);
    this.emit("requestAccepted", connection);
    return connection;
  };
  WebSocketRouterRequest.prototype.reject = function(status, reason, extraHeaders) {
    this.webSocketRequest.reject(status, reason, extraHeaders);
    this.emit("requestRejected", this);
  };
  WebSocketRouterRequest_1 = WebSocketRouterRequest;
  return WebSocketRouterRequest_1;
}
var WebSocketRouter_1;
var hasRequiredWebSocketRouter;
function requireWebSocketRouter() {
  if (hasRequiredWebSocketRouter) return WebSocketRouter_1;
  hasRequiredWebSocketRouter = 1;
  var extend = requireUtils().extend;
  var util = require$$0$2;
  var EventEmitter = require$$2.EventEmitter;
  var WebSocketRouterRequest = requireWebSocketRouterRequest();
  function WebSocketRouter(config) {
    EventEmitter.call(this);
    this.config = {
      // The WebSocketServer instance to attach to.
      server: null
    };
    if (config) {
      extend(this.config, config);
    }
    this.handlers = [];
    this._requestHandler = this.handleRequest.bind(this);
    if (this.config.server) {
      this.attachServer(this.config.server);
    }
  }
  util.inherits(WebSocketRouter, EventEmitter);
  WebSocketRouter.prototype.attachServer = function(server) {
    if (server) {
      this.server = server;
      this.server.on("request", this._requestHandler);
    } else {
      throw new Error("You must specify a WebSocketServer instance to attach to.");
    }
  };
  WebSocketRouter.prototype.detachServer = function() {
    if (this.server) {
      this.server.removeListener("request", this._requestHandler);
      this.server = null;
    } else {
      throw new Error("Cannot detach from server: not attached.");
    }
  };
  WebSocketRouter.prototype.mount = function(path, protocol, callback) {
    if (!path) {
      throw new Error("You must specify a path for this handler.");
    }
    if (!protocol) {
      protocol = "____no_protocol____";
    }
    if (!callback) {
      throw new Error("You must specify a callback for this handler.");
    }
    path = this.pathToRegExp(path);
    if (!(path instanceof RegExp)) {
      throw new Error("Path must be specified as either a string or a RegExp.");
    }
    var pathString = path.toString();
    protocol = protocol.toLocaleLowerCase();
    if (this.findHandlerIndex(pathString, protocol) !== -1) {
      throw new Error("You may only mount one handler per path/protocol combination.");
    }
    this.handlers.push({
      "path": path,
      "pathString": pathString,
      "protocol": protocol,
      "callback": callback
    });
  };
  WebSocketRouter.prototype.unmount = function(path, protocol) {
    var index = this.findHandlerIndex(this.pathToRegExp(path).toString(), protocol);
    if (index !== -1) {
      this.handlers.splice(index, 1);
    } else {
      throw new Error("Unable to find a route matching the specified path and protocol.");
    }
  };
  WebSocketRouter.prototype.findHandlerIndex = function(pathString, protocol) {
    protocol = protocol.toLocaleLowerCase();
    for (var i = 0, len = this.handlers.length; i < len; i++) {
      var handler = this.handlers[i];
      if (handler.pathString === pathString && handler.protocol === protocol) {
        return i;
      }
    }
    return -1;
  };
  WebSocketRouter.prototype.pathToRegExp = function(path) {
    if (typeof path === "string") {
      if (path === "*") {
        path = /^.*$/;
      } else {
        path = path.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
        path = new RegExp("^" + path + "$");
      }
    }
    return path;
  };
  WebSocketRouter.prototype.handleRequest = function(request) {
    var requestedProtocols = request.requestedProtocols;
    if (requestedProtocols.length === 0) {
      requestedProtocols = ["____no_protocol____"];
    }
    for (var i = 0; i < requestedProtocols.length; i++) {
      var requestedProtocol = requestedProtocols[i].toLocaleLowerCase();
      for (var j = 0, len = this.handlers.length; j < len; j++) {
        var handler = this.handlers[j];
        if (handler.path.test(request.resourceURL.pathname)) {
          if (requestedProtocol === handler.protocol || handler.protocol === "*") {
            var routerRequest = new WebSocketRouterRequest(request, requestedProtocol);
            handler.callback(routerRequest);
            return;
          }
        }
      }
    }
    request.reject(404, "No handler is available for the given request.");
  };
  WebSocketRouter_1 = WebSocketRouter;
  return WebSocketRouter_1;
}
var W3CWebSocket_1;
var hasRequiredW3CWebSocket;
function requireW3CWebSocket() {
  if (hasRequiredW3CWebSocket) return W3CWebSocket_1;
  hasRequiredW3CWebSocket = 1;
  var WebSocketClient = requireWebSocketClient();
  var toBuffer = requireTypedarrayToBuffer();
  var yaeti = requireYaeti();
  const CONNECTING = 0;
  const OPEN = 1;
  const CLOSING = 2;
  const CLOSED = 3;
  W3CWebSocket_1 = W3CWebSocket;
  function W3CWebSocket(url, protocols, origin, headers, requestOptions, clientConfig) {
    yaeti.EventTarget.call(this);
    clientConfig = clientConfig || {};
    clientConfig.assembleFragments = true;
    var self = this;
    this._url = url;
    this._readyState = CONNECTING;
    this._protocol = void 0;
    this._extensions = "";
    this._bufferedAmount = 0;
    this._binaryType = "arraybuffer";
    this._connection = void 0;
    this._client = new WebSocketClient(clientConfig);
    this._client.on("connect", function(connection) {
      onConnect.call(self, connection);
    });
    this._client.on("connectFailed", function() {
      onConnectFailed.call(self);
    });
    this._client.connect(url, protocols, origin, headers, requestOptions);
  }
  Object.defineProperties(W3CWebSocket.prototype, {
    url: { get: function() {
      return this._url;
    } },
    readyState: { get: function() {
      return this._readyState;
    } },
    protocol: { get: function() {
      return this._protocol;
    } },
    extensions: { get: function() {
      return this._extensions;
    } },
    bufferedAmount: { get: function() {
      return this._bufferedAmount;
    } }
  });
  Object.defineProperties(W3CWebSocket.prototype, {
    binaryType: {
      get: function() {
        return this._binaryType;
      },
      set: function(type) {
        if (type !== "arraybuffer") {
          throw new SyntaxError('just "arraybuffer" type allowed for "binaryType" attribute');
        }
        this._binaryType = type;
      }
    }
  });
  [["CONNECTING", CONNECTING], ["OPEN", OPEN], ["CLOSING", CLOSING], ["CLOSED", CLOSED]].forEach(function(property) {
    Object.defineProperty(W3CWebSocket.prototype, property[0], {
      get: function() {
        return property[1];
      }
    });
  });
  [["CONNECTING", CONNECTING], ["OPEN", OPEN], ["CLOSING", CLOSING], ["CLOSED", CLOSED]].forEach(function(property) {
    Object.defineProperty(W3CWebSocket, property[0], {
      get: function() {
        return property[1];
      }
    });
  });
  W3CWebSocket.prototype.send = function(data) {
    if (this._readyState !== OPEN) {
      throw new Error("cannot call send() while not connected");
    }
    if (typeof data === "string" || data instanceof String) {
      this._connection.sendUTF(data);
    } else {
      if (data instanceof Buffer) {
        this._connection.sendBytes(data);
      } else if (data.byteLength || data.byteLength === 0) {
        data = toBuffer(data);
        this._connection.sendBytes(data);
      } else {
        throw new Error("unknown binary data:", data);
      }
    }
  };
  W3CWebSocket.prototype.close = function(code, reason) {
    switch (this._readyState) {
      case CONNECTING:
        onConnectFailed.call(this);
        this._client.on("connect", function(connection) {
          if (code) {
            connection.close(code, reason);
          } else {
            connection.close();
          }
        });
        break;
      case OPEN:
        this._readyState = CLOSING;
        if (code) {
          this._connection.close(code, reason);
        } else {
          this._connection.close();
        }
        break;
    }
  };
  function createCloseEvent(code, reason) {
    var event = new yaeti.Event("close");
    event.code = code;
    event.reason = reason;
    event.wasClean = typeof code === "undefined" || code === 1e3;
    return event;
  }
  function createMessageEvent(data) {
    var event = new yaeti.Event("message");
    event.data = data;
    return event;
  }
  function onConnect(connection) {
    var self = this;
    this._readyState = OPEN;
    this._connection = connection;
    this._protocol = connection.protocol;
    this._extensions = connection.extensions;
    this._connection.on("close", function(code, reason) {
      onClose.call(self, code, reason);
    });
    this._connection.on("message", function(msg) {
      onMessage.call(self, msg);
    });
    this.dispatchEvent(new yaeti.Event("open"));
  }
  function onConnectFailed() {
    destroy.call(this);
    this._readyState = CLOSED;
    try {
      this.dispatchEvent(new yaeti.Event("error"));
    } finally {
      this.dispatchEvent(createCloseEvent(1006, "connection failed"));
    }
  }
  function onClose(code, reason) {
    destroy.call(this);
    this._readyState = CLOSED;
    this.dispatchEvent(createCloseEvent(code, reason || ""));
  }
  function onMessage(message) {
    if (message.utf8Data) {
      this.dispatchEvent(createMessageEvent(message.utf8Data));
    } else if (message.binaryData) {
      if (this.binaryType === "arraybuffer") {
        var buffer = message.binaryData;
        var arraybuffer = new ArrayBuffer(buffer.length);
        var view = new Uint8Array(arraybuffer);
        for (var i = 0, len = buffer.length; i < len; ++i) {
          view[i] = buffer[i];
        }
        this.dispatchEvent(createMessageEvent(arraybuffer));
      }
    }
  }
  function destroy() {
    this._client.removeAllListeners();
    if (this._connection) {
      this._connection.removeAllListeners();
    }
  }
  return W3CWebSocket_1;
}
var Deprecation_1;
var hasRequiredDeprecation;
function requireDeprecation() {
  if (hasRequiredDeprecation) return Deprecation_1;
  hasRequiredDeprecation = 1;
  var Deprecation = {
    disableWarnings: false,
    deprecationWarningMap: {},
    warn: function(deprecationName) {
      if (!this.disableWarnings && this.deprecationWarningMap[deprecationName]) {
        console.warn("DEPRECATION WARNING: " + this.deprecationWarningMap[deprecationName]);
        this.deprecationWarningMap[deprecationName] = false;
      }
    }
  };
  Deprecation_1 = Deprecation;
  return Deprecation_1;
}
const version$1 = "1.0.35";
const require$$0 = {
  version: version$1
};
var version;
var hasRequiredVersion;
function requireVersion() {
  if (hasRequiredVersion) return version;
  hasRequiredVersion = 1;
  version = require$$0.version;
  return version;
}
var websocket$1;
var hasRequiredWebsocket$1;
function requireWebsocket$1() {
  if (hasRequiredWebsocket$1) return websocket$1;
  hasRequiredWebsocket$1 = 1;
  websocket$1 = {
    "server": requireWebSocketServer(),
    "client": requireWebSocketClient(),
    "router": requireWebSocketRouter(),
    "frame": requireWebSocketFrame(),
    "request": requireWebSocketRequest(),
    "connection": requireWebSocketConnection(),
    "w3cwebsocket": requireW3CWebSocket(),
    "deprecation": requireDeprecation(),
    "version": requireVersion()
  };
  return websocket$1;
}
var websocket;
var hasRequiredWebsocket;
function requireWebsocket() {
  if (hasRequiredWebsocket) return websocket;
  hasRequiredWebsocket = 1;
  websocket = requireWebsocket$1();
  return websocket;
}
export {
  requireWebsocket as r
};
