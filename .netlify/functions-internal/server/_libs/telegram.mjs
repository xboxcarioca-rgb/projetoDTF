import require$$1 from "util";
import { r as requireBigInteger } from "./big-integer.mjs";
import crypto__default from "crypto";
import { r as require$$0 } from "./ts-custom-error.mjs";
import { r as requirePako } from "./pako.mjs";
import { r as requireWebsocket } from "./websocket.mjs";
import { r as requireLib$1 } from "./async-mutex.mjs";
import require$$4 from "net";
import { r as requireBuild } from "./socks.mjs";
import { r as require$$1$1 } from "./cryptography__aes.mjs";
import require$$2 from "os";
import { r as requireMime } from "./mime.mjs";
import { r as requireLib } from "./htmlparser2.mjs";
import require$$0$1 from "fs";
import require$$0$2 from "path";
import { r as requireStore2 } from "./store2.mjs";
import { r as requireLocalStorage$1 } from "./node-localstorage.mjs";
var telegram = {};
var tl = {};
var inspect = {};
var hasRequiredInspect;
function requireInspect() {
  if (hasRequiredInspect) return inspect;
  hasRequiredInspect = 1;
  (function(exports$1) {
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.inspect = void 0;
    var util_1 = require$$1;
    Object.defineProperty(exports$1, "inspect", { enumerable: true, get: function() {
      return util_1.inspect;
    } });
  })(inspect);
  return inspect;
}
var Helpers = {};
var CryptoFile = {};
var hasRequiredCryptoFile;
function requireCryptoFile() {
  if (hasRequiredCryptoFile) return CryptoFile;
  hasRequiredCryptoFile = 1;
  var __createBinding = CryptoFile && CryptoFile.__createBinding || (Object.create ? (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() {
        return m[k];
      } };
    }
    Object.defineProperty(o, k2, desc);
  }) : (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    o[k2] = m[k];
  }));
  var __setModuleDefault = CryptoFile && CryptoFile.__setModuleDefault || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
  }) : function(o, v) {
    o["default"] = v;
  });
  var __importStar = CryptoFile && CryptoFile.__importStar || function(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    }
    __setModuleDefault(result, mod);
    return result;
  };
  Object.defineProperty(CryptoFile, "__esModule", { value: true });
  const crypto2 = __importStar(crypto__default);
  CryptoFile.default = crypto2;
  return CryptoFile;
}
var platform = {};
var hasRequiredPlatform;
function requirePlatform() {
  if (hasRequiredPlatform) return platform;
  hasRequiredPlatform = 1;
  (function(exports$1) {
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.isNode = exports$1.isBrowser = exports$1.isDeno = void 0;
    exports$1.isDeno = "Deno" in globalThis;
    exports$1.isBrowser = !exports$1.isDeno && typeof window !== "undefined";
    exports$1.isNode = !exports$1.isBrowser;
  })(platform);
  return platform;
}
var hasRequiredHelpers;
function requireHelpers() {
  if (hasRequiredHelpers) return Helpers;
  hasRequiredHelpers = 1;
  (function(exports$1) {
    var __importDefault = Helpers && Helpers.__importDefault || function(mod2) {
      return mod2 && mod2.__esModule ? mod2 : { "default": mod2 };
    };
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1._EntityType = exports$1.TotalList = exports$1.sleep = exports$1.isArrayLike = void 0;
    exports$1.readBigIntFromBuffer = readBigIntFromBuffer;
    exports$1.generateRandomBigInt = generateRandomBigInt;
    exports$1.escapeRegex = escapeRegex;
    exports$1.groupBy = groupBy;
    exports$1.betterConsoleLog = betterConsoleLog;
    exports$1.toSignedLittleBuffer = toSignedLittleBuffer;
    exports$1.readBufferFromBigInt = readBufferFromBigInt;
    exports$1.generateRandomLong = generateRandomLong;
    exports$1.mod = mod;
    exports$1.bigIntMod = bigIntMod;
    exports$1.generateRandomBytes = generateRandomBytes;
    exports$1.stripText = stripText;
    exports$1.generateKeyDataFromNonce = generateKeyDataFromNonce;
    exports$1.convertToLittle = convertToLittle;
    exports$1.sha1 = sha1;
    exports$1.sha256 = sha256;
    exports$1.modExp = modExp;
    exports$1.getByteArray = getByteArray;
    exports$1.returnBigInt = returnBigInt;
    exports$1.getMinBigInt = getMinBigInt;
    exports$1.getRandomInt = getRandomInt;
    exports$1.bufferXor = bufferXor;
    exports$1.crc32 = crc32;
    exports$1._entityType = _entityType;
    const big_integer_1 = __importDefault(requireBigInteger());
    const CryptoFile_1 = __importDefault(requireCryptoFile());
    const platform_1 = requirePlatform();
    function readBigIntFromBuffer(buffer, little = true, signed = false) {
      let randBuffer = Buffer.from(buffer);
      const bytesNumber = randBuffer.length;
      if (little) {
        randBuffer = randBuffer.reverse();
      }
      let bigIntVar = (0, big_integer_1.default)(randBuffer.toString("hex"), 16);
      if (signed && Math.floor(bigIntVar.toString(2).length / 8) >= bytesNumber) {
        bigIntVar = bigIntVar.subtract((0, big_integer_1.default)(2).pow((0, big_integer_1.default)(bytesNumber * 8)));
      }
      return bigIntVar;
    }
    function generateRandomBigInt() {
      return readBigIntFromBuffer(generateRandomBytes(8), false);
    }
    function escapeRegex(string) {
      return string.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
    }
    function groupBy(list, keyGetter) {
      const map = /* @__PURE__ */ new Map();
      list.forEach((item) => {
        const key = keyGetter(item);
        const collection = map.get(key);
        if (!collection) {
          map.set(key, [item]);
        } else {
          collection.push(item);
        }
      });
      return map;
    }
    function betterConsoleLog(object) {
      const toPrint = {};
      for (const key in object) {
        if (object.hasOwnProperty(key)) {
          if (!key.startsWith("_") && key != "originalArgs") {
            toPrint[key] = object[key];
          }
        }
      }
      return toPrint;
    }
    const isArrayLike = (x) => x && typeof x.length === "number" && typeof x !== "function" && typeof x !== "string";
    exports$1.isArrayLike = isArrayLike;
    function toSignedLittleBuffer(big, number = 8) {
      const bigNumber = returnBigInt(big);
      const byteArray = [];
      for (let i = 0; i < number; i++) {
        byteArray[i] = bigNumber.shiftRight(8 * i).and(255);
      }
      return Buffer.from(byteArray);
    }
    function readBufferFromBigInt(bigIntVar, bytesNumber, little = true, signed = false) {
      bigIntVar = (0, big_integer_1.default)(bigIntVar);
      const bitLength = bigIntVar.bitLength().toJSNumber();
      const bytes = Math.ceil(bitLength / 8);
      if (bytesNumber < bytes) {
        throw new Error("OverflowError: int too big to convert");
      }
      if (!signed && bigIntVar.lesser((0, big_integer_1.default)(0))) {
        throw new Error("Cannot convert to unsigned");
      }
      if (signed && bigIntVar.lesser((0, big_integer_1.default)(0))) {
        bigIntVar = (0, big_integer_1.default)(2).pow((0, big_integer_1.default)(bytesNumber).multiply(8)).add(bigIntVar);
      }
      const hex = bigIntVar.toString(16).padStart(bytesNumber * 2, "0");
      let buffer = Buffer.from(hex, "hex");
      if (little) {
        buffer = buffer.reverse();
      }
      return buffer;
    }
    function generateRandomLong(signed = true) {
      return readBigIntFromBuffer(generateRandomBytes(8), true, signed);
    }
    function mod(n, m) {
      return (n % m + m) % m;
    }
    function bigIntMod(n, m) {
      return n.remainder(m).add(m).remainder(m);
    }
    function generateRandomBytes(count) {
      return Buffer.from(CryptoFile_1.default.randomBytes(count));
    }
    function stripText(text, entities) {
      if (!entities || !entities.length) {
        return text.trim();
      }
      while (text && text[text.length - 1].trim() === "") {
        const e = entities[entities.length - 1];
        if (e.offset + e.length == text.length) {
          if (e.length == 1) {
            entities.pop();
            if (!entities.length) {
              return text.trim();
            }
          } else {
            e.length -= 1;
          }
        }
        text = text.slice(0, -1);
      }
      while (text && text[0].trim() === "") {
        for (let i = 0; i < entities.length; i++) {
          const e = entities[i];
          if (e.offset != 0) {
            e.offset--;
            continue;
          }
          if (e.length == 1) {
            entities.shift();
            if (!entities.length) {
              return text.trimLeft();
            }
          } else {
            e.length -= 1;
          }
        }
        text = text.slice(1);
      }
      return text;
    }
    async function generateKeyDataFromNonce(serverNonceBigInt, newNonceBigInt) {
      const serverNonce = toSignedLittleBuffer(serverNonceBigInt, 16);
      const newNonce = toSignedLittleBuffer(newNonceBigInt, 32);
      const [hash1, hash2, hash3] = await Promise.all([
        sha1(Buffer.concat([newNonce, serverNonce])),
        sha1(Buffer.concat([serverNonce, newNonce])),
        sha1(Buffer.concat([newNonce, newNonce]))
      ]);
      const keyBuffer = Buffer.concat([hash1, hash2.slice(0, 12)]);
      const ivBuffer = Buffer.concat([
        hash2.slice(12, 20),
        hash3,
        newNonce.slice(0, 4)
      ]);
      return {
        key: keyBuffer,
        iv: ivBuffer
      };
    }
    function convertToLittle(buf) {
      const correct = Buffer.alloc(buf.length * 4);
      for (let i = 0; i < buf.length; i++) {
        correct.writeUInt32BE(buf[i], i * 4);
      }
      return correct;
    }
    function sha1(data) {
      const shaSum = CryptoFile_1.default.createHash("sha1");
      shaSum.update(data);
      return shaSum.digest();
    }
    function sha256(data) {
      const shaSum = CryptoFile_1.default.createHash("sha256");
      shaSum.update(data);
      return shaSum.digest();
    }
    function modExp(a, b, n) {
      a = a.remainder(n);
      let result = big_integer_1.default.one;
      let x = a;
      while (b.greater(big_integer_1.default.zero)) {
        const leastSignificantBit = b.remainder((0, big_integer_1.default)(2));
        b = b.divide((0, big_integer_1.default)(2));
        if (leastSignificantBit.eq(big_integer_1.default.one)) {
          result = result.multiply(x);
          result = result.remainder(n);
        }
        x = x.multiply(x);
        x = x.remainder(n);
      }
      return result;
    }
    function getByteArray(integer, signed = false) {
      const bits = integer.toString(2).length;
      const byteLength = Math.floor((bits + 8 - 1) / 8);
      return readBufferFromBigInt(typeof integer == "number" ? (0, big_integer_1.default)(integer) : integer, byteLength, false, signed);
    }
    function returnBigInt(num) {
      if (big_integer_1.default.isInstance(num)) {
        return num;
      }
      if (typeof num == "number") {
        return (0, big_integer_1.default)(num);
      }
      if (typeof num == "bigint") {
        return (0, big_integer_1.default)(num);
      }
      return (0, big_integer_1.default)(num);
    }
    function getMinBigInt(arrayOfBigInts) {
      if (arrayOfBigInts.length == 0) {
        return big_integer_1.default.zero;
      }
      if (arrayOfBigInts.length == 1) {
        return returnBigInt(arrayOfBigInts[0]);
      }
      let smallest = returnBigInt(arrayOfBigInts[0]);
      for (let i = 1; i < arrayOfBigInts.length; i++) {
        if (returnBigInt(arrayOfBigInts[i]).lesser(smallest)) {
          smallest = returnBigInt(arrayOfBigInts[i]);
        }
      }
      return smallest;
    }
    function getRandomInt(min, max) {
      min = Math.ceil(min);
      max = Math.floor(max);
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    const sleep = (ms, isUnref = false) => new Promise((resolve) => isUnref && platform_1.isNode ? setTimeout(resolve, ms).unref() : setTimeout(resolve, ms));
    exports$1.sleep = sleep;
    function bufferXor(a, b) {
      const res = [];
      for (let i = 0; i < a.length; i++) {
        res.push(a[i] ^ b[i]);
      }
      return Buffer.from(res);
    }
    function makeCRCTable() {
      let c;
      const crcTable2 = [];
      for (let n = 0; n < 256; n++) {
        c = n;
        for (let k = 0; k < 8; k++) {
          c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
        }
        crcTable2[n] = c;
      }
      return crcTable2;
    }
    let crcTable = void 0;
    function crc32(buf) {
      if (!crcTable) {
        crcTable = makeCRCTable();
      }
      if (!Buffer.isBuffer(buf)) {
        buf = Buffer.from(buf);
      }
      let crc = -1;
      for (let index = 0; index < buf.length; index++) {
        const byte = buf[index];
        crc = crcTable[(crc ^ byte) & 255] ^ crc >>> 8;
      }
      return (crc ^ -1) >>> 0;
    }
    class TotalList extends Array {
      constructor() {
        super();
        this.total = 0;
      }
    }
    exports$1.TotalList = TotalList;
    exports$1._EntityType = {
      USER: 0,
      CHAT: 1,
      CHANNEL: 2
    };
    Object.freeze(exports$1._EntityType);
    function _entityType(entity) {
      if (typeof entity !== "object" || !("SUBCLASS_OF_ID" in entity)) {
        throw new Error(`${entity} is not a TLObject, cannot determine entity type`);
      }
      if (![
        47470215,
        // crc32('Peer')
        3374092470,
        // crc32('InputPeer')
        3865689926,
        // crc32('InputUser')
        1089602301,
        // crc32('InputChannel')
        765557111,
        // crc32('User')
        3316604308,
        // crc32('Chat')
        524706233,
        // crc32('UserFull')
        3566872215
        // crc32('ChatFull')
      ].includes(entity.SUBCLASS_OF_ID)) {
        throw new Error(`${entity} does not have any entity type`);
      }
      const name = entity.className;
      if (name.includes("User")) {
        return exports$1._EntityType.USER;
      } else if (name.includes("Chat")) {
        return exports$1._EntityType.CHAT;
      } else if (name.includes("Channel")) {
        return exports$1._EntityType.CHANNEL;
      } else if (name.includes("Self")) {
        return exports$1._EntityType.USER;
      }
      throw new Error(`${entity} does not have any entity type`);
    }
  })(Helpers);
  return Helpers;
}
var apiTl;
var hasRequiredApiTl;
function requireApiTl() {
  if (hasRequiredApiTl) return apiTl;
  hasRequiredApiTl = 1;
  apiTl = `boolFalse#bc799737 = Bool;
boolTrue#997275b5 = Bool;
true#3fedd339 = True;
vector#1cb5c415 {t:Type} # [ t ] = Vector t;
error#c4b9f9bb code:int text:string = Error;
null#56730bcc = Null;
inputPeerEmpty#7f3b18ea = InputPeer;
inputPeerSelf#7da07ec9 = InputPeer;
inputPeerChat#35a95cb9 chat_id:long = InputPeer;
inputPeerUser#dde8a54c user_id:long access_hash:long = InputPeer;
inputPeerChannel#27bcbbfc channel_id:long access_hash:long = InputPeer;
inputPeerUserFromMessage#a87b0a1c peer:InputPeer msg_id:int user_id:long = InputPeer;
inputPeerChannelFromMessage#bd2a0840 peer:InputPeer msg_id:int channel_id:long = InputPeer;
inputUserEmpty#b98886cf = InputUser;
inputUserSelf#f7c1b13f = InputUser;
inputUser#f21158c6 user_id:long access_hash:long = InputUser;
inputUserFromMessage#1da448e2 peer:InputPeer msg_id:int user_id:long = InputUser;
inputPhoneContact#f392b7f4 client_id:long phone:string first_name:string last_name:string = InputContact;
inputFile#f52ff27f id:long parts:int name:string md5_checksum:string = InputFile;
inputFileBig#fa4f0bb5 id:long parts:int name:string = InputFile;
inputFileStoryDocument#62dc8b48 id:InputDocument = InputFile;
inputMediaEmpty#9664f57f = InputMedia;
inputMediaUploadedPhoto#1e287d04 flags:# spoiler:flags.2?true file:InputFile stickers:flags.0?Vector<InputDocument> ttl_seconds:flags.1?int = InputMedia;
inputMediaPhoto#b3ba0635 flags:# spoiler:flags.1?true id:InputPhoto ttl_seconds:flags.0?int = InputMedia;
inputMediaGeoPoint#f9c44144 geo_point:InputGeoPoint = InputMedia;
inputMediaContact#f8ab7dfb phone_number:string first_name:string last_name:string vcard:string = InputMedia;
inputMediaUploadedDocument#37c9330 flags:# nosound_video:flags.3?true force_file:flags.4?true spoiler:flags.5?true file:InputFile thumb:flags.2?InputFile mime_type:string attributes:Vector<DocumentAttribute> stickers:flags.0?Vector<InputDocument> video_cover:flags.6?InputPhoto video_timestamp:flags.7?int ttl_seconds:flags.1?int = InputMedia;
inputMediaDocument#a8763ab5 flags:# spoiler:flags.2?true id:InputDocument video_cover:flags.3?InputPhoto video_timestamp:flags.4?int ttl_seconds:flags.0?int query:flags.1?string = InputMedia;
inputMediaVenue#c13d1c11 geo_point:InputGeoPoint title:string address:string provider:string venue_id:string venue_type:string = InputMedia;
inputMediaPhotoExternal#e5bbfe1a flags:# spoiler:flags.1?true url:string ttl_seconds:flags.0?int = InputMedia;
inputMediaDocumentExternal#779600f9 flags:# spoiler:flags.1?true url:string ttl_seconds:flags.0?int video_cover:flags.2?InputPhoto video_timestamp:flags.3?int = InputMedia;
inputMediaGame#d33f43f3 id:InputGame = InputMedia;
inputMediaInvoice#405fef0d flags:# title:string description:string photo:flags.0?InputWebDocument invoice:Invoice payload:bytes provider:flags.3?string provider_data:DataJSON start_param:flags.1?string extended_media:flags.2?InputMedia = InputMedia;
inputMediaGeoLive#971fa843 flags:# stopped:flags.0?true geo_point:InputGeoPoint heading:flags.2?int period:flags.1?int proximity_notification_radius:flags.3?int = InputMedia;
inputMediaPoll#f94e5f1 flags:# poll:Poll correct_answers:flags.0?Vector<bytes> solution:flags.1?string solution_entities:flags.1?Vector<MessageEntity> = InputMedia;
inputMediaDice#e66fbf7b emoticon:string = InputMedia;
inputMediaStory#89fdd778 peer:InputPeer id:int = InputMedia;
inputMediaWebPage#c21b8849 flags:# force_large_media:flags.0?true force_small_media:flags.1?true optional:flags.2?true url:string = InputMedia;
inputMediaPaidMedia#c4103386 flags:# stars_amount:long extended_media:Vector<InputMedia> payload:flags.0?string = InputMedia;
inputChatPhotoEmpty#1ca48f57 = InputChatPhoto;
inputChatUploadedPhoto#bdcdaec0 flags:# file:flags.0?InputFile video:flags.1?InputFile video_start_ts:flags.2?double video_emoji_markup:flags.3?VideoSize = InputChatPhoto;
inputChatPhoto#8953ad37 id:InputPhoto = InputChatPhoto;
inputGeoPointEmpty#e4c123d6 = InputGeoPoint;
inputGeoPoint#48222faf flags:# lat:double long:double accuracy_radius:flags.0?int = InputGeoPoint;
inputPhotoEmpty#1cd7bf0d = InputPhoto;
inputPhoto#3bb3b94a id:long access_hash:long file_reference:bytes = InputPhoto;
inputFileLocation#dfdaabe1 volume_id:long local_id:int secret:long file_reference:bytes = InputFileLocation;
inputEncryptedFileLocation#f5235d55 id:long access_hash:long = InputFileLocation;
inputDocumentFileLocation#bad07584 id:long access_hash:long file_reference:bytes thumb_size:string = InputFileLocation;
inputSecureFileLocation#cbc7ee28 id:long access_hash:long = InputFileLocation;
inputTakeoutFileLocation#29be5899 = InputFileLocation;
inputPhotoFileLocation#40181ffe id:long access_hash:long file_reference:bytes thumb_size:string = InputFileLocation;
inputPhotoLegacyFileLocation#d83466f3 id:long access_hash:long file_reference:bytes volume_id:long local_id:int secret:long = InputFileLocation;
inputPeerPhotoFileLocation#37257e99 flags:# big:flags.0?true peer:InputPeer photo_id:long = InputFileLocation;
inputStickerSetThumb#9d84f3db stickerset:InputStickerSet thumb_version:int = InputFileLocation;
inputGroupCallStream#598a92a flags:# call:InputGroupCall time_ms:long scale:int video_channel:flags.0?int video_quality:flags.0?int = InputFileLocation;
peerUser#59511722 user_id:long = Peer;
peerChat#36c6019a chat_id:long = Peer;
peerChannel#a2a5371e channel_id:long = Peer;
storage.fileUnknown#aa963b05 = storage.FileType;
storage.filePartial#40bc6f52 = storage.FileType;
storage.fileJpeg#7efe0e = storage.FileType;
storage.fileGif#cae1aadf = storage.FileType;
storage.filePng#a4f63c0 = storage.FileType;
storage.filePdf#ae1e508d = storage.FileType;
storage.fileMp3#528a0677 = storage.FileType;
storage.fileMov#4b09ebbc = storage.FileType;
storage.fileMp4#b3cea0e4 = storage.FileType;
storage.fileWebp#1081464c = storage.FileType;
userEmpty#d3bc4b7a id:long = User;
user#4b46c37e flags:# self:flags.10?true contact:flags.11?true mutual_contact:flags.12?true deleted:flags.13?true bot:flags.14?true bot_chat_history:flags.15?true bot_nochats:flags.16?true verified:flags.17?true restricted:flags.18?true min:flags.20?true bot_inline_geo:flags.21?true support:flags.23?true scam:flags.24?true apply_min_photo:flags.25?true fake:flags.26?true bot_attach_menu:flags.27?true premium:flags.28?true attach_menu_enabled:flags.29?true flags2:# bot_can_edit:flags2.1?true close_friend:flags2.2?true stories_hidden:flags2.3?true stories_unavailable:flags2.4?true contact_require_premium:flags2.10?true bot_business:flags2.11?true bot_has_main_app:flags2.13?true id:long access_hash:flags.0?long first_name:flags.1?string last_name:flags.2?string username:flags.3?string phone:flags.4?string photo:flags.5?UserProfilePhoto status:flags.6?UserStatus bot_info_version:flags.14?int restriction_reason:flags.18?Vector<RestrictionReason> bot_inline_placeholder:flags.19?string lang_code:flags.22?string emoji_status:flags.30?EmojiStatus usernames:flags2.0?Vector<Username> stories_max_id:flags2.5?int color:flags2.8?PeerColor profile_color:flags2.9?PeerColor bot_active_users:flags2.12?int bot_verification_icon:flags2.14?long = User;
userProfilePhotoEmpty#4f11bae1 = UserProfilePhoto;
userProfilePhoto#82d1f706 flags:# has_video:flags.0?true personal:flags.2?true photo_id:long stripped_thumb:flags.1?bytes dc_id:int = UserProfilePhoto;
userStatusEmpty#9d05049 = UserStatus;
userStatusOnline#edb93949 expires:int = UserStatus;
userStatusOffline#8c703f was_online:int = UserStatus;
userStatusRecently#7b197dc8 flags:# by_me:flags.0?true = UserStatus;
userStatusLastWeek#541a1d1a flags:# by_me:flags.0?true = UserStatus;
userStatusLastMonth#65899777 flags:# by_me:flags.0?true = UserStatus;
chatEmpty#29562865 id:long = Chat;
chat#41cbf256 flags:# creator:flags.0?true left:flags.2?true deactivated:flags.5?true call_active:flags.23?true call_not_empty:flags.24?true noforwards:flags.25?true id:long title:string photo:ChatPhoto participants_count:int date:int version:int migrated_to:flags.6?InputChannel admin_rights:flags.14?ChatAdminRights default_banned_rights:flags.18?ChatBannedRights = Chat;
chatForbidden#6592a1a7 id:long title:string = Chat;
channel#e00998b7 flags:# creator:flags.0?true left:flags.2?true broadcast:flags.5?true verified:flags.7?true megagroup:flags.8?true restricted:flags.9?true signatures:flags.11?true min:flags.12?true scam:flags.19?true has_link:flags.20?true has_geo:flags.21?true slowmode_enabled:flags.22?true call_active:flags.23?true call_not_empty:flags.24?true fake:flags.25?true gigagroup:flags.26?true noforwards:flags.27?true join_to_send:flags.28?true join_request:flags.29?true forum:flags.30?true flags2:# stories_hidden:flags2.1?true stories_hidden_min:flags2.2?true stories_unavailable:flags2.3?true signature_profiles:flags2.12?true id:long access_hash:flags.13?long title:string username:flags.6?string photo:ChatPhoto date:int restriction_reason:flags.9?Vector<RestrictionReason> admin_rights:flags.14?ChatAdminRights banned_rights:flags.15?ChatBannedRights default_banned_rights:flags.18?ChatBannedRights participants_count:flags.17?int usernames:flags2.0?Vector<Username> stories_max_id:flags2.4?int color:flags2.7?PeerColor profile_color:flags2.8?PeerColor emoji_status:flags2.9?EmojiStatus level:flags2.10?int subscription_until_date:flags2.11?int bot_verification_icon:flags2.13?long = Chat;
channelForbidden#17d493d5 flags:# broadcast:flags.5?true megagroup:flags.8?true id:long access_hash:long title:string until_date:flags.16?int = Chat;
chatFull#2633421b flags:# can_set_username:flags.7?true has_scheduled:flags.8?true translations_disabled:flags.19?true id:long about:string participants:ChatParticipants chat_photo:flags.2?Photo notify_settings:PeerNotifySettings exported_invite:flags.13?ExportedChatInvite bot_info:flags.3?Vector<BotInfo> pinned_msg_id:flags.6?int folder_id:flags.11?int call:flags.12?InputGroupCall ttl_period:flags.14?int groupcall_default_join_as:flags.15?Peer theme_emoticon:flags.16?string requests_pending:flags.17?int recent_requesters:flags.17?Vector<long> available_reactions:flags.18?ChatReactions reactions_limit:flags.20?int = ChatFull;
channelFull#52d6806b flags:# can_view_participants:flags.3?true can_set_username:flags.6?true can_set_stickers:flags.7?true hidden_prehistory:flags.10?true can_set_location:flags.16?true has_scheduled:flags.19?true can_view_stats:flags.20?true blocked:flags.22?true flags2:# can_delete_channel:flags2.0?true antispam:flags2.1?true participants_hidden:flags2.2?true translations_disabled:flags2.3?true stories_pinned_available:flags2.5?true view_forum_as_messages:flags2.6?true restricted_sponsored:flags2.11?true can_view_revenue:flags2.12?true paid_media_allowed:flags2.14?true can_view_stars_revenue:flags2.15?true paid_reactions_available:flags2.16?true stargifts_available:flags2.19?true id:long about:string participants_count:flags.0?int admins_count:flags.1?int kicked_count:flags.2?int banned_count:flags.2?int online_count:flags.13?int read_inbox_max_id:int read_outbox_max_id:int unread_count:int chat_photo:Photo notify_settings:PeerNotifySettings exported_invite:flags.23?ExportedChatInvite bot_info:Vector<BotInfo> migrated_from_chat_id:flags.4?long migrated_from_max_id:flags.4?int pinned_msg_id:flags.5?int stickerset:flags.8?StickerSet available_min_id:flags.9?int folder_id:flags.11?int linked_chat_id:flags.14?long location:flags.15?ChannelLocation slowmode_seconds:flags.17?int slowmode_next_send_date:flags.18?int stats_dc:flags.12?int pts:int call:flags.21?InputGroupCall ttl_period:flags.24?int pending_suggestions:flags.25?Vector<string> groupcall_default_join_as:flags.26?Peer theme_emoticon:flags.27?string requests_pending:flags.28?int recent_requesters:flags.28?Vector<long> default_send_as:flags.29?Peer available_reactions:flags.30?ChatReactions reactions_limit:flags2.13?int stories:flags2.4?PeerStories wallpaper:flags2.7?WallPaper boosts_applied:flags2.8?int boosts_unrestrict:flags2.9?int emojiset:flags2.10?StickerSet bot_verification:flags2.17?BotVerification stargifts_count:flags2.18?int = ChatFull;
chatParticipant#c02d4007 user_id:long inviter_id:long date:int = ChatParticipant;
chatParticipantCreator#e46bcee4 user_id:long = ChatParticipant;
chatParticipantAdmin#a0933f5b user_id:long inviter_id:long date:int = ChatParticipant;
chatParticipantsForbidden#8763d3e1 flags:# chat_id:long self_participant:flags.0?ChatParticipant = ChatParticipants;
chatParticipants#3cbc93f8 chat_id:long participants:Vector<ChatParticipant> version:int = ChatParticipants;
chatPhotoEmpty#37c1011c = ChatPhoto;
chatPhoto#1c6e1c11 flags:# has_video:flags.0?true photo_id:long stripped_thumb:flags.1?bytes dc_id:int = ChatPhoto;
messageEmpty#90a6ca84 flags:# id:int peer_id:flags.0?Peer = Message;
message#96fdbbe9 flags:# out:flags.1?true mentioned:flags.4?true media_unread:flags.5?true silent:flags.13?true post:flags.14?true from_scheduled:flags.18?true legacy:flags.19?true edit_hide:flags.21?true pinned:flags.24?true noforwards:flags.26?true invert_media:flags.27?true flags2:# offline:flags2.1?true video_processing_pending:flags2.4?true id:int from_id:flags.8?Peer from_boosts_applied:flags.29?int peer_id:Peer saved_peer_id:flags.28?Peer fwd_from:flags.2?MessageFwdHeader via_bot_id:flags.11?long via_business_bot_id:flags2.0?long reply_to:flags.3?MessageReplyHeader date:int message:string media:flags.9?MessageMedia reply_markup:flags.6?ReplyMarkup entities:flags.7?Vector<MessageEntity> views:flags.10?int forwards:flags.10?int replies:flags.23?MessageReplies edit_date:flags.15?int post_author:flags.16?string grouped_id:flags.17?long reactions:flags.20?MessageReactions restriction_reason:flags.22?Vector<RestrictionReason> ttl_period:flags.25?int quick_reply_shortcut_id:flags.30?int effect:flags2.2?long factcheck:flags2.3?FactCheck report_delivery_until_date:flags2.5?int = Message;
messageService#d3d28540 flags:# out:flags.1?true mentioned:flags.4?true media_unread:flags.5?true reactions_are_possible:flags.9?true silent:flags.13?true post:flags.14?true legacy:flags.19?true id:int from_id:flags.8?Peer peer_id:Peer reply_to:flags.3?MessageReplyHeader date:int action:MessageAction reactions:flags.20?MessageReactions ttl_period:flags.25?int = Message;
messageMediaEmpty#3ded6320 = MessageMedia;
messageMediaPhoto#695150d7 flags:# spoiler:flags.3?true photo:flags.0?Photo ttl_seconds:flags.2?int = MessageMedia;
messageMediaGeo#56e0d474 geo:GeoPoint = MessageMedia;
messageMediaContact#70322949 phone_number:string first_name:string last_name:string vcard:string user_id:long = MessageMedia;
messageMediaUnsupported#9f84f49e = MessageMedia;
messageMediaDocument#52d8ccd9 flags:# nopremium:flags.3?true spoiler:flags.4?true video:flags.6?true round:flags.7?true voice:flags.8?true document:flags.0?Document alt_documents:flags.5?Vector<Document> video_cover:flags.9?Photo video_timestamp:flags.10?int ttl_seconds:flags.2?int = MessageMedia;
messageMediaWebPage#ddf10c3b flags:# force_large_media:flags.0?true force_small_media:flags.1?true manual:flags.3?true safe:flags.4?true webpage:WebPage = MessageMedia;
messageMediaVenue#2ec0533f geo:GeoPoint title:string address:string provider:string venue_id:string venue_type:string = MessageMedia;
messageMediaGame#fdb19008 game:Game = MessageMedia;
messageMediaInvoice#f6a548d3 flags:# shipping_address_requested:flags.1?true test:flags.3?true title:string description:string photo:flags.0?WebDocument receipt_msg_id:flags.2?int currency:string total_amount:long start_param:string extended_media:flags.4?MessageExtendedMedia = MessageMedia;
messageMediaGeoLive#b940c666 flags:# geo:GeoPoint heading:flags.0?int period:int proximity_notification_radius:flags.1?int = MessageMedia;
messageMediaPoll#4bd6e798 poll:Poll results:PollResults = MessageMedia;
messageMediaDice#3f7ee58b value:int emoticon:string = MessageMedia;
messageMediaStory#68cb6283 flags:# via_mention:flags.1?true peer:Peer id:int story:flags.0?StoryItem = MessageMedia;
messageMediaGiveaway#aa073beb flags:# only_new_subscribers:flags.0?true winners_are_visible:flags.2?true channels:Vector<long> countries_iso2:flags.1?Vector<string> prize_description:flags.3?string quantity:int months:flags.4?int stars:flags.5?long until_date:int = MessageMedia;
messageMediaGiveawayResults#ceaa3ea1 flags:# only_new_subscribers:flags.0?true refunded:flags.2?true channel_id:long additional_peers_count:flags.3?int launch_msg_id:int winners_count:int unclaimed_count:int winners:Vector<long> months:flags.4?int stars:flags.5?long prize_description:flags.1?string until_date:int = MessageMedia;
messageMediaPaidMedia#a8852491 stars_amount:long extended_media:Vector<MessageExtendedMedia> = MessageMedia;
messageActionEmpty#b6aef7b0 = MessageAction;
messageActionChatCreate#bd47cbad title:string users:Vector<long> = MessageAction;
messageActionChatEditTitle#b5a1ce5a title:string = MessageAction;
messageActionChatEditPhoto#7fcb13a8 photo:Photo = MessageAction;
messageActionChatDeletePhoto#95e3fbef = MessageAction;
messageActionChatAddUser#15cefd00 users:Vector<long> = MessageAction;
messageActionChatDeleteUser#a43f30cc user_id:long = MessageAction;
messageActionChatJoinedByLink#31224c3 inviter_id:long = MessageAction;
messageActionChannelCreate#95d2ac92 title:string = MessageAction;
messageActionChatMigrateTo#e1037f92 channel_id:long = MessageAction;
messageActionChannelMigrateFrom#ea3948e9 title:string chat_id:long = MessageAction;
messageActionPinMessage#94bd38ed = MessageAction;
messageActionHistoryClear#9fbab604 = MessageAction;
messageActionGameScore#92a72876 game_id:long score:int = MessageAction;
messageActionPaymentSentMe#ffa00ccc flags:# recurring_init:flags.2?true recurring_used:flags.3?true currency:string total_amount:long payload:bytes info:flags.0?PaymentRequestedInfo shipping_option_id:flags.1?string charge:PaymentCharge subscription_until_date:flags.4?int = MessageAction;
messageActionPaymentSent#c624b16e flags:# recurring_init:flags.2?true recurring_used:flags.3?true currency:string total_amount:long invoice_slug:flags.0?string subscription_until_date:flags.4?int = MessageAction;
messageActionPhoneCall#80e11a7f flags:# video:flags.2?true call_id:long reason:flags.0?PhoneCallDiscardReason duration:flags.1?int = MessageAction;
messageActionScreenshotTaken#4792929b = MessageAction;
messageActionCustomAction#fae69f56 message:string = MessageAction;
messageActionBotAllowed#c516d679 flags:# attach_menu:flags.1?true from_request:flags.3?true domain:flags.0?string app:flags.2?BotApp = MessageAction;
messageActionSecureValuesSentMe#1b287353 values:Vector<SecureValue> credentials:SecureCredentialsEncrypted = MessageAction;
messageActionSecureValuesSent#d95c6154 types:Vector<SecureValueType> = MessageAction;
messageActionContactSignUp#f3f25f76 = MessageAction;
messageActionGeoProximityReached#98e0d697 from_id:Peer to_id:Peer distance:int = MessageAction;
messageActionGroupCall#7a0d7f42 flags:# call:InputGroupCall duration:flags.0?int = MessageAction;
messageActionInviteToGroupCall#502f92f7 call:InputGroupCall users:Vector<long> = MessageAction;
messageActionSetMessagesTTL#3c134d7b flags:# period:int auto_setting_from:flags.0?long = MessageAction;
messageActionGroupCallScheduled#b3a07661 call:InputGroupCall schedule_date:int = MessageAction;
messageActionSetChatTheme#aa786345 emoticon:string = MessageAction;
messageActionChatJoinedByRequest#ebbca3cb = MessageAction;
messageActionWebViewDataSentMe#47dd8079 text:string data:string = MessageAction;
messageActionWebViewDataSent#b4c38cb5 text:string = MessageAction;
messageActionGiftPremium#6c6274fa flags:# currency:string amount:long months:int crypto_currency:flags.0?string crypto_amount:flags.0?long message:flags.1?TextWithEntities = MessageAction;
messageActionTopicCreate#d999256 flags:# title:string icon_color:int icon_emoji_id:flags.0?long = MessageAction;
messageActionTopicEdit#c0944820 flags:# title:flags.0?string icon_emoji_id:flags.1?long closed:flags.2?Bool hidden:flags.3?Bool = MessageAction;
messageActionSuggestProfilePhoto#57de635e photo:Photo = MessageAction;
messageActionRequestedPeer#31518e9b button_id:int peers:Vector<Peer> = MessageAction;
messageActionSetChatWallPaper#5060a3f4 flags:# same:flags.0?true for_both:flags.1?true wallpaper:WallPaper = MessageAction;
messageActionGiftCode#56d03994 flags:# via_giveaway:flags.0?true unclaimed:flags.2?true boost_peer:flags.1?Peer months:int slug:string currency:flags.2?string amount:flags.2?long crypto_currency:flags.3?string crypto_amount:flags.3?long message:flags.4?TextWithEntities = MessageAction;
messageActionGiveawayLaunch#a80f51e4 flags:# stars:flags.0?long = MessageAction;
messageActionGiveawayResults#87e2f155 flags:# stars:flags.0?true winners_count:int unclaimed_count:int = MessageAction;
messageActionBoostApply#cc02aa6d boosts:int = MessageAction;
messageActionRequestedPeerSentMe#93b31848 button_id:int peers:Vector<RequestedPeer> = MessageAction;
messageActionPaymentRefunded#41b3e202 flags:# peer:Peer currency:string total_amount:long payload:flags.0?bytes charge:PaymentCharge = MessageAction;
messageActionGiftStars#45d5b021 flags:# currency:string amount:long stars:long crypto_currency:flags.0?string crypto_amount:flags.0?long transaction_id:flags.1?string = MessageAction;
messageActionPrizeStars#b00c47a2 flags:# unclaimed:flags.0?true stars:long transaction_id:string boost_peer:Peer giveaway_msg_id:int = MessageAction;
messageActionStarGift#4717e8a4 flags:# name_hidden:flags.0?true saved:flags.2?true converted:flags.3?true upgraded:flags.5?true refunded:flags.9?true can_upgrade:flags.10?true gift:StarGift message:flags.1?TextWithEntities convert_stars:flags.4?long upgrade_msg_id:flags.5?int upgrade_stars:flags.8?long from_id:flags.11?Peer peer:flags.12?Peer saved_id:flags.12?long = MessageAction;
messageActionStarGiftUnique#acdfcb81 flags:# upgrade:flags.0?true transferred:flags.1?true saved:flags.2?true refunded:flags.5?true gift:StarGift can_export_at:flags.3?int transfer_stars:flags.4?long from_id:flags.6?Peer peer:flags.7?Peer saved_id:flags.7?long = MessageAction;
dialog#d58a08c6 flags:# pinned:flags.2?true unread_mark:flags.3?true view_forum_as_messages:flags.6?true peer:Peer top_message:int read_inbox_max_id:int read_outbox_max_id:int unread_count:int unread_mentions_count:int unread_reactions_count:int notify_settings:PeerNotifySettings pts:flags.0?int draft:flags.1?DraftMessage folder_id:flags.4?int ttl_period:flags.5?int = Dialog;
dialogFolder#71bd134c flags:# pinned:flags.2?true folder:Folder peer:Peer top_message:int unread_muted_peers_count:int unread_unmuted_peers_count:int unread_muted_messages_count:int unread_unmuted_messages_count:int = Dialog;
photoEmpty#2331b22d id:long = Photo;
photo#fb197a65 flags:# has_stickers:flags.0?true id:long access_hash:long file_reference:bytes date:int sizes:Vector<PhotoSize> video_sizes:flags.1?Vector<VideoSize> dc_id:int = Photo;
photoSizeEmpty#e17e23c type:string = PhotoSize;
photoSize#75c78e60 type:string w:int h:int size:int = PhotoSize;
photoCachedSize#21e1ad6 type:string w:int h:int bytes:bytes = PhotoSize;
photoStrippedSize#e0b0bc2e type:string bytes:bytes = PhotoSize;
photoSizeProgressive#fa3efb95 type:string w:int h:int sizes:Vector<int> = PhotoSize;
photoPathSize#d8214d41 type:string bytes:bytes = PhotoSize;
geoPointEmpty#1117dd5f = GeoPoint;
geoPoint#b2a2f663 flags:# long:double lat:double access_hash:long accuracy_radius:flags.0?int = GeoPoint;
auth.sentCode#5e002502 flags:# type:auth.SentCodeType phone_code_hash:string next_type:flags.1?auth.CodeType timeout:flags.2?int = auth.SentCode;
auth.sentCodeSuccess#2390fe44 authorization:auth.Authorization = auth.SentCode;
auth.authorization#2ea2c0d4 flags:# setup_password_required:flags.1?true otherwise_relogin_days:flags.1?int tmp_sessions:flags.0?int future_auth_token:flags.2?bytes user:User = auth.Authorization;
auth.authorizationSignUpRequired#44747e9a flags:# terms_of_service:flags.0?help.TermsOfService = auth.Authorization;
auth.exportedAuthorization#b434e2b8 id:long bytes:bytes = auth.ExportedAuthorization;
inputNotifyPeer#b8bc5b0c peer:InputPeer = InputNotifyPeer;
inputNotifyUsers#193b4417 = InputNotifyPeer;
inputNotifyChats#4a95e84e = InputNotifyPeer;
inputNotifyBroadcasts#b1db7c7e = InputNotifyPeer;
inputNotifyForumTopic#5c467992 peer:InputPeer top_msg_id:int = InputNotifyPeer;
inputPeerNotifySettings#cacb6ae2 flags:# show_previews:flags.0?Bool silent:flags.1?Bool mute_until:flags.2?int sound:flags.3?NotificationSound stories_muted:flags.6?Bool stories_hide_sender:flags.7?Bool stories_sound:flags.8?NotificationSound = InputPeerNotifySettings;
peerNotifySettings#99622c0c flags:# show_previews:flags.0?Bool silent:flags.1?Bool mute_until:flags.2?int ios_sound:flags.3?NotificationSound android_sound:flags.4?NotificationSound other_sound:flags.5?NotificationSound stories_muted:flags.6?Bool stories_hide_sender:flags.7?Bool stories_ios_sound:flags.8?NotificationSound stories_android_sound:flags.9?NotificationSound stories_other_sound:flags.10?NotificationSound = PeerNotifySettings;
peerSettings#acd66c5e flags:# report_spam:flags.0?true add_contact:flags.1?true block_contact:flags.2?true share_contact:flags.3?true need_contacts_exception:flags.4?true report_geo:flags.5?true autoarchived:flags.7?true invite_members:flags.8?true request_chat_broadcast:flags.10?true business_bot_paused:flags.11?true business_bot_can_reply:flags.12?true geo_distance:flags.6?int request_chat_title:flags.9?string request_chat_date:flags.9?int business_bot_id:flags.13?long business_bot_manage_url:flags.13?string = PeerSettings;
wallPaper#a437c3ed id:long flags:# creator:flags.0?true default:flags.1?true pattern:flags.3?true dark:flags.4?true access_hash:long slug:string document:Document settings:flags.2?WallPaperSettings = WallPaper;
wallPaperNoFile#e0804116 id:long flags:# default:flags.1?true dark:flags.4?true settings:flags.2?WallPaperSettings = WallPaper;
inputReportReasonSpam#58dbcab8 = ReportReason;
inputReportReasonViolence#1e22c78d = ReportReason;
inputReportReasonPornography#2e59d922 = ReportReason;
inputReportReasonChildAbuse#adf44ee3 = ReportReason;
inputReportReasonOther#c1e4a2b1 = ReportReason;
inputReportReasonCopyright#9b89f93a = ReportReason;
inputReportReasonGeoIrrelevant#dbd4feed = ReportReason;
inputReportReasonFake#f5ddd6e7 = ReportReason;
inputReportReasonIllegalDrugs#a8eb2be = ReportReason;
inputReportReasonPersonalDetails#9ec7863d = ReportReason;
userFull#4d975bbc flags:# blocked:flags.0?true phone_calls_available:flags.4?true phone_calls_private:flags.5?true can_pin_message:flags.7?true has_scheduled:flags.12?true video_calls_available:flags.13?true voice_messages_forbidden:flags.20?true translations_disabled:flags.23?true stories_pinned_available:flags.26?true blocked_my_stories_from:flags.27?true wallpaper_overridden:flags.28?true contact_require_premium:flags.29?true read_dates_private:flags.30?true flags2:# sponsored_enabled:flags2.7?true can_view_revenue:flags2.9?true bot_can_manage_emoji_status:flags2.10?true id:long about:flags.1?string settings:PeerSettings personal_photo:flags.21?Photo profile_photo:flags.2?Photo fallback_photo:flags.22?Photo notify_settings:PeerNotifySettings bot_info:flags.3?BotInfo pinned_msg_id:flags.6?int common_chats_count:int folder_id:flags.11?int ttl_period:flags.14?int theme_emoticon:flags.15?string private_forward_name:flags.16?string bot_group_admin_rights:flags.17?ChatAdminRights bot_broadcast_admin_rights:flags.18?ChatAdminRights premium_gifts:flags.19?Vector<PremiumGiftOption> wallpaper:flags.24?WallPaper stories:flags.25?PeerStories business_work_hours:flags2.0?BusinessWorkHours business_location:flags2.1?BusinessLocation business_greeting_message:flags2.2?BusinessGreetingMessage business_away_message:flags2.3?BusinessAwayMessage business_intro:flags2.4?BusinessIntro birthday:flags2.5?Birthday personal_channel_id:flags2.6?long personal_channel_message:flags2.6?int stargifts_count:flags2.8?int starref_program:flags2.11?StarRefProgram bot_verification:flags2.12?BotVerification = UserFull;
contact#145ade0b user_id:long mutual:Bool = Contact;
importedContact#c13e3c50 user_id:long client_id:long = ImportedContact;
contactStatus#16d9703b user_id:long status:UserStatus = ContactStatus;
contacts.contactsNotModified#b74ba9d2 = contacts.Contacts;
contacts.contacts#eae87e42 contacts:Vector<Contact> saved_count:int users:Vector<User> = contacts.Contacts;
contacts.importedContacts#77d01c3b imported:Vector<ImportedContact> popular_invites:Vector<PopularContact> retry_contacts:Vector<long> users:Vector<User> = contacts.ImportedContacts;
contacts.blocked#ade1591 blocked:Vector<PeerBlocked> chats:Vector<Chat> users:Vector<User> = contacts.Blocked;
contacts.blockedSlice#e1664194 count:int blocked:Vector<PeerBlocked> chats:Vector<Chat> users:Vector<User> = contacts.Blocked;
messages.dialogs#15ba6c40 dialogs:Vector<Dialog> messages:Vector<Message> chats:Vector<Chat> users:Vector<User> = messages.Dialogs;
messages.dialogsSlice#71e094f3 count:int dialogs:Vector<Dialog> messages:Vector<Message> chats:Vector<Chat> users:Vector<User> = messages.Dialogs;
messages.dialogsNotModified#f0e3e596 count:int = messages.Dialogs;
messages.messages#8c718e87 messages:Vector<Message> chats:Vector<Chat> users:Vector<User> = messages.Messages;
messages.messagesSlice#3a54685e flags:# inexact:flags.1?true count:int next_rate:flags.0?int offset_id_offset:flags.2?int messages:Vector<Message> chats:Vector<Chat> users:Vector<User> = messages.Messages;
messages.channelMessages#c776ba4e flags:# inexact:flags.1?true pts:int count:int offset_id_offset:flags.2?int messages:Vector<Message> topics:Vector<ForumTopic> chats:Vector<Chat> users:Vector<User> = messages.Messages;
messages.messagesNotModified#74535f21 count:int = messages.Messages;
messages.chats#64ff9fd5 chats:Vector<Chat> = messages.Chats;
messages.chatsSlice#9cd81144 count:int chats:Vector<Chat> = messages.Chats;
messages.chatFull#e5d7d19c full_chat:ChatFull chats:Vector<Chat> users:Vector<User> = messages.ChatFull;
messages.affectedHistory#b45c69d1 pts:int pts_count:int offset:int = messages.AffectedHistory;
inputMessagesFilterEmpty#57e2f66c = MessagesFilter;
inputMessagesFilterPhotos#9609a51c = MessagesFilter;
inputMessagesFilterVideo#9fc00e65 = MessagesFilter;
inputMessagesFilterPhotoVideo#56e9f0e4 = MessagesFilter;
inputMessagesFilterDocument#9eddf188 = MessagesFilter;
inputMessagesFilterUrl#7ef0dd87 = MessagesFilter;
inputMessagesFilterGif#ffc86587 = MessagesFilter;
inputMessagesFilterVoice#50f5c392 = MessagesFilter;
inputMessagesFilterMusic#3751b49e = MessagesFilter;
inputMessagesFilterChatPhotos#3a20ecb8 = MessagesFilter;
inputMessagesFilterPhoneCalls#80c99768 flags:# missed:flags.0?true = MessagesFilter;
inputMessagesFilterRoundVoice#7a7c17a4 = MessagesFilter;
inputMessagesFilterRoundVideo#b549da53 = MessagesFilter;
inputMessagesFilterMyMentions#c1f8e69a = MessagesFilter;
inputMessagesFilterGeo#e7026d0d = MessagesFilter;
inputMessagesFilterContacts#e062db83 = MessagesFilter;
inputMessagesFilterPinned#1bb00451 = MessagesFilter;
updateNewMessage#1f2b0afd message:Message pts:int pts_count:int = Update;
updateMessageID#4e90bfd6 id:int random_id:long = Update;
updateDeleteMessages#a20db0e5 messages:Vector<int> pts:int pts_count:int = Update;
updateUserTyping#c01e857f user_id:long action:SendMessageAction = Update;
updateChatUserTyping#83487af0 chat_id:long from_id:Peer action:SendMessageAction = Update;
updateChatParticipants#7761198 participants:ChatParticipants = Update;
updateUserStatus#e5bdf8de user_id:long status:UserStatus = Update;
updateUserName#a7848924 user_id:long first_name:string last_name:string usernames:Vector<Username> = Update;
updateNewAuthorization#8951abef flags:# unconfirmed:flags.0?true hash:long date:flags.0?int device:flags.0?string location:flags.0?string = Update;
updateNewEncryptedMessage#12bcbd9a message:EncryptedMessage qts:int = Update;
updateEncryptedChatTyping#1710f156 chat_id:int = Update;
updateEncryption#b4a2e88d chat:EncryptedChat date:int = Update;
updateEncryptedMessagesRead#38fe25b7 chat_id:int max_date:int date:int = Update;
updateChatParticipantAdd#3dda5451 chat_id:long user_id:long inviter_id:long date:int version:int = Update;
updateChatParticipantDelete#e32f3d77 chat_id:long user_id:long version:int = Update;
updateDcOptions#8e5e9873 dc_options:Vector<DcOption> = Update;
updateNotifySettings#bec268ef peer:NotifyPeer notify_settings:PeerNotifySettings = Update;
updateServiceNotification#ebe46819 flags:# popup:flags.0?true invert_media:flags.2?true inbox_date:flags.1?int type:string message:string media:MessageMedia entities:Vector<MessageEntity> = Update;
updatePrivacy#ee3b272a key:PrivacyKey rules:Vector<PrivacyRule> = Update;
updateUserPhone#5492a13 user_id:long phone:string = Update;
updateReadHistoryInbox#9c974fdf flags:# folder_id:flags.0?int peer:Peer max_id:int still_unread_count:int pts:int pts_count:int = Update;
updateReadHistoryOutbox#2f2f21bf peer:Peer max_id:int pts:int pts_count:int = Update;
updateWebPage#7f891213 webpage:WebPage pts:int pts_count:int = Update;
updateReadMessagesContents#f8227181 flags:# messages:Vector<int> pts:int pts_count:int date:flags.0?int = Update;
updateChannelTooLong#108d941f flags:# channel_id:long pts:flags.0?int = Update;
updateChannel#635b4c09 channel_id:long = Update;
updateNewChannelMessage#62ba04d9 message:Message pts:int pts_count:int = Update;
updateReadChannelInbox#922e6e10 flags:# folder_id:flags.0?int channel_id:long max_id:int still_unread_count:int pts:int = Update;
updateDeleteChannelMessages#c32d5b12 channel_id:long messages:Vector<int> pts:int pts_count:int = Update;
updateChannelMessageViews#f226ac08 channel_id:long id:int views:int = Update;
updateChatParticipantAdmin#d7ca61a2 chat_id:long user_id:long is_admin:Bool version:int = Update;
updateNewStickerSet#688a30aa stickerset:messages.StickerSet = Update;
updateStickerSetsOrder#bb2d201 flags:# masks:flags.0?true emojis:flags.1?true order:Vector<long> = Update;
updateStickerSets#31c24808 flags:# masks:flags.0?true emojis:flags.1?true = Update;
updateSavedGifs#9375341e = Update;
updateBotInlineQuery#496f379c flags:# query_id:long user_id:long query:string geo:flags.0?GeoPoint peer_type:flags.1?InlineQueryPeerType offset:string = Update;
updateBotInlineSend#12f12a07 flags:# user_id:long query:string geo:flags.0?GeoPoint id:string msg_id:flags.1?InputBotInlineMessageID = Update;
updateEditChannelMessage#1b3f4df7 message:Message pts:int pts_count:int = Update;
updateBotCallbackQuery#b9cfc48d flags:# query_id:long user_id:long peer:Peer msg_id:int chat_instance:long data:flags.0?bytes game_short_name:flags.1?string = Update;
updateEditMessage#e40370a3 message:Message pts:int pts_count:int = Update;
updateInlineBotCallbackQuery#691e9052 flags:# query_id:long user_id:long msg_id:InputBotInlineMessageID chat_instance:long data:flags.0?bytes game_short_name:flags.1?string = Update;
updateReadChannelOutbox#b75f99a9 channel_id:long max_id:int = Update;
updateDraftMessage#1b49ec6d flags:# peer:Peer top_msg_id:flags.0?int draft:DraftMessage = Update;
updateReadFeaturedStickers#571d2742 = Update;
updateRecentStickers#9a422c20 = Update;
updateConfig#a229dd06 = Update;
updatePtsChanged#3354678f = Update;
updateChannelWebPage#2f2ba99f channel_id:long webpage:WebPage pts:int pts_count:int = Update;
updateDialogPinned#6e6fe51c flags:# pinned:flags.0?true folder_id:flags.1?int peer:DialogPeer = Update;
updatePinnedDialogs#fa0f3ca2 flags:# folder_id:flags.1?int order:flags.0?Vector<DialogPeer> = Update;
updateBotWebhookJSON#8317c0c3 data:DataJSON = Update;
updateBotWebhookJSONQuery#9b9240a6 query_id:long data:DataJSON timeout:int = Update;
updateBotShippingQuery#b5aefd7d query_id:long user_id:long payload:bytes shipping_address:PostAddress = Update;
updateBotPrecheckoutQuery#8caa9a96 flags:# query_id:long user_id:long payload:bytes info:flags.0?PaymentRequestedInfo shipping_option_id:flags.1?string currency:string total_amount:long = Update;
updatePhoneCall#ab0f6b1e phone_call:PhoneCall = Update;
updateLangPackTooLong#46560264 lang_code:string = Update;
updateLangPack#56022f4d difference:LangPackDifference = Update;
updateFavedStickers#e511996d = Update;
updateChannelReadMessagesContents#ea29055d flags:# channel_id:long top_msg_id:flags.0?int messages:Vector<int> = Update;
updateContactsReset#7084a7be = Update;
updateChannelAvailableMessages#b23fc698 channel_id:long available_min_id:int = Update;
updateDialogUnreadMark#e16459c3 flags:# unread:flags.0?true peer:DialogPeer = Update;
updateMessagePoll#aca1657b flags:# poll_id:long poll:flags.0?Poll results:PollResults = Update;
updateChatDefaultBannedRights#54c01850 peer:Peer default_banned_rights:ChatBannedRights version:int = Update;
updateFolderPeers#19360dc0 folder_peers:Vector<FolderPeer> pts:int pts_count:int = Update;
updatePeerSettings#6a7e7366 peer:Peer settings:PeerSettings = Update;
updatePeerLocated#b4afcfb0 peers:Vector<PeerLocated> = Update;
updateNewScheduledMessage#39a51dfb message:Message = Update;
updateDeleteScheduledMessages#f2a71983 flags:# peer:Peer messages:Vector<int> sent_messages:flags.0?Vector<int> = Update;
updateTheme#8216fba3 theme:Theme = Update;
updateGeoLiveViewed#871fb939 peer:Peer msg_id:int = Update;
updateLoginToken#564fe691 = Update;
updateMessagePollVote#24f40e77 poll_id:long peer:Peer options:Vector<bytes> qts:int = Update;
updateDialogFilter#26ffde7d flags:# id:int filter:flags.0?DialogFilter = Update;
updateDialogFilterOrder#a5d72105 order:Vector<int> = Update;
updateDialogFilters#3504914f = Update;
updatePhoneCallSignalingData#2661bf09 phone_call_id:long data:bytes = Update;
updateChannelMessageForwards#d29a27f4 channel_id:long id:int forwards:int = Update;
updateReadChannelDiscussionInbox#d6b19546 flags:# channel_id:long top_msg_id:int read_max_id:int broadcast_id:flags.0?long broadcast_post:flags.0?int = Update;
updateReadChannelDiscussionOutbox#695c9e7c channel_id:long top_msg_id:int read_max_id:int = Update;
updatePeerBlocked#ebe07752 flags:# blocked:flags.0?true blocked_my_stories_from:flags.1?true peer_id:Peer = Update;
updateChannelUserTyping#8c88c923 flags:# channel_id:long top_msg_id:flags.0?int from_id:Peer action:SendMessageAction = Update;
updatePinnedMessages#ed85eab5 flags:# pinned:flags.0?true peer:Peer messages:Vector<int> pts:int pts_count:int = Update;
updatePinnedChannelMessages#5bb98608 flags:# pinned:flags.0?true channel_id:long messages:Vector<int> pts:int pts_count:int = Update;
updateChat#f89a6a4e chat_id:long = Update;
updateGroupCallParticipants#f2ebdb4e call:InputGroupCall participants:Vector<GroupCallParticipant> version:int = Update;
updateGroupCall#97d64341 flags:# chat_id:flags.0?long call:GroupCall = Update;
updatePeerHistoryTTL#bb9bb9a5 flags:# peer:Peer ttl_period:flags.0?int = Update;
updateChatParticipant#d087663a flags:# chat_id:long date:int actor_id:long user_id:long prev_participant:flags.0?ChatParticipant new_participant:flags.1?ChatParticipant invite:flags.2?ExportedChatInvite qts:int = Update;
updateChannelParticipant#985d3abb flags:# via_chatlist:flags.3?true channel_id:long date:int actor_id:long user_id:long prev_participant:flags.0?ChannelParticipant new_participant:flags.1?ChannelParticipant invite:flags.2?ExportedChatInvite qts:int = Update;
updateBotStopped#c4870a49 user_id:long date:int stopped:Bool qts:int = Update;
updateGroupCallConnection#b783982 flags:# presentation:flags.0?true params:DataJSON = Update;
updateBotCommands#4d712f2e peer:Peer bot_id:long commands:Vector<BotCommand> = Update;
updatePendingJoinRequests#7063c3db peer:Peer requests_pending:int recent_requesters:Vector<long> = Update;
updateBotChatInviteRequester#11dfa986 peer:Peer date:int user_id:long about:string invite:ExportedChatInvite qts:int = Update;
updateMessageReactions#5e1b3cb8 flags:# peer:Peer msg_id:int top_msg_id:flags.0?int reactions:MessageReactions = Update;
updateAttachMenuBots#17b7a20b = Update;
updateWebViewResultSent#1592b79d query_id:long = Update;
updateBotMenuButton#14b85813 bot_id:long button:BotMenuButton = Update;
updateSavedRingtones#74d8be99 = Update;
updateTranscribedAudio#84cd5a flags:# pending:flags.0?true peer:Peer msg_id:int transcription_id:long text:string = Update;
updateReadFeaturedEmojiStickers#fb4c496c = Update;
updateUserEmojiStatus#28373599 user_id:long emoji_status:EmojiStatus = Update;
updateRecentEmojiStatuses#30f443db = Update;
updateRecentReactions#6f7863f4 = Update;
updateMoveStickerSetToTop#86fccf85 flags:# masks:flags.0?true emojis:flags.1?true stickerset:long = Update;
updateMessageExtendedMedia#d5a41724 peer:Peer msg_id:int extended_media:Vector<MessageExtendedMedia> = Update;
updateChannelPinnedTopic#192efbe3 flags:# pinned:flags.0?true channel_id:long topic_id:int = Update;
updateChannelPinnedTopics#fe198602 flags:# channel_id:long order:flags.0?Vector<int> = Update;
updateUser#20529438 user_id:long = Update;
updateAutoSaveSettings#ec05b097 = Update;
updateStory#75b3b798 peer:Peer story:StoryItem = Update;
updateReadStories#f74e932b peer:Peer max_id:int = Update;
updateStoryID#1bf335b9 id:int random_id:long = Update;
updateStoriesStealthMode#2c084dc1 stealth_mode:StoriesStealthMode = Update;
updateSentStoryReaction#7d627683 peer:Peer story_id:int reaction:Reaction = Update;
updateBotChatBoost#904dd49c peer:Peer boost:Boost qts:int = Update;
updateChannelViewForumAsMessages#7b68920 channel_id:long enabled:Bool = Update;
updatePeerWallpaper#ae3f101d flags:# wallpaper_overridden:flags.1?true peer:Peer wallpaper:flags.0?WallPaper = Update;
updateBotMessageReaction#ac21d3ce peer:Peer msg_id:int date:int actor:Peer old_reactions:Vector<Reaction> new_reactions:Vector<Reaction> qts:int = Update;
updateBotMessageReactions#9cb7759 peer:Peer msg_id:int date:int reactions:Vector<ReactionCount> qts:int = Update;
updateSavedDialogPinned#aeaf9e74 flags:# pinned:flags.0?true peer:DialogPeer = Update;
updatePinnedSavedDialogs#686c85a6 flags:# order:flags.0?Vector<DialogPeer> = Update;
updateSavedReactionTags#39c67432 = Update;
updateSmsJob#f16269d4 job_id:string = Update;
updateQuickReplies#f9470ab2 quick_replies:Vector<QuickReply> = Update;
updateNewQuickReply#f53da717 quick_reply:QuickReply = Update;
updateDeleteQuickReply#53e6f1ec shortcut_id:int = Update;
updateQuickReplyMessage#3e050d0f message:Message = Update;
updateDeleteQuickReplyMessages#566fe7cd shortcut_id:int messages:Vector<int> = Update;
updateBotBusinessConnect#8ae5c97a connection:BotBusinessConnection qts:int = Update;
updateBotNewBusinessMessage#9ddb347c flags:# connection_id:string message:Message reply_to_message:flags.0?Message qts:int = Update;
updateBotEditBusinessMessage#7df587c flags:# connection_id:string message:Message reply_to_message:flags.0?Message qts:int = Update;
updateBotDeleteBusinessMessage#a02a982e connection_id:string peer:Peer messages:Vector<int> qts:int = Update;
updateNewStoryReaction#1824e40b story_id:int peer:Peer reaction:Reaction = Update;
updateBroadcastRevenueTransactions#dfd961f5 peer:Peer balances:BroadcastRevenueBalances = Update;
updateStarsBalance#4e80a379 balance:StarsAmount = Update;
updateBusinessBotCallbackQuery#1ea2fda7 flags:# query_id:long user_id:long connection_id:string message:Message reply_to_message:flags.2?Message chat_instance:long data:flags.0?bytes = Update;
updateStarsRevenueStatus#a584b019 peer:Peer status:StarsRevenueStatus = Update;
updateBotPurchasedPaidMedia#283bd312 user_id:long payload:string qts:int = Update;
updatePaidReactionPrivacy#51ca7aec private:Bool = Update;
updates.state#a56c2a3e pts:int qts:int date:int seq:int unread_count:int = updates.State;
updates.differenceEmpty#5d75a138 date:int seq:int = updates.Difference;
updates.difference#f49ca0 new_messages:Vector<Message> new_encrypted_messages:Vector<EncryptedMessage> other_updates:Vector<Update> chats:Vector<Chat> users:Vector<User> state:updates.State = updates.Difference;
updates.differenceSlice#a8fb1981 new_messages:Vector<Message> new_encrypted_messages:Vector<EncryptedMessage> other_updates:Vector<Update> chats:Vector<Chat> users:Vector<User> intermediate_state:updates.State = updates.Difference;
updates.differenceTooLong#4afe8f6d pts:int = updates.Difference;
updatesTooLong#e317af7e = Updates;
updateShortMessage#313bc7f8 flags:# out:flags.1?true mentioned:flags.4?true media_unread:flags.5?true silent:flags.13?true id:int user_id:long message:string pts:int pts_count:int date:int fwd_from:flags.2?MessageFwdHeader via_bot_id:flags.11?long reply_to:flags.3?MessageReplyHeader entities:flags.7?Vector<MessageEntity> ttl_period:flags.25?int = Updates;
updateShortChatMessage#4d6deea5 flags:# out:flags.1?true mentioned:flags.4?true media_unread:flags.5?true silent:flags.13?true id:int from_id:long chat_id:long message:string pts:int pts_count:int date:int fwd_from:flags.2?MessageFwdHeader via_bot_id:flags.11?long reply_to:flags.3?MessageReplyHeader entities:flags.7?Vector<MessageEntity> ttl_period:flags.25?int = Updates;
updateShort#78d4dec1 update:Update date:int = Updates;
updatesCombined#725b04c3 updates:Vector<Update> users:Vector<User> chats:Vector<Chat> date:int seq_start:int seq:int = Updates;
updates#74ae4240 updates:Vector<Update> users:Vector<User> chats:Vector<Chat> date:int seq:int = Updates;
updateShortSentMessage#9015e101 flags:# out:flags.1?true id:int pts:int pts_count:int date:int media:flags.9?MessageMedia entities:flags.7?Vector<MessageEntity> ttl_period:flags.25?int = Updates;
photos.photos#8dca6aa5 photos:Vector<Photo> users:Vector<User> = photos.Photos;
photos.photosSlice#15051f54 count:int photos:Vector<Photo> users:Vector<User> = photos.Photos;
photos.photo#20212ca8 photo:Photo users:Vector<User> = photos.Photo;
upload.file#96a18d5 type:storage.FileType mtime:int bytes:bytes = upload.File;
upload.fileCdnRedirect#f18cda44 dc_id:int file_token:bytes encryption_key:bytes encryption_iv:bytes file_hashes:Vector<FileHash> = upload.File;
dcOption#18b7a10d flags:# ipv6:flags.0?true media_only:flags.1?true tcpo_only:flags.2?true cdn:flags.3?true static:flags.4?true this_port_only:flags.5?true id:int ip_address:string port:int secret:flags.10?bytes = DcOption;
config#cc1a241e flags:# default_p2p_contacts:flags.3?true preload_featured_stickers:flags.4?true revoke_pm_inbox:flags.6?true blocked_mode:flags.8?true force_try_ipv6:flags.14?true date:int expires:int test_mode:Bool this_dc:int dc_options:Vector<DcOption> dc_txt_domain_name:string chat_size_max:int megagroup_size_max:int forwarded_count_max:int online_update_period_ms:int offline_blur_timeout_ms:int offline_idle_timeout_ms:int online_cloud_timeout_ms:int notify_cloud_delay_ms:int notify_default_delay_ms:int push_chat_period_ms:int push_chat_limit:int edit_time_limit:int revoke_time_limit:int revoke_pm_time_limit:int rating_e_decay:int stickers_recent_limit:int channels_read_media_period:int tmp_sessions:flags.0?int call_receive_timeout_ms:int call_ring_timeout_ms:int call_connect_timeout_ms:int call_packet_timeout_ms:int me_url_prefix:string autoupdate_url_prefix:flags.7?string gif_search_username:flags.9?string venue_search_username:flags.10?string img_search_username:flags.11?string static_maps_provider:flags.12?string caption_length_max:int message_length_max:int webfile_dc_id:int suggested_lang_code:flags.2?string lang_pack_version:flags.2?int base_lang_pack_version:flags.2?int reactions_default:flags.15?Reaction autologin_token:flags.16?string = Config;
nearestDc#8e1a1775 country:string this_dc:int nearest_dc:int = NearestDc;
help.appUpdate#ccbbce30 flags:# can_not_skip:flags.0?true id:int version:string text:string entities:Vector<MessageEntity> document:flags.1?Document url:flags.2?string sticker:flags.3?Document = help.AppUpdate;
help.noAppUpdate#c45a6536 = help.AppUpdate;
help.inviteText#18cb9f78 message:string = help.InviteText;
encryptedChatEmpty#ab7ec0a0 id:int = EncryptedChat;
encryptedChatWaiting#66b25953 id:int access_hash:long date:int admin_id:long participant_id:long = EncryptedChat;
encryptedChatRequested#48f1d94c flags:# folder_id:flags.0?int id:int access_hash:long date:int admin_id:long participant_id:long g_a:bytes = EncryptedChat;
encryptedChat#61f0d4c7 id:int access_hash:long date:int admin_id:long participant_id:long g_a_or_b:bytes key_fingerprint:long = EncryptedChat;
encryptedChatDiscarded#1e1c7c45 flags:# history_deleted:flags.0?true id:int = EncryptedChat;
inputEncryptedChat#f141b5e1 chat_id:int access_hash:long = InputEncryptedChat;
encryptedFileEmpty#c21f497e = EncryptedFile;
encryptedFile#a8008cd8 id:long access_hash:long size:long dc_id:int key_fingerprint:int = EncryptedFile;
inputEncryptedFileEmpty#1837c364 = InputEncryptedFile;
inputEncryptedFileUploaded#64bd0306 id:long parts:int md5_checksum:string key_fingerprint:int = InputEncryptedFile;
inputEncryptedFile#5a17b5e5 id:long access_hash:long = InputEncryptedFile;
inputEncryptedFileBigUploaded#2dc173c8 id:long parts:int key_fingerprint:int = InputEncryptedFile;
encryptedMessage#ed18c118 random_id:long chat_id:int date:int bytes:bytes file:EncryptedFile = EncryptedMessage;
encryptedMessageService#23734b06 random_id:long chat_id:int date:int bytes:bytes = EncryptedMessage;
messages.dhConfigNotModified#c0e24635 random:bytes = messages.DhConfig;
messages.dhConfig#2c221edd g:int p:bytes version:int random:bytes = messages.DhConfig;
messages.sentEncryptedMessage#560f8935 date:int = messages.SentEncryptedMessage;
messages.sentEncryptedFile#9493ff32 date:int file:EncryptedFile = messages.SentEncryptedMessage;
inputDocumentEmpty#72f0eaae = InputDocument;
inputDocument#1abfb575 id:long access_hash:long file_reference:bytes = InputDocument;
documentEmpty#36f8c871 id:long = Document;
document#8fd4c4d8 flags:# id:long access_hash:long file_reference:bytes date:int mime_type:string size:long thumbs:flags.0?Vector<PhotoSize> video_thumbs:flags.1?Vector<VideoSize> dc_id:int attributes:Vector<DocumentAttribute> = Document;
help.support#17c6b5f6 phone_number:string user:User = help.Support;
notifyPeer#9fd40bd8 peer:Peer = NotifyPeer;
notifyUsers#b4c83b4c = NotifyPeer;
notifyChats#c007cec3 = NotifyPeer;
notifyBroadcasts#d612e8ef = NotifyPeer;
notifyForumTopic#226e6308 peer:Peer top_msg_id:int = NotifyPeer;
sendMessageTypingAction#16bf744e = SendMessageAction;
sendMessageCancelAction#fd5ec8f5 = SendMessageAction;
sendMessageRecordVideoAction#a187d66f = SendMessageAction;
sendMessageUploadVideoAction#e9763aec progress:int = SendMessageAction;
sendMessageRecordAudioAction#d52f73f7 = SendMessageAction;
sendMessageUploadAudioAction#f351d7ab progress:int = SendMessageAction;
sendMessageUploadPhotoAction#d1d34a26 progress:int = SendMessageAction;
sendMessageUploadDocumentAction#aa0cd9e4 progress:int = SendMessageAction;
sendMessageGeoLocationAction#176f8ba1 = SendMessageAction;
sendMessageChooseContactAction#628cbc6f = SendMessageAction;
sendMessageGamePlayAction#dd6a8f48 = SendMessageAction;
sendMessageRecordRoundAction#88f27fbc = SendMessageAction;
sendMessageUploadRoundAction#243e1c66 progress:int = SendMessageAction;
speakingInGroupCallAction#d92c2285 = SendMessageAction;
sendMessageHistoryImportAction#dbda9246 progress:int = SendMessageAction;
sendMessageChooseStickerAction#b05ac6b1 = SendMessageAction;
sendMessageEmojiInteraction#25972bcb emoticon:string msg_id:int interaction:DataJSON = SendMessageAction;
sendMessageEmojiInteractionSeen#b665902e emoticon:string = SendMessageAction;
contacts.found#b3134d9d my_results:Vector<Peer> results:Vector<Peer> chats:Vector<Chat> users:Vector<User> = contacts.Found;
inputPrivacyKeyStatusTimestamp#4f96cb18 = InputPrivacyKey;
inputPrivacyKeyChatInvite#bdfb0426 = InputPrivacyKey;
inputPrivacyKeyPhoneCall#fabadc5f = InputPrivacyKey;
inputPrivacyKeyPhoneP2P#db9e70d2 = InputPrivacyKey;
inputPrivacyKeyForwards#a4dd4c08 = InputPrivacyKey;
inputPrivacyKeyProfilePhoto#5719bacc = InputPrivacyKey;
inputPrivacyKeyPhoneNumber#352dafa = InputPrivacyKey;
inputPrivacyKeyAddedByPhone#d1219bdd = InputPrivacyKey;
inputPrivacyKeyVoiceMessages#aee69d68 = InputPrivacyKey;
inputPrivacyKeyAbout#3823cc40 = InputPrivacyKey;
inputPrivacyKeyBirthday#d65a11cc = InputPrivacyKey;
inputPrivacyKeyStarGiftsAutoSave#e1732341 = InputPrivacyKey;
privacyKeyStatusTimestamp#bc2eab30 = PrivacyKey;
privacyKeyChatInvite#500e6dfa = PrivacyKey;
privacyKeyPhoneCall#3d662b7b = PrivacyKey;
privacyKeyPhoneP2P#39491cc8 = PrivacyKey;
privacyKeyForwards#69ec56a3 = PrivacyKey;
privacyKeyProfilePhoto#96151fed = PrivacyKey;
privacyKeyPhoneNumber#d19ae46d = PrivacyKey;
privacyKeyAddedByPhone#42ffd42b = PrivacyKey;
privacyKeyVoiceMessages#697f414 = PrivacyKey;
privacyKeyAbout#a486b761 = PrivacyKey;
privacyKeyBirthday#2000a518 = PrivacyKey;
privacyKeyStarGiftsAutoSave#2ca4fdf8 = PrivacyKey;
inputPrivacyValueAllowContacts#d09e07b = InputPrivacyRule;
inputPrivacyValueAllowAll#184b35ce = InputPrivacyRule;
inputPrivacyValueAllowUsers#131cc67f users:Vector<InputUser> = InputPrivacyRule;
inputPrivacyValueDisallowContacts#ba52007 = InputPrivacyRule;
inputPrivacyValueDisallowAll#d66b66c9 = InputPrivacyRule;
inputPrivacyValueDisallowUsers#90110467 users:Vector<InputUser> = InputPrivacyRule;
inputPrivacyValueAllowChatParticipants#840649cf chats:Vector<long> = InputPrivacyRule;
inputPrivacyValueDisallowChatParticipants#e94f0f86 chats:Vector<long> = InputPrivacyRule;
inputPrivacyValueAllowCloseFriends#2f453e49 = InputPrivacyRule;
inputPrivacyValueAllowPremium#77cdc9f1 = InputPrivacyRule;
inputPrivacyValueAllowBots#5a4fcce5 = InputPrivacyRule;
inputPrivacyValueDisallowBots#c4e57915 = InputPrivacyRule;
privacyValueAllowContacts#fffe1bac = PrivacyRule;
privacyValueAllowAll#65427b82 = PrivacyRule;
privacyValueAllowUsers#b8905fb2 users:Vector<long> = PrivacyRule;
privacyValueDisallowContacts#f888fa1a = PrivacyRule;
privacyValueDisallowAll#8b73e763 = PrivacyRule;
privacyValueDisallowUsers#e4621141 users:Vector<long> = PrivacyRule;
privacyValueAllowChatParticipants#6b134e8e chats:Vector<long> = PrivacyRule;
privacyValueDisallowChatParticipants#41c87565 chats:Vector<long> = PrivacyRule;
privacyValueAllowCloseFriends#f7e8d89b = PrivacyRule;
privacyValueAllowPremium#ece9814b = PrivacyRule;
privacyValueAllowBots#21461b5d = PrivacyRule;
privacyValueDisallowBots#f6a5f82f = PrivacyRule;
account.privacyRules#50a04e45 rules:Vector<PrivacyRule> chats:Vector<Chat> users:Vector<User> = account.PrivacyRules;
accountDaysTTL#b8d0afdf days:int = AccountDaysTTL;
documentAttributeImageSize#6c37c15c w:int h:int = DocumentAttribute;
documentAttributeAnimated#11b58939 = DocumentAttribute;
documentAttributeSticker#6319d612 flags:# mask:flags.1?true alt:string stickerset:InputStickerSet mask_coords:flags.0?MaskCoords = DocumentAttribute;
documentAttributeVideo#43c57c48 flags:# round_message:flags.0?true supports_streaming:flags.1?true nosound:flags.3?true duration:double w:int h:int preload_prefix_size:flags.2?int video_start_ts:flags.4?double video_codec:flags.5?string = DocumentAttribute;
documentAttributeAudio#9852f9c6 flags:# voice:flags.10?true duration:int title:flags.0?string performer:flags.1?string waveform:flags.2?bytes = DocumentAttribute;
documentAttributeFilename#15590068 file_name:string = DocumentAttribute;
documentAttributeHasStickers#9801d2f7 = DocumentAttribute;
documentAttributeCustomEmoji#fd149899 flags:# free:flags.0?true text_color:flags.1?true alt:string stickerset:InputStickerSet = DocumentAttribute;
messages.stickersNotModified#f1749a22 = messages.Stickers;
messages.stickers#30a6ec7e hash:long stickers:Vector<Document> = messages.Stickers;
stickerPack#12b299d4 emoticon:string documents:Vector<long> = StickerPack;
messages.allStickersNotModified#e86602c3 = messages.AllStickers;
messages.allStickers#cdbbcebb hash:long sets:Vector<StickerSet> = messages.AllStickers;
messages.affectedMessages#84d19185 pts:int pts_count:int = messages.AffectedMessages;
webPageEmpty#211a1788 flags:# id:long url:flags.0?string = WebPage;
webPagePending#b0d13e47 flags:# id:long url:flags.0?string date:int = WebPage;
webPage#e89c45b2 flags:# has_large_media:flags.13?true id:long url:string display_url:string hash:int type:flags.0?string site_name:flags.1?string title:flags.2?string description:flags.3?string photo:flags.4?Photo embed_url:flags.5?string embed_type:flags.5?string embed_width:flags.6?int embed_height:flags.6?int duration:flags.7?int author:flags.8?string document:flags.9?Document cached_page:flags.10?Page attributes:flags.12?Vector<WebPageAttribute> = WebPage;
webPageNotModified#7311ca11 flags:# cached_page_views:flags.0?int = WebPage;
authorization#ad01d61d flags:# current:flags.0?true official_app:flags.1?true password_pending:flags.2?true encrypted_requests_disabled:flags.3?true call_requests_disabled:flags.4?true unconfirmed:flags.5?true hash:long device_model:string platform:string system_version:string api_id:int app_name:string app_version:string date_created:int date_active:int ip:string country:string region:string = Authorization;
account.authorizations#4bff8ea0 authorization_ttl_days:int authorizations:Vector<Authorization> = account.Authorizations;
account.password#957b50fb flags:# has_recovery:flags.0?true has_secure_values:flags.1?true has_password:flags.2?true current_algo:flags.2?PasswordKdfAlgo srp_B:flags.2?bytes srp_id:flags.2?long hint:flags.3?string email_unconfirmed_pattern:flags.4?string new_algo:PasswordKdfAlgo new_secure_algo:SecurePasswordKdfAlgo secure_random:bytes pending_reset_date:flags.5?int login_email_pattern:flags.6?string = account.Password;
account.passwordSettings#9a5c33e5 flags:# email:flags.0?string secure_settings:flags.1?SecureSecretSettings = account.PasswordSettings;
account.passwordInputSettings#c23727c9 flags:# new_algo:flags.0?PasswordKdfAlgo new_password_hash:flags.0?bytes hint:flags.0?string email:flags.1?string new_secure_settings:flags.2?SecureSecretSettings = account.PasswordInputSettings;
auth.passwordRecovery#137948a5 email_pattern:string = auth.PasswordRecovery;
receivedNotifyMessage#a384b779 id:int flags:int = ReceivedNotifyMessage;
chatInviteExported#a22cbd96 flags:# revoked:flags.0?true permanent:flags.5?true request_needed:flags.6?true link:string admin_id:long date:int start_date:flags.4?int expire_date:flags.1?int usage_limit:flags.2?int usage:flags.3?int requested:flags.7?int subscription_expired:flags.10?int title:flags.8?string subscription_pricing:flags.9?StarsSubscriptionPricing = ExportedChatInvite;
chatInvitePublicJoinRequests#ed107ab7 = ExportedChatInvite;
chatInviteAlready#5a686d7c chat:Chat = ChatInvite;
chatInvite#5c9d3702 flags:# channel:flags.0?true broadcast:flags.1?true public:flags.2?true megagroup:flags.3?true request_needed:flags.6?true verified:flags.7?true scam:flags.8?true fake:flags.9?true can_refulfill_subscription:flags.11?true title:string about:flags.5?string photo:Photo participants_count:int participants:flags.4?Vector<User> color:int subscription_pricing:flags.10?StarsSubscriptionPricing subscription_form_id:flags.12?long bot_verification:flags.13?BotVerification = ChatInvite;
chatInvitePeek#61695cb0 chat:Chat expires:int = ChatInvite;
inputStickerSetEmpty#ffb62b95 = InputStickerSet;
inputStickerSetID#9de7a269 id:long access_hash:long = InputStickerSet;
inputStickerSetShortName#861cc8a0 short_name:string = InputStickerSet;
inputStickerSetAnimatedEmoji#28703c8 = InputStickerSet;
inputStickerSetDice#e67f520e emoticon:string = InputStickerSet;
inputStickerSetAnimatedEmojiAnimations#cde3739 = InputStickerSet;
inputStickerSetPremiumGifts#c88b3b02 = InputStickerSet;
inputStickerSetEmojiGenericAnimations#4c4d4ce = InputStickerSet;
inputStickerSetEmojiDefaultStatuses#29d0f5ee = InputStickerSet;
inputStickerSetEmojiDefaultTopicIcons#44c1f8e9 = InputStickerSet;
inputStickerSetEmojiChannelDefaultStatuses#49748553 = InputStickerSet;
stickerSet#2dd14edc flags:# archived:flags.1?true official:flags.2?true masks:flags.3?true emojis:flags.7?true text_color:flags.9?true channel_emoji_status:flags.10?true creator:flags.11?true installed_date:flags.0?int id:long access_hash:long title:string short_name:string thumbs:flags.4?Vector<PhotoSize> thumb_dc_id:flags.4?int thumb_version:flags.4?int thumb_document_id:flags.8?long count:int hash:int = StickerSet;
messages.stickerSet#6e153f16 set:StickerSet packs:Vector<StickerPack> keywords:Vector<StickerKeyword> documents:Vector<Document> = messages.StickerSet;
messages.stickerSetNotModified#d3f924eb = messages.StickerSet;
botCommand#c27ac8c7 command:string description:string = BotCommand;
botInfo#4d8a0299 flags:# has_preview_medias:flags.6?true user_id:flags.0?long description:flags.1?string description_photo:flags.4?Photo description_document:flags.5?Document commands:flags.2?Vector<BotCommand> menu_button:flags.3?BotMenuButton privacy_policy_url:flags.7?string app_settings:flags.8?BotAppSettings verifier_settings:flags.9?BotVerifierSettings = BotInfo;
keyboardButton#a2fa4880 text:string = KeyboardButton;
keyboardButtonUrl#258aff05 text:string url:string = KeyboardButton;
keyboardButtonCallback#35bbdb6b flags:# requires_password:flags.0?true text:string data:bytes = KeyboardButton;
keyboardButtonRequestPhone#b16a6c29 text:string = KeyboardButton;
keyboardButtonRequestGeoLocation#fc796b3f text:string = KeyboardButton;
keyboardButtonSwitchInline#93b9fbb5 flags:# same_peer:flags.0?true text:string query:string peer_types:flags.1?Vector<InlineQueryPeerType> = KeyboardButton;
keyboardButtonGame#50f41ccf text:string = KeyboardButton;
keyboardButtonBuy#afd93fbb text:string = KeyboardButton;
keyboardButtonUrlAuth#10b78d29 flags:# text:string fwd_text:flags.0?string url:string button_id:int = KeyboardButton;
inputKeyboardButtonUrlAuth#d02e7fd4 flags:# request_write_access:flags.0?true text:string fwd_text:flags.1?string url:string bot:InputUser = KeyboardButton;
keyboardButtonRequestPoll#bbc7515d flags:# quiz:flags.0?Bool text:string = KeyboardButton;
inputKeyboardButtonUserProfile#e988037b text:string user_id:InputUser = KeyboardButton;
keyboardButtonUserProfile#308660c1 text:string user_id:long = KeyboardButton;
keyboardButtonWebView#13767230 text:string url:string = KeyboardButton;
keyboardButtonSimpleWebView#a0c0505c text:string url:string = KeyboardButton;
keyboardButtonRequestPeer#53d7bfd8 text:string button_id:int peer_type:RequestPeerType max_quantity:int = KeyboardButton;
inputKeyboardButtonRequestPeer#c9662d05 flags:# name_requested:flags.0?true username_requested:flags.1?true photo_requested:flags.2?true text:string button_id:int peer_type:RequestPeerType max_quantity:int = KeyboardButton;
keyboardButtonCopy#75d2698e text:string copy_text:string = KeyboardButton;
keyboardButtonRow#77608b83 buttons:Vector<KeyboardButton> = KeyboardButtonRow;
replyKeyboardHide#a03e5b85 flags:# selective:flags.2?true = ReplyMarkup;
replyKeyboardForceReply#86b40b08 flags:# single_use:flags.1?true selective:flags.2?true placeholder:flags.3?string = ReplyMarkup;
replyKeyboardMarkup#85dd99d1 flags:# resize:flags.0?true single_use:flags.1?true selective:flags.2?true persistent:flags.4?true rows:Vector<KeyboardButtonRow> placeholder:flags.3?string = ReplyMarkup;
replyInlineMarkup#48a30254 rows:Vector<KeyboardButtonRow> = ReplyMarkup;
messageEntityUnknown#bb92ba95 offset:int length:int = MessageEntity;
messageEntityMention#fa04579d offset:int length:int = MessageEntity;
messageEntityHashtag#6f635b0d offset:int length:int = MessageEntity;
messageEntityBotCommand#6cef8ac7 offset:int length:int = MessageEntity;
messageEntityUrl#6ed02538 offset:int length:int = MessageEntity;
messageEntityEmail#64e475c2 offset:int length:int = MessageEntity;
messageEntityBold#bd610bc9 offset:int length:int = MessageEntity;
messageEntityItalic#826f8b60 offset:int length:int = MessageEntity;
messageEntityCode#28a20571 offset:int length:int = MessageEntity;
messageEntityPre#73924be0 offset:int length:int language:string = MessageEntity;
messageEntityTextUrl#76a6d327 offset:int length:int url:string = MessageEntity;
messageEntityMentionName#dc7b1140 offset:int length:int user_id:long = MessageEntity;
inputMessageEntityMentionName#208e68c9 offset:int length:int user_id:InputUser = MessageEntity;
messageEntityPhone#9b69e34b offset:int length:int = MessageEntity;
messageEntityCashtag#4c4e743f offset:int length:int = MessageEntity;
messageEntityUnderline#9c4e7e8b offset:int length:int = MessageEntity;
messageEntityStrike#bf0693d4 offset:int length:int = MessageEntity;
messageEntityBankCard#761e6af4 offset:int length:int = MessageEntity;
messageEntitySpoiler#32ca960f offset:int length:int = MessageEntity;
messageEntityCustomEmoji#c8cf05f8 offset:int length:int document_id:long = MessageEntity;
messageEntityBlockquote#f1ccaaac flags:# collapsed:flags.0?true offset:int length:int = MessageEntity;
inputChannelEmpty#ee8c1e86 = InputChannel;
inputChannel#f35aec28 channel_id:long access_hash:long = InputChannel;
inputChannelFromMessage#5b934f9d peer:InputPeer msg_id:int channel_id:long = InputChannel;
contacts.resolvedPeer#7f077ad9 peer:Peer chats:Vector<Chat> users:Vector<User> = contacts.ResolvedPeer;
messageRange#ae30253 min_id:int max_id:int = MessageRange;
updates.channelDifferenceEmpty#3e11affb flags:# final:flags.0?true pts:int timeout:flags.1?int = updates.ChannelDifference;
updates.channelDifferenceTooLong#a4bcc6fe flags:# final:flags.0?true timeout:flags.1?int dialog:Dialog messages:Vector<Message> chats:Vector<Chat> users:Vector<User> = updates.ChannelDifference;
updates.channelDifference#2064674e flags:# final:flags.0?true pts:int timeout:flags.1?int new_messages:Vector<Message> other_updates:Vector<Update> chats:Vector<Chat> users:Vector<User> = updates.ChannelDifference;
channelMessagesFilterEmpty#94d42ee7 = ChannelMessagesFilter;
channelMessagesFilter#cd77d957 flags:# exclude_new_messages:flags.1?true ranges:Vector<MessageRange> = ChannelMessagesFilter;
channelParticipant#cb397619 flags:# user_id:long date:int subscription_until_date:flags.0?int = ChannelParticipant;
channelParticipantSelf#4f607bef flags:# via_request:flags.0?true user_id:long inviter_id:long date:int subscription_until_date:flags.1?int = ChannelParticipant;
channelParticipantCreator#2fe601d3 flags:# user_id:long admin_rights:ChatAdminRights rank:flags.0?string = ChannelParticipant;
channelParticipantAdmin#34c3bb53 flags:# can_edit:flags.0?true self:flags.1?true user_id:long inviter_id:flags.1?long promoted_by:long date:int admin_rights:ChatAdminRights rank:flags.2?string = ChannelParticipant;
channelParticipantBanned#6df8014e flags:# left:flags.0?true peer:Peer kicked_by:long date:int banned_rights:ChatBannedRights = ChannelParticipant;
channelParticipantLeft#1b03f006 peer:Peer = ChannelParticipant;
channelParticipantsRecent#de3f3c79 = ChannelParticipantsFilter;
channelParticipantsAdmins#b4608969 = ChannelParticipantsFilter;
channelParticipantsKicked#a3b54985 q:string = ChannelParticipantsFilter;
channelParticipantsBots#b0d1865b = ChannelParticipantsFilter;
channelParticipantsBanned#1427a5e1 q:string = ChannelParticipantsFilter;
channelParticipantsSearch#656ac4b q:string = ChannelParticipantsFilter;
channelParticipantsContacts#bb6ae88d q:string = ChannelParticipantsFilter;
channelParticipantsMentions#e04b5ceb flags:# q:flags.0?string top_msg_id:flags.1?int = ChannelParticipantsFilter;
channels.channelParticipants#9ab0feaf count:int participants:Vector<ChannelParticipant> chats:Vector<Chat> users:Vector<User> = channels.ChannelParticipants;
channels.channelParticipantsNotModified#f0173fe9 = channels.ChannelParticipants;
channels.channelParticipant#dfb80317 participant:ChannelParticipant chats:Vector<Chat> users:Vector<User> = channels.ChannelParticipant;
help.termsOfService#780a0310 flags:# popup:flags.0?true id:DataJSON text:string entities:Vector<MessageEntity> min_age_confirm:flags.1?int = help.TermsOfService;
messages.savedGifsNotModified#e8025ca2 = messages.SavedGifs;
messages.savedGifs#84a02a0d hash:long gifs:Vector<Document> = messages.SavedGifs;
inputBotInlineMessageMediaAuto#3380c786 flags:# invert_media:flags.3?true message:string entities:flags.1?Vector<MessageEntity> reply_markup:flags.2?ReplyMarkup = InputBotInlineMessage;
inputBotInlineMessageText#3dcd7a87 flags:# no_webpage:flags.0?true invert_media:flags.3?true message:string entities:flags.1?Vector<MessageEntity> reply_markup:flags.2?ReplyMarkup = InputBotInlineMessage;
inputBotInlineMessageMediaGeo#96929a85 flags:# geo_point:InputGeoPoint heading:flags.0?int period:flags.1?int proximity_notification_radius:flags.3?int reply_markup:flags.2?ReplyMarkup = InputBotInlineMessage;
inputBotInlineMessageMediaVenue#417bbf11 flags:# geo_point:InputGeoPoint title:string address:string provider:string venue_id:string venue_type:string reply_markup:flags.2?ReplyMarkup = InputBotInlineMessage;
inputBotInlineMessageMediaContact#a6edbffd flags:# phone_number:string first_name:string last_name:string vcard:string reply_markup:flags.2?ReplyMarkup = InputBotInlineMessage;
inputBotInlineMessageGame#4b425864 flags:# reply_markup:flags.2?ReplyMarkup = InputBotInlineMessage;
inputBotInlineMessageMediaInvoice#d7e78225 flags:# title:string description:string photo:flags.0?InputWebDocument invoice:Invoice payload:bytes provider:string provider_data:DataJSON reply_markup:flags.2?ReplyMarkup = InputBotInlineMessage;
inputBotInlineMessageMediaWebPage#bddcc510 flags:# invert_media:flags.3?true force_large_media:flags.4?true force_small_media:flags.5?true optional:flags.6?true message:string entities:flags.1?Vector<MessageEntity> url:string reply_markup:flags.2?ReplyMarkup = InputBotInlineMessage;
inputBotInlineResult#88bf9319 flags:# id:string type:string title:flags.1?string description:flags.2?string url:flags.3?string thumb:flags.4?InputWebDocument content:flags.5?InputWebDocument send_message:InputBotInlineMessage = InputBotInlineResult;
inputBotInlineResultPhoto#a8d864a7 id:string type:string photo:InputPhoto send_message:InputBotInlineMessage = InputBotInlineResult;
inputBotInlineResultDocument#fff8fdc4 flags:# id:string type:string title:flags.1?string description:flags.2?string document:InputDocument send_message:InputBotInlineMessage = InputBotInlineResult;
inputBotInlineResultGame#4fa417f2 id:string short_name:string send_message:InputBotInlineMessage = InputBotInlineResult;
botInlineMessageMediaAuto#764cf810 flags:# invert_media:flags.3?true message:string entities:flags.1?Vector<MessageEntity> reply_markup:flags.2?ReplyMarkup = BotInlineMessage;
botInlineMessageText#8c7f65e2 flags:# no_webpage:flags.0?true invert_media:flags.3?true message:string entities:flags.1?Vector<MessageEntity> reply_markup:flags.2?ReplyMarkup = BotInlineMessage;
botInlineMessageMediaGeo#51846fd flags:# geo:GeoPoint heading:flags.0?int period:flags.1?int proximity_notification_radius:flags.3?int reply_markup:flags.2?ReplyMarkup = BotInlineMessage;
botInlineMessageMediaVenue#8a86659c flags:# geo:GeoPoint title:string address:string provider:string venue_id:string venue_type:string reply_markup:flags.2?ReplyMarkup = BotInlineMessage;
botInlineMessageMediaContact#18d1cdc2 flags:# phone_number:string first_name:string last_name:string vcard:string reply_markup:flags.2?ReplyMarkup = BotInlineMessage;
botInlineMessageMediaInvoice#354a9b09 flags:# shipping_address_requested:flags.1?true test:flags.3?true title:string description:string photo:flags.0?WebDocument currency:string total_amount:long reply_markup:flags.2?ReplyMarkup = BotInlineMessage;
botInlineMessageMediaWebPage#809ad9a6 flags:# invert_media:flags.3?true force_large_media:flags.4?true force_small_media:flags.5?true manual:flags.7?true safe:flags.8?true message:string entities:flags.1?Vector<MessageEntity> url:string reply_markup:flags.2?ReplyMarkup = BotInlineMessage;
botInlineResult#11965f3a flags:# id:string type:string title:flags.1?string description:flags.2?string url:flags.3?string thumb:flags.4?WebDocument content:flags.5?WebDocument send_message:BotInlineMessage = BotInlineResult;
botInlineMediaResult#17db940b flags:# id:string type:string photo:flags.0?Photo document:flags.1?Document title:flags.2?string description:flags.3?string send_message:BotInlineMessage = BotInlineResult;
messages.botResults#e021f2f6 flags:# gallery:flags.0?true query_id:long next_offset:flags.1?string switch_pm:flags.2?InlineBotSwitchPM switch_webview:flags.3?InlineBotWebView results:Vector<BotInlineResult> cache_time:int users:Vector<User> = messages.BotResults;
exportedMessageLink#5dab1af4 link:string html:string = ExportedMessageLink;
messageFwdHeader#4e4df4bb flags:# imported:flags.7?true saved_out:flags.11?true from_id:flags.0?Peer from_name:flags.5?string date:int channel_post:flags.2?int post_author:flags.3?string saved_from_peer:flags.4?Peer saved_from_msg_id:flags.4?int saved_from_id:flags.8?Peer saved_from_name:flags.9?string saved_date:flags.10?int psa_type:flags.6?string = MessageFwdHeader;
auth.codeTypeSms#72a3158c = auth.CodeType;
auth.codeTypeCall#741cd3e3 = auth.CodeType;
auth.codeTypeFlashCall#226ccefb = auth.CodeType;
auth.codeTypeMissedCall#d61ad6ee = auth.CodeType;
auth.codeTypeFragmentSms#6ed998c = auth.CodeType;
auth.sentCodeTypeApp#3dbb5986 length:int = auth.SentCodeType;
auth.sentCodeTypeSms#c000bba2 length:int = auth.SentCodeType;
auth.sentCodeTypeCall#5353e5a7 length:int = auth.SentCodeType;
auth.sentCodeTypeFlashCall#ab03c6d9 pattern:string = auth.SentCodeType;
auth.sentCodeTypeMissedCall#82006484 prefix:string length:int = auth.SentCodeType;
auth.sentCodeTypeEmailCode#f450f59b flags:# apple_signin_allowed:flags.0?true google_signin_allowed:flags.1?true email_pattern:string length:int reset_available_period:flags.3?int reset_pending_date:flags.4?int = auth.SentCodeType;
auth.sentCodeTypeSetUpEmailRequired#a5491dea flags:# apple_signin_allowed:flags.0?true google_signin_allowed:flags.1?true = auth.SentCodeType;
auth.sentCodeTypeFragmentSms#d9565c39 url:string length:int = auth.SentCodeType;
auth.sentCodeTypeFirebaseSms#9fd736 flags:# nonce:flags.0?bytes play_integrity_project_id:flags.2?long play_integrity_nonce:flags.2?bytes receipt:flags.1?string push_timeout:flags.1?int length:int = auth.SentCodeType;
auth.sentCodeTypeSmsWord#a416ac81 flags:# beginning:flags.0?string = auth.SentCodeType;
auth.sentCodeTypeSmsPhrase#b37794af flags:# beginning:flags.0?string = auth.SentCodeType;
messages.botCallbackAnswer#36585ea4 flags:# alert:flags.1?true has_url:flags.3?true native_ui:flags.4?true message:flags.0?string url:flags.2?string cache_time:int = messages.BotCallbackAnswer;
messages.messageEditData#26b5dde6 flags:# caption:flags.0?true = messages.MessageEditData;
inputBotInlineMessageID#890c3d89 dc_id:int id:long access_hash:long = InputBotInlineMessageID;
inputBotInlineMessageID64#b6d915d7 dc_id:int owner_id:long id:int access_hash:long = InputBotInlineMessageID;
inlineBotSwitchPM#3c20629f text:string start_param:string = InlineBotSwitchPM;
messages.peerDialogs#3371c354 dialogs:Vector<Dialog> messages:Vector<Message> chats:Vector<Chat> users:Vector<User> state:updates.State = messages.PeerDialogs;
topPeer#edcdc05b peer:Peer rating:double = TopPeer;
topPeerCategoryBotsPM#ab661b5b = TopPeerCategory;
topPeerCategoryBotsInline#148677e2 = TopPeerCategory;
topPeerCategoryCorrespondents#637b7ed = TopPeerCategory;
topPeerCategoryGroups#bd17a14a = TopPeerCategory;
topPeerCategoryChannels#161d9628 = TopPeerCategory;
topPeerCategoryPhoneCalls#1e76a78c = TopPeerCategory;
topPeerCategoryForwardUsers#a8406ca9 = TopPeerCategory;
topPeerCategoryForwardChats#fbeec0f0 = TopPeerCategory;
topPeerCategoryBotsApp#fd9e7bec = TopPeerCategory;
topPeerCategoryPeers#fb834291 category:TopPeerCategory count:int peers:Vector<TopPeer> = TopPeerCategoryPeers;
contacts.topPeersNotModified#de266ef5 = contacts.TopPeers;
contacts.topPeers#70b772a8 categories:Vector<TopPeerCategoryPeers> chats:Vector<Chat> users:Vector<User> = contacts.TopPeers;
contacts.topPeersDisabled#b52c939d = contacts.TopPeers;
draftMessageEmpty#1b0c841a flags:# date:flags.0?int = DraftMessage;
draftMessage#2d65321f flags:# no_webpage:flags.1?true invert_media:flags.6?true reply_to:flags.4?InputReplyTo message:string entities:flags.3?Vector<MessageEntity> media:flags.5?InputMedia date:int effect:flags.7?long = DraftMessage;
messages.featuredStickersNotModified#c6dc0c66 count:int = messages.FeaturedStickers;
messages.featuredStickers#be382906 flags:# premium:flags.0?true hash:long count:int sets:Vector<StickerSetCovered> unread:Vector<long> = messages.FeaturedStickers;
messages.recentStickersNotModified#b17f890 = messages.RecentStickers;
messages.recentStickers#88d37c56 hash:long packs:Vector<StickerPack> stickers:Vector<Document> dates:Vector<int> = messages.RecentStickers;
messages.archivedStickers#4fcba9c8 count:int sets:Vector<StickerSetCovered> = messages.ArchivedStickers;
messages.stickerSetInstallResultSuccess#38641628 = messages.StickerSetInstallResult;
messages.stickerSetInstallResultArchive#35e410a8 sets:Vector<StickerSetCovered> = messages.StickerSetInstallResult;
stickerSetCovered#6410a5d2 set:StickerSet cover:Document = StickerSetCovered;
stickerSetMultiCovered#3407e51b set:StickerSet covers:Vector<Document> = StickerSetCovered;
stickerSetFullCovered#40d13c0e set:StickerSet packs:Vector<StickerPack> keywords:Vector<StickerKeyword> documents:Vector<Document> = StickerSetCovered;
stickerSetNoCovered#77b15d1c set:StickerSet = StickerSetCovered;
maskCoords#aed6dbb2 n:int x:double y:double zoom:double = MaskCoords;
inputStickeredMediaPhoto#4a992157 id:InputPhoto = InputStickeredMedia;
inputStickeredMediaDocument#438865b id:InputDocument = InputStickeredMedia;
game#bdf9653b flags:# id:long access_hash:long short_name:string title:string description:string photo:Photo document:flags.0?Document = Game;
inputGameID#32c3e77 id:long access_hash:long = InputGame;
inputGameShortName#c331e80a bot_id:InputUser short_name:string = InputGame;
highScore#73a379eb pos:int user_id:long score:int = HighScore;
messages.highScores#9a3bfd99 scores:Vector<HighScore> users:Vector<User> = messages.HighScores;
textEmpty#dc3d824f = RichText;
textPlain#744694e0 text:string = RichText;
textBold#6724abc4 text:RichText = RichText;
textItalic#d912a59c text:RichText = RichText;
textUnderline#c12622c4 text:RichText = RichText;
textStrike#9bf8bb95 text:RichText = RichText;
textFixed#6c3f19b9 text:RichText = RichText;
textUrl#3c2884c1 text:RichText url:string webpage_id:long = RichText;
textEmail#de5a0dd6 text:RichText email:string = RichText;
textConcat#7e6260d7 texts:Vector<RichText> = RichText;
textSubscript#ed6a8504 text:RichText = RichText;
textSuperscript#c7fb5e01 text:RichText = RichText;
textMarked#34b8621 text:RichText = RichText;
textPhone#1ccb966a text:RichText phone:string = RichText;
textImage#81ccf4f document_id:long w:int h:int = RichText;
textAnchor#35553762 text:RichText name:string = RichText;
pageBlockUnsupported#13567e8a = PageBlock;
pageBlockTitle#70abc3fd text:RichText = PageBlock;
pageBlockSubtitle#8ffa9a1f text:RichText = PageBlock;
pageBlockAuthorDate#baafe5e0 author:RichText published_date:int = PageBlock;
pageBlockHeader#bfd064ec text:RichText = PageBlock;
pageBlockSubheader#f12bb6e1 text:RichText = PageBlock;
pageBlockParagraph#467a0766 text:RichText = PageBlock;
pageBlockPreformatted#c070d93e text:RichText language:string = PageBlock;
pageBlockFooter#48870999 text:RichText = PageBlock;
pageBlockDivider#db20b188 = PageBlock;
pageBlockAnchor#ce0d37b0 name:string = PageBlock;
pageBlockList#e4e88011 items:Vector<PageListItem> = PageBlock;
pageBlockBlockquote#263d7c26 text:RichText caption:RichText = PageBlock;
pageBlockPullquote#4f4456d3 text:RichText caption:RichText = PageBlock;
pageBlockPhoto#1759c560 flags:# photo_id:long caption:PageCaption url:flags.0?string webpage_id:flags.0?long = PageBlock;
pageBlockVideo#7c8fe7b6 flags:# autoplay:flags.0?true loop:flags.1?true video_id:long caption:PageCaption = PageBlock;
pageBlockCover#39f23300 cover:PageBlock = PageBlock;
pageBlockEmbed#a8718dc5 flags:# full_width:flags.0?true allow_scrolling:flags.3?true url:flags.1?string html:flags.2?string poster_photo_id:flags.4?long w:flags.5?int h:flags.5?int caption:PageCaption = PageBlock;
pageBlockEmbedPost#f259a80b url:string webpage_id:long author_photo_id:long author:string date:int blocks:Vector<PageBlock> caption:PageCaption = PageBlock;
pageBlockCollage#65a0fa4d items:Vector<PageBlock> caption:PageCaption = PageBlock;
pageBlockSlideshow#31f9590 items:Vector<PageBlock> caption:PageCaption = PageBlock;
pageBlockChannel#ef1751b5 channel:Chat = PageBlock;
pageBlockAudio#804361ea audio_id:long caption:PageCaption = PageBlock;
pageBlockKicker#1e148390 text:RichText = PageBlock;
pageBlockTable#bf4dea82 flags:# bordered:flags.0?true striped:flags.1?true title:RichText rows:Vector<PageTableRow> = PageBlock;
pageBlockOrderedList#9a8ae1e1 items:Vector<PageListOrderedItem> = PageBlock;
pageBlockDetails#76768bed flags:# open:flags.0?true blocks:Vector<PageBlock> title:RichText = PageBlock;
pageBlockRelatedArticles#16115a96 title:RichText articles:Vector<PageRelatedArticle> = PageBlock;
pageBlockMap#a44f3ef6 geo:GeoPoint zoom:int w:int h:int caption:PageCaption = PageBlock;
phoneCallDiscardReasonMissed#85e42301 = PhoneCallDiscardReason;
phoneCallDiscardReasonDisconnect#e095c1a0 = PhoneCallDiscardReason;
phoneCallDiscardReasonHangup#57adc690 = PhoneCallDiscardReason;
phoneCallDiscardReasonBusy#faf7e8c9 = PhoneCallDiscardReason;
phoneCallDiscardReasonAllowGroupCall#afe2b839 encrypted_key:bytes = PhoneCallDiscardReason;
dataJSON#7d748d04 data:string = DataJSON;
labeledPrice#cb296bf8 label:string amount:long = LabeledPrice;
invoice#49ee584 flags:# test:flags.0?true name_requested:flags.1?true phone_requested:flags.2?true email_requested:flags.3?true shipping_address_requested:flags.4?true flexible:flags.5?true phone_to_provider:flags.6?true email_to_provider:flags.7?true recurring:flags.9?true currency:string prices:Vector<LabeledPrice> max_tip_amount:flags.8?long suggested_tip_amounts:flags.8?Vector<long> terms_url:flags.10?string subscription_period:flags.11?int = Invoice;
paymentCharge#ea02c27e id:string provider_charge_id:string = PaymentCharge;
postAddress#1e8caaeb street_line1:string street_line2:string city:string state:string country_iso2:string post_code:string = PostAddress;
paymentRequestedInfo#909c3f94 flags:# name:flags.0?string phone:flags.1?string email:flags.2?string shipping_address:flags.3?PostAddress = PaymentRequestedInfo;
paymentSavedCredentialsCard#cdc27a1f id:string title:string = PaymentSavedCredentials;
webDocument#1c570ed1 url:string access_hash:long size:int mime_type:string attributes:Vector<DocumentAttribute> = WebDocument;
webDocumentNoProxy#f9c8bcc6 url:string size:int mime_type:string attributes:Vector<DocumentAttribute> = WebDocument;
inputWebDocument#9bed434d url:string size:int mime_type:string attributes:Vector<DocumentAttribute> = InputWebDocument;
inputWebFileLocation#c239d686 url:string access_hash:long = InputWebFileLocation;
inputWebFileGeoPointLocation#9f2221c9 geo_point:InputGeoPoint access_hash:long w:int h:int zoom:int scale:int = InputWebFileLocation;
inputWebFileAudioAlbumThumbLocation#f46fe924 flags:# small:flags.2?true document:flags.0?InputDocument title:flags.1?string performer:flags.1?string = InputWebFileLocation;
upload.webFile#21e753bc size:int mime_type:string file_type:storage.FileType mtime:int bytes:bytes = upload.WebFile;
payments.paymentForm#a0058751 flags:# can_save_credentials:flags.2?true password_missing:flags.3?true form_id:long bot_id:long title:string description:string photo:flags.5?WebDocument invoice:Invoice provider_id:long url:string native_provider:flags.4?string native_params:flags.4?DataJSON additional_methods:flags.6?Vector<PaymentFormMethod> saved_info:flags.0?PaymentRequestedInfo saved_credentials:flags.1?Vector<PaymentSavedCredentials> users:Vector<User> = payments.PaymentForm;
payments.paymentFormStars#7bf6b15c flags:# form_id:long bot_id:long title:string description:string photo:flags.5?WebDocument invoice:Invoice users:Vector<User> = payments.PaymentForm;
payments.paymentFormStarGift#b425cfe1 form_id:long invoice:Invoice = payments.PaymentForm;
payments.validatedRequestedInfo#d1451883 flags:# id:flags.0?string shipping_options:flags.1?Vector<ShippingOption> = payments.ValidatedRequestedInfo;
payments.paymentResult#4e5f810d updates:Updates = payments.PaymentResult;
payments.paymentVerificationNeeded#d8411139 url:string = payments.PaymentResult;
payments.paymentReceipt#70c4fe03 flags:# date:int bot_id:long provider_id:long title:string description:string photo:flags.2?WebDocument invoice:Invoice info:flags.0?PaymentRequestedInfo shipping:flags.1?ShippingOption tip_amount:flags.3?long currency:string total_amount:long credentials_title:string users:Vector<User> = payments.PaymentReceipt;
payments.paymentReceiptStars#dabbf83a flags:# date:int bot_id:long title:string description:string photo:flags.2?WebDocument invoice:Invoice currency:string total_amount:long transaction_id:string users:Vector<User> = payments.PaymentReceipt;
payments.savedInfo#fb8fe43c flags:# has_saved_credentials:flags.1?true saved_info:flags.0?PaymentRequestedInfo = payments.SavedInfo;
inputPaymentCredentialsSaved#c10eb2cf id:string tmp_password:bytes = InputPaymentCredentials;
inputPaymentCredentials#3417d728 flags:# save:flags.0?true data:DataJSON = InputPaymentCredentials;
inputPaymentCredentialsApplePay#aa1c39f payment_data:DataJSON = InputPaymentCredentials;
inputPaymentCredentialsGooglePay#8ac32801 payment_token:DataJSON = InputPaymentCredentials;
account.tmpPassword#db64fd34 tmp_password:bytes valid_until:int = account.TmpPassword;
shippingOption#b6213cdf id:string title:string prices:Vector<LabeledPrice> = ShippingOption;
inputStickerSetItem#32da9e9c flags:# document:InputDocument emoji:string mask_coords:flags.0?MaskCoords keywords:flags.1?string = InputStickerSetItem;
inputPhoneCall#1e36fded id:long access_hash:long = InputPhoneCall;
phoneCallEmpty#5366c915 id:long = PhoneCall;
phoneCallWaiting#eed42858 flags:# video:flags.6?true id:long access_hash:long date:int admin_id:long participant_id:long protocol:PhoneCallProtocol receive_date:flags.0?int conference_call:flags.8?InputGroupCall = PhoneCall;
phoneCallRequested#45361c63 flags:# video:flags.6?true id:long access_hash:long date:int admin_id:long participant_id:long g_a_hash:bytes protocol:PhoneCallProtocol conference_call:flags.8?InputGroupCall = PhoneCall;
phoneCallAccepted#22fd7181 flags:# video:flags.6?true id:long access_hash:long date:int admin_id:long participant_id:long g_b:bytes protocol:PhoneCallProtocol conference_call:flags.8?InputGroupCall = PhoneCall;
phoneCall#3ba5940c flags:# p2p_allowed:flags.5?true video:flags.6?true id:long access_hash:long date:int admin_id:long participant_id:long g_a_or_b:bytes key_fingerprint:long protocol:PhoneCallProtocol connections:Vector<PhoneConnection> start_date:int custom_parameters:flags.7?DataJSON conference_call:flags.8?InputGroupCall = PhoneCall;
phoneCallDiscarded#f9d25503 flags:# need_rating:flags.2?true need_debug:flags.3?true video:flags.6?true id:long reason:flags.0?PhoneCallDiscardReason duration:flags.1?int conference_call:flags.8?InputGroupCall = PhoneCall;
phoneConnection#9cc123c7 flags:# tcp:flags.0?true id:long ip:string ipv6:string port:int peer_tag:bytes = PhoneConnection;
phoneConnectionWebrtc#635fe375 flags:# turn:flags.0?true stun:flags.1?true id:long ip:string ipv6:string port:int username:string password:string = PhoneConnection;
phoneCallProtocol#fc878fc8 flags:# udp_p2p:flags.0?true udp_reflector:flags.1?true min_layer:int max_layer:int library_versions:Vector<string> = PhoneCallProtocol;
phone.phoneCall#ec82e140 phone_call:PhoneCall users:Vector<User> = phone.PhoneCall;
upload.cdnFileReuploadNeeded#eea8e46e request_token:bytes = upload.CdnFile;
upload.cdnFile#a99fca4f bytes:bytes = upload.CdnFile;
cdnPublicKey#c982eaba dc_id:int public_key:string = CdnPublicKey;
cdnConfig#5725e40a public_keys:Vector<CdnPublicKey> = CdnConfig;
langPackString#cad181f6 key:string value:string = LangPackString;
langPackStringPluralized#6c47ac9f flags:# key:string zero_value:flags.0?string one_value:flags.1?string two_value:flags.2?string few_value:flags.3?string many_value:flags.4?string other_value:string = LangPackString;
langPackStringDeleted#2979eeb2 key:string = LangPackString;
langPackDifference#f385c1f6 lang_code:string from_version:int version:int strings:Vector<LangPackString> = LangPackDifference;
langPackLanguage#eeca5ce3 flags:# official:flags.0?true rtl:flags.2?true beta:flags.3?true name:string native_name:string lang_code:string base_lang_code:flags.1?string plural_code:string strings_count:int translated_count:int translations_url:string = LangPackLanguage;
channelAdminLogEventActionChangeTitle#e6dfb825 prev_value:string new_value:string = ChannelAdminLogEventAction;
channelAdminLogEventActionChangeAbout#55188a2e prev_value:string new_value:string = ChannelAdminLogEventAction;
channelAdminLogEventActionChangeUsername#6a4afc38 prev_value:string new_value:string = ChannelAdminLogEventAction;
channelAdminLogEventActionChangePhoto#434bd2af prev_photo:Photo new_photo:Photo = ChannelAdminLogEventAction;
channelAdminLogEventActionToggleInvites#1b7907ae new_value:Bool = ChannelAdminLogEventAction;
channelAdminLogEventActionToggleSignatures#26ae0971 new_value:Bool = ChannelAdminLogEventAction;
channelAdminLogEventActionUpdatePinned#e9e82c18 message:Message = ChannelAdminLogEventAction;
channelAdminLogEventActionEditMessage#709b2405 prev_message:Message new_message:Message = ChannelAdminLogEventAction;
channelAdminLogEventActionDeleteMessage#42e047bb message:Message = ChannelAdminLogEventAction;
channelAdminLogEventActionParticipantJoin#183040d3 = ChannelAdminLogEventAction;
channelAdminLogEventActionParticipantLeave#f89777f2 = ChannelAdminLogEventAction;
channelAdminLogEventActionParticipantInvite#e31c34d8 participant:ChannelParticipant = ChannelAdminLogEventAction;
channelAdminLogEventActionParticipantToggleBan#e6d83d7e prev_participant:ChannelParticipant new_participant:ChannelParticipant = ChannelAdminLogEventAction;
channelAdminLogEventActionParticipantToggleAdmin#d5676710 prev_participant:ChannelParticipant new_participant:ChannelParticipant = ChannelAdminLogEventAction;
channelAdminLogEventActionChangeStickerSet#b1c3caa7 prev_stickerset:InputStickerSet new_stickerset:InputStickerSet = ChannelAdminLogEventAction;
channelAdminLogEventActionTogglePreHistoryHidden#5f5c95f1 new_value:Bool = ChannelAdminLogEventAction;
channelAdminLogEventActionDefaultBannedRights#2df5fc0a prev_banned_rights:ChatBannedRights new_banned_rights:ChatBannedRights = ChannelAdminLogEventAction;
channelAdminLogEventActionStopPoll#8f079643 message:Message = ChannelAdminLogEventAction;
channelAdminLogEventActionChangeLinkedChat#50c7ac8 prev_value:long new_value:long = ChannelAdminLogEventAction;
channelAdminLogEventActionChangeLocation#e6b76ae prev_value:ChannelLocation new_value:ChannelLocation = ChannelAdminLogEventAction;
channelAdminLogEventActionToggleSlowMode#53909779 prev_value:int new_value:int = ChannelAdminLogEventAction;
channelAdminLogEventActionStartGroupCall#23209745 call:InputGroupCall = ChannelAdminLogEventAction;
channelAdminLogEventActionDiscardGroupCall#db9f9140 call:InputGroupCall = ChannelAdminLogEventAction;
channelAdminLogEventActionParticipantMute#f92424d2 participant:GroupCallParticipant = ChannelAdminLogEventAction;
channelAdminLogEventActionParticipantUnmute#e64429c0 participant:GroupCallParticipant = ChannelAdminLogEventAction;
channelAdminLogEventActionToggleGroupCallSetting#56d6a247 join_muted:Bool = ChannelAdminLogEventAction;
channelAdminLogEventActionParticipantJoinByInvite#fe9fc158 flags:# via_chatlist:flags.0?true invite:ExportedChatInvite = ChannelAdminLogEventAction;
channelAdminLogEventActionExportedInviteDelete#5a50fca4 invite:ExportedChatInvite = ChannelAdminLogEventAction;
channelAdminLogEventActionExportedInviteRevoke#410a134e invite:ExportedChatInvite = ChannelAdminLogEventAction;
channelAdminLogEventActionExportedInviteEdit#e90ebb59 prev_invite:ExportedChatInvite new_invite:ExportedChatInvite = ChannelAdminLogEventAction;
channelAdminLogEventActionParticipantVolume#3e7f6847 participant:GroupCallParticipant = ChannelAdminLogEventAction;
channelAdminLogEventActionChangeHistoryTTL#6e941a38 prev_value:int new_value:int = ChannelAdminLogEventAction;
channelAdminLogEventActionParticipantJoinByRequest#afb6144a invite:ExportedChatInvite approved_by:long = ChannelAdminLogEventAction;
channelAdminLogEventActionToggleNoForwards#cb2ac766 new_value:Bool = ChannelAdminLogEventAction;
channelAdminLogEventActionSendMessage#278f2868 message:Message = ChannelAdminLogEventAction;
channelAdminLogEventActionChangeAvailableReactions#be4e0ef8 prev_value:ChatReactions new_value:ChatReactions = ChannelAdminLogEventAction;
channelAdminLogEventActionChangeUsernames#f04fb3a9 prev_value:Vector<string> new_value:Vector<string> = ChannelAdminLogEventAction;
channelAdminLogEventActionToggleForum#2cc6383 new_value:Bool = ChannelAdminLogEventAction;
channelAdminLogEventActionCreateTopic#58707d28 topic:ForumTopic = ChannelAdminLogEventAction;
channelAdminLogEventActionEditTopic#f06fe208 prev_topic:ForumTopic new_topic:ForumTopic = ChannelAdminLogEventAction;
channelAdminLogEventActionDeleteTopic#ae168909 topic:ForumTopic = ChannelAdminLogEventAction;
channelAdminLogEventActionPinTopic#5d8d353b flags:# prev_topic:flags.0?ForumTopic new_topic:flags.1?ForumTopic = ChannelAdminLogEventAction;
channelAdminLogEventActionToggleAntiSpam#64f36dfc new_value:Bool = ChannelAdminLogEventAction;
channelAdminLogEventActionChangePeerColor#5796e780 prev_value:PeerColor new_value:PeerColor = ChannelAdminLogEventAction;
channelAdminLogEventActionChangeProfilePeerColor#5e477b25 prev_value:PeerColor new_value:PeerColor = ChannelAdminLogEventAction;
channelAdminLogEventActionChangeWallpaper#31bb5d52 prev_value:WallPaper new_value:WallPaper = ChannelAdminLogEventAction;
channelAdminLogEventActionChangeEmojiStatus#3ea9feb1 prev_value:EmojiStatus new_value:EmojiStatus = ChannelAdminLogEventAction;
channelAdminLogEventActionChangeEmojiStickerSet#46d840ab prev_stickerset:InputStickerSet new_stickerset:InputStickerSet = ChannelAdminLogEventAction;
channelAdminLogEventActionToggleSignatureProfiles#60a79c79 new_value:Bool = ChannelAdminLogEventAction;
channelAdminLogEventActionParticipantSubExtend#64642db3 prev_participant:ChannelParticipant new_participant:ChannelParticipant = ChannelAdminLogEventAction;
channelAdminLogEvent#1fad68cd id:long date:int user_id:long action:ChannelAdminLogEventAction = ChannelAdminLogEvent;
channels.adminLogResults#ed8af74d events:Vector<ChannelAdminLogEvent> chats:Vector<Chat> users:Vector<User> = channels.AdminLogResults;
channelAdminLogEventsFilter#ea107ae4 flags:# join:flags.0?true leave:flags.1?true invite:flags.2?true ban:flags.3?true unban:flags.4?true kick:flags.5?true unkick:flags.6?true promote:flags.7?true demote:flags.8?true info:flags.9?true settings:flags.10?true pinned:flags.11?true edit:flags.12?true delete:flags.13?true group_call:flags.14?true invites:flags.15?true send:flags.16?true forums:flags.17?true sub_extend:flags.18?true = ChannelAdminLogEventsFilter;
popularContact#5ce14175 client_id:long importers:int = PopularContact;
messages.favedStickersNotModified#9e8fa6d3 = messages.FavedStickers;
messages.favedStickers#2cb51097 hash:long packs:Vector<StickerPack> stickers:Vector<Document> = messages.FavedStickers;
recentMeUrlUnknown#46e1d13d url:string = RecentMeUrl;
recentMeUrlUser#b92c09e2 url:string user_id:long = RecentMeUrl;
recentMeUrlChat#b2da71d2 url:string chat_id:long = RecentMeUrl;
recentMeUrlChatInvite#eb49081d url:string chat_invite:ChatInvite = RecentMeUrl;
recentMeUrlStickerSet#bc0a57dc url:string set:StickerSetCovered = RecentMeUrl;
help.recentMeUrls#e0310d7 urls:Vector<RecentMeUrl> chats:Vector<Chat> users:Vector<User> = help.RecentMeUrls;
inputSingleMedia#1cc6e91f flags:# media:InputMedia random_id:long message:string entities:flags.0?Vector<MessageEntity> = InputSingleMedia;
webAuthorization#a6f8f452 hash:long bot_id:long domain:string browser:string platform:string date_created:int date_active:int ip:string region:string = WebAuthorization;
account.webAuthorizations#ed56c9fc authorizations:Vector<WebAuthorization> users:Vector<User> = account.WebAuthorizations;
inputMessageID#a676a322 id:int = InputMessage;
inputMessageReplyTo#bad88395 id:int = InputMessage;
inputMessagePinned#86872538 = InputMessage;
inputMessageCallbackQuery#acfa1a7e id:int query_id:long = InputMessage;
inputDialogPeer#fcaafeb7 peer:InputPeer = InputDialogPeer;
inputDialogPeerFolder#64600527 folder_id:int = InputDialogPeer;
dialogPeer#e56dbf05 peer:Peer = DialogPeer;
dialogPeerFolder#514519e2 folder_id:int = DialogPeer;
messages.foundStickerSetsNotModified#d54b65d = messages.FoundStickerSets;
messages.foundStickerSets#8af09dd2 hash:long sets:Vector<StickerSetCovered> = messages.FoundStickerSets;
fileHash#f39b035c offset:long limit:int hash:bytes = FileHash;
inputClientProxy#75588b3f address:string port:int = InputClientProxy;
help.termsOfServiceUpdateEmpty#e3309f7f expires:int = help.TermsOfServiceUpdate;
help.termsOfServiceUpdate#28ecf961 expires:int terms_of_service:help.TermsOfService = help.TermsOfServiceUpdate;
inputSecureFileUploaded#3334b0f0 id:long parts:int md5_checksum:string file_hash:bytes secret:bytes = InputSecureFile;
inputSecureFile#5367e5be id:long access_hash:long = InputSecureFile;
secureFileEmpty#64199744 = SecureFile;
secureFile#7d09c27e id:long access_hash:long size:long dc_id:int date:int file_hash:bytes secret:bytes = SecureFile;
secureData#8aeabec3 data:bytes data_hash:bytes secret:bytes = SecureData;
securePlainPhone#7d6099dd phone:string = SecurePlainData;
securePlainEmail#21ec5a5f email:string = SecurePlainData;
secureValueTypePersonalDetails#9d2a81e3 = SecureValueType;
secureValueTypePassport#3dac6a00 = SecureValueType;
secureValueTypeDriverLicense#6e425c4 = SecureValueType;
secureValueTypeIdentityCard#a0d0744b = SecureValueType;
secureValueTypeInternalPassport#99a48f23 = SecureValueType;
secureValueTypeAddress#cbe31e26 = SecureValueType;
secureValueTypeUtilityBill#fc36954e = SecureValueType;
secureValueTypeBankStatement#89137c0d = SecureValueType;
secureValueTypeRentalAgreement#8b883488 = SecureValueType;
secureValueTypePassportRegistration#99e3806a = SecureValueType;
secureValueTypeTemporaryRegistration#ea02ec33 = SecureValueType;
secureValueTypePhone#b320aadb = SecureValueType;
secureValueTypeEmail#8e3ca7ee = SecureValueType;
secureValue#187fa0ca flags:# type:SecureValueType data:flags.0?SecureData front_side:flags.1?SecureFile reverse_side:flags.2?SecureFile selfie:flags.3?SecureFile translation:flags.6?Vector<SecureFile> files:flags.4?Vector<SecureFile> plain_data:flags.5?SecurePlainData hash:bytes = SecureValue;
inputSecureValue#db21d0a7 flags:# type:SecureValueType data:flags.0?SecureData front_side:flags.1?InputSecureFile reverse_side:flags.2?InputSecureFile selfie:flags.3?InputSecureFile translation:flags.6?Vector<InputSecureFile> files:flags.4?Vector<InputSecureFile> plain_data:flags.5?SecurePlainData = InputSecureValue;
secureValueHash#ed1ecdb0 type:SecureValueType hash:bytes = SecureValueHash;
secureValueErrorData#e8a40bd9 type:SecureValueType data_hash:bytes field:string text:string = SecureValueError;
secureValueErrorFrontSide#be3dfa type:SecureValueType file_hash:bytes text:string = SecureValueError;
secureValueErrorReverseSide#868a2aa5 type:SecureValueType file_hash:bytes text:string = SecureValueError;
secureValueErrorSelfie#e537ced6 type:SecureValueType file_hash:bytes text:string = SecureValueError;
secureValueErrorFile#7a700873 type:SecureValueType file_hash:bytes text:string = SecureValueError;
secureValueErrorFiles#666220e9 type:SecureValueType file_hash:Vector<bytes> text:string = SecureValueError;
secureValueError#869d758f type:SecureValueType hash:bytes text:string = SecureValueError;
secureValueErrorTranslationFile#a1144770 type:SecureValueType file_hash:bytes text:string = SecureValueError;
secureValueErrorTranslationFiles#34636dd8 type:SecureValueType file_hash:Vector<bytes> text:string = SecureValueError;
secureCredentialsEncrypted#33f0ea47 data:bytes hash:bytes secret:bytes = SecureCredentialsEncrypted;
account.authorizationForm#ad2e1cd8 flags:# required_types:Vector<SecureRequiredType> values:Vector<SecureValue> errors:Vector<SecureValueError> users:Vector<User> privacy_policy_url:flags.0?string = account.AuthorizationForm;
account.sentEmailCode#811f854f email_pattern:string length:int = account.SentEmailCode;
help.deepLinkInfoEmpty#66afa166 = help.DeepLinkInfo;
help.deepLinkInfo#6a4ee832 flags:# update_app:flags.0?true message:string entities:flags.1?Vector<MessageEntity> = help.DeepLinkInfo;
savedPhoneContact#1142bd56 phone:string first_name:string last_name:string date:int = SavedContact;
account.takeout#4dba4501 id:long = account.Takeout;
passwordKdfAlgoUnknown#d45ab096 = PasswordKdfAlgo;
passwordKdfAlgoSHA256SHA256PBKDF2HMACSHA512iter100000SHA256ModPow#3a912d4a salt1:bytes salt2:bytes g:int p:bytes = PasswordKdfAlgo;
securePasswordKdfAlgoUnknown#4a8537 = SecurePasswordKdfAlgo;
securePasswordKdfAlgoPBKDF2HMACSHA512iter100000#bbf2dda0 salt:bytes = SecurePasswordKdfAlgo;
securePasswordKdfAlgoSHA512#86471d92 salt:bytes = SecurePasswordKdfAlgo;
secureSecretSettings#1527bcac secure_algo:SecurePasswordKdfAlgo secure_secret:bytes secure_secret_id:long = SecureSecretSettings;
inputCheckPasswordEmpty#9880f658 = InputCheckPasswordSRP;
inputCheckPasswordSRP#d27ff082 srp_id:long A:bytes M1:bytes = InputCheckPasswordSRP;
secureRequiredType#829d99da flags:# native_names:flags.0?true selfie_required:flags.1?true translation_required:flags.2?true type:SecureValueType = SecureRequiredType;
secureRequiredTypeOneOf#27477b4 types:Vector<SecureRequiredType> = SecureRequiredType;
help.passportConfigNotModified#bfb9f457 = help.PassportConfig;
help.passportConfig#a098d6af hash:int countries_langs:DataJSON = help.PassportConfig;
inputAppEvent#1d1b1245 time:double type:string peer:long data:JSONValue = InputAppEvent;
jsonObjectValue#c0de1bd9 key:string value:JSONValue = JSONObjectValue;
jsonNull#3f6d7b68 = JSONValue;
jsonBool#c7345e6a value:Bool = JSONValue;
jsonNumber#2be0dfa4 value:double = JSONValue;
jsonString#b71e767a value:string = JSONValue;
jsonArray#f7444763 value:Vector<JSONValue> = JSONValue;
jsonObject#99c1d49d value:Vector<JSONObjectValue> = JSONValue;
pageTableCell#34566b6a flags:# header:flags.0?true align_center:flags.3?true align_right:flags.4?true valign_middle:flags.5?true valign_bottom:flags.6?true text:flags.7?RichText colspan:flags.1?int rowspan:flags.2?int = PageTableCell;
pageTableRow#e0c0c5e5 cells:Vector<PageTableCell> = PageTableRow;
pageCaption#6f747657 text:RichText credit:RichText = PageCaption;
pageListItemText#b92fb6cd text:RichText = PageListItem;
pageListItemBlocks#25e073fc blocks:Vector<PageBlock> = PageListItem;
pageListOrderedItemText#5e068047 num:string text:RichText = PageListOrderedItem;
pageListOrderedItemBlocks#98dd8936 num:string blocks:Vector<PageBlock> = PageListOrderedItem;
pageRelatedArticle#b390dc08 flags:# url:string webpage_id:long title:flags.0?string description:flags.1?string photo_id:flags.2?long author:flags.3?string published_date:flags.4?int = PageRelatedArticle;
page#98657f0d flags:# part:flags.0?true rtl:flags.1?true v2:flags.2?true url:string blocks:Vector<PageBlock> photos:Vector<Photo> documents:Vector<Document> views:flags.3?int = Page;
help.supportName#8c05f1c9 name:string = help.SupportName;
help.userInfoEmpty#f3ae2eed = help.UserInfo;
help.userInfo#1eb3758 message:string entities:Vector<MessageEntity> author:string date:int = help.UserInfo;
pollAnswer#ff16e2ca text:TextWithEntities option:bytes = PollAnswer;
poll#58747131 id:long flags:# closed:flags.0?true public_voters:flags.1?true multiple_choice:flags.2?true quiz:flags.3?true question:TextWithEntities answers:Vector<PollAnswer> close_period:flags.4?int close_date:flags.5?int = Poll;
pollAnswerVoters#3b6ddad2 flags:# chosen:flags.0?true correct:flags.1?true option:bytes voters:int = PollAnswerVoters;
pollResults#7adf2420 flags:# min:flags.0?true results:flags.1?Vector<PollAnswerVoters> total_voters:flags.2?int recent_voters:flags.3?Vector<Peer> solution:flags.4?string solution_entities:flags.4?Vector<MessageEntity> = PollResults;
chatOnlines#f041e250 onlines:int = ChatOnlines;
statsURL#47a971e0 url:string = StatsURL;
chatAdminRights#5fb224d5 flags:# change_info:flags.0?true post_messages:flags.1?true edit_messages:flags.2?true delete_messages:flags.3?true ban_users:flags.4?true invite_users:flags.5?true pin_messages:flags.7?true add_admins:flags.9?true anonymous:flags.10?true manage_call:flags.11?true other:flags.12?true manage_topics:flags.13?true post_stories:flags.14?true edit_stories:flags.15?true delete_stories:flags.16?true = ChatAdminRights;
chatBannedRights#9f120418 flags:# view_messages:flags.0?true send_messages:flags.1?true send_media:flags.2?true send_stickers:flags.3?true send_gifs:flags.4?true send_games:flags.5?true send_inline:flags.6?true embed_links:flags.7?true send_polls:flags.8?true change_info:flags.10?true invite_users:flags.15?true pin_messages:flags.17?true manage_topics:flags.18?true send_photos:flags.19?true send_videos:flags.20?true send_roundvideos:flags.21?true send_audios:flags.22?true send_voices:flags.23?true send_docs:flags.24?true send_plain:flags.25?true until_date:int = ChatBannedRights;
inputWallPaper#e630b979 id:long access_hash:long = InputWallPaper;
inputWallPaperSlug#72091c80 slug:string = InputWallPaper;
inputWallPaperNoFile#967a462e id:long = InputWallPaper;
account.wallPapersNotModified#1c199183 = account.WallPapers;
account.wallPapers#cdc3858c hash:long wallpapers:Vector<WallPaper> = account.WallPapers;
codeSettings#ad253d78 flags:# allow_flashcall:flags.0?true current_number:flags.1?true allow_app_hash:flags.4?true allow_missed_call:flags.5?true allow_firebase:flags.7?true unknown_number:flags.9?true logout_tokens:flags.6?Vector<bytes> token:flags.8?string app_sandbox:flags.8?Bool = CodeSettings;
wallPaperSettings#372efcd0 flags:# blur:flags.1?true motion:flags.2?true background_color:flags.0?int second_background_color:flags.4?int third_background_color:flags.5?int fourth_background_color:flags.6?int intensity:flags.3?int rotation:flags.4?int emoticon:flags.7?string = WallPaperSettings;
autoDownloadSettings#baa57628 flags:# disabled:flags.0?true video_preload_large:flags.1?true audio_preload_next:flags.2?true phonecalls_less_data:flags.3?true stories_preload:flags.4?true photo_size_max:int video_size_max:long file_size_max:long video_upload_maxbitrate:int small_queue_active_operations_max:int large_queue_active_operations_max:int = AutoDownloadSettings;
account.autoDownloadSettings#63cacf26 low:AutoDownloadSettings medium:AutoDownloadSettings high:AutoDownloadSettings = account.AutoDownloadSettings;
emojiKeyword#d5b3b9f9 keyword:string emoticons:Vector<string> = EmojiKeyword;
emojiKeywordDeleted#236df622 keyword:string emoticons:Vector<string> = EmojiKeyword;
emojiKeywordsDifference#5cc761bd lang_code:string from_version:int version:int keywords:Vector<EmojiKeyword> = EmojiKeywordsDifference;
emojiURL#a575739d url:string = EmojiURL;
emojiLanguage#b3fb5361 lang_code:string = EmojiLanguage;
folder#ff544e65 flags:# autofill_new_broadcasts:flags.0?true autofill_public_groups:flags.1?true autofill_new_correspondents:flags.2?true id:int title:string photo:flags.3?ChatPhoto = Folder;
inputFolderPeer#fbd2c296 peer:InputPeer folder_id:int = InputFolderPeer;
folderPeer#e9baa668 peer:Peer folder_id:int = FolderPeer;
messages.searchCounter#e844ebff flags:# inexact:flags.1?true filter:MessagesFilter count:int = messages.SearchCounter;
urlAuthResultRequest#92d33a0e flags:# request_write_access:flags.0?true bot:User domain:string = UrlAuthResult;
urlAuthResultAccepted#8f8c0e4e url:string = UrlAuthResult;
urlAuthResultDefault#a9d6db1f = UrlAuthResult;
channelLocationEmpty#bfb5ad8b = ChannelLocation;
channelLocation#209b82db geo_point:GeoPoint address:string = ChannelLocation;
peerLocated#ca461b5d peer:Peer expires:int distance:int = PeerLocated;
peerSelfLocated#f8ec284b expires:int = PeerLocated;
restrictionReason#d072acb4 platform:string reason:string text:string = RestrictionReason;
inputTheme#3c5693e9 id:long access_hash:long = InputTheme;
inputThemeSlug#f5890df1 slug:string = InputTheme;
theme#a00e67d6 flags:# creator:flags.0?true default:flags.1?true for_chat:flags.5?true id:long access_hash:long slug:string title:string document:flags.2?Document settings:flags.3?Vector<ThemeSettings> emoticon:flags.6?string installs_count:flags.4?int = Theme;
account.themesNotModified#f41eb622 = account.Themes;
account.themes#9a3d8c6d hash:long themes:Vector<Theme> = account.Themes;
auth.loginToken#629f1980 expires:int token:bytes = auth.LoginToken;
auth.loginTokenMigrateTo#68e9916 dc_id:int token:bytes = auth.LoginToken;
auth.loginTokenSuccess#390d5c5e authorization:auth.Authorization = auth.LoginToken;
account.contentSettings#57e28221 flags:# sensitive_enabled:flags.0?true sensitive_can_change:flags.1?true = account.ContentSettings;
messages.inactiveChats#a927fec5 dates:Vector<int> chats:Vector<Chat> users:Vector<User> = messages.InactiveChats;
baseThemeClassic#c3a12462 = BaseTheme;
baseThemeDay#fbd81688 = BaseTheme;
baseThemeNight#b7b31ea8 = BaseTheme;
baseThemeTinted#6d5f77ee = BaseTheme;
baseThemeArctic#5b11125a = BaseTheme;
inputThemeSettings#8fde504f flags:# message_colors_animated:flags.2?true base_theme:BaseTheme accent_color:int outbox_accent_color:flags.3?int message_colors:flags.0?Vector<int> wallpaper:flags.1?InputWallPaper wallpaper_settings:flags.1?WallPaperSettings = InputThemeSettings;
themeSettings#fa58b6d4 flags:# message_colors_animated:flags.2?true base_theme:BaseTheme accent_color:int outbox_accent_color:flags.3?int message_colors:flags.0?Vector<int> wallpaper:flags.1?WallPaper = ThemeSettings;
webPageAttributeTheme#54b56617 flags:# documents:flags.0?Vector<Document> settings:flags.1?ThemeSettings = WebPageAttribute;
webPageAttributeStory#2e94c3e7 flags:# peer:Peer id:int story:flags.0?StoryItem = WebPageAttribute;
webPageAttributeStickerSet#50cc03d3 flags:# emojis:flags.0?true text_color:flags.1?true stickers:Vector<Document> = WebPageAttribute;
webPageAttributeUniqueStarGift#cf6f6db8 gift:StarGift = WebPageAttribute;
messages.votesList#4899484e flags:# count:int votes:Vector<MessagePeerVote> chats:Vector<Chat> users:Vector<User> next_offset:flags.0?string = messages.VotesList;
bankCardOpenUrl#f568028a url:string name:string = BankCardOpenUrl;
payments.bankCardData#3e24e573 title:string open_urls:Vector<BankCardOpenUrl> = payments.BankCardData;
dialogFilter#aa472651 flags:# contacts:flags.0?true non_contacts:flags.1?true groups:flags.2?true broadcasts:flags.3?true bots:flags.4?true exclude_muted:flags.11?true exclude_read:flags.12?true exclude_archived:flags.13?true title_noanimate:flags.28?true id:int title:TextWithEntities emoticon:flags.25?string color:flags.27?int pinned_peers:Vector<InputPeer> include_peers:Vector<InputPeer> exclude_peers:Vector<InputPeer> = DialogFilter;
dialogFilterDefault#363293ae = DialogFilter;
dialogFilterChatlist#96537bd7 flags:# has_my_invites:flags.26?true title_noanimate:flags.28?true id:int title:TextWithEntities emoticon:flags.25?string color:flags.27?int pinned_peers:Vector<InputPeer> include_peers:Vector<InputPeer> = DialogFilter;
dialogFilterSuggested#77744d4a filter:DialogFilter description:string = DialogFilterSuggested;
statsDateRangeDays#b637edaf min_date:int max_date:int = StatsDateRangeDays;
statsAbsValueAndPrev#cb43acde current:double previous:double = StatsAbsValueAndPrev;
statsPercentValue#cbce2fe0 part:double total:double = StatsPercentValue;
statsGraphAsync#4a27eb2d token:string = StatsGraph;
statsGraphError#bedc9822 error:string = StatsGraph;
statsGraph#8ea464b6 flags:# json:DataJSON zoom_token:flags.0?string = StatsGraph;
stats.broadcastStats#396ca5fc period:StatsDateRangeDays followers:StatsAbsValueAndPrev views_per_post:StatsAbsValueAndPrev shares_per_post:StatsAbsValueAndPrev reactions_per_post:StatsAbsValueAndPrev views_per_story:StatsAbsValueAndPrev shares_per_story:StatsAbsValueAndPrev reactions_per_story:StatsAbsValueAndPrev enabled_notifications:StatsPercentValue growth_graph:StatsGraph followers_graph:StatsGraph mute_graph:StatsGraph top_hours_graph:StatsGraph interactions_graph:StatsGraph iv_interactions_graph:StatsGraph views_by_source_graph:StatsGraph new_followers_by_source_graph:StatsGraph languages_graph:StatsGraph reactions_by_emotion_graph:StatsGraph story_interactions_graph:StatsGraph story_reactions_by_emotion_graph:StatsGraph recent_posts_interactions:Vector<PostInteractionCounters> = stats.BroadcastStats;
help.promoDataEmpty#98f6ac75 expires:int = help.PromoData;
help.promoData#8c39793f flags:# proxy:flags.0?true expires:int peer:Peer chats:Vector<Chat> users:Vector<User> psa_type:flags.1?string psa_message:flags.2?string = help.PromoData;
videoSize#de33b094 flags:# type:string w:int h:int size:int video_start_ts:flags.0?double = VideoSize;
videoSizeEmojiMarkup#f85c413c emoji_id:long background_colors:Vector<int> = VideoSize;
videoSizeStickerMarkup#da082fe stickerset:InputStickerSet sticker_id:long background_colors:Vector<int> = VideoSize;
statsGroupTopPoster#9d04af9b user_id:long messages:int avg_chars:int = StatsGroupTopPoster;
statsGroupTopAdmin#d7584c87 user_id:long deleted:int kicked:int banned:int = StatsGroupTopAdmin;
statsGroupTopInviter#535f779d user_id:long invitations:int = StatsGroupTopInviter;
stats.megagroupStats#ef7ff916 period:StatsDateRangeDays members:StatsAbsValueAndPrev messages:StatsAbsValueAndPrev viewers:StatsAbsValueAndPrev posters:StatsAbsValueAndPrev growth_graph:StatsGraph members_graph:StatsGraph new_members_by_source_graph:StatsGraph languages_graph:StatsGraph messages_graph:StatsGraph actions_graph:StatsGraph top_hours_graph:StatsGraph weekdays_graph:StatsGraph top_posters:Vector<StatsGroupTopPoster> top_admins:Vector<StatsGroupTopAdmin> top_inviters:Vector<StatsGroupTopInviter> users:Vector<User> = stats.MegagroupStats;
globalPrivacySettings#734c4ccb flags:# archive_and_mute_new_noncontact_peers:flags.0?true keep_archived_unmuted:flags.1?true keep_archived_folders:flags.2?true hide_read_marks:flags.3?true new_noncontact_peers_require_premium:flags.4?true = GlobalPrivacySettings;
help.countryCode#4203c5ef flags:# country_code:string prefixes:flags.0?Vector<string> patterns:flags.1?Vector<string> = help.CountryCode;
help.country#c3878e23 flags:# hidden:flags.0?true iso2:string default_name:string name:flags.1?string country_codes:Vector<help.CountryCode> = help.Country;
help.countriesListNotModified#93cc1f32 = help.CountriesList;
help.countriesList#87d0759e countries:Vector<help.Country> hash:int = help.CountriesList;
messageViews#455b853d flags:# views:flags.0?int forwards:flags.1?int replies:flags.2?MessageReplies = MessageViews;
messages.messageViews#b6c4f543 views:Vector<MessageViews> chats:Vector<Chat> users:Vector<User> = messages.MessageViews;
messages.discussionMessage#a6341782 flags:# messages:Vector<Message> max_id:flags.0?int read_inbox_max_id:flags.1?int read_outbox_max_id:flags.2?int unread_count:int chats:Vector<Chat> users:Vector<User> = messages.DiscussionMessage;
messageReplyHeader#afbc09db flags:# reply_to_scheduled:flags.2?true forum_topic:flags.3?true quote:flags.9?true reply_to_msg_id:flags.4?int reply_to_peer_id:flags.0?Peer reply_from:flags.5?MessageFwdHeader reply_media:flags.8?MessageMedia reply_to_top_id:flags.1?int quote_text:flags.6?string quote_entities:flags.7?Vector<MessageEntity> quote_offset:flags.10?int = MessageReplyHeader;
messageReplyStoryHeader#e5af939 peer:Peer story_id:int = MessageReplyHeader;
messageReplies#83d60fc2 flags:# comments:flags.0?true replies:int replies_pts:int recent_repliers:flags.1?Vector<Peer> channel_id:flags.0?long max_id:flags.2?int read_max_id:flags.3?int = MessageReplies;
peerBlocked#e8fd8014 peer_id:Peer date:int = PeerBlocked;
stats.messageStats#7fe91c14 views_graph:StatsGraph reactions_by_emotion_graph:StatsGraph = stats.MessageStats;
groupCallDiscarded#7780bcb4 id:long access_hash:long duration:int = GroupCall;
groupCall#cdf8d3e3 flags:# join_muted:flags.1?true can_change_join_muted:flags.2?true join_date_asc:flags.6?true schedule_start_subscribed:flags.8?true can_start_video:flags.9?true record_video_active:flags.11?true rtmp_stream:flags.12?true listeners_hidden:flags.13?true id:long access_hash:long participants_count:int title:flags.3?string stream_dc_id:flags.4?int record_start_date:flags.5?int schedule_date:flags.7?int unmuted_video_count:flags.10?int unmuted_video_limit:int version:int conference_from_call:flags.14?long = GroupCall;
inputGroupCall#d8aa840f id:long access_hash:long = InputGroupCall;
groupCallParticipant#eba636fe flags:# muted:flags.0?true left:flags.1?true can_self_unmute:flags.2?true just_joined:flags.4?true versioned:flags.5?true min:flags.8?true muted_by_you:flags.9?true volume_by_admin:flags.10?true self:flags.12?true video_joined:flags.15?true peer:Peer date:int active_date:flags.3?int source:int volume:flags.7?int about:flags.11?string raise_hand_rating:flags.13?long video:flags.6?GroupCallParticipantVideo presentation:flags.14?GroupCallParticipantVideo = GroupCallParticipant;
phone.groupCall#9e727aad call:GroupCall participants:Vector<GroupCallParticipant> participants_next_offset:string chats:Vector<Chat> users:Vector<User> = phone.GroupCall;
phone.groupParticipants#f47751b6 count:int participants:Vector<GroupCallParticipant> next_offset:string chats:Vector<Chat> users:Vector<User> version:int = phone.GroupParticipants;
inlineQueryPeerTypeSameBotPM#3081ed9d = InlineQueryPeerType;
inlineQueryPeerTypePM#833c0fac = InlineQueryPeerType;
inlineQueryPeerTypeChat#d766c50a = InlineQueryPeerType;
inlineQueryPeerTypeMegagroup#5ec4be43 = InlineQueryPeerType;
inlineQueryPeerTypeBroadcast#6334ee9a = InlineQueryPeerType;
inlineQueryPeerTypeBotPM#e3b2d0c = InlineQueryPeerType;
messages.historyImport#1662af0b id:long = messages.HistoryImport;
messages.historyImportParsed#5e0fb7b9 flags:# pm:flags.0?true group:flags.1?true title:flags.2?string = messages.HistoryImportParsed;
messages.affectedFoundMessages#ef8d3e6c pts:int pts_count:int offset:int messages:Vector<int> = messages.AffectedFoundMessages;
chatInviteImporter#8c5adfd9 flags:# requested:flags.0?true via_chatlist:flags.3?true user_id:long date:int about:flags.2?string approved_by:flags.1?long = ChatInviteImporter;
messages.exportedChatInvites#bdc62dcc count:int invites:Vector<ExportedChatInvite> users:Vector<User> = messages.ExportedChatInvites;
messages.exportedChatInvite#1871be50 invite:ExportedChatInvite users:Vector<User> = messages.ExportedChatInvite;
messages.exportedChatInviteReplaced#222600ef invite:ExportedChatInvite new_invite:ExportedChatInvite users:Vector<User> = messages.ExportedChatInvite;
messages.chatInviteImporters#81b6b00a count:int importers:Vector<ChatInviteImporter> users:Vector<User> = messages.ChatInviteImporters;
chatAdminWithInvites#f2ecef23 admin_id:long invites_count:int revoked_invites_count:int = ChatAdminWithInvites;
messages.chatAdminsWithInvites#b69b72d7 admins:Vector<ChatAdminWithInvites> users:Vector<User> = messages.ChatAdminsWithInvites;
messages.checkedHistoryImportPeer#a24de717 confirm_text:string = messages.CheckedHistoryImportPeer;
phone.joinAsPeers#afe5623f peers:Vector<Peer> chats:Vector<Chat> users:Vector<User> = phone.JoinAsPeers;
phone.exportedGroupCallInvite#204bd158 link:string = phone.ExportedGroupCallInvite;
groupCallParticipantVideoSourceGroup#dcb118b7 semantics:string sources:Vector<int> = GroupCallParticipantVideoSourceGroup;
groupCallParticipantVideo#67753ac8 flags:# paused:flags.0?true endpoint:string source_groups:Vector<GroupCallParticipantVideoSourceGroup> audio_source:flags.1?int = GroupCallParticipantVideo;
stickers.suggestedShortName#85fea03f short_name:string = stickers.SuggestedShortName;
botCommandScopeDefault#2f6cb2ab = BotCommandScope;
botCommandScopeUsers#3c4f04d8 = BotCommandScope;
botCommandScopeChats#6fe1a881 = BotCommandScope;
botCommandScopeChatAdmins#b9aa606a = BotCommandScope;
botCommandScopePeer#db9d897d peer:InputPeer = BotCommandScope;
botCommandScopePeerAdmins#3fd863d1 peer:InputPeer = BotCommandScope;
botCommandScopePeerUser#a1321f3 peer:InputPeer user_id:InputUser = BotCommandScope;
account.resetPasswordFailedWait#e3779861 retry_date:int = account.ResetPasswordResult;
account.resetPasswordRequestedWait#e9effc7d until_date:int = account.ResetPasswordResult;
account.resetPasswordOk#e926d63e = account.ResetPasswordResult;
sponsoredMessage#4d93a990 flags:# recommended:flags.5?true can_report:flags.12?true random_id:bytes url:string title:string message:string entities:flags.1?Vector<MessageEntity> photo:flags.6?Photo media:flags.14?MessageMedia color:flags.13?PeerColor button_text:string sponsor_info:flags.7?string additional_info:flags.8?string = SponsoredMessage;
messages.sponsoredMessages#c9ee1d87 flags:# posts_between:flags.0?int messages:Vector<SponsoredMessage> chats:Vector<Chat> users:Vector<User> = messages.SponsoredMessages;
messages.sponsoredMessagesEmpty#1839490f = messages.SponsoredMessages;
searchResultsCalendarPeriod#c9b0539f date:int min_msg_id:int max_msg_id:int count:int = SearchResultsCalendarPeriod;
messages.searchResultsCalendar#147ee23c flags:# inexact:flags.0?true count:int min_date:int min_msg_id:int offset_id_offset:flags.1?int periods:Vector<SearchResultsCalendarPeriod> messages:Vector<Message> chats:Vector<Chat> users:Vector<User> = messages.SearchResultsCalendar;
searchResultPosition#7f648b67 msg_id:int date:int offset:int = SearchResultsPosition;
messages.searchResultsPositions#53b22baf count:int positions:Vector<SearchResultsPosition> = messages.SearchResultsPositions;
channels.sendAsPeers#f496b0c6 peers:Vector<SendAsPeer> chats:Vector<Chat> users:Vector<User> = channels.SendAsPeers;
users.userFull#3b6d152e full_user:UserFull chats:Vector<Chat> users:Vector<User> = users.UserFull;
messages.peerSettings#6880b94d settings:PeerSettings chats:Vector<Chat> users:Vector<User> = messages.PeerSettings;
auth.loggedOut#c3a2835f flags:# future_auth_token:flags.0?bytes = auth.LoggedOut;
reactionCount#a3d1cb80 flags:# chosen_order:flags.0?int reaction:Reaction count:int = ReactionCount;
messageReactions#a339f0b flags:# min:flags.0?true can_see_list:flags.2?true reactions_as_tags:flags.3?true results:Vector<ReactionCount> recent_reactions:flags.1?Vector<MessagePeerReaction> top_reactors:flags.4?Vector<MessageReactor> = MessageReactions;
messages.messageReactionsList#31bd492d flags:# count:int reactions:Vector<MessagePeerReaction> chats:Vector<Chat> users:Vector<User> next_offset:flags.0?string = messages.MessageReactionsList;
availableReaction#c077ec01 flags:# inactive:flags.0?true premium:flags.2?true reaction:string title:string static_icon:Document appear_animation:Document select_animation:Document activate_animation:Document effect_animation:Document around_animation:flags.1?Document center_icon:flags.1?Document = AvailableReaction;
messages.availableReactionsNotModified#9f071957 = messages.AvailableReactions;
messages.availableReactions#768e3aad hash:int reactions:Vector<AvailableReaction> = messages.AvailableReactions;
messagePeerReaction#8c79b63c flags:# big:flags.0?true unread:flags.1?true my:flags.2?true peer_id:Peer date:int reaction:Reaction = MessagePeerReaction;
groupCallStreamChannel#80eb48af channel:int scale:int last_timestamp_ms:long = GroupCallStreamChannel;
phone.groupCallStreamChannels#d0e482b2 channels:Vector<GroupCallStreamChannel> = phone.GroupCallStreamChannels;
phone.groupCallStreamRtmpUrl#2dbf3432 url:string key:string = phone.GroupCallStreamRtmpUrl;
attachMenuBotIconColor#4576f3f0 name:string color:int = AttachMenuBotIconColor;
attachMenuBotIcon#b2a7386b flags:# name:string icon:Document colors:flags.0?Vector<AttachMenuBotIconColor> = AttachMenuBotIcon;
attachMenuBot#d90d8dfe flags:# inactive:flags.0?true has_settings:flags.1?true request_write_access:flags.2?true show_in_attach_menu:flags.3?true show_in_side_menu:flags.4?true side_menu_disclaimer_needed:flags.5?true bot_id:long short_name:string peer_types:flags.3?Vector<AttachMenuPeerType> icons:Vector<AttachMenuBotIcon> = AttachMenuBot;
attachMenuBotsNotModified#f1d88a5c = AttachMenuBots;
attachMenuBots#3c4301c0 hash:long bots:Vector<AttachMenuBot> users:Vector<User> = AttachMenuBots;
attachMenuBotsBot#93bf667f bot:AttachMenuBot users:Vector<User> = AttachMenuBotsBot;
webViewResultUrl#4d22ff98 flags:# fullsize:flags.1?true fullscreen:flags.2?true query_id:flags.0?long url:string = WebViewResult;
webViewMessageSent#c94511c flags:# msg_id:flags.0?InputBotInlineMessageID = WebViewMessageSent;
botMenuButtonDefault#7533a588 = BotMenuButton;
botMenuButtonCommands#4258c205 = BotMenuButton;
botMenuButton#c7b57ce6 text:string url:string = BotMenuButton;
account.savedRingtonesNotModified#fbf6e8b1 = account.SavedRingtones;
account.savedRingtones#c1e92cc5 hash:long ringtones:Vector<Document> = account.SavedRingtones;
notificationSoundDefault#97e8bebe = NotificationSound;
notificationSoundNone#6f0c34df = NotificationSound;
notificationSoundLocal#830b9ae4 title:string data:string = NotificationSound;
notificationSoundRingtone#ff6c8049 id:long = NotificationSound;
account.savedRingtone#b7263f6d = account.SavedRingtone;
account.savedRingtoneConverted#1f307eb7 document:Document = account.SavedRingtone;
attachMenuPeerTypeSameBotPM#7d6be90e = AttachMenuPeerType;
attachMenuPeerTypeBotPM#c32bfa1a = AttachMenuPeerType;
attachMenuPeerTypePM#f146d31f = AttachMenuPeerType;
attachMenuPeerTypeChat#509113f = AttachMenuPeerType;
attachMenuPeerTypeBroadcast#7bfbdefc = AttachMenuPeerType;
inputInvoiceMessage#c5b56859 peer:InputPeer msg_id:int = InputInvoice;
inputInvoiceSlug#c326caef slug:string = InputInvoice;
inputInvoicePremiumGiftCode#98986c0d purpose:InputStorePaymentPurpose option:PremiumGiftCodeOption = InputInvoice;
inputInvoiceStars#65f00ce3 purpose:InputStorePaymentPurpose = InputInvoice;
inputInvoiceChatInviteSubscription#34e793f1 hash:string = InputInvoice;
inputInvoiceStarGift#e8625e92 flags:# hide_name:flags.0?true include_upgrade:flags.2?true peer:InputPeer gift_id:long message:flags.1?TextWithEntities = InputInvoice;
inputInvoiceStarGiftUpgrade#4d818d5d flags:# keep_original_details:flags.0?true stargift:InputSavedStarGift = InputInvoice;
inputInvoiceStarGiftTransfer#4a5f5bd9 stargift:InputSavedStarGift to_id:InputPeer = InputInvoice;
payments.exportedInvoice#aed0cbd9 url:string = payments.ExportedInvoice;
messages.transcribedAudio#cfb9d957 flags:# pending:flags.0?true transcription_id:long text:string trial_remains_num:flags.1?int trial_remains_until_date:flags.1?int = messages.TranscribedAudio;
help.premiumPromo#5334759c status_text:string status_entities:Vector<MessageEntity> video_sections:Vector<string> videos:Vector<Document> period_options:Vector<PremiumSubscriptionOption> users:Vector<User> = help.PremiumPromo;
inputStorePaymentPremiumSubscription#a6751e66 flags:# restore:flags.0?true upgrade:flags.1?true = InputStorePaymentPurpose;
inputStorePaymentGiftPremium#616f7fe8 user_id:InputUser currency:string amount:long = InputStorePaymentPurpose;
inputStorePaymentPremiumGiftCode#fb790393 flags:# users:Vector<InputUser> boost_peer:flags.0?InputPeer currency:string amount:long message:flags.1?TextWithEntities = InputStorePaymentPurpose;
inputStorePaymentPremiumGiveaway#160544ca flags:# only_new_subscribers:flags.0?true winners_are_visible:flags.3?true boost_peer:InputPeer additional_peers:flags.1?Vector<InputPeer> countries_iso2:flags.2?Vector<string> prize_description:flags.4?string random_id:long until_date:int currency:string amount:long = InputStorePaymentPurpose;
inputStorePaymentStarsTopup#dddd0f56 stars:long currency:string amount:long = InputStorePaymentPurpose;
inputStorePaymentStarsGift#1d741ef7 user_id:InputUser stars:long currency:string amount:long = InputStorePaymentPurpose;
inputStorePaymentStarsGiveaway#751f08fa flags:# only_new_subscribers:flags.0?true winners_are_visible:flags.3?true stars:long boost_peer:InputPeer additional_peers:flags.1?Vector<InputPeer> countries_iso2:flags.2?Vector<string> prize_description:flags.4?string random_id:long until_date:int currency:string amount:long users:int = InputStorePaymentPurpose;
premiumGiftOption#74c34319 flags:# months:int currency:string amount:long bot_url:string store_product:flags.0?string = PremiumGiftOption;
paymentFormMethod#88f8f21b url:string title:string = PaymentFormMethod;
emojiStatusEmpty#2de11aae = EmojiStatus;
emojiStatus#e7ff068a flags:# document_id:long until:flags.0?int = EmojiStatus;
emojiStatusCollectible#7184603b flags:# collectible_id:long document_id:long title:string slug:string pattern_document_id:long center_color:int edge_color:int pattern_color:int text_color:int until:flags.0?int = EmojiStatus;
inputEmojiStatusCollectible#7141dbf flags:# collectible_id:long until:flags.0?int = EmojiStatus;
account.emojiStatusesNotModified#d08ce645 = account.EmojiStatuses;
account.emojiStatuses#90c467d1 hash:long statuses:Vector<EmojiStatus> = account.EmojiStatuses;
reactionEmpty#79f5d419 = Reaction;
reactionEmoji#1b2286b8 emoticon:string = Reaction;
reactionCustomEmoji#8935fc73 document_id:long = Reaction;
reactionPaid#523da4eb = Reaction;
chatReactionsNone#eafc32bc = ChatReactions;
chatReactionsAll#52928bca flags:# allow_custom:flags.0?true = ChatReactions;
chatReactionsSome#661d4037 reactions:Vector<Reaction> = ChatReactions;
messages.reactionsNotModified#b06fdbdf = messages.Reactions;
messages.reactions#eafdf716 hash:long reactions:Vector<Reaction> = messages.Reactions;
emailVerifyPurposeLoginSetup#4345be73 phone_number:string phone_code_hash:string = EmailVerifyPurpose;
emailVerifyPurposeLoginChange#527d22eb = EmailVerifyPurpose;
emailVerifyPurposePassport#bbf51685 = EmailVerifyPurpose;
emailVerificationCode#922e55a9 code:string = EmailVerification;
emailVerificationGoogle#db909ec2 token:string = EmailVerification;
emailVerificationApple#96d074fd token:string = EmailVerification;
account.emailVerified#2b96cd1b email:string = account.EmailVerified;
account.emailVerifiedLogin#e1bb0d61 email:string sent_code:auth.SentCode = account.EmailVerified;
premiumSubscriptionOption#5f2d1df2 flags:# current:flags.1?true can_purchase_upgrade:flags.2?true transaction:flags.3?string months:int currency:string amount:long bot_url:string store_product:flags.0?string = PremiumSubscriptionOption;
sendAsPeer#b81c7034 flags:# premium_required:flags.0?true peer:Peer = SendAsPeer;
messageExtendedMediaPreview#ad628cc8 flags:# w:flags.0?int h:flags.0?int thumb:flags.1?PhotoSize video_duration:flags.2?int = MessageExtendedMedia;
messageExtendedMedia#ee479c64 media:MessageMedia = MessageExtendedMedia;
stickerKeyword#fcfeb29c document_id:long keyword:Vector<string> = StickerKeyword;
username#b4073647 flags:# editable:flags.0?true active:flags.1?true username:string = Username;
forumTopicDeleted#23f109b id:int = ForumTopic;
forumTopic#71701da9 flags:# my:flags.1?true closed:flags.2?true pinned:flags.3?true short:flags.5?true hidden:flags.6?true id:int date:int title:string icon_color:int icon_emoji_id:flags.0?long top_message:int read_inbox_max_id:int read_outbox_max_id:int unread_count:int unread_mentions_count:int unread_reactions_count:int from_id:Peer notify_settings:PeerNotifySettings draft:flags.4?DraftMessage = ForumTopic;
messages.forumTopics#367617d3 flags:# order_by_create_date:flags.0?true count:int topics:Vector<ForumTopic> messages:Vector<Message> chats:Vector<Chat> users:Vector<User> pts:int = messages.ForumTopics;
defaultHistoryTTL#43b46b20 period:int = DefaultHistoryTTL;
exportedContactToken#41bf109b url:string expires:int = ExportedContactToken;
requestPeerTypeUser#5f3b8a00 flags:# bot:flags.0?Bool premium:flags.1?Bool = RequestPeerType;
requestPeerTypeChat#c9f06e1b flags:# creator:flags.0?true bot_participant:flags.5?true has_username:flags.3?Bool forum:flags.4?Bool user_admin_rights:flags.1?ChatAdminRights bot_admin_rights:flags.2?ChatAdminRights = RequestPeerType;
requestPeerTypeBroadcast#339bef6c flags:# creator:flags.0?true has_username:flags.3?Bool user_admin_rights:flags.1?ChatAdminRights bot_admin_rights:flags.2?ChatAdminRights = RequestPeerType;
emojiListNotModified#481eadfa = EmojiList;
emojiList#7a1e11d1 hash:long document_id:Vector<long> = EmojiList;
emojiGroup#7a9abda9 title:string icon_emoji_id:long emoticons:Vector<string> = EmojiGroup;
emojiGroupGreeting#80d26cc7 title:string icon_emoji_id:long emoticons:Vector<string> = EmojiGroup;
emojiGroupPremium#93bcf34 title:string icon_emoji_id:long = EmojiGroup;
messages.emojiGroupsNotModified#6fb4ad87 = messages.EmojiGroups;
messages.emojiGroups#881fb94b hash:int groups:Vector<EmojiGroup> = messages.EmojiGroups;
textWithEntities#751f3146 text:string entities:Vector<MessageEntity> = TextWithEntities;
messages.translateResult#33db32f8 result:Vector<TextWithEntities> = messages.TranslatedText;
autoSaveSettings#c84834ce flags:# photos:flags.0?true videos:flags.1?true video_max_size:flags.2?long = AutoSaveSettings;
autoSaveException#81602d47 peer:Peer settings:AutoSaveSettings = AutoSaveException;
account.autoSaveSettings#4c3e069d users_settings:AutoSaveSettings chats_settings:AutoSaveSettings broadcasts_settings:AutoSaveSettings exceptions:Vector<AutoSaveException> chats:Vector<Chat> users:Vector<User> = account.AutoSaveSettings;
help.appConfigNotModified#7cde641d = help.AppConfig;
help.appConfig#dd18782e hash:int config:JSONValue = help.AppConfig;
inputBotAppID#a920bd7a id:long access_hash:long = InputBotApp;
inputBotAppShortName#908c0407 bot_id:InputUser short_name:string = InputBotApp;
botAppNotModified#5da674b7 = BotApp;
botApp#95fcd1d6 flags:# id:long access_hash:long short_name:string title:string description:string photo:Photo document:flags.0?Document hash:long = BotApp;
messages.botApp#eb50adf5 flags:# inactive:flags.0?true request_write_access:flags.1?true has_settings:flags.2?true app:BotApp = messages.BotApp;
inlineBotWebView#b57295d5 text:string url:string = InlineBotWebView;
readParticipantDate#4a4ff172 user_id:long date:int = ReadParticipantDate;
inputChatlistDialogFilter#f3e0da33 filter_id:int = InputChatlist;
exportedChatlistInvite#c5181ac flags:# title:string url:string peers:Vector<Peer> = ExportedChatlistInvite;
chatlists.exportedChatlistInvite#10e6e3a6 filter:DialogFilter invite:ExportedChatlistInvite = chatlists.ExportedChatlistInvite;
chatlists.exportedInvites#10ab6dc7 invites:Vector<ExportedChatlistInvite> chats:Vector<Chat> users:Vector<User> = chatlists.ExportedInvites;
chatlists.chatlistInviteAlready#fa87f659 filter_id:int missing_peers:Vector<Peer> already_peers:Vector<Peer> chats:Vector<Chat> users:Vector<User> = chatlists.ChatlistInvite;
chatlists.chatlistInvite#f10ece2f flags:# title_noanimate:flags.1?true title:TextWithEntities emoticon:flags.0?string peers:Vector<Peer> chats:Vector<Chat> users:Vector<User> = chatlists.ChatlistInvite;
chatlists.chatlistUpdates#93bd878d missing_peers:Vector<Peer> chats:Vector<Chat> users:Vector<User> = chatlists.ChatlistUpdates;
bots.botInfo#e8a775b0 name:string about:string description:string = bots.BotInfo;
messagePeerVote#b6cc2d5c peer:Peer option:bytes date:int = MessagePeerVote;
messagePeerVoteInputOption#74cda504 peer:Peer date:int = MessagePeerVote;
messagePeerVoteMultiple#4628f6e6 peer:Peer options:Vector<bytes> date:int = MessagePeerVote;
storyViews#8d595cd6 flags:# has_viewers:flags.1?true views_count:int forwards_count:flags.2?int reactions:flags.3?Vector<ReactionCount> reactions_count:flags.4?int recent_viewers:flags.0?Vector<long> = StoryViews;
storyItemDeleted#51e6ee4f id:int = StoryItem;
storyItemSkipped#ffadc913 flags:# close_friends:flags.8?true id:int date:int expire_date:int = StoryItem;
storyItem#79b26a24 flags:# pinned:flags.5?true public:flags.7?true close_friends:flags.8?true min:flags.9?true noforwards:flags.10?true edited:flags.11?true contacts:flags.12?true selected_contacts:flags.13?true out:flags.16?true id:int date:int from_id:flags.18?Peer fwd_from:flags.17?StoryFwdHeader expire_date:int caption:flags.0?string entities:flags.1?Vector<MessageEntity> media:MessageMedia media_areas:flags.14?Vector<MediaArea> privacy:flags.2?Vector<PrivacyRule> views:flags.3?StoryViews sent_reaction:flags.15?Reaction = StoryItem;
stories.allStoriesNotModified#1158fe3e flags:# state:string stealth_mode:StoriesStealthMode = stories.AllStories;
stories.allStories#6efc5e81 flags:# has_more:flags.0?true count:int state:string peer_stories:Vector<PeerStories> chats:Vector<Chat> users:Vector<User> stealth_mode:StoriesStealthMode = stories.AllStories;
stories.stories#63c3dd0a flags:# count:int stories:Vector<StoryItem> pinned_to_top:flags.0?Vector<int> chats:Vector<Chat> users:Vector<User> = stories.Stories;
storyView#b0bdeac5 flags:# blocked:flags.0?true blocked_my_stories_from:flags.1?true user_id:long date:int reaction:flags.2?Reaction = StoryView;
storyViewPublicForward#9083670b flags:# blocked:flags.0?true blocked_my_stories_from:flags.1?true message:Message = StoryView;
storyViewPublicRepost#bd74cf49 flags:# blocked:flags.0?true blocked_my_stories_from:flags.1?true peer_id:Peer story:StoryItem = StoryView;
stories.storyViewsList#59d78fc5 flags:# count:int views_count:int forwards_count:int reactions_count:int views:Vector<StoryView> chats:Vector<Chat> users:Vector<User> next_offset:flags.0?string = stories.StoryViewsList;
stories.storyViews#de9eed1d views:Vector<StoryViews> users:Vector<User> = stories.StoryViews;
inputReplyToMessage#22c0f6d5 flags:# reply_to_msg_id:int top_msg_id:flags.0?int reply_to_peer_id:flags.1?InputPeer quote_text:flags.2?string quote_entities:flags.3?Vector<MessageEntity> quote_offset:flags.4?int = InputReplyTo;
inputReplyToStory#5881323a peer:InputPeer story_id:int = InputReplyTo;
exportedStoryLink#3fc9053b link:string = ExportedStoryLink;
storiesStealthMode#712e27fd flags:# active_until_date:flags.0?int cooldown_until_date:flags.1?int = StoriesStealthMode;
mediaAreaCoordinates#cfc9e002 flags:# x:double y:double w:double h:double rotation:double radius:flags.0?double = MediaAreaCoordinates;
mediaAreaVenue#be82db9c coordinates:MediaAreaCoordinates geo:GeoPoint title:string address:string provider:string venue_id:string venue_type:string = MediaArea;
inputMediaAreaVenue#b282217f coordinates:MediaAreaCoordinates query_id:long result_id:string = MediaArea;
mediaAreaGeoPoint#cad5452d flags:# coordinates:MediaAreaCoordinates geo:GeoPoint address:flags.0?GeoPointAddress = MediaArea;
mediaAreaSuggestedReaction#14455871 flags:# dark:flags.0?true flipped:flags.1?true coordinates:MediaAreaCoordinates reaction:Reaction = MediaArea;
mediaAreaChannelPost#770416af coordinates:MediaAreaCoordinates channel_id:long msg_id:int = MediaArea;
inputMediaAreaChannelPost#2271f2bf coordinates:MediaAreaCoordinates channel:InputChannel msg_id:int = MediaArea;
mediaAreaUrl#37381085 coordinates:MediaAreaCoordinates url:string = MediaArea;
mediaAreaWeather#49a6549c coordinates:MediaAreaCoordinates emoji:string temperature_c:double color:int = MediaArea;
mediaAreaStarGift#5787686d coordinates:MediaAreaCoordinates slug:string = MediaArea;
peerStories#9a35e999 flags:# peer:Peer max_read_id:flags.0?int stories:Vector<StoryItem> = PeerStories;
stories.peerStories#cae68768 stories:PeerStories chats:Vector<Chat> users:Vector<User> = stories.PeerStories;
messages.webPage#fd5e12bd webpage:WebPage chats:Vector<Chat> users:Vector<User> = messages.WebPage;
premiumGiftCodeOption#257e962b flags:# users:int months:int store_product:flags.0?string store_quantity:flags.1?int currency:string amount:long = PremiumGiftCodeOption;
payments.checkedGiftCode#284a1096 flags:# via_giveaway:flags.2?true from_id:flags.4?Peer giveaway_msg_id:flags.3?int to_id:flags.0?long date:int months:int used_date:flags.1?int chats:Vector<Chat> users:Vector<User> = payments.CheckedGiftCode;
payments.giveawayInfo#4367daa0 flags:# participating:flags.0?true preparing_results:flags.3?true start_date:int joined_too_early_date:flags.1?int admin_disallowed_chat_id:flags.2?long disallowed_country:flags.4?string = payments.GiveawayInfo;
payments.giveawayInfoResults#e175e66f flags:# winner:flags.0?true refunded:flags.1?true start_date:int gift_code_slug:flags.3?string stars_prize:flags.4?long finish_date:int winners_count:int activated_count:flags.2?int = payments.GiveawayInfo;
prepaidGiveaway#b2539d54 id:long months:int quantity:int date:int = PrepaidGiveaway;
prepaidStarsGiveaway#9a9d77e0 id:long stars:long quantity:int boosts:int date:int = PrepaidGiveaway;
boost#4b3e14d6 flags:# gift:flags.1?true giveaway:flags.2?true unclaimed:flags.3?true id:string user_id:flags.0?long giveaway_msg_id:flags.2?int date:int expires:int used_gift_slug:flags.4?string multiplier:flags.5?int stars:flags.6?long = Boost;
premium.boostsList#86f8613c flags:# count:int boosts:Vector<Boost> next_offset:flags.0?string users:Vector<User> = premium.BoostsList;
myBoost#c448415c flags:# slot:int peer:flags.0?Peer date:int expires:int cooldown_until_date:flags.1?int = MyBoost;
premium.myBoosts#9ae228e2 my_boosts:Vector<MyBoost> chats:Vector<Chat> users:Vector<User> = premium.MyBoosts;
premium.boostsStatus#4959427a flags:# my_boost:flags.2?true level:int current_level_boosts:int boosts:int gift_boosts:flags.4?int next_level_boosts:flags.0?int premium_audience:flags.1?StatsPercentValue boost_url:string prepaid_giveaways:flags.3?Vector<PrepaidGiveaway> my_boost_slots:flags.2?Vector<int> = premium.BoostsStatus;
storyFwdHeader#b826e150 flags:# modified:flags.3?true from:flags.0?Peer from_name:flags.1?string story_id:flags.2?int = StoryFwdHeader;
postInteractionCountersMessage#e7058e7f msg_id:int views:int forwards:int reactions:int = PostInteractionCounters;
postInteractionCountersStory#8a480e27 story_id:int views:int forwards:int reactions:int = PostInteractionCounters;
stats.storyStats#50cd067c views_graph:StatsGraph reactions_by_emotion_graph:StatsGraph = stats.StoryStats;
publicForwardMessage#1f2bf4a message:Message = PublicForward;
publicForwardStory#edf3add0 peer:Peer story:StoryItem = PublicForward;
stats.publicForwards#93037e20 flags:# count:int forwards:Vector<PublicForward> next_offset:flags.0?string chats:Vector<Chat> users:Vector<User> = stats.PublicForwards;
peerColor#b54b5acf flags:# color:flags.0?int background_emoji_id:flags.1?long = PeerColor;
help.peerColorSet#26219a58 colors:Vector<int> = help.PeerColorSet;
help.peerColorProfileSet#767d61eb palette_colors:Vector<int> bg_colors:Vector<int> story_colors:Vector<int> = help.PeerColorSet;
help.peerColorOption#adec6ebe flags:# hidden:flags.0?true color_id:int colors:flags.1?help.PeerColorSet dark_colors:flags.2?help.PeerColorSet channel_min_level:flags.3?int group_min_level:flags.4?int = help.PeerColorOption;
help.peerColorsNotModified#2ba1f5ce = help.PeerColors;
help.peerColors#f8ed08 hash:int colors:Vector<help.PeerColorOption> = help.PeerColors;
storyReaction#6090d6d5 peer_id:Peer date:int reaction:Reaction = StoryReaction;
storyReactionPublicForward#bbab2643 message:Message = StoryReaction;
storyReactionPublicRepost#cfcd0f13 peer_id:Peer story:StoryItem = StoryReaction;
stories.storyReactionsList#aa5f789c flags:# count:int reactions:Vector<StoryReaction> chats:Vector<Chat> users:Vector<User> next_offset:flags.0?string = stories.StoryReactionsList;
savedDialog#bd87cb6c flags:# pinned:flags.2?true peer:Peer top_message:int = SavedDialog;
messages.savedDialogs#f83ae221 dialogs:Vector<SavedDialog> messages:Vector<Message> chats:Vector<Chat> users:Vector<User> = messages.SavedDialogs;
messages.savedDialogsSlice#44ba9dd9 count:int dialogs:Vector<SavedDialog> messages:Vector<Message> chats:Vector<Chat> users:Vector<User> = messages.SavedDialogs;
messages.savedDialogsNotModified#c01f6fe8 count:int = messages.SavedDialogs;
savedReactionTag#cb6ff828 flags:# reaction:Reaction title:flags.0?string count:int = SavedReactionTag;
messages.savedReactionTagsNotModified#889b59ef = messages.SavedReactionTags;
messages.savedReactionTags#3259950a tags:Vector<SavedReactionTag> hash:long = messages.SavedReactionTags;
outboxReadDate#3bb842ac date:int = OutboxReadDate;
smsjobs.eligibleToJoin#dc8b44cf terms_url:string monthly_sent_sms:int = smsjobs.EligibilityToJoin;
smsjobs.status#2aee9191 flags:# allow_international:flags.0?true recent_sent:int recent_since:int recent_remains:int total_sent:int total_since:int last_gift_slug:flags.1?string terms_url:string = smsjobs.Status;
smsJob#e6a1eeb8 job_id:string phone_number:string text:string = SmsJob;
businessWeeklyOpen#120b1ab9 start_minute:int end_minute:int = BusinessWeeklyOpen;
businessWorkHours#8c92b098 flags:# open_now:flags.0?true timezone_id:string weekly_open:Vector<BusinessWeeklyOpen> = BusinessWorkHours;
businessLocation#ac5c1af7 flags:# geo_point:flags.0?GeoPoint address:string = BusinessLocation;
inputBusinessRecipients#6f8b32aa flags:# existing_chats:flags.0?true new_chats:flags.1?true contacts:flags.2?true non_contacts:flags.3?true exclude_selected:flags.5?true users:flags.4?Vector<InputUser> = InputBusinessRecipients;
businessRecipients#21108ff7 flags:# existing_chats:flags.0?true new_chats:flags.1?true contacts:flags.2?true non_contacts:flags.3?true exclude_selected:flags.5?true users:flags.4?Vector<long> = BusinessRecipients;
businessAwayMessageScheduleAlways#c9b9e2b9 = BusinessAwayMessageSchedule;
businessAwayMessageScheduleOutsideWorkHours#c3f2f501 = BusinessAwayMessageSchedule;
businessAwayMessageScheduleCustom#cc4d9ecc start_date:int end_date:int = BusinessAwayMessageSchedule;
inputBusinessGreetingMessage#194cb3b shortcut_id:int recipients:InputBusinessRecipients no_activity_days:int = InputBusinessGreetingMessage;
businessGreetingMessage#e519abab shortcut_id:int recipients:BusinessRecipients no_activity_days:int = BusinessGreetingMessage;
inputBusinessAwayMessage#832175e0 flags:# offline_only:flags.0?true shortcut_id:int schedule:BusinessAwayMessageSchedule recipients:InputBusinessRecipients = InputBusinessAwayMessage;
businessAwayMessage#ef156a5c flags:# offline_only:flags.0?true shortcut_id:int schedule:BusinessAwayMessageSchedule recipients:BusinessRecipients = BusinessAwayMessage;
timezone#ff9289f5 id:string name:string utc_offset:int = Timezone;
help.timezonesListNotModified#970708cc = help.TimezonesList;
help.timezonesList#7b74ed71 timezones:Vector<Timezone> hash:int = help.TimezonesList;
quickReply#697102b shortcut_id:int shortcut:string top_message:int count:int = QuickReply;
inputQuickReplyShortcut#24596d41 shortcut:string = InputQuickReplyShortcut;
inputQuickReplyShortcutId#1190cf1 shortcut_id:int = InputQuickReplyShortcut;
messages.quickReplies#c68d6695 quick_replies:Vector<QuickReply> messages:Vector<Message> chats:Vector<Chat> users:Vector<User> = messages.QuickReplies;
messages.quickRepliesNotModified#5f91eb5b = messages.QuickReplies;
connectedBot#bd068601 flags:# can_reply:flags.0?true bot_id:long recipients:BusinessBotRecipients = ConnectedBot;
account.connectedBots#17d7f87b connected_bots:Vector<ConnectedBot> users:Vector<User> = account.ConnectedBots;
messages.dialogFilters#2ad93719 flags:# tags_enabled:flags.0?true filters:Vector<DialogFilter> = messages.DialogFilters;
birthday#6c8e1e06 flags:# day:int month:int year:flags.0?int = Birthday;
botBusinessConnection#896433b4 flags:# can_reply:flags.0?true disabled:flags.1?true connection_id:string user_id:long dc_id:int date:int = BotBusinessConnection;
inputBusinessIntro#9c469cd flags:# title:string description:string sticker:flags.0?InputDocument = InputBusinessIntro;
businessIntro#5a0a066d flags:# title:string description:string sticker:flags.0?Document = BusinessIntro;
messages.myStickers#faff629d count:int sets:Vector<StickerSetCovered> = messages.MyStickers;
inputCollectibleUsername#e39460a9 username:string = InputCollectible;
inputCollectiblePhone#a2e214a4 phone:string = InputCollectible;
fragment.collectibleInfo#6ebdff91 purchase_date:int currency:string amount:long crypto_currency:string crypto_amount:long url:string = fragment.CollectibleInfo;
inputBusinessBotRecipients#c4e5921e flags:# existing_chats:flags.0?true new_chats:flags.1?true contacts:flags.2?true non_contacts:flags.3?true exclude_selected:flags.5?true users:flags.4?Vector<InputUser> exclude_users:flags.6?Vector<InputUser> = InputBusinessBotRecipients;
businessBotRecipients#b88cf373 flags:# existing_chats:flags.0?true new_chats:flags.1?true contacts:flags.2?true non_contacts:flags.3?true exclude_selected:flags.5?true users:flags.4?Vector<long> exclude_users:flags.6?Vector<long> = BusinessBotRecipients;
contactBirthday#1d998733 contact_id:long birthday:Birthday = ContactBirthday;
contacts.contactBirthdays#114ff30d contacts:Vector<ContactBirthday> users:Vector<User> = contacts.ContactBirthdays;
missingInvitee#628c9224 flags:# premium_would_allow_invite:flags.0?true premium_required_for_pm:flags.1?true user_id:long = MissingInvitee;
messages.invitedUsers#7f5defa6 updates:Updates missing_invitees:Vector<MissingInvitee> = messages.InvitedUsers;
inputBusinessChatLink#11679fa7 flags:# message:string entities:flags.0?Vector<MessageEntity> title:flags.1?string = InputBusinessChatLink;
businessChatLink#b4ae666f flags:# link:string message:string entities:flags.0?Vector<MessageEntity> title:flags.1?string views:int = BusinessChatLink;
account.businessChatLinks#ec43a2d1 links:Vector<BusinessChatLink> chats:Vector<Chat> users:Vector<User> = account.BusinessChatLinks;
account.resolvedBusinessChatLinks#9a23af21 flags:# peer:Peer message:string entities:flags.0?Vector<MessageEntity> chats:Vector<Chat> users:Vector<User> = account.ResolvedBusinessChatLinks;
requestedPeerUser#d62ff46a flags:# user_id:long first_name:flags.0?string last_name:flags.0?string username:flags.1?string photo:flags.2?Photo = RequestedPeer;
requestedPeerChat#7307544f flags:# chat_id:long title:flags.0?string photo:flags.2?Photo = RequestedPeer;
requestedPeerChannel#8ba403e4 flags:# channel_id:long title:flags.0?string username:flags.1?string photo:flags.2?Photo = RequestedPeer;
sponsoredMessageReportOption#430d3150 text:string option:bytes = SponsoredMessageReportOption;
channels.sponsoredMessageReportResultChooseOption#846f9e42 title:string options:Vector<SponsoredMessageReportOption> = channels.SponsoredMessageReportResult;
channels.sponsoredMessageReportResultAdsHidden#3e3bcf2f = channels.SponsoredMessageReportResult;
channels.sponsoredMessageReportResultReported#ad798849 = channels.SponsoredMessageReportResult;
stats.broadcastRevenueStats#5407e297 top_hours_graph:StatsGraph revenue_graph:StatsGraph balances:BroadcastRevenueBalances usd_rate:double = stats.BroadcastRevenueStats;
stats.broadcastRevenueWithdrawalUrl#ec659737 url:string = stats.BroadcastRevenueWithdrawalUrl;
broadcastRevenueTransactionProceeds#557e2cc4 amount:long from_date:int to_date:int = BroadcastRevenueTransaction;
broadcastRevenueTransactionWithdrawal#5a590978 flags:# pending:flags.0?true failed:flags.2?true amount:long date:int provider:string transaction_date:flags.1?int transaction_url:flags.1?string = BroadcastRevenueTransaction;
broadcastRevenueTransactionRefund#42d30d2e amount:long date:int provider:string = BroadcastRevenueTransaction;
stats.broadcastRevenueTransactions#87158466 count:int transactions:Vector<BroadcastRevenueTransaction> = stats.BroadcastRevenueTransactions;
reactionNotificationsFromContacts#bac3a61a = ReactionNotificationsFrom;
reactionNotificationsFromAll#4b9e22a0 = ReactionNotificationsFrom;
reactionsNotifySettings#56e34970 flags:# messages_notify_from:flags.0?ReactionNotificationsFrom stories_notify_from:flags.1?ReactionNotificationsFrom sound:NotificationSound show_previews:Bool = ReactionsNotifySettings;
broadcastRevenueBalances#c3ff71e7 flags:# withdrawal_enabled:flags.0?true current_balance:long available_balance:long overall_revenue:long = BroadcastRevenueBalances;
availableEffect#93c3e27e flags:# premium_required:flags.2?true id:long emoticon:string static_icon_id:flags.0?long effect_sticker_id:long effect_animation_id:flags.1?long = AvailableEffect;
messages.availableEffectsNotModified#d1ed9a5b = messages.AvailableEffects;
messages.availableEffects#bddb616e hash:int effects:Vector<AvailableEffect> documents:Vector<Document> = messages.AvailableEffects;
factCheck#b89bfccf flags:# need_check:flags.0?true country:flags.1?string text:flags.1?TextWithEntities hash:long = FactCheck;
starsTransactionPeerUnsupported#95f2bfe4 = StarsTransactionPeer;
starsTransactionPeerAppStore#b457b375 = StarsTransactionPeer;
starsTransactionPeerPlayMarket#7b560a0b = StarsTransactionPeer;
starsTransactionPeerPremiumBot#250dbaf8 = StarsTransactionPeer;
starsTransactionPeerFragment#e92fd902 = StarsTransactionPeer;
starsTransactionPeer#d80da15d peer:Peer = StarsTransactionPeer;
starsTransactionPeerAds#60682812 = StarsTransactionPeer;
starsTransactionPeerAPI#f9677aad = StarsTransactionPeer;
starsTopupOption#bd915c0 flags:# extended:flags.1?true stars:long store_product:flags.0?string currency:string amount:long = StarsTopupOption;
starsTransaction#64dfc926 flags:# refund:flags.3?true pending:flags.4?true failed:flags.6?true gift:flags.10?true reaction:flags.11?true stargift_upgrade:flags.18?true id:string stars:StarsAmount date:int peer:StarsTransactionPeer title:flags.0?string description:flags.1?string photo:flags.2?WebDocument transaction_date:flags.5?int transaction_url:flags.5?string bot_payload:flags.7?bytes msg_id:flags.8?int extended_media:flags.9?Vector<MessageMedia> subscription_period:flags.12?int giveaway_post_id:flags.13?int stargift:flags.14?StarGift floodskip_number:flags.15?int starref_commission_permille:flags.16?int starref_peer:flags.17?Peer starref_amount:flags.17?StarsAmount = StarsTransaction;
payments.starsStatus#6c9ce8ed flags:# balance:StarsAmount subscriptions:flags.1?Vector<StarsSubscription> subscriptions_next_offset:flags.2?string subscriptions_missing_balance:flags.4?long history:flags.3?Vector<StarsTransaction> next_offset:flags.0?string chats:Vector<Chat> users:Vector<User> = payments.StarsStatus;
foundStory#e87acbc0 peer:Peer story:StoryItem = FoundStory;
stories.foundStories#e2de7737 flags:# count:int stories:Vector<FoundStory> next_offset:flags.0?string chats:Vector<Chat> users:Vector<User> = stories.FoundStories;
geoPointAddress#de4c5d93 flags:# country_iso2:string state:flags.0?string city:flags.1?string street:flags.2?string = GeoPointAddress;
starsRevenueStatus#febe5491 flags:# withdrawal_enabled:flags.0?true current_balance:StarsAmount available_balance:StarsAmount overall_revenue:StarsAmount next_withdrawal_at:flags.1?int = StarsRevenueStatus;
payments.starsRevenueStats#c92bb73b revenue_graph:StatsGraph status:StarsRevenueStatus usd_rate:double = payments.StarsRevenueStats;
payments.starsRevenueWithdrawalUrl#1dab80b7 url:string = payments.StarsRevenueWithdrawalUrl;
payments.starsRevenueAdsAccountUrl#394e7f21 url:string = payments.StarsRevenueAdsAccountUrl;
inputStarsTransaction#206ae6d1 flags:# refund:flags.0?true id:string = InputStarsTransaction;
starsGiftOption#5e0589f1 flags:# extended:flags.1?true stars:long store_product:flags.0?string currency:string amount:long = StarsGiftOption;
bots.popularAppBots#1991b13b flags:# next_offset:flags.0?string users:Vector<User> = bots.PopularAppBots;
botPreviewMedia#23e91ba3 date:int media:MessageMedia = BotPreviewMedia;
bots.previewInfo#ca71d64 media:Vector<BotPreviewMedia> lang_codes:Vector<string> = bots.PreviewInfo;
starsSubscriptionPricing#5416d58 period:int amount:long = StarsSubscriptionPricing;
starsSubscription#2e6eab1a flags:# canceled:flags.0?true can_refulfill:flags.1?true missing_balance:flags.2?true bot_canceled:flags.7?true id:string peer:Peer until_date:int pricing:StarsSubscriptionPricing chat_invite_hash:flags.3?string title:flags.4?string photo:flags.5?WebDocument invoice_slug:flags.6?string = StarsSubscription;
messageReactor#4ba3a95a flags:# top:flags.0?true my:flags.1?true anonymous:flags.2?true peer_id:flags.3?Peer count:int = MessageReactor;
starsGiveawayOption#94ce852a flags:# extended:flags.0?true default:flags.1?true stars:long yearly_boosts:int store_product:flags.2?string currency:string amount:long winners:Vector<StarsGiveawayWinnersOption> = StarsGiveawayOption;
starsGiveawayWinnersOption#54236209 flags:# default:flags.0?true users:int per_user_stars:long = StarsGiveawayWinnersOption;
starGift#2cc73c8 flags:# limited:flags.0?true sold_out:flags.1?true birthday:flags.2?true id:long sticker:Document stars:long availability_remains:flags.0?int availability_total:flags.0?int convert_stars:long first_sale_date:flags.1?int last_sale_date:flags.1?int upgrade_stars:flags.3?long = StarGift;
starGiftUnique#f2fe7e4a flags:# id:long title:string slug:string num:int owner_id:flags.0?Peer owner_name:flags.1?string owner_address:flags.2?string attributes:Vector<StarGiftAttribute> availability_issued:int availability_total:int = StarGift;
payments.starGiftsNotModified#a388a368 = payments.StarGifts;
payments.starGifts#901689ea hash:int gifts:Vector<StarGift> = payments.StarGifts;
messageReportOption#7903e3d9 text:string option:bytes = MessageReportOption;
reportResultChooseOption#f0e4e0b6 title:string options:Vector<MessageReportOption> = ReportResult;
reportResultAddComment#6f09ac31 flags:# optional:flags.0?true option:bytes = ReportResult;
reportResultReported#8db33c4b = ReportResult;
messages.botPreparedInlineMessage#8ecf0511 id:string expire_date:int = messages.BotPreparedInlineMessage;
messages.preparedInlineMessage#ff57708d query_id:long result:BotInlineResult peer_types:Vector<InlineQueryPeerType> cache_time:int users:Vector<User> = messages.PreparedInlineMessage;
botAppSettings#c99b1950 flags:# placeholder_path:flags.0?bytes background_color:flags.1?int background_dark_color:flags.2?int header_color:flags.3?int header_dark_color:flags.4?int = BotAppSettings;
starRefProgram#dd0c66f2 flags:# bot_id:long commission_permille:int duration_months:flags.0?int end_date:flags.1?int daily_revenue_per_user:flags.2?StarsAmount = StarRefProgram;
connectedBotStarRef#19a13f71 flags:# revoked:flags.1?true url:string date:int bot_id:long commission_permille:int duration_months:flags.0?int participants:long revenue:long = ConnectedBotStarRef;
payments.connectedStarRefBots#98d5ea1d count:int connected_bots:Vector<ConnectedBotStarRef> users:Vector<User> = payments.ConnectedStarRefBots;
payments.suggestedStarRefBots#b4d5d859 flags:# count:int suggested_bots:Vector<StarRefProgram> users:Vector<User> next_offset:flags.0?string = payments.SuggestedStarRefBots;
starsAmount#bbb6b4a3 amount:long nanos:int = StarsAmount;
messages.foundStickersNotModified#6010c534 flags:# next_offset:flags.0?int = messages.FoundStickers;
messages.foundStickers#82c9e290 flags:# next_offset:flags.0?int hash:long stickers:Vector<Document> = messages.FoundStickers;
botVerifierSettings#b0cd6617 flags:# can_modify_custom_description:flags.1?true icon:long company:string custom_description:flags.0?string = BotVerifierSettings;
botVerification#f93cd45c bot_id:long icon:long description:string = BotVerification;
starGiftAttributeModel#39d99013 name:string document:Document rarity_permille:int = StarGiftAttribute;
starGiftAttributePattern#13acff19 name:string document:Document rarity_permille:int = StarGiftAttribute;
starGiftAttributeBackdrop#94271762 name:string center_color:int edge_color:int pattern_color:int text_color:int rarity_permille:int = StarGiftAttribute;
starGiftAttributeOriginalDetails#e0bff26c flags:# sender_id:flags.0?Peer recipient_id:Peer date:int message:flags.1?TextWithEntities = StarGiftAttribute;
payments.starGiftUpgradePreview#167bd90b sample_attributes:Vector<StarGiftAttribute> = payments.StarGiftUpgradePreview;
users.users#62d706b8 users:Vector<User> = users.Users;
users.usersSlice#315a4974 count:int users:Vector<User> = users.Users;
payments.uniqueStarGift#caa2f60b gift:StarGift users:Vector<User> = payments.UniqueStarGift;
messages.webPagePreview#b53e8b21 media:MessageMedia users:Vector<User> = messages.WebPagePreview;
savedStarGift#6056dba5 flags:# name_hidden:flags.0?true unsaved:flags.5?true refunded:flags.9?true can_upgrade:flags.10?true from_id:flags.1?Peer date:int gift:StarGift message:flags.2?TextWithEntities msg_id:flags.3?int saved_id:flags.11?long convert_stars:flags.4?long upgrade_stars:flags.6?long can_export_at:flags.7?int transfer_stars:flags.8?long = SavedStarGift;
payments.savedStarGifts#95f389b1 flags:# count:int chat_notifications_enabled:flags.1?Bool gifts:Vector<SavedStarGift> next_offset:flags.0?string chats:Vector<Chat> users:Vector<User> = payments.SavedStarGifts;
inputSavedStarGiftUser#69279795 msg_id:int = InputSavedStarGift;
inputSavedStarGiftChat#f101aa7f peer:InputPeer saved_id:long = InputSavedStarGift;
payments.starGiftWithdrawalUrl#84aa3a9c url:string = payments.StarGiftWithdrawalUrl;
---functions---
invokeAfterMsg#cb9f372d {X:Type} msg_id:long query:!X = X;
invokeAfterMsgs#3dc4b4f0 {X:Type} msg_ids:Vector<long> query:!X = X;
initConnection#c1cd5ea9 {X:Type} flags:# api_id:int device_model:string system_version:string app_version:string system_lang_code:string lang_pack:string lang_code:string proxy:flags.0?InputClientProxy params:flags.1?JSONValue query:!X = X;
invokeWithLayer#da9b0d0d {X:Type} layer:int query:!X = X;
invokeWithoutUpdates#bf9459b7 {X:Type} query:!X = X;
invokeWithMessagesRange#365275f2 {X:Type} range:MessageRange query:!X = X;
invokeWithTakeout#aca9fd2e {X:Type} takeout_id:long query:!X = X;
invokeWithBusinessConnection#dd289f8e {X:Type} connection_id:string query:!X = X;
invokeWithGooglePlayIntegrity#1df92984 {X:Type} nonce:string token:string query:!X = X;
invokeWithApnsSecret#0dae54f8 {X:Type} nonce:string secret:string query:!X = X;
auth.sendCode#a677244f phone_number:string api_id:int api_hash:string settings:CodeSettings = auth.SentCode;
auth.signUp#aac7b717 flags:# no_joined_notifications:flags.0?true phone_number:string phone_code_hash:string first_name:string last_name:string = auth.Authorization;
auth.signIn#8d52a951 flags:# phone_number:string phone_code_hash:string phone_code:flags.0?string email_verification:flags.1?EmailVerification = auth.Authorization;
auth.logOut#3e72ba19 = auth.LoggedOut;
auth.resetAuthorizations#9fab0d1a = Bool;
auth.exportAuthorization#e5bfffcd dc_id:int = auth.ExportedAuthorization;
auth.importAuthorization#a57a7dad id:long bytes:bytes = auth.Authorization;
auth.bindTempAuthKey#cdd42a05 perm_auth_key_id:long nonce:long expires_at:int encrypted_message:bytes = Bool;
auth.importBotAuthorization#67a3ff2c flags:int api_id:int api_hash:string bot_auth_token:string = auth.Authorization;
auth.checkPassword#d18b4d16 password:InputCheckPasswordSRP = auth.Authorization;
auth.requestPasswordRecovery#d897bc66 = auth.PasswordRecovery;
auth.recoverPassword#37096c70 flags:# code:string new_settings:flags.0?account.PasswordInputSettings = auth.Authorization;
auth.resendCode#cae47523 flags:# phone_number:string phone_code_hash:string reason:flags.0?string = auth.SentCode;
auth.cancelCode#1f040578 phone_number:string phone_code_hash:string = Bool;
auth.dropTempAuthKeys#8e48a188 except_auth_keys:Vector<long> = Bool;
auth.exportLoginToken#b7e085fe api_id:int api_hash:string except_ids:Vector<long> = auth.LoginToken;
auth.importLoginToken#95ac5ce4 token:bytes = auth.LoginToken;
auth.acceptLoginToken#e894ad4d token:bytes = Authorization;
auth.checkRecoveryPassword#d36bf79 code:string = Bool;
auth.importWebTokenAuthorization#2db873a9 api_id:int api_hash:string web_auth_token:string = auth.Authorization;
auth.requestFirebaseSms#8e39261e flags:# phone_number:string phone_code_hash:string safety_net_token:flags.0?string play_integrity_token:flags.2?string ios_push_secret:flags.1?string = Bool;
auth.resetLoginEmail#7e960193 phone_number:string phone_code_hash:string = auth.SentCode;
auth.reportMissingCode#cb9deff6 phone_number:string phone_code_hash:string mnc:string = Bool;
account.registerDevice#ec86017a flags:# no_muted:flags.0?true token_type:int token:string app_sandbox:Bool secret:bytes other_uids:Vector<long> = Bool;
account.unregisterDevice#6a0d3206 token_type:int token:string other_uids:Vector<long> = Bool;
account.updateNotifySettings#84be5b93 peer:InputNotifyPeer settings:InputPeerNotifySettings = Bool;
account.getNotifySettings#12b3ad31 peer:InputNotifyPeer = PeerNotifySettings;
account.resetNotifySettings#db7e1747 = Bool;
account.updateProfile#78515775 flags:# first_name:flags.0?string last_name:flags.1?string about:flags.2?string = User;
account.updateStatus#6628562c offline:Bool = Bool;
account.getWallPapers#7967d36 hash:long = account.WallPapers;
account.reportPeer#c5ba3d86 peer:InputPeer reason:ReportReason message:string = Bool;
account.checkUsername#2714d86c username:string = Bool;
account.updateUsername#3e0bdd7c username:string = User;
account.getPrivacy#dadbc950 key:InputPrivacyKey = account.PrivacyRules;
account.setPrivacy#c9f81ce8 key:InputPrivacyKey rules:Vector<InputPrivacyRule> = account.PrivacyRules;
account.deleteAccount#a2c0cf74 flags:# reason:string password:flags.0?InputCheckPasswordSRP = Bool;
account.getAccountTTL#8fc711d = AccountDaysTTL;
account.setAccountTTL#2442485e ttl:AccountDaysTTL = Bool;
account.sendChangePhoneCode#82574ae5 phone_number:string settings:CodeSettings = auth.SentCode;
account.changePhone#70c32edb phone_number:string phone_code_hash:string phone_code:string = User;
account.updateDeviceLocked#38df3532 period:int = Bool;
account.getAuthorizations#e320c158 = account.Authorizations;
account.resetAuthorization#df77f3bc hash:long = Bool;
account.getPassword#548a30f5 = account.Password;
account.getPasswordSettings#9cd4eaf9 password:InputCheckPasswordSRP = account.PasswordSettings;
account.updatePasswordSettings#a59b102f password:InputCheckPasswordSRP new_settings:account.PasswordInputSettings = Bool;
account.sendConfirmPhoneCode#1b3faa88 hash:string settings:CodeSettings = auth.SentCode;
account.confirmPhone#5f2178c3 phone_code_hash:string phone_code:string = Bool;
account.getTmpPassword#449e0b51 password:InputCheckPasswordSRP period:int = account.TmpPassword;
account.getWebAuthorizations#182e6d6f = account.WebAuthorizations;
account.resetWebAuthorization#2d01b9ef hash:long = Bool;
account.resetWebAuthorizations#682d2594 = Bool;
account.getAllSecureValues#b288bc7d = Vector<SecureValue>;
account.getSecureValue#73665bc2 types:Vector<SecureValueType> = Vector<SecureValue>;
account.saveSecureValue#899fe31d value:InputSecureValue secure_secret_id:long = SecureValue;
account.deleteSecureValue#b880bc4b types:Vector<SecureValueType> = Bool;
account.getAuthorizationForm#a929597a bot_id:long scope:string public_key:string = account.AuthorizationForm;
account.acceptAuthorization#f3ed4c73 bot_id:long scope:string public_key:string value_hashes:Vector<SecureValueHash> credentials:SecureCredentialsEncrypted = Bool;
account.sendVerifyPhoneCode#a5a356f9 phone_number:string settings:CodeSettings = auth.SentCode;
account.verifyPhone#4dd3a7f6 phone_number:string phone_code_hash:string phone_code:string = Bool;
account.sendVerifyEmailCode#98e037bb purpose:EmailVerifyPurpose email:string = account.SentEmailCode;
account.verifyEmail#32da4cf purpose:EmailVerifyPurpose verification:EmailVerification = account.EmailVerified;
account.initTakeoutSession#8ef3eab0 flags:# contacts:flags.0?true message_users:flags.1?true message_chats:flags.2?true message_megagroups:flags.3?true message_channels:flags.4?true files:flags.5?true file_max_size:flags.5?long = account.Takeout;
account.finishTakeoutSession#1d2652ee flags:# success:flags.0?true = Bool;
account.confirmPasswordEmail#8fdf1920 code:string = Bool;
account.resendPasswordEmail#7a7f2a15 = Bool;
account.cancelPasswordEmail#c1cbd5b6 = Bool;
account.getContactSignUpNotification#9f07c728 = Bool;
account.setContactSignUpNotification#cff43f61 silent:Bool = Bool;
account.getNotifyExceptions#53577479 flags:# compare_sound:flags.1?true compare_stories:flags.2?true peer:flags.0?InputNotifyPeer = Updates;
account.getWallPaper#fc8ddbea wallpaper:InputWallPaper = WallPaper;
account.uploadWallPaper#e39a8f03 flags:# for_chat:flags.0?true file:InputFile mime_type:string settings:WallPaperSettings = WallPaper;
account.saveWallPaper#6c5a5b37 wallpaper:InputWallPaper unsave:Bool settings:WallPaperSettings = Bool;
account.installWallPaper#feed5769 wallpaper:InputWallPaper settings:WallPaperSettings = Bool;
account.resetWallPapers#bb3b9804 = Bool;
account.getAutoDownloadSettings#56da0b3f = account.AutoDownloadSettings;
account.saveAutoDownloadSettings#76f36233 flags:# low:flags.0?true high:flags.1?true settings:AutoDownloadSettings = Bool;
account.uploadTheme#1c3db333 flags:# file:InputFile thumb:flags.0?InputFile file_name:string mime_type:string = Document;
account.createTheme#652e4400 flags:# slug:string title:string document:flags.2?InputDocument settings:flags.3?Vector<InputThemeSettings> = Theme;
account.updateTheme#2bf40ccc flags:# format:string theme:InputTheme slug:flags.0?string title:flags.1?string document:flags.2?InputDocument settings:flags.3?Vector<InputThemeSettings> = Theme;
account.saveTheme#f257106c theme:InputTheme unsave:Bool = Bool;
account.installTheme#c727bb3b flags:# dark:flags.0?true theme:flags.1?InputTheme format:flags.2?string base_theme:flags.3?BaseTheme = Bool;
account.getTheme#3a5869ec format:string theme:InputTheme = Theme;
account.getThemes#7206e458 format:string hash:long = account.Themes;
account.setContentSettings#b574b16b flags:# sensitive_enabled:flags.0?true = Bool;
account.getContentSettings#8b9b4dae = account.ContentSettings;
account.getMultiWallPapers#65ad71dc wallpapers:Vector<InputWallPaper> = Vector<WallPaper>;
account.getGlobalPrivacySettings#eb2b4cf6 = GlobalPrivacySettings;
account.setGlobalPrivacySettings#1edaaac2 settings:GlobalPrivacySettings = GlobalPrivacySettings;
account.reportProfilePhoto#fa8cc6f5 peer:InputPeer photo_id:InputPhoto reason:ReportReason message:string = Bool;
account.resetPassword#9308ce1b = account.ResetPasswordResult;
account.declinePasswordReset#4c9409f6 = Bool;
account.getChatThemes#d638de89 hash:long = account.Themes;
account.setAuthorizationTTL#bf899aa0 authorization_ttl_days:int = Bool;
account.changeAuthorizationSettings#40f48462 flags:# confirmed:flags.3?true hash:long encrypted_requests_disabled:flags.0?Bool call_requests_disabled:flags.1?Bool = Bool;
account.getSavedRingtones#e1902288 hash:long = account.SavedRingtones;
account.saveRingtone#3dea5b03 id:InputDocument unsave:Bool = account.SavedRingtone;
account.uploadRingtone#831a83a2 file:InputFile file_name:string mime_type:string = Document;
account.updateEmojiStatus#fbd3de6b emoji_status:EmojiStatus = Bool;
account.getDefaultEmojiStatuses#d6753386 hash:long = account.EmojiStatuses;
account.getRecentEmojiStatuses#f578105 hash:long = account.EmojiStatuses;
account.clearRecentEmojiStatuses#18201aae = Bool;
account.reorderUsernames#ef500eab order:Vector<string> = Bool;
account.toggleUsername#58d6b376 username:string active:Bool = Bool;
account.getDefaultProfilePhotoEmojis#e2750328 hash:long = EmojiList;
account.getDefaultGroupPhotoEmojis#915860ae hash:long = EmojiList;
account.getAutoSaveSettings#adcbbcda = account.AutoSaveSettings;
account.saveAutoSaveSettings#d69b8361 flags:# users:flags.0?true chats:flags.1?true broadcasts:flags.2?true peer:flags.3?InputPeer settings:AutoSaveSettings = Bool;
account.deleteAutoSaveExceptions#53bc0020 = Bool;
account.invalidateSignInCodes#ca8ae8ba codes:Vector<string> = Bool;
account.updateColor#7cefa15d flags:# for_profile:flags.1?true color:flags.2?int background_emoji_id:flags.0?long = Bool;
account.getDefaultBackgroundEmojis#a60ab9ce hash:long = EmojiList;
account.getChannelDefaultEmojiStatuses#7727a7d5 hash:long = account.EmojiStatuses;
account.getChannelRestrictedStatusEmojis#35a9e0d5 hash:long = EmojiList;
account.updateBusinessWorkHours#4b00e066 flags:# business_work_hours:flags.0?BusinessWorkHours = Bool;
account.updateBusinessLocation#9e6b131a flags:# geo_point:flags.1?InputGeoPoint address:flags.0?string = Bool;
account.updateBusinessGreetingMessage#66cdafc4 flags:# message:flags.0?InputBusinessGreetingMessage = Bool;
account.updateBusinessAwayMessage#a26a7fa5 flags:# message:flags.0?InputBusinessAwayMessage = Bool;
account.updateConnectedBot#43d8521d flags:# can_reply:flags.0?true deleted:flags.1?true bot:InputUser recipients:InputBusinessBotRecipients = Updates;
account.getConnectedBots#4ea4c80f = account.ConnectedBots;
account.getBotBusinessConnection#76a86270 connection_id:string = Updates;
account.updateBusinessIntro#a614d034 flags:# intro:flags.0?InputBusinessIntro = Bool;
account.toggleConnectedBotPaused#646e1097 peer:InputPeer paused:Bool = Bool;
account.disablePeerConnectedBot#5e437ed9 peer:InputPeer = Bool;
account.updateBirthday#cc6e0c11 flags:# birthday:flags.0?Birthday = Bool;
account.createBusinessChatLink#8851e68e link:InputBusinessChatLink = BusinessChatLink;
account.editBusinessChatLink#8c3410af slug:string link:InputBusinessChatLink = BusinessChatLink;
account.deleteBusinessChatLink#60073674 slug:string = Bool;
account.getBusinessChatLinks#6f70dde1 = account.BusinessChatLinks;
account.resolveBusinessChatLink#5492e5ee slug:string = account.ResolvedBusinessChatLinks;
account.updatePersonalChannel#d94305e0 channel:InputChannel = Bool;
account.toggleSponsoredMessages#b9d9a38d enabled:Bool = Bool;
account.getReactionsNotifySettings#6dd654c = ReactionsNotifySettings;
account.setReactionsNotifySettings#316ce548 settings:ReactionsNotifySettings = ReactionsNotifySettings;
account.getCollectibleEmojiStatuses#2e7b4543 hash:long = account.EmojiStatuses;
users.getUsers#d91a548 id:Vector<InputUser> = Vector<User>;
users.getFullUser#b60f5918 id:InputUser = users.UserFull;
users.setSecureValueErrors#90c894b5 id:InputUser errors:Vector<SecureValueError> = Bool;
users.getIsPremiumRequiredToContact#a622aa10 id:Vector<InputUser> = Vector<Bool>;
contacts.getContactIDs#7adc669d hash:long = Vector<int>;
contacts.getStatuses#c4a353ee = Vector<ContactStatus>;
contacts.getContacts#5dd69e12 hash:long = contacts.Contacts;
contacts.importContacts#2c800be5 contacts:Vector<InputContact> = contacts.ImportedContacts;
contacts.deleteContacts#96a0e00 id:Vector<InputUser> = Updates;
contacts.deleteByPhones#1013fd9e phones:Vector<string> = Bool;
contacts.block#2e2e8734 flags:# my_stories_from:flags.0?true id:InputPeer = Bool;
contacts.unblock#b550d328 flags:# my_stories_from:flags.0?true id:InputPeer = Bool;
contacts.getBlocked#9a868f80 flags:# my_stories_from:flags.0?true offset:int limit:int = contacts.Blocked;
contacts.search#11f812d8 q:string limit:int = contacts.Found;
contacts.resolveUsername#725afbbc flags:# username:string referer:flags.0?string = contacts.ResolvedPeer;
contacts.getTopPeers#973478b6 flags:# correspondents:flags.0?true bots_pm:flags.1?true bots_inline:flags.2?true phone_calls:flags.3?true forward_users:flags.4?true forward_chats:flags.5?true groups:flags.10?true channels:flags.15?true bots_app:flags.16?true offset:int limit:int hash:long = contacts.TopPeers;
contacts.resetTopPeerRating#1ae373ac category:TopPeerCategory peer:InputPeer = Bool;
contacts.resetSaved#879537f1 = Bool;
contacts.getSaved#82f1e39f = Vector<SavedContact>;
contacts.toggleTopPeers#8514bdda enabled:Bool = Bool;
contacts.addContact#e8f463d0 flags:# add_phone_privacy_exception:flags.0?true id:InputUser first_name:string last_name:string phone:string = Updates;
contacts.acceptContact#f831a20f id:InputUser = Updates;
contacts.getLocated#d348bc44 flags:# background:flags.1?true geo_point:InputGeoPoint self_expires:flags.0?int = Updates;
contacts.blockFromReplies#29a8962c flags:# delete_message:flags.0?true delete_history:flags.1?true report_spam:flags.2?true msg_id:int = Updates;
contacts.resolvePhone#8af94344 phone:string = contacts.ResolvedPeer;
contacts.exportContactToken#f8654027 = ExportedContactToken;
contacts.importContactToken#13005788 token:string = User;
contacts.editCloseFriends#ba6705f0 id:Vector<long> = Bool;
contacts.setBlocked#94c65c76 flags:# my_stories_from:flags.0?true id:Vector<InputPeer> limit:int = Bool;
contacts.getBirthdays#daeda864 = contacts.ContactBirthdays;
messages.getMessages#63c66506 id:Vector<InputMessage> = messages.Messages;
messages.getDialogs#a0f4cb4f flags:# exclude_pinned:flags.0?true folder_id:flags.1?int offset_date:int offset_id:int offset_peer:InputPeer limit:int hash:long = messages.Dialogs;
messages.getHistory#4423e6c5 peer:InputPeer offset_id:int offset_date:int add_offset:int limit:int max_id:int min_id:int hash:long = messages.Messages;
messages.search#29ee847a flags:# peer:InputPeer q:string from_id:flags.0?InputPeer saved_peer_id:flags.2?InputPeer saved_reaction:flags.3?Vector<Reaction> top_msg_id:flags.1?int filter:MessagesFilter min_date:int max_date:int offset_id:int add_offset:int limit:int max_id:int min_id:int hash:long = messages.Messages;
messages.readHistory#e306d3a peer:InputPeer max_id:int = messages.AffectedMessages;
messages.deleteHistory#b08f922a flags:# just_clear:flags.0?true revoke:flags.1?true peer:InputPeer max_id:int min_date:flags.2?int max_date:flags.3?int = messages.AffectedHistory;
messages.deleteMessages#e58e95d2 flags:# revoke:flags.0?true id:Vector<int> = messages.AffectedMessages;
messages.receivedMessages#5a954c0 max_id:int = Vector<ReceivedNotifyMessage>;
messages.setTyping#58943ee2 flags:# peer:InputPeer top_msg_id:flags.0?int action:SendMessageAction = Bool;
messages.sendMessage#983f9745 flags:# no_webpage:flags.1?true silent:flags.5?true background:flags.6?true clear_draft:flags.7?true noforwards:flags.14?true update_stickersets_order:flags.15?true invert_media:flags.16?true allow_paid_floodskip:flags.19?true peer:InputPeer reply_to:flags.0?InputReplyTo message:string random_id:long reply_markup:flags.2?ReplyMarkup entities:flags.3?Vector<MessageEntity> schedule_date:flags.10?int send_as:flags.13?InputPeer quick_reply_shortcut:flags.17?InputQuickReplyShortcut effect:flags.18?long = Updates;
messages.sendMedia#7852834e flags:# silent:flags.5?true background:flags.6?true clear_draft:flags.7?true noforwards:flags.14?true update_stickersets_order:flags.15?true invert_media:flags.16?true allow_paid_floodskip:flags.19?true peer:InputPeer reply_to:flags.0?InputReplyTo media:InputMedia message:string random_id:long reply_markup:flags.2?ReplyMarkup entities:flags.3?Vector<MessageEntity> schedule_date:flags.10?int send_as:flags.13?InputPeer quick_reply_shortcut:flags.17?InputQuickReplyShortcut effect:flags.18?long = Updates;
messages.forwardMessages#6d74da08 flags:# silent:flags.5?true background:flags.6?true with_my_score:flags.8?true drop_author:flags.11?true drop_media_captions:flags.12?true noforwards:flags.14?true allow_paid_floodskip:flags.19?true from_peer:InputPeer id:Vector<int> random_id:Vector<long> to_peer:InputPeer top_msg_id:flags.9?int schedule_date:flags.10?int send_as:flags.13?InputPeer quick_reply_shortcut:flags.17?InputQuickReplyShortcut video_timestamp:flags.20?int = Updates;
messages.reportSpam#cf1592db peer:InputPeer = Bool;
messages.getPeerSettings#efd9a6a2 peer:InputPeer = messages.PeerSettings;
messages.report#fc78af9b peer:InputPeer id:Vector<int> option:bytes message:string = ReportResult;
messages.getChats#49e9528f id:Vector<long> = messages.Chats;
messages.getFullChat#aeb00b34 chat_id:long = messages.ChatFull;
messages.editChatTitle#73783ffd chat_id:long title:string = Updates;
messages.editChatPhoto#35ddd674 chat_id:long photo:InputChatPhoto = Updates;
messages.addChatUser#cbc6d107 chat_id:long user_id:InputUser fwd_limit:int = messages.InvitedUsers;
messages.deleteChatUser#a2185cab flags:# revoke_history:flags.0?true chat_id:long user_id:InputUser = Updates;
messages.createChat#92ceddd4 flags:# users:Vector<InputUser> title:string ttl_period:flags.0?int = messages.InvitedUsers;
messages.getDhConfig#26cf8950 version:int random_length:int = messages.DhConfig;
messages.requestEncryption#f64daf43 user_id:InputUser random_id:int g_a:bytes = EncryptedChat;
messages.acceptEncryption#3dbc0415 peer:InputEncryptedChat g_b:bytes key_fingerprint:long = EncryptedChat;
messages.discardEncryption#f393aea0 flags:# delete_history:flags.0?true chat_id:int = Bool;
messages.setEncryptedTyping#791451ed peer:InputEncryptedChat typing:Bool = Bool;
messages.readEncryptedHistory#7f4b690a peer:InputEncryptedChat max_date:int = Bool;
messages.sendEncrypted#44fa7a15 flags:# silent:flags.0?true peer:InputEncryptedChat random_id:long data:bytes = messages.SentEncryptedMessage;
messages.sendEncryptedFile#5559481d flags:# silent:flags.0?true peer:InputEncryptedChat random_id:long data:bytes file:InputEncryptedFile = messages.SentEncryptedMessage;
messages.sendEncryptedService#32d439a4 peer:InputEncryptedChat random_id:long data:bytes = messages.SentEncryptedMessage;
messages.receivedQueue#55a5bb66 max_qts:int = Vector<long>;
messages.reportEncryptedSpam#4b0c8c0f peer:InputEncryptedChat = Bool;
messages.readMessageContents#36a73f77 id:Vector<int> = messages.AffectedMessages;
messages.getStickers#d5a5d3a1 emoticon:string hash:long = messages.Stickers;
messages.getAllStickers#b8a0a1a8 hash:long = messages.AllStickers;
messages.getWebPagePreview#570d6f6f flags:# message:string entities:flags.3?Vector<MessageEntity> = messages.WebPagePreview;
messages.exportChatInvite#a455de90 flags:# legacy_revoke_permanent:flags.2?true request_needed:flags.3?true peer:InputPeer expire_date:flags.0?int usage_limit:flags.1?int title:flags.4?string subscription_pricing:flags.5?StarsSubscriptionPricing = ExportedChatInvite;
messages.checkChatInvite#3eadb1bb hash:string = ChatInvite;
messages.importChatInvite#6c50051c hash:string = Updates;
messages.getStickerSet#c8a0ec74 stickerset:InputStickerSet hash:int = messages.StickerSet;
messages.installStickerSet#c78fe460 stickerset:InputStickerSet archived:Bool = messages.StickerSetInstallResult;
messages.uninstallStickerSet#f96e55de stickerset:InputStickerSet = Bool;
messages.startBot#e6df7378 bot:InputUser peer:InputPeer random_id:long start_param:string = Updates;
messages.getMessagesViews#5784d3e1 peer:InputPeer id:Vector<int> increment:Bool = messages.MessageViews;
messages.editChatAdmin#a85bd1c2 chat_id:long user_id:InputUser is_admin:Bool = Bool;
messages.migrateChat#a2875319 chat_id:long = Updates;
messages.searchGlobal#4bc6589a flags:# broadcasts_only:flags.1?true groups_only:flags.2?true users_only:flags.3?true folder_id:flags.0?int q:string filter:MessagesFilter min_date:int max_date:int offset_rate:int offset_peer:InputPeer offset_id:int limit:int = messages.Messages;
messages.reorderStickerSets#78337739 flags:# masks:flags.0?true emojis:flags.1?true order:Vector<long> = Bool;
messages.getDocumentByHash#b1f2061f sha256:bytes size:long mime_type:string = Document;
messages.getSavedGifs#5cf09635 hash:long = messages.SavedGifs;
messages.saveGif#327a30cb id:InputDocument unsave:Bool = Bool;
messages.getInlineBotResults#514e999d flags:# bot:InputUser peer:InputPeer geo_point:flags.0?InputGeoPoint query:string offset:string = messages.BotResults;
messages.setInlineBotResults#bb12a419 flags:# gallery:flags.0?true private:flags.1?true query_id:long results:Vector<InputBotInlineResult> cache_time:int next_offset:flags.2?string switch_pm:flags.3?InlineBotSwitchPM switch_webview:flags.4?InlineBotWebView = Bool;
messages.sendInlineBotResult#3ebee86a flags:# silent:flags.5?true background:flags.6?true clear_draft:flags.7?true hide_via:flags.11?true peer:InputPeer reply_to:flags.0?InputReplyTo random_id:long query_id:long id:string schedule_date:flags.10?int send_as:flags.13?InputPeer quick_reply_shortcut:flags.17?InputQuickReplyShortcut = Updates;
messages.getMessageEditData#fda68d36 peer:InputPeer id:int = messages.MessageEditData;
messages.editMessage#dfd14005 flags:# no_webpage:flags.1?true invert_media:flags.16?true peer:InputPeer id:int message:flags.11?string media:flags.14?InputMedia reply_markup:flags.2?ReplyMarkup entities:flags.3?Vector<MessageEntity> schedule_date:flags.15?int quick_reply_shortcut_id:flags.17?int = Updates;
messages.editInlineBotMessage#83557dba flags:# no_webpage:flags.1?true invert_media:flags.16?true id:InputBotInlineMessageID message:flags.11?string media:flags.14?InputMedia reply_markup:flags.2?ReplyMarkup entities:flags.3?Vector<MessageEntity> = Bool;
messages.getBotCallbackAnswer#9342ca07 flags:# game:flags.1?true peer:InputPeer msg_id:int data:flags.0?bytes password:flags.2?InputCheckPasswordSRP = messages.BotCallbackAnswer;
messages.setBotCallbackAnswer#d58f130a flags:# alert:flags.1?true query_id:long message:flags.0?string url:flags.2?string cache_time:int = Bool;
messages.getPeerDialogs#e470bcfd peers:Vector<InputDialogPeer> = messages.PeerDialogs;
messages.saveDraft#d372c5ce flags:# no_webpage:flags.1?true invert_media:flags.6?true reply_to:flags.4?InputReplyTo peer:InputPeer message:string entities:flags.3?Vector<MessageEntity> media:flags.5?InputMedia effect:flags.7?long = Bool;
messages.getAllDrafts#6a3f8d65 = Updates;
messages.getFeaturedStickers#64780b14 hash:long = messages.FeaturedStickers;
messages.readFeaturedStickers#5b118126 id:Vector<long> = Bool;
messages.getRecentStickers#9da9403b flags:# attached:flags.0?true hash:long = messages.RecentStickers;
messages.saveRecentSticker#392718f8 flags:# attached:flags.0?true id:InputDocument unsave:Bool = Bool;
messages.clearRecentStickers#8999602d flags:# attached:flags.0?true = Bool;
messages.getArchivedStickers#57f17692 flags:# masks:flags.0?true emojis:flags.1?true offset_id:long limit:int = messages.ArchivedStickers;
messages.getMaskStickers#640f82b8 hash:long = messages.AllStickers;
messages.getAttachedStickers#cc5b67cc media:InputStickeredMedia = Vector<StickerSetCovered>;
messages.setGameScore#8ef8ecc0 flags:# edit_message:flags.0?true force:flags.1?true peer:InputPeer id:int user_id:InputUser score:int = Updates;
messages.setInlineGameScore#15ad9f64 flags:# edit_message:flags.0?true force:flags.1?true id:InputBotInlineMessageID user_id:InputUser score:int = Bool;
messages.getGameHighScores#e822649d peer:InputPeer id:int user_id:InputUser = messages.HighScores;
messages.getInlineGameHighScores#f635e1b id:InputBotInlineMessageID user_id:InputUser = messages.HighScores;
messages.getCommonChats#e40ca104 user_id:InputUser max_id:long limit:int = messages.Chats;
messages.getWebPage#8d9692a3 url:string hash:int = messages.WebPage;
messages.toggleDialogPin#a731e257 flags:# pinned:flags.0?true peer:InputDialogPeer = Bool;
messages.reorderPinnedDialogs#3b1adf37 flags:# force:flags.0?true folder_id:int order:Vector<InputDialogPeer> = Bool;
messages.getPinnedDialogs#d6b94df2 folder_id:int = messages.PeerDialogs;
messages.setBotShippingResults#e5f672fa flags:# query_id:long error:flags.0?string shipping_options:flags.1?Vector<ShippingOption> = Bool;
messages.setBotPrecheckoutResults#9c2dd95 flags:# success:flags.1?true query_id:long error:flags.0?string = Bool;
messages.uploadMedia#14967978 flags:# business_connection_id:flags.0?string peer:InputPeer media:InputMedia = MessageMedia;
messages.sendScreenshotNotification#a1405817 peer:InputPeer reply_to:InputReplyTo random_id:long = Updates;
messages.getFavedStickers#4f1aaa9 hash:long = messages.FavedStickers;
messages.faveSticker#b9ffc55b id:InputDocument unfave:Bool = Bool;
messages.getUnreadMentions#f107e790 flags:# peer:InputPeer top_msg_id:flags.0?int offset_id:int add_offset:int limit:int max_id:int min_id:int = messages.Messages;
messages.readMentions#36e5bf4d flags:# peer:InputPeer top_msg_id:flags.0?int = messages.AffectedHistory;
messages.getRecentLocations#702a40e0 peer:InputPeer limit:int hash:long = messages.Messages;
messages.sendMultiMedia#37b74355 flags:# silent:flags.5?true background:flags.6?true clear_draft:flags.7?true noforwards:flags.14?true update_stickersets_order:flags.15?true invert_media:flags.16?true allow_paid_floodskip:flags.19?true peer:InputPeer reply_to:flags.0?InputReplyTo multi_media:Vector<InputSingleMedia> schedule_date:flags.10?int send_as:flags.13?InputPeer quick_reply_shortcut:flags.17?InputQuickReplyShortcut effect:flags.18?long = Updates;
messages.uploadEncryptedFile#5057c497 peer:InputEncryptedChat file:InputEncryptedFile = EncryptedFile;
messages.searchStickerSets#35705b8a flags:# exclude_featured:flags.0?true q:string hash:long = messages.FoundStickerSets;
messages.getSplitRanges#1cff7e08 = Vector<MessageRange>;
messages.markDialogUnread#c286d98f flags:# unread:flags.0?true peer:InputDialogPeer = Bool;
messages.getDialogUnreadMarks#22e24e22 = Vector<DialogPeer>;
messages.clearAllDrafts#7e58ee9c = Bool;
messages.updatePinnedMessage#d2aaf7ec flags:# silent:flags.0?true unpin:flags.1?true pm_oneside:flags.2?true peer:InputPeer id:int = Updates;
messages.sendVote#10ea6184 peer:InputPeer msg_id:int options:Vector<bytes> = Updates;
messages.getPollResults#73bb643b peer:InputPeer msg_id:int = Updates;
messages.getOnlines#6e2be050 peer:InputPeer = ChatOnlines;
messages.editChatAbout#def60797 peer:InputPeer about:string = Bool;
messages.editChatDefaultBannedRights#a5866b41 peer:InputPeer banned_rights:ChatBannedRights = Updates;
messages.getEmojiKeywords#35a0e062 lang_code:string = EmojiKeywordsDifference;
messages.getEmojiKeywordsDifference#1508b6af lang_code:string from_version:int = EmojiKeywordsDifference;
messages.getEmojiKeywordsLanguages#4e9963b2 lang_codes:Vector<string> = Vector<EmojiLanguage>;
messages.getEmojiURL#d5b10c26 lang_code:string = EmojiURL;
messages.getSearchCounters#1bbcf300 flags:# peer:InputPeer saved_peer_id:flags.2?InputPeer top_msg_id:flags.0?int filters:Vector<MessagesFilter> = Vector<messages.SearchCounter>;
messages.requestUrlAuth#198fb446 flags:# peer:flags.1?InputPeer msg_id:flags.1?int button_id:flags.1?int url:flags.2?string = UrlAuthResult;
messages.acceptUrlAuth#b12c7125 flags:# write_allowed:flags.0?true peer:flags.1?InputPeer msg_id:flags.1?int button_id:flags.1?int url:flags.2?string = UrlAuthResult;
messages.hidePeerSettingsBar#4facb138 peer:InputPeer = Bool;
messages.getScheduledHistory#f516760b peer:InputPeer hash:long = messages.Messages;
messages.getScheduledMessages#bdbb0464 peer:InputPeer id:Vector<int> = messages.Messages;
messages.sendScheduledMessages#bd38850a peer:InputPeer id:Vector<int> = Updates;
messages.deleteScheduledMessages#59ae2b16 peer:InputPeer id:Vector<int> = Updates;
messages.getPollVotes#b86e380e flags:# peer:InputPeer id:int option:flags.0?bytes offset:flags.1?string limit:int = messages.VotesList;
messages.toggleStickerSets#b5052fea flags:# uninstall:flags.0?true archive:flags.1?true unarchive:flags.2?true stickersets:Vector<InputStickerSet> = Bool;
messages.getDialogFilters#efd48c89 = messages.DialogFilters;
messages.getSuggestedDialogFilters#a29cd42c = Vector<DialogFilterSuggested>;
messages.updateDialogFilter#1ad4a04a flags:# id:int filter:flags.0?DialogFilter = Bool;
messages.updateDialogFiltersOrder#c563c1e4 order:Vector<int> = Bool;
messages.getOldFeaturedStickers#7ed094a1 offset:int limit:int hash:long = messages.FeaturedStickers;
messages.getReplies#22ddd30c peer:InputPeer msg_id:int offset_id:int offset_date:int add_offset:int limit:int max_id:int min_id:int hash:long = messages.Messages;
messages.getDiscussionMessage#446972fd peer:InputPeer msg_id:int = messages.DiscussionMessage;
messages.readDiscussion#f731a9f4 peer:InputPeer msg_id:int read_max_id:int = Bool;
messages.unpinAllMessages#ee22b9a8 flags:# peer:InputPeer top_msg_id:flags.0?int = messages.AffectedHistory;
messages.deleteChat#5bd0ee50 chat_id:long = Bool;
messages.deletePhoneCallHistory#f9cbe409 flags:# revoke:flags.0?true = messages.AffectedFoundMessages;
messages.checkHistoryImport#43fe19f3 import_head:string = messages.HistoryImportParsed;
messages.initHistoryImport#34090c3b peer:InputPeer file:InputFile media_count:int = messages.HistoryImport;
messages.uploadImportedMedia#2a862092 peer:InputPeer import_id:long file_name:string media:InputMedia = MessageMedia;
messages.startHistoryImport#b43df344 peer:InputPeer import_id:long = Bool;
messages.getExportedChatInvites#a2b5a3f6 flags:# revoked:flags.3?true peer:InputPeer admin_id:InputUser offset_date:flags.2?int offset_link:flags.2?string limit:int = messages.ExportedChatInvites;
messages.getExportedChatInvite#73746f5c peer:InputPeer link:string = messages.ExportedChatInvite;
messages.editExportedChatInvite#bdca2f75 flags:# revoked:flags.2?true peer:InputPeer link:string expire_date:flags.0?int usage_limit:flags.1?int request_needed:flags.3?Bool title:flags.4?string = messages.ExportedChatInvite;
messages.deleteRevokedExportedChatInvites#56987bd5 peer:InputPeer admin_id:InputUser = Bool;
messages.deleteExportedChatInvite#d464a42b peer:InputPeer link:string = Bool;
messages.getAdminsWithInvites#3920e6ef peer:InputPeer = messages.ChatAdminsWithInvites;
messages.getChatInviteImporters#df04dd4e flags:# requested:flags.0?true subscription_expired:flags.3?true peer:InputPeer link:flags.1?string q:flags.2?string offset_date:int offset_user:InputUser limit:int = messages.ChatInviteImporters;
messages.setHistoryTTL#b80e5fe4 peer:InputPeer period:int = Updates;
messages.checkHistoryImportPeer#5dc60f03 peer:InputPeer = messages.CheckedHistoryImportPeer;
messages.setChatTheme#e63be13f peer:InputPeer emoticon:string = Updates;
messages.getMessageReadParticipants#31c1c44f peer:InputPeer msg_id:int = Vector<ReadParticipantDate>;
messages.getSearchResultsCalendar#6aa3f6bd flags:# peer:InputPeer saved_peer_id:flags.2?InputPeer filter:MessagesFilter offset_id:int offset_date:int = messages.SearchResultsCalendar;
messages.getSearchResultsPositions#9c7f2f10 flags:# peer:InputPeer saved_peer_id:flags.2?InputPeer filter:MessagesFilter offset_id:int limit:int = messages.SearchResultsPositions;
messages.hideChatJoinRequest#7fe7e815 flags:# approved:flags.0?true peer:InputPeer user_id:InputUser = Updates;
messages.hideAllChatJoinRequests#e085f4ea flags:# approved:flags.0?true peer:InputPeer link:flags.1?string = Updates;
messages.toggleNoForwards#b11eafa2 peer:InputPeer enabled:Bool = Updates;
messages.saveDefaultSendAs#ccfddf96 peer:InputPeer send_as:InputPeer = Bool;
messages.sendReaction#d30d78d4 flags:# big:flags.1?true add_to_recent:flags.2?true peer:InputPeer msg_id:int reaction:flags.0?Vector<Reaction> = Updates;
messages.getMessagesReactions#8bba90e6 peer:InputPeer id:Vector<int> = Updates;
messages.getMessageReactionsList#461b3f48 flags:# peer:InputPeer id:int reaction:flags.0?Reaction offset:flags.1?string limit:int = messages.MessageReactionsList;
messages.setChatAvailableReactions#864b2581 flags:# peer:InputPeer available_reactions:ChatReactions reactions_limit:flags.0?int paid_enabled:flags.1?Bool = Updates;
messages.getAvailableReactions#18dea0ac hash:int = messages.AvailableReactions;
messages.setDefaultReaction#4f47a016 reaction:Reaction = Bool;
messages.translateText#63183030 flags:# peer:flags.0?InputPeer id:flags.0?Vector<int> text:flags.1?Vector<TextWithEntities> to_lang:string = messages.TranslatedText;
messages.getUnreadReactions#3223495b flags:# peer:InputPeer top_msg_id:flags.0?int offset_id:int add_offset:int limit:int max_id:int min_id:int = messages.Messages;
messages.readReactions#54aa7f8e flags:# peer:InputPeer top_msg_id:flags.0?int = messages.AffectedHistory;
messages.searchSentMedia#107e31a0 q:string filter:MessagesFilter limit:int = messages.Messages;
messages.getAttachMenuBots#16fcc2cb hash:long = AttachMenuBots;
messages.getAttachMenuBot#77216192 bot:InputUser = AttachMenuBotsBot;
messages.toggleBotInAttachMenu#69f59d69 flags:# write_allowed:flags.0?true bot:InputUser enabled:Bool = Bool;
messages.requestWebView#269dc2c1 flags:# from_bot_menu:flags.4?true silent:flags.5?true compact:flags.7?true fullscreen:flags.8?true peer:InputPeer bot:InputUser url:flags.1?string start_param:flags.3?string theme_params:flags.2?DataJSON platform:string reply_to:flags.0?InputReplyTo send_as:flags.13?InputPeer = WebViewResult;
messages.prolongWebView#b0d81a83 flags:# silent:flags.5?true peer:InputPeer bot:InputUser query_id:long reply_to:flags.0?InputReplyTo send_as:flags.13?InputPeer = Bool;
messages.requestSimpleWebView#413a3e73 flags:# from_switch_webview:flags.1?true from_side_menu:flags.2?true compact:flags.7?true fullscreen:flags.8?true bot:InputUser url:flags.3?string start_param:flags.4?string theme_params:flags.0?DataJSON platform:string = WebViewResult;
messages.sendWebViewResultMessage#a4314f5 bot_query_id:string result:InputBotInlineResult = WebViewMessageSent;
messages.sendWebViewData#dc0242c8 bot:InputUser random_id:long button_text:string data:string = Updates;
messages.transcribeAudio#269e9a49 peer:InputPeer msg_id:int = messages.TranscribedAudio;
messages.rateTranscribedAudio#7f1d072f peer:InputPeer msg_id:int transcription_id:long good:Bool = Bool;
messages.getCustomEmojiDocuments#d9ab0f54 document_id:Vector<long> = Vector<Document>;
messages.getEmojiStickers#fbfca18f hash:long = messages.AllStickers;
messages.getFeaturedEmojiStickers#ecf6736 hash:long = messages.FeaturedStickers;
messages.reportReaction#3f64c076 peer:InputPeer id:int reaction_peer:InputPeer = Bool;
messages.getTopReactions#bb8125ba limit:int hash:long = messages.Reactions;
messages.getRecentReactions#39461db2 limit:int hash:long = messages.Reactions;
messages.clearRecentReactions#9dfeefb4 = Bool;
messages.getExtendedMedia#84f80814 peer:InputPeer id:Vector<int> = Updates;
messages.setDefaultHistoryTTL#9eb51445 period:int = Bool;
messages.getDefaultHistoryTTL#658b7188 = DefaultHistoryTTL;
messages.sendBotRequestedPeer#91b2d060 peer:InputPeer msg_id:int button_id:int requested_peers:Vector<InputPeer> = Updates;
messages.getEmojiGroups#7488ce5b hash:int = messages.EmojiGroups;
messages.getEmojiStatusGroups#2ecd56cd hash:int = messages.EmojiGroups;
messages.getEmojiProfilePhotoGroups#21a548f3 hash:int = messages.EmojiGroups;
messages.searchCustomEmoji#2c11c0d7 emoticon:string hash:long = EmojiList;
messages.togglePeerTranslations#e47cb579 flags:# disabled:flags.0?true peer:InputPeer = Bool;
messages.getBotApp#34fdc5c3 app:InputBotApp hash:long = messages.BotApp;
messages.requestAppWebView#53618bce flags:# write_allowed:flags.0?true compact:flags.7?true fullscreen:flags.8?true peer:InputPeer app:InputBotApp start_param:flags.1?string theme_params:flags.2?DataJSON platform:string = WebViewResult;
messages.setChatWallPaper#8ffacae1 flags:# for_both:flags.3?true revert:flags.4?true peer:InputPeer wallpaper:flags.0?InputWallPaper settings:flags.2?WallPaperSettings id:flags.1?int = Updates;
messages.searchEmojiStickerSets#92b4494c flags:# exclude_featured:flags.0?true q:string hash:long = messages.FoundStickerSets;
messages.getSavedDialogs#5381d21a flags:# exclude_pinned:flags.0?true offset_date:int offset_id:int offset_peer:InputPeer limit:int hash:long = messages.SavedDialogs;
messages.getSavedHistory#3d9a414d peer:InputPeer offset_id:int offset_date:int add_offset:int limit:int max_id:int min_id:int hash:long = messages.Messages;
messages.deleteSavedHistory#6e98102b flags:# peer:InputPeer max_id:int min_date:flags.2?int max_date:flags.3?int = messages.AffectedHistory;
messages.getPinnedSavedDialogs#d63d94e0 = messages.SavedDialogs;
messages.toggleSavedDialogPin#ac81bbde flags:# pinned:flags.0?true peer:InputDialogPeer = Bool;
messages.reorderPinnedSavedDialogs#8b716587 flags:# force:flags.0?true order:Vector<InputDialogPeer> = Bool;
messages.getSavedReactionTags#3637e05b flags:# peer:flags.0?InputPeer hash:long = messages.SavedReactionTags;
messages.updateSavedReactionTag#60297dec flags:# reaction:Reaction title:flags.0?string = Bool;
messages.getDefaultTagReactions#bdf93428 hash:long = messages.Reactions;
messages.getOutboxReadDate#8c4bfe5d peer:InputPeer msg_id:int = OutboxReadDate;
messages.getQuickReplies#d483f2a8 hash:long = messages.QuickReplies;
messages.reorderQuickReplies#60331907 order:Vector<int> = Bool;
messages.checkQuickReplyShortcut#f1d0fbd3 shortcut:string = Bool;
messages.editQuickReplyShortcut#5c003cef shortcut_id:int shortcut:string = Bool;
messages.deleteQuickReplyShortcut#3cc04740 shortcut_id:int = Bool;
messages.getQuickReplyMessages#94a495c3 flags:# shortcut_id:int id:flags.0?Vector<int> hash:long = messages.Messages;
messages.sendQuickReplyMessages#6c750de1 peer:InputPeer shortcut_id:int id:Vector<int> random_id:Vector<long> = Updates;
messages.deleteQuickReplyMessages#e105e910 shortcut_id:int id:Vector<int> = Updates;
messages.toggleDialogFilterTags#fd2dda49 enabled:Bool = Bool;
messages.getMyStickers#d0b5e1fc offset_id:long limit:int = messages.MyStickers;
messages.getEmojiStickerGroups#1dd840f5 hash:int = messages.EmojiGroups;
messages.getAvailableEffects#dea20a39 hash:int = messages.AvailableEffects;
messages.editFactCheck#589ee75 peer:InputPeer msg_id:int text:TextWithEntities = Updates;
messages.deleteFactCheck#d1da940c peer:InputPeer msg_id:int = Updates;
messages.getFactCheck#b9cdc5ee peer:InputPeer msg_id:Vector<int> = Vector<FactCheck>;
messages.requestMainWebView#c9e01e7b flags:# compact:flags.7?true fullscreen:flags.8?true peer:InputPeer bot:InputUser start_param:flags.1?string theme_params:flags.0?DataJSON platform:string = WebViewResult;
messages.sendPaidReaction#9dd6a67b flags:# peer:InputPeer msg_id:int count:int random_id:long private:flags.0?Bool = Updates;
messages.togglePaidReactionPrivacy#849ad397 peer:InputPeer msg_id:int private:Bool = Bool;
messages.getPaidReactionPrivacy#472455aa = Updates;
messages.viewSponsoredMessage#673ad8f1 peer:InputPeer random_id:bytes = Bool;
messages.clickSponsoredMessage#f093465 flags:# media:flags.0?true fullscreen:flags.1?true peer:InputPeer random_id:bytes = Bool;
messages.reportSponsoredMessage#1af3dbb8 peer:InputPeer random_id:bytes option:bytes = channels.SponsoredMessageReportResult;
messages.getSponsoredMessages#9bd2f439 peer:InputPeer = messages.SponsoredMessages;
messages.savePreparedInlineMessage#f21f7f2f flags:# result:InputBotInlineResult user_id:InputUser peer_types:flags.0?Vector<InlineQueryPeerType> = messages.BotPreparedInlineMessage;
messages.getPreparedInlineMessage#857ebdb8 bot:InputUser id:string = messages.PreparedInlineMessage;
messages.searchStickers#29b1c66a flags:# emojis:flags.0?true q:string emoticon:string lang_code:Vector<string> offset:int limit:int hash:long = messages.FoundStickers;
messages.reportMessagesDelivery#5a6d7395 flags:# push:flags.0?true peer:InputPeer id:Vector<int> = Bool;
updates.getState#edd4882a = updates.State;
updates.getDifference#19c2f763 flags:# pts:int pts_limit:flags.1?int pts_total_limit:flags.0?int date:int qts:int qts_limit:flags.2?int = updates.Difference;
updates.getChannelDifference#3173d78 flags:# force:flags.0?true channel:InputChannel filter:ChannelMessagesFilter pts:int limit:int = updates.ChannelDifference;
photos.updateProfilePhoto#9e82039 flags:# fallback:flags.0?true bot:flags.1?InputUser id:InputPhoto = photos.Photo;
photos.uploadProfilePhoto#388a3b5 flags:# fallback:flags.3?true bot:flags.5?InputUser file:flags.0?InputFile video:flags.1?InputFile video_start_ts:flags.2?double video_emoji_markup:flags.4?VideoSize = photos.Photo;
photos.deletePhotos#87cf7f2f id:Vector<InputPhoto> = Vector<long>;
photos.getUserPhotos#91cd32a8 user_id:InputUser offset:int max_id:long limit:int = photos.Photos;
photos.uploadContactProfilePhoto#e14c4a71 flags:# suggest:flags.3?true save:flags.4?true user_id:InputUser file:flags.0?InputFile video:flags.1?InputFile video_start_ts:flags.2?double video_emoji_markup:flags.5?VideoSize = photos.Photo;
upload.saveFilePart#b304a621 file_id:long file_part:int bytes:bytes = Bool;
upload.getFile#be5335be flags:# precise:flags.0?true cdn_supported:flags.1?true location:InputFileLocation offset:long limit:int = upload.File;
upload.saveBigFilePart#de7b673d file_id:long file_part:int file_total_parts:int bytes:bytes = Bool;
upload.getWebFile#24e6818d location:InputWebFileLocation offset:int limit:int = upload.WebFile;
upload.getCdnFile#395f69da file_token:bytes offset:long limit:int = upload.CdnFile;
upload.reuploadCdnFile#9b2754a8 file_token:bytes request_token:bytes = Vector<FileHash>;
upload.getCdnFileHashes#91dc3f31 file_token:bytes offset:long = Vector<FileHash>;
upload.getFileHashes#9156982a location:InputFileLocation offset:long = Vector<FileHash>;
help.getConfig#c4f9186b = Config;
help.getNearestDc#1fb33026 = NearestDc;
help.getAppUpdate#522d5a7d source:string = help.AppUpdate;
help.getInviteText#4d392343 = help.InviteText;
help.getSupport#9cdf08cd = help.Support;
help.setBotUpdatesStatus#ec22cfcd pending_updates_count:int message:string = Bool;
help.getCdnConfig#52029342 = CdnConfig;
help.getRecentMeUrls#3dc0f114 referer:string = help.RecentMeUrls;
help.getTermsOfServiceUpdate#2ca51fd1 = help.TermsOfServiceUpdate;
help.acceptTermsOfService#ee72f79a id:DataJSON = Bool;
help.getDeepLinkInfo#3fedc75f path:string = help.DeepLinkInfo;
help.getAppConfig#61e3f854 hash:int = help.AppConfig;
help.saveAppLog#6f02f748 events:Vector<InputAppEvent> = Bool;
help.getPassportConfig#c661ad08 hash:int = help.PassportConfig;
help.getSupportName#d360e72c = help.SupportName;
help.getUserInfo#38a08d3 user_id:InputUser = help.UserInfo;
help.editUserInfo#66b91b70 user_id:InputUser message:string entities:Vector<MessageEntity> = help.UserInfo;
help.getPromoData#c0977421 = help.PromoData;
help.hidePromoData#1e251c95 peer:InputPeer = Bool;
help.dismissSuggestion#f50dbaa1 peer:InputPeer suggestion:string = Bool;
help.getCountriesList#735787a8 lang_code:string hash:int = help.CountriesList;
help.getPremiumPromo#b81b93d4 = help.PremiumPromo;
help.getPeerColors#da80f42f hash:int = help.PeerColors;
help.getPeerProfileColors#abcfa9fd hash:int = help.PeerColors;
help.getTimezonesList#49b30240 hash:int = help.TimezonesList;
channels.readHistory#cc104937 channel:InputChannel max_id:int = Bool;
channels.deleteMessages#84c1fd4e channel:InputChannel id:Vector<int> = messages.AffectedMessages;
channels.reportSpam#f44a8315 channel:InputChannel participant:InputPeer id:Vector<int> = Bool;
channels.getMessages#ad8c9a23 channel:InputChannel id:Vector<InputMessage> = messages.Messages;
channels.getParticipants#77ced9d0 channel:InputChannel filter:ChannelParticipantsFilter offset:int limit:int hash:long = channels.ChannelParticipants;
channels.getParticipant#a0ab6cc6 channel:InputChannel participant:InputPeer = channels.ChannelParticipant;
channels.getChannels#a7f6bbb id:Vector<InputChannel> = messages.Chats;
channels.getFullChannel#8736a09 channel:InputChannel = messages.ChatFull;
channels.createChannel#91006707 flags:# broadcast:flags.0?true megagroup:flags.1?true for_import:flags.3?true forum:flags.5?true title:string about:string geo_point:flags.2?InputGeoPoint address:flags.2?string ttl_period:flags.4?int = Updates;
channels.editAdmin#d33c8902 channel:InputChannel user_id:InputUser admin_rights:ChatAdminRights rank:string = Updates;
channels.editTitle#566decd0 channel:InputChannel title:string = Updates;
channels.editPhoto#f12e57c9 channel:InputChannel photo:InputChatPhoto = Updates;
channels.checkUsername#10e6bd2c channel:InputChannel username:string = Bool;
channels.updateUsername#3514b3de channel:InputChannel username:string = Bool;
channels.joinChannel#24b524c5 channel:InputChannel = Updates;
channels.leaveChannel#f836aa95 channel:InputChannel = Updates;
channels.inviteToChannel#c9e33d54 channel:InputChannel users:Vector<InputUser> = messages.InvitedUsers;
channels.deleteChannel#c0111fe3 channel:InputChannel = Updates;
channels.exportMessageLink#e63fadeb flags:# grouped:flags.0?true thread:flags.1?true channel:InputChannel id:int = ExportedMessageLink;
channels.toggleSignatures#418d549c flags:# signatures_enabled:flags.0?true profiles_enabled:flags.1?true channel:InputChannel = Updates;
channels.getAdminedPublicChannels#f8b036af flags:# by_location:flags.0?true check_limit:flags.1?true for_personal:flags.2?true = messages.Chats;
channels.editBanned#96e6cd81 channel:InputChannel participant:InputPeer banned_rights:ChatBannedRights = Updates;
channels.getAdminLog#33ddf480 flags:# channel:InputChannel q:string events_filter:flags.0?ChannelAdminLogEventsFilter admins:flags.1?Vector<InputUser> max_id:long min_id:long limit:int = channels.AdminLogResults;
channels.setStickers#ea8ca4f9 channel:InputChannel stickerset:InputStickerSet = Bool;
channels.readMessageContents#eab5dc38 channel:InputChannel id:Vector<int> = Bool;
channels.deleteHistory#9baa9647 flags:# for_everyone:flags.0?true channel:InputChannel max_id:int = Updates;
channels.togglePreHistoryHidden#eabbb94c channel:InputChannel enabled:Bool = Updates;
channels.getLeftChannels#8341ecc0 offset:int = messages.Chats;
channels.getGroupsForDiscussion#f5dad378 = messages.Chats;
channels.setDiscussionGroup#40582bb2 broadcast:InputChannel group:InputChannel = Bool;
channels.editCreator#8f38cd1f channel:InputChannel user_id:InputUser password:InputCheckPasswordSRP = Updates;
channels.editLocation#58e63f6d channel:InputChannel geo_point:InputGeoPoint address:string = Bool;
channels.toggleSlowMode#edd49ef0 channel:InputChannel seconds:int = Updates;
channels.getInactiveChannels#11e831ee = messages.InactiveChats;
channels.convertToGigagroup#b290c69 channel:InputChannel = Updates;
channels.getSendAs#dc770ee peer:InputPeer = channels.SendAsPeers;
channels.deleteParticipantHistory#367544db channel:InputChannel participant:InputPeer = messages.AffectedHistory;
channels.toggleJoinToSend#e4cb9580 channel:InputChannel enabled:Bool = Updates;
channels.toggleJoinRequest#4c2985b6 channel:InputChannel enabled:Bool = Updates;
channels.reorderUsernames#b45ced1d channel:InputChannel order:Vector<string> = Bool;
channels.toggleUsername#50f24105 channel:InputChannel username:string active:Bool = Bool;
channels.deactivateAllUsernames#a245dd3 channel:InputChannel = Bool;
channels.toggleForum#a4298b29 channel:InputChannel enabled:Bool = Updates;
channels.createForumTopic#f40c0224 flags:# channel:InputChannel title:string icon_color:flags.0?int icon_emoji_id:flags.3?long random_id:long send_as:flags.2?InputPeer = Updates;
channels.getForumTopics#de560d1 flags:# channel:InputChannel q:flags.0?string offset_date:int offset_id:int offset_topic:int limit:int = messages.ForumTopics;
channels.getForumTopicsByID#b0831eb9 channel:InputChannel topics:Vector<int> = messages.ForumTopics;
channels.editForumTopic#f4dfa185 flags:# channel:InputChannel topic_id:int title:flags.0?string icon_emoji_id:flags.1?long closed:flags.2?Bool hidden:flags.3?Bool = Updates;
channels.updatePinnedForumTopic#6c2d9026 channel:InputChannel topic_id:int pinned:Bool = Updates;
channels.deleteTopicHistory#34435f2d channel:InputChannel top_msg_id:int = messages.AffectedHistory;
channels.reorderPinnedForumTopics#2950a18f flags:# force:flags.0?true channel:InputChannel order:Vector<int> = Updates;
channels.toggleAntiSpam#68f3e4eb channel:InputChannel enabled:Bool = Updates;
channels.reportAntiSpamFalsePositive#a850a693 channel:InputChannel msg_id:int = Bool;
channels.toggleParticipantsHidden#6a6e7854 channel:InputChannel enabled:Bool = Updates;
channels.updateColor#d8aa3671 flags:# for_profile:flags.1?true channel:InputChannel color:flags.2?int background_emoji_id:flags.0?long = Updates;
channels.toggleViewForumAsMessages#9738bb15 channel:InputChannel enabled:Bool = Updates;
channels.getChannelRecommendations#25a71742 flags:# channel:flags.0?InputChannel = messages.Chats;
channels.updateEmojiStatus#f0d3e6a8 channel:InputChannel emoji_status:EmojiStatus = Updates;
channels.setBoostsToUnblockRestrictions#ad399cee channel:InputChannel boosts:int = Updates;
channels.setEmojiStickers#3cd930b7 channel:InputChannel stickerset:InputStickerSet = Bool;
channels.restrictSponsoredMessages#9ae91519 channel:InputChannel restricted:Bool = Updates;
channels.searchPosts#d19f987b hashtag:string offset_rate:int offset_peer:InputPeer offset_id:int limit:int = messages.Messages;
bots.sendCustomRequest#aa2769ed custom_method:string params:DataJSON = DataJSON;
bots.answerWebhookJSONQuery#e6213f4d query_id:long data:DataJSON = Bool;
bots.setBotCommands#517165a scope:BotCommandScope lang_code:string commands:Vector<BotCommand> = Bool;
bots.resetBotCommands#3d8de0f9 scope:BotCommandScope lang_code:string = Bool;
bots.getBotCommands#e34c0dd6 scope:BotCommandScope lang_code:string = Vector<BotCommand>;
bots.setBotMenuButton#4504d54f user_id:InputUser button:BotMenuButton = Bool;
bots.getBotMenuButton#9c60eb28 user_id:InputUser = BotMenuButton;
bots.setBotBroadcastDefaultAdminRights#788464e1 admin_rights:ChatAdminRights = Bool;
bots.setBotGroupDefaultAdminRights#925ec9ea admin_rights:ChatAdminRights = Bool;
bots.setBotInfo#10cf3123 flags:# bot:flags.2?InputUser lang_code:string name:flags.3?string about:flags.0?string description:flags.1?string = Bool;
bots.getBotInfo#dcd914fd flags:# bot:flags.0?InputUser lang_code:string = bots.BotInfo;
bots.reorderUsernames#9709b1c2 bot:InputUser order:Vector<string> = Bool;
bots.toggleUsername#53ca973 bot:InputUser username:string active:Bool = Bool;
bots.canSendMessage#1359f4e6 bot:InputUser = Bool;
bots.allowSendMessage#f132e3ef bot:InputUser = Updates;
bots.invokeWebViewCustomMethod#87fc5e7 bot:InputUser custom_method:string params:DataJSON = DataJSON;
bots.getPopularAppBots#c2510192 offset:string limit:int = bots.PopularAppBots;
bots.addPreviewMedia#17aeb75a bot:InputUser lang_code:string media:InputMedia = BotPreviewMedia;
bots.editPreviewMedia#8525606f bot:InputUser lang_code:string media:InputMedia new_media:InputMedia = BotPreviewMedia;
bots.deletePreviewMedia#2d0135b3 bot:InputUser lang_code:string media:Vector<InputMedia> = Bool;
bots.reorderPreviewMedias#b627f3aa bot:InputUser lang_code:string order:Vector<InputMedia> = Bool;
bots.getPreviewInfo#423ab3ad bot:InputUser lang_code:string = bots.PreviewInfo;
bots.getPreviewMedias#a2a5594d bot:InputUser = Vector<BotPreviewMedia>;
bots.updateUserEmojiStatus#ed9f30c5 user_id:InputUser emoji_status:EmojiStatus = Bool;
bots.toggleUserEmojiStatusPermission#6de6392 bot:InputUser enabled:Bool = Bool;
bots.checkDownloadFileParams#50077589 bot:InputUser file_name:string url:string = Bool;
bots.getAdminedBots#b0711d83 = Vector<User>;
bots.updateStarRefProgram#778b5ab3 flags:# bot:InputUser commission_permille:int duration_months:flags.0?int = StarRefProgram;
bots.setCustomVerification#8b89dfbd flags:# enabled:flags.1?true bot:flags.0?InputUser peer:InputPeer custom_description:flags.2?string = Bool;
bots.getBotRecommendations#a1b70815 bot:InputUser = users.Users;
payments.getPaymentForm#37148dbb flags:# invoice:InputInvoice theme_params:flags.0?DataJSON = payments.PaymentForm;
payments.getPaymentReceipt#2478d1cc peer:InputPeer msg_id:int = payments.PaymentReceipt;
payments.validateRequestedInfo#b6c8f12b flags:# save:flags.0?true invoice:InputInvoice info:PaymentRequestedInfo = payments.ValidatedRequestedInfo;
payments.sendPaymentForm#2d03522f flags:# form_id:long invoice:InputInvoice requested_info_id:flags.0?string shipping_option_id:flags.1?string credentials:InputPaymentCredentials tip_amount:flags.2?long = payments.PaymentResult;
payments.getSavedInfo#227d824b = payments.SavedInfo;
payments.clearSavedInfo#d83d70c1 flags:# credentials:flags.0?true info:flags.1?true = Bool;
payments.getBankCardData#2e79d779 number:string = payments.BankCardData;
payments.exportInvoice#f91b065 invoice_media:InputMedia = payments.ExportedInvoice;
payments.assignAppStoreTransaction#80ed747d receipt:bytes purpose:InputStorePaymentPurpose = Updates;
payments.assignPlayMarketTransaction#dffd50d3 receipt:DataJSON purpose:InputStorePaymentPurpose = Updates;
payments.canPurchasePremium#9fc19eb6 purpose:InputStorePaymentPurpose = Bool;
payments.getPremiumGiftCodeOptions#2757ba54 flags:# boost_peer:flags.0?InputPeer = Vector<PremiumGiftCodeOption>;
payments.checkGiftCode#8e51b4c1 slug:string = payments.CheckedGiftCode;
payments.applyGiftCode#f6e26854 slug:string = Updates;
payments.getGiveawayInfo#f4239425 peer:InputPeer msg_id:int = payments.GiveawayInfo;
payments.launchPrepaidGiveaway#5ff58f20 peer:InputPeer giveaway_id:long purpose:InputStorePaymentPurpose = Updates;
payments.getStarsTopupOptions#c00ec7d3 = Vector<StarsTopupOption>;
payments.getStarsStatus#104fcfa7 peer:InputPeer = payments.StarsStatus;
payments.getStarsTransactions#69da4557 flags:# inbound:flags.0?true outbound:flags.1?true ascending:flags.2?true subscription_id:flags.3?string peer:InputPeer offset:string limit:int = payments.StarsStatus;
payments.sendStarsForm#7998c914 form_id:long invoice:InputInvoice = payments.PaymentResult;
payments.refundStarsCharge#25ae8f4a user_id:InputUser charge_id:string = Updates;
payments.getStarsRevenueStats#d91ffad6 flags:# dark:flags.0?true peer:InputPeer = payments.StarsRevenueStats;
payments.getStarsRevenueWithdrawalUrl#13bbe8b3 peer:InputPeer stars:long password:InputCheckPasswordSRP = payments.StarsRevenueWithdrawalUrl;
payments.getStarsRevenueAdsAccountUrl#d1d7efc5 peer:InputPeer = payments.StarsRevenueAdsAccountUrl;
payments.getStarsTransactionsByID#27842d2e peer:InputPeer id:Vector<InputStarsTransaction> = payments.StarsStatus;
payments.getStarsGiftOptions#d3c96bc8 flags:# user_id:flags.0?InputUser = Vector<StarsGiftOption>;
payments.getStarsSubscriptions#32512c5 flags:# missing_balance:flags.0?true peer:InputPeer offset:string = payments.StarsStatus;
payments.changeStarsSubscription#c7770878 flags:# peer:InputPeer subscription_id:string canceled:flags.0?Bool = Bool;
payments.fulfillStarsSubscription#cc5bebb3 peer:InputPeer subscription_id:string = Bool;
payments.getStarsGiveawayOptions#bd1efd3e = Vector<StarsGiveawayOption>;
payments.getStarGifts#c4563590 hash:int = payments.StarGifts;
payments.saveStarGift#2a2a697c flags:# unsave:flags.0?true stargift:InputSavedStarGift = Bool;
payments.convertStarGift#74bf076b stargift:InputSavedStarGift = Bool;
payments.botCancelStarsSubscription#6dfa0622 flags:# restore:flags.0?true user_id:InputUser charge_id:string = Bool;
payments.getConnectedStarRefBots#5869a553 flags:# peer:InputPeer offset_date:flags.2?int offset_link:flags.2?string limit:int = payments.ConnectedStarRefBots;
payments.getConnectedStarRefBot#b7d998f0 peer:InputPeer bot:InputUser = payments.ConnectedStarRefBots;
payments.getSuggestedStarRefBots#d6b48f7 flags:# order_by_revenue:flags.0?true order_by_date:flags.1?true peer:InputPeer offset:string limit:int = payments.SuggestedStarRefBots;
payments.connectStarRefBot#7ed5348a peer:InputPeer bot:InputUser = payments.ConnectedStarRefBots;
payments.editConnectedStarRefBot#e4fca4a3 flags:# revoked:flags.0?true peer:InputPeer link:string = payments.ConnectedStarRefBots;
payments.getStarGiftUpgradePreview#9c9abcb1 gift_id:long = payments.StarGiftUpgradePreview;
payments.upgradeStarGift#aed6e4f5 flags:# keep_original_details:flags.0?true stargift:InputSavedStarGift = Updates;
payments.transferStarGift#7f18176a stargift:InputSavedStarGift to_id:InputPeer = Updates;
payments.getUniqueStarGift#a1974d72 slug:string = payments.UniqueStarGift;
payments.getSavedStarGifts#23830de9 flags:# exclude_unsaved:flags.0?true exclude_saved:flags.1?true exclude_unlimited:flags.2?true exclude_limited:flags.3?true exclude_unique:flags.4?true sort_by_value:flags.5?true peer:InputPeer offset:string limit:int = payments.SavedStarGifts;
payments.getSavedStarGift#b455a106 stargift:Vector<InputSavedStarGift> = payments.SavedStarGifts;
payments.getStarGiftWithdrawalUrl#d06e93a8 stargift:InputSavedStarGift password:InputCheckPasswordSRP = payments.StarGiftWithdrawalUrl;
payments.toggleChatStarGiftNotifications#60eaefa1 flags:# enabled:flags.0?true peer:InputPeer = Bool;
stickers.createStickerSet#9021ab67 flags:# masks:flags.0?true emojis:flags.5?true text_color:flags.6?true user_id:InputUser title:string short_name:string thumb:flags.2?InputDocument stickers:Vector<InputStickerSetItem> software:flags.3?string = messages.StickerSet;
stickers.removeStickerFromSet#f7760f51 sticker:InputDocument = messages.StickerSet;
stickers.changeStickerPosition#ffb6d4ca sticker:InputDocument position:int = messages.StickerSet;
stickers.addStickerToSet#8653febe stickerset:InputStickerSet sticker:InputStickerSetItem = messages.StickerSet;
stickers.setStickerSetThumb#a76a5392 flags:# stickerset:InputStickerSet thumb:flags.0?InputDocument thumb_document_id:flags.1?long = messages.StickerSet;
stickers.checkShortName#284b3639 short_name:string = Bool;
stickers.suggestShortName#4dafc503 title:string = stickers.SuggestedShortName;
stickers.changeSticker#f5537ebc flags:# sticker:InputDocument emoji:flags.0?string mask_coords:flags.1?MaskCoords keywords:flags.2?string = messages.StickerSet;
stickers.renameStickerSet#124b1c00 stickerset:InputStickerSet title:string = messages.StickerSet;
stickers.deleteStickerSet#87704394 stickerset:InputStickerSet = Bool;
stickers.replaceSticker#4696459a sticker:InputDocument new_sticker:InputStickerSetItem = messages.StickerSet;
phone.getCallConfig#55451fa9 = DataJSON;
phone.requestCall#a6c4600c flags:# video:flags.0?true user_id:InputUser conference_call:flags.1?InputGroupCall random_id:int g_a_hash:bytes protocol:PhoneCallProtocol = phone.PhoneCall;
phone.acceptCall#3bd2b4a0 peer:InputPhoneCall g_b:bytes protocol:PhoneCallProtocol = phone.PhoneCall;
phone.confirmCall#2efe1722 peer:InputPhoneCall g_a:bytes key_fingerprint:long protocol:PhoneCallProtocol = phone.PhoneCall;
phone.receivedCall#17d54f61 peer:InputPhoneCall = Bool;
phone.discardCall#b2cbc1c0 flags:# video:flags.0?true peer:InputPhoneCall duration:int reason:PhoneCallDiscardReason connection_id:long = Updates;
phone.setCallRating#59ead627 flags:# user_initiative:flags.0?true peer:InputPhoneCall rating:int comment:string = Updates;
phone.saveCallDebug#277add7e peer:InputPhoneCall debug:DataJSON = Bool;
phone.sendSignalingData#ff7a9383 peer:InputPhoneCall data:bytes = Bool;
phone.createGroupCall#48cdc6d8 flags:# rtmp_stream:flags.2?true peer:InputPeer random_id:int title:flags.0?string schedule_date:flags.1?int = Updates;
phone.joinGroupCall#d61e1df3 flags:# muted:flags.0?true video_stopped:flags.2?true call:InputGroupCall join_as:InputPeer invite_hash:flags.1?string key_fingerprint:flags.3?long params:DataJSON = Updates;
phone.leaveGroupCall#500377f9 call:InputGroupCall source:int = Updates;
phone.inviteToGroupCall#7b393160 call:InputGroupCall users:Vector<InputUser> = Updates;
phone.discardGroupCall#7a777135 call:InputGroupCall = Updates;
phone.toggleGroupCallSettings#74bbb43d flags:# reset_invite_hash:flags.1?true call:InputGroupCall join_muted:flags.0?Bool = Updates;
phone.getGroupCall#41845db call:InputGroupCall limit:int = phone.GroupCall;
phone.getGroupParticipants#c558d8ab call:InputGroupCall ids:Vector<InputPeer> sources:Vector<int> offset:string limit:int = phone.GroupParticipants;
phone.checkGroupCall#b59cf977 call:InputGroupCall sources:Vector<int> = Vector<int>;
phone.toggleGroupCallRecord#f128c708 flags:# start:flags.0?true video:flags.2?true call:InputGroupCall title:flags.1?string video_portrait:flags.2?Bool = Updates;
phone.editGroupCallParticipant#a5273abf flags:# call:InputGroupCall participant:InputPeer muted:flags.0?Bool volume:flags.1?int raise_hand:flags.2?Bool video_stopped:flags.3?Bool video_paused:flags.4?Bool presentation_paused:flags.5?Bool = Updates;
phone.editGroupCallTitle#1ca6ac0a call:InputGroupCall title:string = Updates;
phone.getGroupCallJoinAs#ef7c213a peer:InputPeer = phone.JoinAsPeers;
phone.exportGroupCallInvite#e6aa647f flags:# can_self_unmute:flags.0?true call:InputGroupCall = phone.ExportedGroupCallInvite;
phone.toggleGroupCallStartSubscription#219c34e6 call:InputGroupCall subscribed:Bool = Updates;
phone.startScheduledGroupCall#5680e342 call:InputGroupCall = Updates;
phone.saveDefaultGroupCallJoinAs#575e1f8c peer:InputPeer join_as:InputPeer = Bool;
phone.joinGroupCallPresentation#cbea6bc4 call:InputGroupCall params:DataJSON = Updates;
phone.leaveGroupCallPresentation#1c50d144 call:InputGroupCall = Updates;
phone.getGroupCallStreamChannels#1ab21940 call:InputGroupCall = phone.GroupCallStreamChannels;
phone.getGroupCallStreamRtmpUrl#deb3abbf peer:InputPeer revoke:Bool = phone.GroupCallStreamRtmpUrl;
phone.saveCallLog#41248786 peer:InputPhoneCall file:InputFile = Bool;
phone.createConferenceCall#dfc909ab peer:InputPhoneCall key_fingerprint:long = phone.PhoneCall;
langpack.getLangPack#f2f2330a lang_pack:string lang_code:string = LangPackDifference;
langpack.getStrings#efea3803 lang_pack:string lang_code:string keys:Vector<string> = Vector<LangPackString>;
langpack.getDifference#cd984aa5 lang_pack:string lang_code:string from_version:int = LangPackDifference;
langpack.getLanguages#42c6978f lang_pack:string = Vector<LangPackLanguage>;
langpack.getLanguage#6a596502 lang_pack:string lang_code:string = LangPackLanguage;
folders.editPeerFolders#6847d0ab folder_peers:Vector<InputFolderPeer> = Updates;
stats.getBroadcastStats#ab42441a flags:# dark:flags.0?true channel:InputChannel = stats.BroadcastStats;
stats.loadAsyncGraph#621d5fa0 flags:# token:string x:flags.0?long = StatsGraph;
stats.getMegagroupStats#dcdf8607 flags:# dark:flags.0?true channel:InputChannel = stats.MegagroupStats;
stats.getMessagePublicForwards#5f150144 channel:InputChannel msg_id:int offset:string limit:int = stats.PublicForwards;
stats.getMessageStats#b6e0a3f5 flags:# dark:flags.0?true channel:InputChannel msg_id:int = stats.MessageStats;
stats.getStoryStats#374fef40 flags:# dark:flags.0?true peer:InputPeer id:int = stats.StoryStats;
stats.getStoryPublicForwards#a6437ef6 peer:InputPeer id:int offset:string limit:int = stats.PublicForwards;
stats.getBroadcastRevenueStats#f788ee19 flags:# dark:flags.0?true peer:InputPeer = stats.BroadcastRevenueStats;
stats.getBroadcastRevenueWithdrawalUrl#9df4faad peer:InputPeer password:InputCheckPasswordSRP = stats.BroadcastRevenueWithdrawalUrl;
stats.getBroadcastRevenueTransactions#70990b6d peer:InputPeer offset:int limit:int = stats.BroadcastRevenueTransactions;
chatlists.exportChatlistInvite#8472478e chatlist:InputChatlist title:string peers:Vector<InputPeer> = chatlists.ExportedChatlistInvite;
chatlists.deleteExportedInvite#719c5c5e chatlist:InputChatlist slug:string = Bool;
chatlists.editExportedInvite#653db63d flags:# chatlist:InputChatlist slug:string title:flags.1?string peers:flags.2?Vector<InputPeer> = ExportedChatlistInvite;
chatlists.getExportedInvites#ce03da83 chatlist:InputChatlist = chatlists.ExportedInvites;
chatlists.checkChatlistInvite#41c10fff slug:string = chatlists.ChatlistInvite;
chatlists.joinChatlistInvite#a6b1e39a slug:string peers:Vector<InputPeer> = Updates;
chatlists.getChatlistUpdates#89419521 chatlist:InputChatlist = chatlists.ChatlistUpdates;
chatlists.joinChatlistUpdates#e089f8f5 chatlist:InputChatlist peers:Vector<InputPeer> = Updates;
chatlists.hideChatlistUpdates#66e486fb chatlist:InputChatlist = Bool;
chatlists.getLeaveChatlistSuggestions#fdbcd714 chatlist:InputChatlist = Vector<Peer>;
chatlists.leaveChatlist#74fae13a chatlist:InputChatlist peers:Vector<InputPeer> = Updates;
stories.canSendStory#c7dfdfdd peer:InputPeer = Bool;
stories.sendStory#e4e6694b flags:# pinned:flags.2?true noforwards:flags.4?true fwd_modified:flags.7?true peer:InputPeer media:InputMedia media_areas:flags.5?Vector<MediaArea> caption:flags.0?string entities:flags.1?Vector<MessageEntity> privacy_rules:Vector<InputPrivacyRule> random_id:long period:flags.3?int fwd_from_id:flags.6?InputPeer fwd_from_story:flags.6?int = Updates;
stories.editStory#b583ba46 flags:# peer:InputPeer id:int media:flags.0?InputMedia media_areas:flags.3?Vector<MediaArea> caption:flags.1?string entities:flags.1?Vector<MessageEntity> privacy_rules:flags.2?Vector<InputPrivacyRule> = Updates;
stories.deleteStories#ae59db5f peer:InputPeer id:Vector<int> = Vector<int>;
stories.togglePinned#9a75a1ef peer:InputPeer id:Vector<int> pinned:Bool = Vector<int>;
stories.getAllStories#eeb0d625 flags:# next:flags.1?true hidden:flags.2?true state:flags.0?string = stories.AllStories;
stories.getPinnedStories#5821a5dc peer:InputPeer offset_id:int limit:int = stories.Stories;
stories.getStoriesArchive#b4352016 peer:InputPeer offset_id:int limit:int = stories.Stories;
stories.getStoriesByID#5774ca74 peer:InputPeer id:Vector<int> = stories.Stories;
stories.toggleAllStoriesHidden#7c2557c4 hidden:Bool = Bool;
stories.readStories#a556dac8 peer:InputPeer max_id:int = Vector<int>;
stories.incrementStoryViews#b2028afb peer:InputPeer id:Vector<int> = Bool;
stories.getStoryViewsList#7ed23c57 flags:# just_contacts:flags.0?true reactions_first:flags.2?true forwards_first:flags.3?true peer:InputPeer q:flags.1?string id:int offset:string limit:int = stories.StoryViewsList;
stories.getStoriesViews#28e16cc8 peer:InputPeer id:Vector<int> = stories.StoryViews;
stories.exportStoryLink#7b8def20 peer:InputPeer id:int = ExportedStoryLink;
stories.report#19d8eb45 peer:InputPeer id:Vector<int> option:bytes message:string = ReportResult;
stories.activateStealthMode#57bbd166 flags:# past:flags.0?true future:flags.1?true = Updates;
stories.sendReaction#7fd736b2 flags:# add_to_recent:flags.0?true peer:InputPeer story_id:int reaction:Reaction = Updates;
stories.getPeerStories#2c4ada50 peer:InputPeer = stories.PeerStories;
stories.getAllReadPeerStories#9b5ae7f9 = Updates;
stories.getPeerMaxIDs#535983c3 id:Vector<InputPeer> = Vector<int>;
stories.getChatsToSend#a56a8b60 = messages.Chats;
stories.togglePeerStoriesHidden#bd0415c4 peer:InputPeer hidden:Bool = Bool;
stories.getStoryReactionsList#b9b2881f flags:# forwards_first:flags.2?true peer:InputPeer id:int reaction:flags.0?Reaction offset:flags.1?string limit:int = stories.StoryReactionsList;
stories.togglePinnedToTop#b297e9b peer:InputPeer id:Vector<int> = Bool;
stories.searchPosts#d1810907 flags:# hashtag:flags.0?string area:flags.1?MediaArea peer:flags.2?InputPeer offset:string limit:int = stories.FoundStories;
premium.getBoostsList#60f67660 flags:# gifts:flags.0?true peer:InputPeer offset:string limit:int = premium.BoostsList;
premium.getMyBoosts#be77b4a = premium.MyBoosts;
premium.applyBoost#6b7da746 flags:# slots:flags.0?Vector<int> peer:InputPeer = premium.MyBoosts;
premium.getBoostsStatus#42f1f61 peer:InputPeer = premium.BoostsStatus;
premium.getUserBoosts#39854d1f peer:InputPeer user_id:InputUser = premium.BoostsList;
smsjobs.isEligibleToJoin#edc39d0 = smsjobs.EligibilityToJoin;
smsjobs.join#a74ece2d = Bool;
smsjobs.leave#9898ad73 = Bool;
smsjobs.updateSettings#93fa0bf flags:# allow_international:flags.0?true = Bool;
smsjobs.getStatus#10a698e8 = smsjobs.Status;
smsjobs.getSmsJob#778d902f job_id:string = SmsJob;
smsjobs.finishJob#4f1ebf24 flags:# job_id:string error:flags.0?string = Bool;
fragment.getCollectibleInfo#be1e85ba collectible:InputCollectible = fragment.CollectibleInfo;
`;
  return apiTl;
}
var schemaTl;
var hasRequiredSchemaTl;
function requireSchemaTl() {
  if (hasRequiredSchemaTl) return schemaTl;
  hasRequiredSchemaTl = 1;
  schemaTl = `
resPQ#05162463 nonce:int128 server_nonce:int128 pq:string server_public_key_fingerprints:Vector<long> = ResPQ;
p_q_inner_data#83c95aec pq:string p:string q:string nonce:int128 server_nonce:int128 new_nonce:int256 = P_Q_inner_data;
p_q_inner_data_dc#a9f55f95 pq:string p:string q:string nonce:int128 server_nonce:int128 new_nonce:int256 dc:int = P_Q_inner_data;
p_q_inner_data_temp#3c6a84d4 pq:string p:string q:string nonce:int128 server_nonce:int128 new_nonce:int256 expires_in:int = P_Q_inner_data;
p_q_inner_data_temp_dc#56fddf88 pq:string p:string q:string nonce:int128 server_nonce:int128 new_nonce:int256 dc:int expires_in:int = P_Q_inner_data;
bind_auth_key_inner#75a3f765 nonce:long temp_auth_key_id:long perm_auth_key_id:long temp_session_id:long expires_at:int = BindAuthKeyInner;
server_DH_params_fail#79cb045d nonce:int128 server_nonce:int128 new_nonce_hash:int128 = Server_DH_Params;
server_DH_params_ok#d0e8075c nonce:int128 server_nonce:int128 encrypted_answer:string = Server_DH_Params;
server_DH_inner_data#b5890dba nonce:int128 server_nonce:int128 g:int dh_prime:string g_a:string server_time:int = Server_DH_inner_data;
client_DH_inner_data#6643b654 nonce:int128 server_nonce:int128 retry_id:long g_b:string = Client_DH_Inner_Data;
dh_gen_ok#3bcbf734 nonce:int128 server_nonce:int128 new_nonce_hash1:int128 = Set_client_DH_params_answer;
dh_gen_retry#46dc1fb9 nonce:int128 server_nonce:int128 new_nonce_hash2:int128 = Set_client_DH_params_answer;
dh_gen_fail#a69dae02 nonce:int128 server_nonce:int128 new_nonce_hash3:int128 = Set_client_DH_params_answer;
destroy_auth_key_ok#f660e1d4 = DestroyAuthKeyRes;
destroy_auth_key_none#0a9f2259 = DestroyAuthKeyRes;
destroy_auth_key_fail#ea109b13 = DestroyAuthKeyRes;
---functions---
req_pq#60469778 nonce:int128 = ResPQ;
req_pq_multi#be7e8ef1 nonce:int128 = ResPQ;
req_DH_params#d712e4be nonce:int128 server_nonce:int128 p:string q:string public_key_fingerprint:long encrypted_data:string = Server_DH_Params;
set_client_DH_params#f5045f1f nonce:int128 server_nonce:int128 encrypted_data:string = Set_client_DH_params_answer;
destroy_auth_key#d1435160 = DestroyAuthKeyRes;
---types---
msgs_ack#62d6b459 msg_ids:Vector<long> = MsgsAck;
bad_msg_notification#a7eff811 bad_msg_id:long bad_msg_seqno:int error_code:int = BadMsgNotification;
bad_server_salt#edab447b bad_msg_id:long bad_msg_seqno:int error_code:int new_server_salt:long = BadMsgNotification;
msgs_state_req#da69fb52 msg_ids:Vector<long> = MsgsStateReq;
msgs_state_info#04deb57d req_msg_id:long info:string = MsgsStateInfo;
msgs_all_info#8cc0d131 msg_ids:Vector<long> info:string = MsgsAllInfo;
msg_detailed_info#276d3ec6 msg_id:long answer_msg_id:long bytes:int status:int = MsgDetailedInfo;
msg_new_detailed_info#809db6df answer_msg_id:long bytes:int status:int = MsgDetailedInfo;
msg_resend_req#7d861a08 msg_ids:Vector<long> = MsgResendReq;
rpc_error#2144ca19 error_code:int error_message:string = RpcError;
rpc_answer_unknown#5e2ad36e = RpcDropAnswer;
rpc_answer_dropped_running#cd78e586 = RpcDropAnswer;
rpc_answer_dropped#a43ad8b7 msg_id:long seq_no:int bytes:int = RpcDropAnswer;
future_salt#0949d9dc valid_since:int valid_until:int salt:long = FutureSalt;
future_salts#ae500895 req_msg_id:long now:int salts:vector<future_salt> = FutureSalts;
pong#347773c5 msg_id:long ping_id:long = Pong;
destroy_session_ok#e22045fc session_id:long = DestroySessionRes;
destroy_session_none#62d350c9 session_id:long = DestroySessionRes;
new_session_created#9ec20908 first_msg_id:long unique_id:long server_salt:long = NewSession;
http_wait#9299359f max_delay:int wait_after:int max_wait:int = HttpWait;
ipPort#d433ad73 ipv4:int port:int = IpPort;
ipPortSecret#37982646 ipv4:int port:int secret:bytes = IpPort;
accessPointRule#4679b65f phone_prefix_rules:string dc_id:int ips:vector<IpPort> = AccessPointRule;
help.configSimple#5a592a6c date:int expires:int rules:vector<AccessPointRule> = help.ConfigSimple;
tlsClientHello blocks:vector<TlsBlock> = TlsClientHello;
tlsBlockString data:string = TlsBlock;
tlsBlockRandom length:int = TlsBlock;
tlsBlockZero length:int = TlsBlock;
tlsBlockDomain = TlsBlock;
tlsBlockGrease seed:int = TlsBlock;
tlsBlockPublicKey = TlsBlock;
tlsBlockScope entries:Vector<TlsBlock> = TlsBlock;
tlsBlockPermutation entries:Vector<Vector<TlsBlock>> = TlsBlock;
---functions---
rpc_drop_answer#58e4a740 req_msg_id:long = RpcDropAnswer;
get_future_salts#b921bd04 num:int = FutureSalts;
ping#7abe77ec ping_id:long = Pong;
ping_delay_disconnect#f3427b8c ping_id:long disconnect_delay:int = Pong;
destroy_session#e7512126 session_id:long = DestroySessionRes;
`;
  return schemaTl;
}
var generationHelpers = {};
var hasRequiredGenerationHelpers;
function requireGenerationHelpers() {
  if (hasRequiredGenerationHelpers) return generationHelpers;
  hasRequiredGenerationHelpers = 1;
  Object.defineProperty(generationHelpers, "__esModule", { value: true });
  generationHelpers.variableSnakeToCamelCase = generationHelpers.snakeToCamelCase = generationHelpers.CORE_TYPES = generationHelpers.fromLine = generationHelpers.parseTl = generationHelpers.findAll = void 0;
  generationHelpers.serializeBytes = serializeBytes;
  generationHelpers.serializeDate = serializeDate;
  generationHelpers.buildArgConfig = buildArgConfig;
  const Helpers_1 = requireHelpers();
  const snakeToCamelCase = (name) => {
    const result = name.replace(/(?:^|_)([a-z])/g, (_, g) => g.toUpperCase());
    return result.replace(/_/g, "");
  };
  generationHelpers.snakeToCamelCase = snakeToCamelCase;
  const variableSnakeToCamelCase = (str) => str.replace(/([-_][a-z])/g, (group) => group.toUpperCase().replace("-", "").replace("_", ""));
  generationHelpers.variableSnakeToCamelCase = variableSnakeToCamelCase;
  const CORE_TYPES = /* @__PURE__ */ new Set([
    3162085175,
    // boolFalse#bc799737 = Bool;
    2574415285,
    // boolTrue#997275b5 = Bool;
    1072550713,
    // true#3fedd339 = True;
    3300522427,
    // error#c4b9f9bb code:int text:string = Error;
    1450380236
    // null#56730bcc = Null;
  ]);
  generationHelpers.CORE_TYPES = CORE_TYPES;
  const AUTH_KEY_TYPES = /* @__PURE__ */ new Set([
    85337187,
    // resPQ,
    2211011308,
    // p_q_inner_data
    2851430293,
    // p_q_inner_data_dc
    1013613780,
    // p_q_inner_data_temp
    1459478408,
    // p_q_inner_data_temp_dc
    3504867164,
    // server_DH_params_ok
    3045658042,
    // server_DH_inner_data
    1715713620,
    // client_DH_inner_data
    3608339646,
    // req_DH_params
    4110704415,
    // set_client_DH_params
    812830625
    // gzip_packed
  ]);
  const fromLine = (line, isFunction) => {
    const match = line.match(/([\w.]+)(?:#([0-9a-fA-F]+))?(?:\s{?\w+:[\w\d<>#.?!]+}?)*\s=\s([\w\d<>#.?]+);$/);
    if (!match) {
      throw new Error(`Cannot parse TLObject ${line}`);
    }
    const argsMatch = findAll(/({)?(\w+):([\w\d<>#.?!]+)}?/, line);
    const currentConfig = {
      name: match[1],
      constructorId: parseInt(match[2], 16),
      argsConfig: {},
      subclassOfId: (0, Helpers_1.crc32)(match[3]),
      result: match[3],
      isFunction,
      namespace: void 0
    };
    if (!currentConfig.constructorId) {
      const hexId = "";
      let args;
      if (Object.values(currentConfig.argsConfig).length) {
        args = ` ${Object.keys(currentConfig.argsConfig).map((arg) => arg.toString()).join(" ")}`;
      } else {
        args = "";
      }
      const representation = `${currentConfig.name}${hexId}${args} = ${currentConfig.result}`.replace(/(:|\?)bytes /g, "$1string ").replace(/</g, " ").replace(/>|{|}/g, "").replace(/ \w+:flags(\d+)?\.\d+\?true/g, "");
      if (currentConfig.name === "inputMediaInvoice") {
        if (currentConfig.name === "inputMediaInvoice") ;
      }
      currentConfig.constructorId = (0, Helpers_1.crc32)(Buffer.from(representation, "utf8"));
    }
    for (const [brace, name, argType] of argsMatch) {
      if (brace === void 0) {
        currentConfig.argsConfig[variableSnakeToCamelCase(name)] = buildArgConfig(name, argType);
      }
    }
    if (currentConfig.name.includes(".")) {
      [currentConfig.namespace, currentConfig.name] = currentConfig.name.split(/\.(.+)/);
    }
    currentConfig.name = snakeToCamelCase(currentConfig.name);
    return currentConfig;
  };
  generationHelpers.fromLine = fromLine;
  function buildArgConfig(name, argType) {
    const currentConfig = {
      isVector: false,
      isFlag: false,
      skipConstructorId: false,
      flagName: null,
      flagIndex: -1,
      flagIndicator: true,
      type: null,
      useVectorId: null
    };
    if (argType !== "#") {
      currentConfig.flagIndicator = false;
      currentConfig.type = argType.replace(/^!+/, "");
      const flagMatch = currentConfig.type.match(/(flags(?:\d+)?).(\d+)\?([\w<>.]+)/);
      if (flagMatch) {
        currentConfig.isFlag = true;
        currentConfig.flagName = flagMatch[1];
        currentConfig.flagIndex = Number(flagMatch[2]);
        currentConfig.type = flagMatch[3];
      }
      const vectorMatch = currentConfig.type.match(/[Vv]ector<([\w\d.]+)>/);
      if (vectorMatch) {
        currentConfig.isVector = true;
        currentConfig.useVectorId = currentConfig.type.charAt(0) === "V";
        [, currentConfig.type] = vectorMatch;
      }
      if (/^[a-z]$/.test(currentConfig.type.split(".").pop().charAt(0))) {
        currentConfig.skipConstructorId = true;
      }
    }
    if (currentConfig.type == "future_salt") {
      currentConfig.type = "FutureSalt";
    }
    return currentConfig;
  }
  const parseTl = function* (content, layer, methods = [], ignoreIds = CORE_TYPES) {
    (methods || []).reduce((o, m) => Object.assign(Object.assign({}, o), { [m.name]: m }), {});
    const objAll = [];
    const objByName = {};
    const objByType = {};
    const file2 = content;
    let isFunction = false;
    for (let line of file2.split("\n")) {
      const commentIndex = line.indexOf("//");
      if (commentIndex !== -1) {
        line = line.slice(0, commentIndex);
      }
      line = line.trim();
      if (!line) {
        continue;
      }
      const match = line.match(/---(\w+)---/);
      if (match) {
        const [, followingTypes] = match;
        isFunction = followingTypes === "functions";
        continue;
      }
      try {
        const result = fromLine(line, isFunction);
        if (ignoreIds.has(result.constructorId)) {
          continue;
        }
        objAll.push(result);
        if (!result.isFunction) {
          if (!objByType[result.result]) {
            objByType[result.result] = [];
          }
          objByName[result.name] = result;
          objByType[result.result].push(result);
        }
      } catch (e) {
        if (!e.toString().includes("vector#1cb5c415")) {
          throw e;
        }
      }
    }
    for (const obj of objAll) {
      if (AUTH_KEY_TYPES.has(obj.constructorId)) {
        for (const arg in obj.argsConfig) {
          if (obj.argsConfig[arg].type === "string") {
            obj.argsConfig[arg].type = "bytes";
          }
        }
      }
    }
    for (const obj of objAll) {
      yield obj;
    }
  };
  generationHelpers.parseTl = parseTl;
  const findAll = (regex, str, matches = []) => {
    if (!regex.flags.includes("g")) {
      regex = new RegExp(regex.source, "g");
    }
    const res = regex.exec(str);
    if (res) {
      matches.push(res.slice(1));
      findAll(regex, str, matches);
    }
    return matches;
  };
  generationHelpers.findAll = findAll;
  function serializeBytes(data) {
    if (!(data instanceof Buffer)) {
      if (typeof data == "string") {
        data = Buffer.from(data);
      } else {
        throw Error(`Bytes or str expected, not ${data.constructor.name}`);
      }
    }
    const r = [];
    let padding;
    if (data.length < 254) {
      padding = (data.length + 1) % 4;
      if (padding !== 0) {
        padding = 4 - padding;
      }
      r.push(Buffer.from([data.length]));
      r.push(data);
    } else {
      padding = data.length % 4;
      if (padding !== 0) {
        padding = 4 - padding;
      }
      r.push(Buffer.from([
        254,
        data.length % 256,
        (data.length >> 8) % 256,
        (data.length >> 16) % 256
      ]));
      r.push(data);
    }
    r.push(Buffer.alloc(padding).fill(0));
    return Buffer.concat(r);
  }
  function serializeDate(dt) {
    if (!dt) {
      return Buffer.alloc(4).fill(0);
    }
    if (dt instanceof Date) {
      dt = Math.floor((Date.now() - dt.getTime()) / 1e3);
    }
    if (typeof dt == "number") {
      const t = Buffer.alloc(4);
      t.writeInt32LE(dt, 0);
      return t;
    }
    throw Error(`Cannot interpret "${dt}" as a date`);
  }
  return generationHelpers;
}
var api_1;
var hasRequiredApi;
function requireApi() {
  if (hasRequiredApi) return api_1;
  hasRequiredApi = 1;
  const { inspect: inspect2 } = requireInspect();
  const bigInt = requireBigInteger();
  const { generateRandomBytes, readBigIntFromBuffer, isArrayLike, betterConsoleLog } = requireHelpers();
  const tlContent = requireApiTl();
  const schemeContent = requireSchemaTl();
  function generateRandomBigInt() {
    return readBigIntFromBuffer(generateRandomBytes(8), false, true);
  }
  const { parseTl, serializeBytes, serializeDate } = requireGenerationHelpers();
  const { toSignedLittleBuffer } = requireHelpers();
  const NAMED_AUTO_CASTS = /* @__PURE__ */ new Set(["chatId,int"]);
  const AUTO_CASTS = /* @__PURE__ */ new Set([
    "InputPeer",
    "InputChannel",
    "InputUser",
    "InputDialogPeer",
    "InputNotifyPeer",
    "InputMedia",
    "InputPhoto",
    "InputMessage",
    "InputDocument",
    "InputChatPhoto"
  ]);
  class CastError extends Error {
    constructor(objectName, expected, actual, ...params) {
      const message2 = "Found wrong type for " + objectName + ". expected " + expected + " but received " + actual + ".If you think this is a mistake please report it.";
      super(message2, ...params);
      if (Error.captureStackTrace) {
        Error.captureStackTrace(this, CastError);
      }
      this.name = "CastError";
    }
  }
  const CACHING_SUPPORTED = typeof self !== "undefined" && self.localStorage !== void 0;
  const CACHE_KEY = "GramJs:apiCache";
  function buildApiFromTlSchema() {
    let definitions;
    const fromCache = CACHING_SUPPORTED && loadFromCache();
    if (fromCache) {
      definitions = fromCache;
    } else {
      definitions = loadFromTlSchemas();
      if (CACHING_SUPPORTED) {
        localStorage.setItem(CACHE_KEY, JSON.stringify(definitions));
      }
    }
    return createClasses("all", definitions);
  }
  function loadFromCache() {
    const jsonCache = localStorage.getItem(CACHE_KEY);
    return jsonCache && JSON.parse(jsonCache);
  }
  function loadFromTlSchemas() {
    const [constructorParamsApi, functionParamsApi] = extractParams(tlContent);
    const [constructorParamsSchema, functionParamsSchema] = extractParams(schemeContent);
    const constructors = [].concat(constructorParamsApi, constructorParamsSchema);
    const requests = [].concat(functionParamsApi, functionParamsSchema);
    return [].concat(constructors, requests);
  }
  function extractParams(fileContent) {
    const f = parseTl(fileContent, 109);
    const constructors = [];
    const functions = [];
    for (const d of f) {
      d.isFunction ? functions.push(d) : constructors.push(d);
    }
    return [constructors, functions];
  }
  function argToBytes(x, type, argName, requestName) {
    switch (type) {
      case "int":
        const i = Buffer.alloc(4);
        i.writeInt32LE(x, 0);
        return i;
      case "long":
        return toSignedLittleBuffer(x, 8);
      case "int128":
        return toSignedLittleBuffer(x, 16);
      case "int256":
        return toSignedLittleBuffer(x, 32);
      case "double":
        const d = Buffer.alloc(8);
        d.writeDoubleLE(x, 0);
        return d;
      case "string":
        return serializeBytes(x);
      case "Bool":
        return x ? Buffer.from("b5757299", "hex") : Buffer.from("379779bc", "hex");
      case "true":
        return Buffer.alloc(0);
      case "bytes":
        return serializeBytes(x);
      case "date":
        return serializeDate(x);
      default:
        if (x === void 0 || typeof x.getBytes !== "function") {
          throw new Error(`Required object ${argName} of ${requestName} is undefined`);
        }
        return x.getBytes();
    }
  }
  async function getInputFromResolve(utils, client2, peer, peerType) {
    switch (peerType) {
      case "InputPeer":
        return utils.getInputPeer(await client2.getInputEntity(peer));
      case "InputChannel":
        return utils.getInputChannel(await client2.getInputEntity(peer));
      case "InputUser":
        return utils.getInputUser(await client2.getInputEntity(peer));
      case "InputDialogPeer":
        return await client2._getInputDialog(peer);
      case "InputNotifyPeer":
        return await client2._getInputNotify(peer);
      case "InputMedia":
        return utils.getInputMedia(peer);
      case "InputPhoto":
        return utils.getInputPhoto(peer);
      case "InputMessage":
        return utils.getInputMessage(peer);
      case "InputDocument":
        return utils.getInputDocument(peer);
      case "InputChatPhoto":
        return utils.getInputChatPhoto(peer);
      case "chatId,int":
        return await client2.getPeerId(peer, false);
      default:
        throw new Error("unsupported peer type : " + peerType);
    }
  }
  function getArgFromReader(reader, arg) {
    if (arg.isVector) {
      if (arg.useVectorId) {
        reader.readInt();
      }
      const temp = [];
      const len = reader.readInt();
      arg.isVector = false;
      for (let i = 0; i < len; i++) {
        temp.push(getArgFromReader(reader, arg));
      }
      arg.isVector = true;
      return temp;
    } else if (arg.flagIndicator) {
      return reader.readInt();
    } else {
      switch (arg.type) {
        case "int":
          return reader.readInt();
        case "long":
          return reader.readLong();
        case "int128":
          return reader.readLargeInt(128);
        case "int256":
          return reader.readLargeInt(256);
        case "double":
          return reader.readDouble();
        case "string":
          return reader.tgReadString();
        case "Bool":
          return reader.tgReadBool();
        case "true":
          return true;
        case "bytes":
          return reader.tgReadBytes();
        case "date":
          return reader.tgReadDate();
        default:
          if (!arg.skipConstructorId) {
            return reader.tgReadObject();
          } else {
            return api.constructors[arg.type].fromReader(reader);
          }
      }
    }
  }
  function compareType(value, type) {
    let correct = true;
    switch (type) {
      case "number":
        correct = typeof value === "number" || value === void 0;
        break;
      case "string":
      case "boolean":
        correct = typeof value === type;
        break;
      case "bigInt":
        correct = bigInt.isInstance(value) || typeof value === "bigint" || typeof value === "number" || typeof value === "string" || value === void 0;
        break;
      case "true":
        break;
      case "buffer":
        correct = Buffer.isBuffer(value);
        break;
      case "date":
        correct = value && Object.prototype.toString.call(value) === "[object Date]" && !isNaN(value) || typeof value === "number";
        break;
      default:
        console.error(new Error("Unknown type." + type));
    }
    return correct;
  }
  function createClasses(classesType, params) {
    const classes = {};
    for (const classParams of params) {
      const { name, constructorId, subclassOfId, argsConfig, namespace, isFunction, result } = classParams;
      const fullName = [namespace, name].join(".").replace(/^\./, "");
      class VirtualClass {
        constructor(args) {
          this.CONSTRUCTOR_ID = constructorId;
          this.SUBCLASS_OF_ID = subclassOfId;
          this.className = fullName;
          this.classType = isFunction ? "request" : "constructor";
          args = args || {};
          this.originalArgs = args;
          this.init(args);
          for (const argName in argsConfig) {
            if (argName === "randomId" && !args[argName]) {
              if (argsConfig[argName].isVector) {
                const rands = [];
                for (let i = 0; i < args["id"].length; i++) {
                  rands.push(generateRandomBigInt());
                }
                this[argName] = rands;
              } else {
                this[argName] = generateRandomBigInt();
              }
            } else {
              this[argName] = args[argName];
            }
          }
        }
        init(args) {
        }
        static fromReader(reader) {
          const args = {};
          for (const argName in argsConfig) {
            if (argsConfig.hasOwnProperty(argName)) {
              const arg = argsConfig[argName];
              if (arg.isFlag) {
                if (arg.type === "true") {
                  args[argName] = Boolean(args[arg.flagName] & 1 << arg.flagIndex);
                  continue;
                }
                if (args[arg.flagName] & 1 << arg.flagIndex) {
                  args[argName] = getArgFromReader(reader, arg);
                } else {
                  args[argName] = null;
                }
              } else {
                if (arg.flagIndicator) {
                  arg.name = argName;
                }
                args[argName] = getArgFromReader(reader, arg);
              }
            }
          }
          return new this(args);
        }
        validate() {
          for (const arg in argsConfig) {
            if (argsConfig.hasOwnProperty(arg)) {
              if (argsConfig[arg].flagIndicator || argsConfig[arg].isFlag) {
                continue;
              }
              const currentValue = this[arg];
              this.assertType(arg, argsConfig[arg], currentValue);
            }
          }
        }
        assertType(objectName, object, value) {
          let expected;
          if (object["isVector"]) {
            if (!isArrayLike(value)) {
              console.error(new CastError(objectName, "array", value));
            }
            if (value == void 0) {
              value = [];
            }
            for (const o of value) {
              this.assertType(objectName, Object.assign(Object.assign({}, object), { isVector: false }), o);
            }
          } else {
            switch (object["type"]) {
              case "int":
                expected = "number";
                break;
              case "long":
              case "int128":
              case "int256":
                expected = "bigInt";
                break;
              case "double":
                expected = "number";
                break;
              case "string":
                expected = "string";
                break;
              case "Bool":
                expected = "boolean";
                break;
              case "true":
                expected = "true";
                break;
              case "bytes":
                expected = "buffer";
                break;
              case "date":
                expected = "date";
                break;
              default:
                expected = "object";
            }
            if (expected === "object") ;
            else {
              const isCorrectType = compareType(value, expected);
              if (isCorrectType !== true) {
                console.error(new CastError(objectName, expected, value));
              }
            }
          }
        }
        getBytes() {
          try {
            this.validate();
          } catch (e) {
          }
          const idForBytes = this.CONSTRUCTOR_ID;
          const c = Buffer.alloc(4);
          c.writeUInt32LE(idForBytes, 0);
          const buffers = [c];
          for (const arg in argsConfig) {
            if (argsConfig.hasOwnProperty(arg)) {
              if (argsConfig[arg].isFlag) {
                if (this[arg] === false && argsConfig[arg].type !== "Bool" || this[arg] === null || this[arg] === void 0 || argsConfig[arg].type === "true") {
                  continue;
                }
              }
              if (argsConfig[arg].isVector) {
                if (argsConfig[arg].useVectorId) {
                  buffers.push(Buffer.from("15c4b51c", "hex"));
                }
                const l = Buffer.alloc(4);
                l.writeInt32LE(this[arg].length, 0);
                buffers.push(l, Buffer.concat(this[arg].map((x) => argToBytes(x, argsConfig[arg].type, fullName))));
              } else if (argsConfig[arg].flagIndicator) {
                if (!Object.values(argsConfig).some((f) => f.isFlag)) {
                  buffers.push(Buffer.alloc(4));
                } else {
                  let flagCalculate = 0;
                  for (const f2 in argsConfig) {
                    if (argsConfig[f2].isFlag && arg === argsConfig[f2].flagName) {
                      if (this[f2] === false && argsConfig[f2].type !== "Bool" || this[f2] === void 0 || this[f2] === null) {
                        flagCalculate |= 0;
                      } else {
                        flagCalculate |= 1 << argsConfig[f2].flagIndex;
                      }
                    }
                  }
                  const f = Buffer.alloc(4);
                  f.writeUInt32LE(flagCalculate, 0);
                  buffers.push(f);
                }
              } else {
                buffers.push(argToBytes(this[arg], argsConfig[arg].type, arg, fullName));
                if (this[arg] && typeof this[arg].getBytes === "function") {
                  let boxed = argsConfig[arg].type.charAt(argsConfig[arg].type.indexOf(".") + 1);
                  boxed = boxed === boxed.toUpperCase();
                  if (!boxed) {
                    buffers.shift();
                  }
                }
              }
            }
          }
          return Buffer.concat(buffers);
        }
        readResult(reader) {
          if (!isFunction) {
            throw new Error("`readResult()` called for non-request instance");
          }
          const m = result.match(/Vector<(int|long)>/);
          if (m) {
            reader.readInt();
            const temp = [];
            const len = reader.readInt();
            if (m[1] === "int") {
              for (let i = 0; i < len; i++) {
                temp.push(reader.readInt());
              }
            } else {
              for (let i = 0; i < len; i++) {
                temp.push(reader.readLong());
              }
            }
            return temp;
          } else {
            return reader.tgReadObject();
          }
        }
        async resolve(client2, utils) {
          if (!isFunction) {
            throw new Error("`resolve()` called for non-request instance");
          }
          for (const arg in argsConfig) {
            if (argsConfig.hasOwnProperty(arg)) {
              if (!AUTO_CASTS.has(argsConfig[arg].type)) {
                if (!NAMED_AUTO_CASTS.has(`${argsConfig[arg].name},${argsConfig[arg].type}`)) {
                  continue;
                }
              }
              if (argsConfig[arg].isFlag) {
                if (!this[arg]) {
                  continue;
                }
              }
              if (argsConfig[arg].isVector) {
                const temp = [];
                for (const x of this[arg]) {
                  temp.push(await getInputFromResolve(utils, client2, x, argsConfig[arg].type));
                }
                this[arg] = temp;
              } else {
                this[arg] = await getInputFromResolve(utils, client2, this[arg], argsConfig[arg].type);
              }
            }
          }
        }
        [inspect2.custom]() {
          return betterConsoleLog(this);
        }
        toJSON() {
          return Object.assign(Object.assign({}, this.originalArgs), { className: fullName });
        }
      }
      VirtualClass.CONSTRUCTOR_ID = constructorId;
      VirtualClass.SUBCLASS_OF_ID = subclassOfId;
      VirtualClass.className = fullName;
      VirtualClass.classType = isFunction ? "request" : "constructor";
      if (namespace) {
        if (!classes[namespace]) {
          classes[namespace] = {};
        }
        classes[namespace][name] = VirtualClass;
      } else {
        classes[name] = VirtualClass;
      }
    }
    return classes;
  }
  const api = buildApiFromTlSchema();
  api_1 = { Api: api };
  return api_1;
}
var patched = {};
var message = {};
var senderGetter = {};
var chatGetter = {};
var hasRequiredChatGetter;
function requireChatGetter() {
  if (hasRequiredChatGetter) return chatGetter;
  hasRequiredChatGetter = 1;
  var __asyncValues = chatGetter && chatGetter.__asyncValues || function(o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i);
    function verb(n) {
      i[n] = o[n] && function(v) {
        return new Promise(function(resolve, reject) {
          v = o[n](v), settle(resolve, reject, v.done, v.value);
        });
      };
    }
    function settle(resolve, reject, d, v) {
      Promise.resolve(v).then(function(v2) {
        resolve({ value: v2, done: d });
      }, reject);
    }
  };
  Object.defineProperty(chatGetter, "__esModule", { value: true });
  chatGetter.ChatGetter = void 0;
  const __1 = requireTelegram();
  const api_12 = requireApi();
  const Helpers_1 = requireHelpers();
  const inspect_1 = requireInspect();
  class ChatGetter {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    static initChatClass(c, { chatPeer, inputChat, chat, broadcast }) {
      c._chatPeer = chatPeer;
      c._inputChat = inputChat;
      c._chat = chat;
      c._broadcast = broadcast;
      c._client = void 0;
    }
    get chat() {
      return this._chat;
    }
    async getChat() {
      var _a;
      if (!this._chat || "min" in this._chat && await this.getInputChat()) {
        try {
          if (this._inputChat) {
            this._chat = await ((_a = this._client) === null || _a === void 0 ? void 0 : _a.getEntity(this._inputChat));
          }
        } catch (e) {
          await this._refetchChat();
        }
      }
      return this._chat;
    }
    get inputChat() {
      if (!this._inputChat && this._chatPeer && this._client) {
        try {
          this._inputChat = this._client._entityCache.get(__1.utils.getPeerId(this._chatPeer));
        } catch (e) {
        }
      }
      return this._inputChat;
    }
    async getInputChat() {
      var _a, e_1, _b, _c;
      if (!this.inputChat && this.chatId && this._client) {
        try {
          const target = this.chatId;
          try {
            for (var _d = true, _e = __asyncValues(this._client.iterDialogs({
              limit: 100
            })), _f; _f = await _e.next(), _a = _f.done, !_a; _d = true) {
              _c = _f.value;
              _d = false;
              const dialog2 = _c;
              if (dialog2.id.eq(target)) {
                this._chat = dialog2.entity;
                this._inputChat = dialog2.inputEntity;
                break;
              }
            }
          } catch (e_1_1) {
            e_1 = { error: e_1_1 };
          } finally {
            try {
              if (!_d && !_a && (_b = _e.return)) await _b.call(_e);
            } finally {
              if (e_1) throw e_1.error;
            }
          }
        } catch (e) {
        }
        return this._inputChat;
      }
      return this._inputChat;
    }
    get chatId() {
      return this._chatPeer ? (0, Helpers_1.returnBigInt)(__1.utils.getPeerId(this._chatPeer)) : void 0;
    }
    get isPrivate() {
      return this._chatPeer ? this._chatPeer instanceof api_12.Api.PeerUser : void 0;
    }
    get isGroup() {
      if (!this._broadcast && this.chat && "broadcast" in this.chat) {
        this._broadcast = Boolean(this.chat.broadcast);
      }
      if (this._chatPeer instanceof api_12.Api.PeerChannel) {
        if (this._broadcast === void 0) {
          return void 0;
        } else {
          return !this._broadcast;
        }
      }
      return this._chatPeer instanceof api_12.Api.PeerChat;
    }
    get isChannel() {
      return this._chatPeer instanceof api_12.Api.PeerChannel;
    }
    async _refetchChat() {
    }
  }
  chatGetter.ChatGetter = ChatGetter;
  return chatGetter;
}
var hasRequiredSenderGetter;
function requireSenderGetter() {
  if (hasRequiredSenderGetter) return senderGetter;
  hasRequiredSenderGetter = 1;
  Object.defineProperty(senderGetter, "__esModule", { value: true });
  senderGetter.SenderGetter = void 0;
  const api_12 = requireApi();
  const Helpers_1 = requireHelpers();
  const chatGetter_1 = requireChatGetter();
  const inspect_1 = requireInspect();
  class SenderGetter extends chatGetter_1.ChatGetter {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    static initSenderClass(c, { senderId, sender, inputSender }) {
      c._senderId = senderId;
      c._sender = sender;
      c._inputSender = inputSender;
      c._client = void 0;
    }
    get sender() {
      return this._sender;
    }
    async getSender() {
      if (this._client && (!this._sender || this._sender instanceof api_12.Api.Channel && this._sender.min) && await this.getInputSender()) {
        try {
          this._sender = await this._client.getEntity(this._inputSender);
        } catch (e) {
          await this._refetchSender();
        }
      }
      return this._sender;
    }
    get inputSender() {
      if (!this._inputSender && this._senderId && this._client) {
        try {
          this._inputSender = this._client._entityCache.get(this._senderId);
        } catch (e) {
        }
      }
      return this._inputSender;
    }
    async getInputSender() {
      if (!this.inputSender && this._senderId && this._client) {
        await this._refetchSender();
      }
      return this._inputSender;
    }
    get senderId() {
      return this._senderId;
    }
    async _refetchSender() {
    }
  }
  senderGetter.SenderGetter = SenderGetter;
  return senderGetter;
}
var Utils = {};
var html = {};
var hasRequiredHtml;
function requireHtml() {
  if (hasRequiredHtml) return html;
  hasRequiredHtml = 1;
  Object.defineProperty(html, "__esModule", { value: true });
  html.HTMLParser = void 0;
  const htmlparser2_1 = /* @__PURE__ */ requireLib();
  const tl_1 = requireTl();
  const index_1 = requireTelegram();
  class HTMLToTelegramParser {
    constructor() {
      this.text = "";
      this.entities = [];
      this._buildingEntities = /* @__PURE__ */ new Map();
      this._openTags = [];
      this._openTagsMeta = [];
    }
    onopentag(name, attributes) {
      this._openTags.unshift(name);
      this._openTagsMeta.unshift(void 0);
      let EntityType;
      const args = {};
      if (name == "strong" || name == "b") {
        EntityType = tl_1.Api.MessageEntityBold;
      } else if (name == "spoiler") {
        EntityType = tl_1.Api.MessageEntitySpoiler;
      } else if (name == "em" || name == "i") {
        EntityType = tl_1.Api.MessageEntityItalic;
      } else if (name == "u") {
        EntityType = tl_1.Api.MessageEntityUnderline;
      } else if (name == "del" || name == "s") {
        EntityType = tl_1.Api.MessageEntityStrike;
      } else if (name == "blockquote") {
        EntityType = tl_1.Api.MessageEntityBlockquote;
        if (attributes.expandable !== void 0) {
          args.collapsed = true;
        }
      } else if (name == "code") {
        const pre = this._buildingEntities.get("pre");
        if (pre && pre instanceof tl_1.Api.MessageEntityPre) {
          try {
            pre.language = attributes.class.slice("language-".length, attributes.class.length);
          } catch (e) {
          }
        } else {
          EntityType = tl_1.Api.MessageEntityCode;
        }
      } else if (name == "pre") {
        EntityType = tl_1.Api.MessageEntityPre;
        args["language"] = "";
      } else if (name == "a") {
        let url = attributes.href;
        if (!url) {
          return;
        }
        if (url.startsWith("mailto:")) {
          url = url.slice("mailto:".length, url.length);
          EntityType = tl_1.Api.MessageEntityEmail;
        } else {
          EntityType = tl_1.Api.MessageEntityTextUrl;
          args["url"] = url;
          url = void 0;
        }
        this._openTagsMeta.shift();
        this._openTagsMeta.unshift(url);
      } else if (name == "tg-emoji") {
        EntityType = tl_1.Api.MessageEntityCustomEmoji;
        args["documentId"] = attributes["emoji-id"];
      }
      if (EntityType && !this._buildingEntities.has(name)) {
        this._buildingEntities.set(name, new EntityType(Object.assign({ offset: this.text.length, length: 0 }, args)));
      }
    }
    ontext(text) {
      const previousTag = this._openTags.length > 0 ? this._openTags[0] : "";
      if (previousTag == "a") {
        const url = this._openTagsMeta[0];
        if (url) {
          text = url;
        }
      }
      for (let [tag, entity] of this._buildingEntities) {
        entity.length += text.length;
      }
      this.text += text;
    }
    onclosetag(tagname) {
      this._openTagsMeta.shift();
      this._openTags.shift();
      const entity = this._buildingEntities.get(tagname);
      if (entity) {
        this._buildingEntities.delete(tagname);
        this.entities.push(entity);
      }
    }
    onattribute(name, value, quote) {
    }
    oncdataend() {
    }
    oncdatastart() {
    }
    oncomment(data) {
    }
    oncommentend() {
    }
    onend() {
    }
    onerror(error) {
    }
    onopentagname(name) {
    }
    onparserinit(parser) {
    }
    onprocessinginstruction(name, data) {
    }
    onreset() {
    }
  }
  class HTMLParser {
    static parse(html2) {
      if (!html2) {
        return [html2, []];
      }
      const handler = new HTMLToTelegramParser();
      const parser = new htmlparser2_1.Parser(handler);
      parser.write(html2);
      parser.end();
      const text = index_1.helpers.stripText(handler.text, handler.entities);
      return [text, handler.entities];
    }
    static unparse(text, entities, _offset = 0, _length) {
      if (!text || !entities || !entities.length) {
        return text;
      }
      if (_length == void 0) {
        _length = text.length;
      }
      const html2 = [];
      let lastOffset = 0;
      for (let i = 0; i < entities.length; i++) {
        const entity = entities[i];
        if (entity.offset >= _offset + _length) {
          break;
        }
        let relativeOffset = entity.offset - _offset;
        if (relativeOffset > lastOffset) {
          html2.push(text.slice(lastOffset, relativeOffset));
        } else if (relativeOffset < lastOffset) {
          continue;
        }
        let skipEntity = false;
        let length = entity.length;
        let entityText = this.unparse(text.slice(relativeOffset, relativeOffset + length), entities.slice(i + 1, entities.length), entity.offset, length);
        if (entity instanceof tl_1.Api.MessageEntityBold) {
          html2.push(`<strong>${entityText}</strong>`);
        } else if (entity instanceof tl_1.Api.MessageEntitySpoiler) {
          html2.push(`<spoiler>${entityText}</spoiler>`);
        } else if (entity instanceof tl_1.Api.MessageEntityItalic) {
          html2.push(`<em>${entityText}</em>`);
        } else if (entity instanceof tl_1.Api.MessageEntityCode) {
          html2.push(`<code>${entityText}</code>`);
        } else if (entity instanceof tl_1.Api.MessageEntityUnderline) {
          html2.push(`<u>${entityText}</u>`);
        } else if (entity instanceof tl_1.Api.MessageEntityStrike) {
          html2.push(`<del>${entityText}</del>`);
        } else if (entity instanceof tl_1.Api.MessageEntityBlockquote) {
          html2.push(`<blockquote>${entityText}</blockquote>`);
        } else if (entity instanceof tl_1.Api.MessageEntityPre) {
          if (entity.language) {
            html2.push(`<pre><code class="language-${entity.language}">${entityText}</code></pre>`);
          } else {
            html2.push(`<pre>${entityText}</pre>`);
          }
        } else if (entity instanceof tl_1.Api.MessageEntityEmail) {
          html2.push(`<a href="mailto:${entityText}">${entityText}</a>`);
        } else if (entity instanceof tl_1.Api.MessageEntityUrl) {
          html2.push(`<a href="${entityText}">${entityText}</a>`);
        } else if (entity instanceof tl_1.Api.MessageEntityTextUrl) {
          html2.push(`<a href="${entity.url}">${entityText}</a>`);
        } else if (entity instanceof tl_1.Api.MessageEntityMentionName) {
          html2.push(`<a href="tg://user?id=${entity.userId}">${entityText}</a>`);
        } else if (entity instanceof tl_1.Api.MessageEntityCustomEmoji) {
          html2.push(`<tg-emoji emoji-id="${entity.documentId}">${entityText}</tg-emoji>`);
        } else {
          skipEntity = true;
        }
        lastOffset = relativeOffset + (skipEntity ? 0 : length);
      }
      html2.push(text.slice(lastOffset, text.length));
      return html2.join("");
    }
  }
  html.HTMLParser = HTMLParser;
  return html;
}
var markdown = {};
var messageParse = {};
var hasRequiredMessageParse;
function requireMessageParse() {
  if (hasRequiredMessageParse) return messageParse;
  hasRequiredMessageParse = 1;
  var __importDefault = messageParse && messageParse.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(messageParse, "__esModule", { value: true });
  messageParse.DEFAULT_DELIMITERS = void 0;
  messageParse._replaceWithMention = _replaceWithMention;
  messageParse._parseMessageText = _parseMessageText;
  messageParse._getResponseMessage = _getResponseMessage;
  const Utils_1 = requireUtils();
  const api_12 = requireApi();
  const index_1 = requireTelegram();
  const Helpers_1 = requireHelpers();
  const big_integer_1 = __importDefault(requireBigInteger());
  messageParse.DEFAULT_DELIMITERS = {
    "**": api_12.Api.MessageEntityBold,
    __: api_12.Api.MessageEntityItalic,
    "~~": api_12.Api.MessageEntityStrike,
    "`": api_12.Api.MessageEntityCode,
    "```": api_12.Api.MessageEntityPre
  };
  async function _replaceWithMention(client2, entities, i, user) {
    try {
      entities[i] = new api_12.Api.InputMessageEntityMentionName({
        offset: entities[i].offset,
        length: entities[i].length,
        userId: await client2.getInputEntity(user)
      });
      return true;
    } catch (e) {
      return false;
    }
  }
  async function _parseMessageText(client2, message2, parseMode) {
    if (parseMode == false) {
      return [message2, []];
    }
    if (parseMode == void 0) {
      if (client2.parseMode == void 0) {
        return [message2, []];
      }
      parseMode = client2.parseMode;
    } else if (typeof parseMode === "string") {
      parseMode = (0, Utils_1.sanitizeParseMode)(parseMode);
    }
    const [rawMessage, msgEntities] = parseMode.parse(message2);
    for (let i = msgEntities.length - 1; i >= 0; i--) {
      const e = msgEntities[i];
      if (e instanceof api_12.Api.MessageEntityTextUrl) {
        const m = /^@|\+|tg:\/\/user\?id=(\d+)/.exec(e.url);
        if (m) {
          const userIdOrUsername = m[1] ? Number(m[1]) : e.url;
          const isMention = await _replaceWithMention(client2, msgEntities, i, userIdOrUsername);
          if (!isMention) {
            msgEntities.splice(i, 1);
          }
        }
      }
    }
    return [rawMessage, msgEntities];
  }
  function _getResponseMessage(client2, request, result, inputChat) {
    let updates2 = [];
    let entities = /* @__PURE__ */ new Map();
    if (result instanceof api_12.Api.UpdateShort) {
      updates2 = [result.update];
    } else if (result instanceof api_12.Api.Updates || result instanceof api_12.Api.UpdatesCombined) {
      updates2 = result.updates;
      for (const x of [...result.users, ...result.chats]) {
        entities.set(index_1.utils.getPeerId(x), x);
      }
    } else {
      return;
    }
    const randomToId = /* @__PURE__ */ new Map();
    const idToMessage = /* @__PURE__ */ new Map();
    let schedMessage;
    for (const update of updates2) {
      if (update instanceof api_12.Api.UpdateMessageID) {
        randomToId.set(update.randomId.toString(), update.id);
      } else if (update instanceof api_12.Api.UpdateNewChannelMessage || update instanceof api_12.Api.UpdateNewMessage) {
        update.message._finishInit(client2, entities, inputChat);
        if ("randomId" in request || (0, Helpers_1.isArrayLike)(request)) {
          idToMessage.set(update.message.id, update.message);
        } else {
          return update.message;
        }
      } else if (update instanceof api_12.Api.UpdateEditMessage && "peer" in request && (0, Helpers_1._entityType)(request.peer) != Helpers_1._EntityType.CHANNEL) {
        update.message._finishInit(client2, entities, inputChat);
        if ("randomId" in request) {
          idToMessage.set(update.message.id, update.message);
        } else if ("id" in request && request.id === update.message.id) {
          return update.message;
        }
      } else if (update instanceof api_12.Api.UpdateEditChannelMessage && "peer" in request && (0, Utils_1.getPeerId)(request.peer) == (0, Utils_1.getPeerId)(update.message.peerId)) {
        if (request.id == update.message.id) {
          update.message._finishInit(client2, entities, inputChat);
          return update.message;
        }
      } else if (update instanceof api_12.Api.UpdateNewScheduledMessage) {
        update.message._finishInit(client2, entities, inputChat);
        schedMessage = update.message;
        idToMessage.set(update.message.id, update.message);
      } else if (update instanceof api_12.Api.UpdateMessagePoll) {
        if (request.media.poll.id == update.pollId) {
          const m = new api_12.Api.Message({
            id: request.id,
            peerId: index_1.utils.getPeerId(request.peer),
            media: new api_12.Api.MessageMediaPoll({
              poll: update.poll,
              results: update.results
            }),
            message: "",
            date: 0
          });
          m._finishInit(client2, entities, inputChat);
          return m;
        }
      }
    }
    if (request == void 0) {
      return idToMessage;
    }
    let randomId;
    if ((0, Helpers_1.isArrayLike)(request) || typeof request == "number" || big_integer_1.default.isInstance(request)) {
      randomId = request;
    } else {
      randomId = request.randomId;
    }
    if (!randomId) {
      if (schedMessage) {
        return schedMessage;
      }
      client2._log.warn(`No randomId in ${request} to map to. returning undefined for ${result} (Message was empty)`);
      return void 0;
    }
    if (!(0, Helpers_1.isArrayLike)(randomId)) {
      let msg = idToMessage.get(randomToId.get(randomId.toString()));
      if (!msg) {
        client2._log.warn(`Request ${request.className} had missing message mapping ${result.className} (Message was empty)`);
      }
      return msg;
    }
    let warned = false;
    for (const rnd of randomId) {
      const tmp = randomToId.get(rnd.toString());
      if (!tmp) {
        warned = true;
        break;
      }
      const tmp2 = idToMessage.get(tmp);
      if (!tmp2) {
        warned = true;
        break;
      }
    }
    if (warned) {
      client2._log.warn(`Request ${request.className} had missing message mapping ${result.className} (Message was empty)`);
    }
    const finalToReturn = [];
    for (const rnd of randomId) {
      finalToReturn.push(idToMessage.get(randomToId.get(rnd.toString())));
    }
    return finalToReturn;
  }
  return messageParse;
}
var hasRequiredMarkdown;
function requireMarkdown() {
  if (hasRequiredMarkdown) return markdown;
  hasRequiredMarkdown = 1;
  Object.defineProperty(markdown, "__esModule", { value: true });
  markdown.MarkdownParser = void 0;
  const messageParse_1 = requireMessageParse();
  class MarkdownParser {
    // TODO maybe there is a better way :shrug:
    static parse(message2) {
      let i = 0;
      const keys = {};
      for (const k in messageParse_1.DEFAULT_DELIMITERS) {
        keys[k] = false;
      }
      const entities = [];
      const tempEntities = {};
      while (i < message2.length) {
        let foundIndex = -1;
        let foundDelim = void 0;
        for (const key of Object.keys(messageParse_1.DEFAULT_DELIMITERS)) {
          const index = message2.indexOf(key, i);
          if (index > -1 && (foundIndex === -1 || index < foundIndex)) {
            foundIndex = index;
            foundDelim = key;
          }
        }
        if (foundIndex === -1 || foundDelim == void 0) {
          break;
        }
        if (!keys[foundDelim]) {
          tempEntities[foundDelim] = new messageParse_1.DEFAULT_DELIMITERS[foundDelim]({
            offset: foundIndex,
            length: -1,
            language: ""
          });
          keys[foundDelim] = true;
        } else {
          keys[foundDelim] = false;
          tempEntities[foundDelim].length = foundIndex - tempEntities[foundDelim].offset;
          entities.push(tempEntities[foundDelim]);
        }
        message2 = message2.toString().replace(foundDelim, "");
        i = foundIndex;
      }
      return [message2, entities];
    }
    static unparse(text, entities) {
      const delimiters = messageParse_1.DEFAULT_DELIMITERS;
      if (!text || !entities) {
        return text;
      }
      let insertAt = [];
      const tempDelimiters = /* @__PURE__ */ new Map();
      Object.keys(delimiters).forEach((key) => {
        tempDelimiters.set(delimiters[key].className, key);
      });
      for (const entity of entities) {
        const s = entity.offset;
        const e = entity.offset + entity.length;
        const delimiter = tempDelimiters.get(entity.className);
        if (delimiter) {
          insertAt.push([s, delimiter]);
          insertAt.push([e, delimiter]);
        }
      }
      insertAt = insertAt.sort((a, b) => {
        return a[0] - b[0];
      });
      while (insertAt.length) {
        const [at, what] = insertAt.pop();
        text = text.slice(0, at) + what + text.slice(at);
      }
      return text;
    }
  }
  markdown.MarkdownParser = MarkdownParser;
  return markdown;
}
var markdownv2 = {};
var hasRequiredMarkdownv2;
function requireMarkdownv2() {
  if (hasRequiredMarkdownv2) return markdownv2;
  hasRequiredMarkdownv2 = 1;
  Object.defineProperty(markdownv2, "__esModule", { value: true });
  markdownv2.MarkdownV2Parser = void 0;
  const html_1 = requireHtml();
  class MarkdownV2Parser {
    static parse(message2) {
      message2 = message2.replace(/\*(.*?)\*/g, "<b>$1</b>");
      message2 = message2.replace(/__(.*?)__/g, "<u>$1</u>");
      message2 = message2.replace(/~(.*?)~/g, "<s>$1</s>");
      message2 = message2.replace(/-(.*?)-/g, "<i>$1</i>");
      message2 = message2.replace(/```([\s\S]*?)```/g, "<pre>$1</pre>");
      message2 = message2.replace(/`(.*?)`/g, "<code>$1</code>");
      message2 = message2.replace(/\|\|(.*?)\|\|/g, "<spoiler>$1</spoiler>");
      message2 = message2.replace(new RegExp("(?<!\\!)\\[([^\\]]+)\\]\\(([^)]+)\\)", "g"), '<a href="$2">$1</a>');
      message2 = message2.replace(/!\[([^\]]+)\]\(tg:\/\/emoji\?id=(\d+)\)/g, '<tg-emoji emoji-id="$2">$1</tg-emoji>');
      return html_1.HTMLParser.parse(message2);
    }
    static unparse(text, entities) {
      text = html_1.HTMLParser.unparse(text, entities);
      text = text.replace(/<b>(.*?)<\/b>/g, "*$1*");
      text = text.replace(/<u>(.*?)<\/u>/g, "__$1__");
      text = text.replace(/<code>(.*?)<\/code>/g, "`$1`");
      text = text.replace(/<pre>(.*?)<\/pre>/g, "```$1```");
      text = text.replace(/<s>(.*?)<\/s>/g, "~$1~");
      text = text.replace(/<i>(.*?)<\/i>/g, "-$1-");
      text = text.replace(/<spoiler>(.*?)<\/spoiler>/g, "||$1||");
      text = text.replace(/<a href="([^"]+)">([^<]+)<\/a>/g, "[$2]($1)");
      text = text.replace(/<tg-emoji emoji-id="(\d+)">([^<]+)<\/tg-emoji>/g, "![$2](tg://emoji?id=$1)");
      return text;
    }
  }
  markdownv2.MarkdownV2Parser = MarkdownV2Parser;
  return markdownv2;
}
var hasRequiredUtils;
function requireUtils() {
  if (hasRequiredUtils) return Utils;
  hasRequiredUtils = 1;
  var __importDefault = Utils && Utils.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(Utils, "__esModule", { value: true });
  Utils.getFileInfo = getFileInfo;
  Utils.chunks = chunks;
  Utils.getInputPeer = getInputPeer;
  Utils._photoSizeByteCount = _photoSizeByteCount;
  Utils._getEntityPair = _getEntityPair;
  Utils.getInnerText = getInnerText;
  Utils.getInputChannel = getInputChannel;
  Utils.getInputUser = getInputUser;
  Utils.getInputMessage = getInputMessage;
  Utils.getInputChatPhoto = getInputChatPhoto;
  Utils.strippedPhotoToJpg = strippedPhotoToJpg;
  Utils.getInputPhoto = getInputPhoto;
  Utils.getInputDocument = getInputDocument;
  Utils.isAudio = isAudio;
  Utils.isImage = isImage;
  Utils.getExtension = getExtension;
  Utils.getAttributes = getAttributes;
  Utils.getInputGeo = getInputGeo;
  Utils.getInputMedia = getInputMedia;
  Utils.getAppropriatedPartSize = getAppropriatedPartSize;
  Utils.getPeer = getPeer;
  Utils.sanitizeParseMode = sanitizeParseMode;
  Utils.getPeerId = getPeerId;
  Utils.resolveId = resolveId;
  Utils.getMessageId = getMessageId;
  Utils.parsePhone = parsePhone;
  Utils.parseID = parseID;
  Utils.resolveInviteLink = resolveInviteLink;
  Utils.parseUsername = parseUsername;
  Utils.rtrim = rtrim;
  Utils.getDisplayName = getDisplayName;
  const big_integer_1 = __importDefault(requireBigInteger());
  const mime_1 = __importDefault(requireMime());
  const html_1 = requireHtml();
  const markdown_1 = requireMarkdown();
  const markdownv2_1 = requireMarkdownv2();
  const Helpers_1 = requireHelpers();
  const tl_1 = requireTl();
  function getFileInfo(fileLocation) {
    if (!fileLocation || !fileLocation.SUBCLASS_OF_ID) {
      _raiseCastFail(fileLocation, "InputFileLocation");
    }
    if (fileLocation.SUBCLASS_OF_ID == 354669666) {
      return {
        dcId: void 0,
        location: fileLocation,
        size: void 0
      };
    }
    let location;
    if (fileLocation instanceof tl_1.Api.Message) {
      location = fileLocation.media;
    }
    if (fileLocation instanceof tl_1.Api.MessageMediaDocument) {
      location = fileLocation.document;
    } else if (fileLocation instanceof tl_1.Api.MessageMediaPhoto) {
      location = fileLocation.photo;
    }
    if (location instanceof tl_1.Api.Document) {
      return {
        dcId: location.dcId,
        location: new tl_1.Api.InputDocumentFileLocation({
          id: location.id,
          accessHash: location.accessHash,
          fileReference: location.fileReference,
          thumbSize: ""
        }),
        size: location.size
      };
    } else if (location instanceof tl_1.Api.Photo) {
      return {
        dcId: location.dcId,
        location: new tl_1.Api.InputPhotoFileLocation({
          id: location.id,
          accessHash: location.accessHash,
          fileReference: location.fileReference,
          thumbSize: location.sizes[location.sizes.length - 1].type
        }),
        size: (0, big_integer_1.default)(_photoSizeByteCount(location.sizes[location.sizes.length - 1]) || 0)
      };
    }
    _raiseCastFail(fileLocation, "InputFileLocation");
  }
  function* chunks(arr, size = 100) {
    for (let i = 0; i < arr.length; i += size) {
      yield arr.slice(i, i + size);
    }
  }
  const USERNAME_RE = new RegExp("@|(?:https?:\\/\\/)?(?:www\\.)?(?:telegram\\.(?:me|dog)|t\\.me)\\/(@|joinchat\\/)?", "i");
  const JPEG_HEADER = Buffer.from("ffd8ffe000104a46494600010100000100010000ffdb004300281c1e231e19282321232d2b28303c64413c37373c7b585d4964918099968f808c8aa0b4e6c3a0aadaad8a8cc8ffcbdaeef5ffffff9bc1fffffffaffe6fdfff8ffdb0043012b2d2d3c353c76414176f8a58ca5f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8f8ffc00011080000000003012200021101031101ffc4001f0000010501010101010100000000000000000102030405060708090a0bffc400b5100002010303020403050504040000017d01020300041105122131410613516107227114328191a1082342b1c11552d1f02433627282090a161718191a25262728292a3435363738393a434445464748494a535455565758595a636465666768696a737475767778797a838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae1e2e3e4e5e6e7e8e9eaf1f2f3f4f5f6f7f8f9faffc4001f0100030101010101010101010000000000000102030405060708090a0bffc400b51100020102040403040705040400010277000102031104052131061241510761711322328108144291a1b1c109233352f0156272d10a162434e125f11718191a262728292a35363738393a434445464748494a535455565758595a636465666768696a737475767778797a82838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae2e3e4e5e6e7e8e9eaf2f3f4f5f6f7f8f9faffda000c03010002110311003f00", "hex");
  const JPEG_FOOTER = Buffer.from("ffd9", "hex");
  const TG_JOIN_RE = new RegExp("tg:\\/\\/(join)\\?invite=", "i");
  const VALID_USERNAME_RE = new RegExp("^([a-z]((?!__)[\\w\\d]){3,30}[a-z\\d]|gif|vid|pic|bing|wiki|imdb|bold|vote|like|coub)$", "i");
  function _raiseCastFail(entity, target) {
    let toWrite = entity;
    if (typeof entity === "object" && "className" in entity) {
      toWrite = entity.className;
    }
    throw new Error(`Cannot cast ${toWrite} to any kind of ${target}`);
  }
  function getInputPeer(entity, allowSelf = true, checkHash = true) {
    if (entity.SUBCLASS_OF_ID === void 0) {
      if (allowSelf && "inputEntity" in entity) {
        return entity.inputEntity;
      } else if ("entity" in entity) {
        return getInputPeer(entity.entity);
      } else {
        _raiseCastFail(entity, "InputPeer");
      }
    }
    if (entity.SUBCLASS_OF_ID === 3374092470) {
      return entity;
    }
    if (entity instanceof tl_1.Api.User) {
      if (entity.self && allowSelf) {
        return new tl_1.Api.InputPeerSelf();
      } else if (entity.accessHash !== void 0 && !entity.min || !checkHash) {
        return new tl_1.Api.InputPeerUser({
          userId: entity.id,
          accessHash: entity.accessHash || (0, big_integer_1.default)(0)
        });
      } else {
        throw new Error("User without accessHash or min cannot be input");
      }
    }
    if (entity instanceof tl_1.Api.Chat || entity instanceof tl_1.Api.ChatEmpty || entity instanceof tl_1.Api.ChatForbidden) {
      return new tl_1.Api.InputPeerChat({ chatId: entity.id });
    }
    if (entity instanceof tl_1.Api.Channel) {
      if (entity.accessHash !== void 0 && !entity.min || !checkHash) {
        return new tl_1.Api.InputPeerChannel({
          channelId: entity.id,
          accessHash: entity.accessHash || (0, big_integer_1.default)(0)
        });
      } else {
        throw new TypeError("Channel without accessHash or min info cannot be input");
      }
    }
    if (entity instanceof tl_1.Api.ChannelForbidden) {
      return new tl_1.Api.InputPeerChannel({
        channelId: entity.id,
        accessHash: entity.accessHash
      });
    }
    if (entity instanceof tl_1.Api.InputUser) {
      return new tl_1.Api.InputPeerUser({
        userId: entity.userId,
        accessHash: entity.accessHash
      });
    }
    if (entity instanceof tl_1.Api.InputChannel) {
      return new tl_1.Api.InputPeerChannel({
        channelId: entity.channelId,
        accessHash: entity.accessHash
      });
    }
    if (entity instanceof tl_1.Api.UserEmpty) {
      return new tl_1.Api.InputPeerEmpty();
    }
    if (entity instanceof tl_1.Api.UserFull) {
      return getInputPeer(entity.id);
    }
    if (entity instanceof tl_1.Api.ChatFull) {
      return new tl_1.Api.InputPeerChat({ chatId: entity.id });
    }
    if (entity instanceof tl_1.Api.PeerChat) {
      return new tl_1.Api.InputPeerChat({
        chatId: entity.chatId
      });
    }
    _raiseCastFail(entity, "InputPeer");
  }
  function _photoSizeByteCount(size) {
    if (size instanceof tl_1.Api.PhotoSize) {
      return size.size;
    } else if (size instanceof tl_1.Api.PhotoStrippedSize) {
      if (size.bytes.length < 3 || size.bytes[0] != 1) {
        return size.bytes.length;
      }
      return size.bytes.length + 622;
    } else if (size instanceof tl_1.Api.PhotoCachedSize) {
      return size.bytes.length;
    } else if (size instanceof tl_1.Api.PhotoSizeEmpty) {
      return 0;
    } else if (size instanceof tl_1.Api.PhotoSizeProgressive) {
      return size.sizes[size.sizes.length - 1];
    } else {
      return void 0;
    }
  }
  function _getEntityPair(entityId, entities, cache, getInputPeerFunction = getInputPeer) {
    const entity = entities.get(entityId);
    let inputEntity;
    try {
      inputEntity = cache.get(entityId);
    } catch (e) {
      try {
        inputEntity = getInputPeerFunction(inputEntity);
      } catch (e2) {
      }
    }
    return [entity, inputEntity];
  }
  function getInnerText(text, entities) {
    const result = [];
    entities.forEach(function(value, key) {
      const start = value.offset;
      const end = value.offset + value.length;
      result.push(text.slice(start, end));
    });
    return result;
  }
  function getInputChannel(entity) {
    if (typeof entity === "string" || typeof entity == "number" || typeof entity == "bigint" || big_integer_1.default.isInstance(entity)) {
      _raiseCastFail(entity, "InputChannel");
    }
    if (entity.SUBCLASS_OF_ID === void 0) {
      _raiseCastFail(entity, "InputChannel");
    }
    if (entity.SUBCLASS_OF_ID === 1089602301) {
      return entity;
    }
    if (entity instanceof tl_1.Api.Channel || entity instanceof tl_1.Api.ChannelForbidden) {
      return new tl_1.Api.InputChannel({
        channelId: entity.id,
        accessHash: entity.accessHash || big_integer_1.default.zero
      });
    }
    if (entity instanceof tl_1.Api.InputPeerChannel) {
      return new tl_1.Api.InputChannel({
        channelId: entity.channelId,
        accessHash: entity.accessHash
      });
    }
    _raiseCastFail(entity, "InputChannel");
  }
  function getInputUser(entity) {
    if (typeof entity === "string" || typeof entity == "number" || typeof entity == "bigint" || big_integer_1.default.isInstance(entity)) {
      _raiseCastFail(entity, "InputUser");
    }
    if (entity.SUBCLASS_OF_ID === void 0) {
      _raiseCastFail(entity, "InputUser");
    }
    if (entity.SUBCLASS_OF_ID === 3865689926) {
      return entity;
    }
    if (entity instanceof tl_1.Api.User) {
      if (entity.self) {
        return new tl_1.Api.InputUserSelf();
      } else {
        return new tl_1.Api.InputUser({
          userId: entity.id,
          accessHash: entity.accessHash || big_integer_1.default.zero
        });
      }
    }
    if (entity instanceof tl_1.Api.InputPeerSelf) {
      return new tl_1.Api.InputUserSelf();
    }
    if (entity instanceof tl_1.Api.UserEmpty || entity instanceof tl_1.Api.InputPeerEmpty) {
      return new tl_1.Api.InputUserEmpty();
    }
    if (entity instanceof tl_1.Api.UserFull) {
      return getInputUser(entity);
    }
    if (entity instanceof tl_1.Api.InputPeerUser) {
      return new tl_1.Api.InputUser({
        userId: entity.userId,
        accessHash: entity.accessHash
      });
    }
    if (entity instanceof tl_1.Api.InputPeerUserFromMessage) {
      return new tl_1.Api.InputUserFromMessage({
        userId: entity.userId,
        peer: entity.peer,
        msgId: entity.msgId
      });
    }
    _raiseCastFail(entity, "InputUser");
  }
  function getInputMessage(message2) {
    if (typeof message2 === "number") {
      return new tl_1.Api.InputMessageID({ id: message2 });
    }
    if (message2 === void 0 || message2.SUBCLASS_OF_ID === void 0) {
      _raiseCastFail(message2, "InputMessage");
    }
    if (message2.SUBCLASS_OF_ID === 1421262021) {
      return message2;
    } else if (message2.SUBCLASS_OF_ID === 2030045667) {
      return new tl_1.Api.InputMessageID({ id: message2.id });
    }
    _raiseCastFail(message2, "InputMessage");
  }
  function getInputChatPhoto(photo) {
    if (photo === void 0 || photo.SUBCLASS_OF_ID === void 0) {
      _raiseCastFail(photo, "InputChatPhoto");
    }
    if (photo.SUBCLASS_OF_ID === 3572182388) {
      return photo;
    } else if (photo.SUBCLASS_OF_ID === 3882180383) {
      return new tl_1.Api.InputChatUploadedPhoto({
        file: photo
      });
    }
    photo = getInputPhoto(photo);
    if (photo instanceof tl_1.Api.InputPhoto) {
      return new tl_1.Api.InputChatPhoto({
        id: photo
      });
    } else if (photo instanceof tl_1.Api.InputPhotoEmpty) {
      return new tl_1.Api.InputChatPhotoEmpty();
    }
    _raiseCastFail(photo, "InputChatPhoto");
  }
  function strippedPhotoToJpg(stripped) {
    if (stripped.length < 3 || stripped[0] !== 1) {
      return stripped;
    }
    const header = Buffer.from(JPEG_HEADER);
    header[164] = stripped[1];
    header[166] = stripped[2];
    return Buffer.concat([header, stripped.slice(3), JPEG_FOOTER]);
  }
  function getInputPhoto(photo) {
    if (photo.SUBCLASS_OF_ID === void 0) {
      _raiseCastFail(photo, "InputPhoto");
    }
    if (photo.SUBCLASS_OF_ID === 2221106144) {
      return photo;
    }
    if (photo instanceof tl_1.Api.Message) {
      photo = photo.media;
    }
    if (photo instanceof tl_1.Api.photos.Photo || photo instanceof tl_1.Api.MessageMediaPhoto) {
      photo = photo.photo;
    }
    if (photo instanceof tl_1.Api.Photo) {
      return new tl_1.Api.InputPhoto({
        id: photo.id,
        accessHash: photo.accessHash,
        fileReference: photo.fileReference
      });
    }
    if (photo instanceof tl_1.Api.PhotoEmpty) {
      return new tl_1.Api.InputPhotoEmpty();
    }
    if (photo instanceof tl_1.Api.messages.ChatFull) {
      photo = photo.fullChat;
    }
    if (photo instanceof tl_1.Api.ChannelFull) {
      return getInputPhoto(photo.chatPhoto);
    } else {
      if (photo instanceof tl_1.Api.UserFull) {
        return getInputPhoto(photo.profilePhoto);
      } else {
        if (photo instanceof tl_1.Api.Channel || photo instanceof tl_1.Api.Chat || photo instanceof tl_1.Api.User) {
          return getInputPhoto(photo.photo);
        }
      }
    }
    if (photo instanceof tl_1.Api.UserEmpty || photo instanceof tl_1.Api.ChatEmpty || photo instanceof tl_1.Api.ChatForbidden || photo instanceof tl_1.Api.ChannelForbidden) {
      return new tl_1.Api.InputPhotoEmpty();
    }
    _raiseCastFail(photo, "InputPhoto");
  }
  function getInputDocument(document) {
    if (document.SUBCLASS_OF_ID === void 0) {
      _raiseCastFail(document, "InputDocument");
    }
    if (document.SUBCLASS_OF_ID === 4081048424) {
      return document;
    }
    if (document instanceof tl_1.Api.Document) {
      return new tl_1.Api.InputDocument({
        id: document.id,
        accessHash: document.accessHash,
        fileReference: document.fileReference
      });
    }
    if (document instanceof tl_1.Api.DocumentEmpty) {
      return new tl_1.Api.InputDocumentEmpty();
    }
    if (document instanceof tl_1.Api.MessageMediaDocument) {
      return getInputDocument(document.document);
    }
    if (document instanceof tl_1.Api.Message) {
      return getInputDocument(document.media);
    }
    _raiseCastFail(document, "InputDocument");
  }
  function isAudio(file2) {
    const ext = _getExtension(file2);
    if (!ext) {
      const metadata = _getMetadata();
      return (metadata.get("mimeType") || "").startsWith("audio/");
    } else {
      file2 = "a" + ext;
      return (mime_1.default.getType(file2) || "").startsWith("audio/");
    }
  }
  function isImage(file2) {
    const ext = _getExtension(file2).toLowerCase();
    return ext.endsWith(".png") || ext.endsWith(".jpg") || ext.endsWith(".jpeg");
  }
  function getExtension(media) {
    try {
      getInputPhoto(media);
      return ".jpg";
    } catch (e) {
    }
    if (media instanceof tl_1.Api.UserProfilePhoto || media instanceof tl_1.Api.ChatPhoto) {
      return ".jpg";
    }
    if (media instanceof tl_1.Api.MessageMediaDocument) {
      media = media.document;
    }
    if (media instanceof tl_1.Api.Document || media instanceof tl_1.Api.WebDocument || media instanceof tl_1.Api.WebDocumentNoProxy) {
      if (media.mimeType === "application/octet-stream") {
        return "";
      } else {
        return mime_1.default.getExtension(media.mimeType) || "";
      }
    }
    return "";
  }
  function _getExtension(file2) {
    if (typeof file2 === "string") {
      return "." + file2.split(".").pop();
    } else if ("name" in file2) {
      return _getExtension(file2.name);
    } else {
      return getExtension(file2);
    }
  }
  function _getMetadata(file2) {
    return /* @__PURE__ */ new Map();
  }
  function isVideo(file2) {
    var _a;
    const ext = _getExtension(file2);
    if (!ext) {
      const metadata = _getMetadata();
      if (metadata.has("mimeType")) {
        return ((_a = metadata.get("mimeType")) === null || _a === void 0 ? void 0 : _a.startsWith("video/")) || false;
      } else {
        return false;
      }
    } else {
      file2 = "a" + ext;
      return (mime_1.default.getType(file2) || "").startsWith("video/");
    }
  }
  function getAttributes(file2, { attributes = null, mimeType = void 0, forceDocument = false, voiceNote = false, videoNote = false, supportsStreaming = false, thumb = null }) {
    var _a, _b, _c, _d;
    const name = typeof file2 == "string" ? file2 : "name" in file2 ? file2.name || "unnamed" : "unnamed";
    if (mimeType === void 0) {
      mimeType = mime_1.default.getType(name) || "application/octet-stream";
    }
    const attrObj = /* @__PURE__ */ new Map();
    attrObj.set(tl_1.Api.DocumentAttributeFilename, new tl_1.Api.DocumentAttributeFilename({
      fileName: name.split(/[\\/]/).pop() || ""
    }));
    if (isAudio(file2)) {
      const m = _getMetadata();
      attrObj.set(tl_1.Api.DocumentAttributeAudio, new tl_1.Api.DocumentAttributeAudio({
        voice: voiceNote,
        title: m.has("title") ? m.get("title") : void 0,
        performer: m.has("author") ? m.get("author") : void 0,
        duration: Number.parseInt((_a = m.get("duration")) !== null && _a !== void 0 ? _a : "0")
      }));
    }
    if (!forceDocument && isVideo(file2)) {
      let doc;
      if (thumb) {
        const t_m = _getMetadata();
        const width = Number.parseInt((t_m === null || t_m === void 0 ? void 0 : t_m.get("width")) || "1");
        const height = Number.parseInt((t_m === null || t_m === void 0 ? void 0 : t_m.get("height")) || "1");
        doc = new tl_1.Api.DocumentAttributeVideo({
          duration: 0,
          h: height,
          w: width,
          roundMessage: videoNote,
          supportsStreaming
        });
      } else {
        const m = _getMetadata();
        doc = new tl_1.Api.DocumentAttributeVideo({
          roundMessage: videoNote,
          w: Number.parseInt((_b = m.get("width")) !== null && _b !== void 0 ? _b : "1"),
          h: Number.parseInt((_c = m.get("height")) !== null && _c !== void 0 ? _c : "1"),
          duration: Number.parseInt((_d = m.get("duration")) !== null && _d !== void 0 ? _d : "0"),
          supportsStreaming
        });
      }
      attrObj.set(tl_1.Api.DocumentAttributeVideo, doc);
    }
    if (videoNote) {
      if (attrObj.has(tl_1.Api.DocumentAttributeAudio)) {
        attrObj.get(tl_1.Api.DocumentAttributeAudio).voice = true;
      } else {
        attrObj.set(tl_1.Api.DocumentAttributeAudio, new tl_1.Api.DocumentAttributeAudio({
          duration: 0,
          voice: true
        }));
      }
    }
    if (attributes) {
      for (const a of attributes) {
        attrObj.set(a.constructor, a);
      }
    }
    return {
      attrs: Array.from(attrObj.values()),
      mimeType
    };
  }
  function getInputGeo(geo) {
    if (geo === void 0 || geo.SUBCLASS_OF_ID === void 0) {
      _raiseCastFail(geo, "InputGeoPoint");
    }
    if (geo.SUBCLASS_OF_ID === 70308389) {
      return geo;
    }
    if (geo instanceof tl_1.Api.GeoPoint) {
      return new tl_1.Api.InputGeoPoint({ lat: geo.lat, long: geo.long });
    }
    if (geo instanceof tl_1.Api.GeoPointEmpty) {
      return new tl_1.Api.InputGeoPointEmpty();
    }
    if (geo instanceof tl_1.Api.MessageMediaGeo) {
      return getInputGeo(geo.geo);
    }
    if (geo instanceof tl_1.Api.Message) {
      return getInputGeo(geo.media);
    }
    _raiseCastFail(geo, "InputGeoPoint");
  }
  function getInputMedia(media, { isPhoto = false, attributes = void 0, forceDocument = false, voiceNote = false, videoNote = false, supportsStreaming = false } = {}) {
    if (media.SUBCLASS_OF_ID === void 0) {
      _raiseCastFail(media, "InputMedia");
    }
    if (media.SUBCLASS_OF_ID === 4210575092) {
      return media;
    } else {
      if (media.SUBCLASS_OF_ID === 2221106144) {
        return new tl_1.Api.InputMediaPhoto({ id: media });
      } else {
        if (media.SUBCLASS_OF_ID === 4081048424) {
          return new tl_1.Api.InputMediaDocument({ id: media });
        }
      }
    }
    if (media instanceof tl_1.Api.MessageMediaPhoto) {
      return new tl_1.Api.InputMediaPhoto({
        id: getInputPhoto(media.photo),
        ttlSeconds: media.ttlSeconds
      });
    }
    if (media instanceof tl_1.Api.Photo || media instanceof tl_1.Api.photos.Photo || media instanceof tl_1.Api.PhotoEmpty) {
      return new tl_1.Api.InputMediaPhoto({ id: getInputPhoto(media) });
    }
    if (media instanceof tl_1.Api.MessageMediaDocument) {
      return new tl_1.Api.InputMediaDocument({
        id: getInputDocument(media.document),
        ttlSeconds: media.ttlSeconds
      });
    }
    if (media instanceof tl_1.Api.Document || media instanceof tl_1.Api.DocumentEmpty) {
      return new tl_1.Api.InputMediaDocument({ id: getInputDocument(media) });
    }
    if (media instanceof tl_1.Api.InputFile || media instanceof tl_1.Api.InputFileBig) {
      if (isPhoto) {
        return new tl_1.Api.InputMediaUploadedPhoto({ file: media });
      } else {
        const { attrs, mimeType } = getAttributes(media, {
          attributes,
          forceDocument,
          voiceNote,
          videoNote,
          supportsStreaming
        });
        return new tl_1.Api.InputMediaUploadedDocument({
          file: media,
          mimeType,
          attributes: attrs,
          forceFile: forceDocument
        });
      }
    }
    if (media instanceof tl_1.Api.MessageMediaGame) {
      return new tl_1.Api.InputMediaGame({
        id: new tl_1.Api.InputGameID({
          id: media.game.id,
          accessHash: media.game.accessHash
        })
      });
    }
    if (media instanceof tl_1.Api.MessageMediaContact) {
      return new tl_1.Api.InputMediaContact({
        phoneNumber: media.phoneNumber,
        firstName: media.firstName,
        lastName: media.lastName,
        vcard: ""
      });
    }
    if (media instanceof tl_1.Api.MessageMediaGeo) {
      return new tl_1.Api.InputMediaGeoPoint({ geoPoint: getInputGeo(media.geo) });
    }
    if (media instanceof tl_1.Api.MessageMediaVenue) {
      return new tl_1.Api.InputMediaVenue({
        geoPoint: getInputGeo(media.geo),
        title: media.title,
        address: media.address,
        provider: media.provider,
        venueId: media.venueId,
        venueType: ""
      });
    }
    if (media instanceof tl_1.Api.MessageMediaDice) {
      return new tl_1.Api.InputMediaDice({
        emoticon: media.emoticon
      });
    }
    if (media instanceof tl_1.Api.MessageMediaEmpty || media instanceof tl_1.Api.MessageMediaUnsupported || media instanceof tl_1.Api.ChatPhotoEmpty || media instanceof tl_1.Api.UserProfilePhotoEmpty || media instanceof tl_1.Api.ChatPhoto || media instanceof tl_1.Api.UserProfilePhoto) {
      return new tl_1.Api.InputMediaEmpty();
    }
    if (media instanceof tl_1.Api.Message) {
      return getInputMedia(media.media, { isPhoto });
    }
    if (media instanceof tl_1.Api.MessageMediaPoll) {
      let correctAnswers;
      if (media.poll.quiz) {
        if (!media.results.results) {
          throw new Error("Cannot cast unanswered quiz to any kind of InputMedia.");
        }
        correctAnswers = [];
        for (const r of media.results.results) {
          if (r.correct) {
            correctAnswers.push(r.option);
          }
        }
      } else {
        correctAnswers = void 0;
      }
      return new tl_1.Api.InputMediaPoll({
        poll: media.poll,
        correctAnswers,
        solution: media.results.solution,
        solutionEntities: media.results.solutionEntities
      });
    }
    if (media instanceof tl_1.Api.Poll) {
      return new tl_1.Api.InputMediaPoll({
        poll: media
      });
    }
    _raiseCastFail(media, "InputMedia");
  }
  function getAppropriatedPartSize(fileSize) {
    if (fileSize.lesser(104857600)) {
      return 128;
    }
    if (fileSize.lesser(786432e3)) {
      return 256;
    }
    return 512;
  }
  function getPeer(peer) {
    if (!peer) {
      _raiseCastFail(peer, "undefined");
    }
    if (typeof peer === "string") {
      _raiseCastFail(peer, "peer");
    }
    if (typeof peer == "number" || typeof peer == "bigint") {
      peer = (0, Helpers_1.returnBigInt)(peer);
    }
    try {
      if (big_integer_1.default.isInstance(peer)) {
        const res = resolveId(peer);
        if (res[1] === tl_1.Api.PeerChannel) {
          return new tl_1.Api.PeerChannel({ channelId: res[0] });
        } else if (res[1] === tl_1.Api.PeerChat) {
          return new tl_1.Api.PeerChat({ chatId: res[0] });
        } else {
          return new tl_1.Api.PeerUser({ userId: res[0] });
        }
      }
      if (peer.SUBCLASS_OF_ID === void 0) {
        throw new Error();
      }
      if (peer.SUBCLASS_OF_ID === 47470215) {
        return peer;
      } else if (peer instanceof tl_1.Api.contacts.ResolvedPeer || peer instanceof tl_1.Api.InputNotifyPeer || peer instanceof tl_1.Api.TopPeer || peer instanceof tl_1.Api.Dialog || peer instanceof tl_1.Api.DialogPeer) {
        return peer.peer;
      } else if (peer instanceof tl_1.Api.ChannelFull) {
        return new tl_1.Api.PeerChannel({ channelId: peer.id });
      }
      if (peer.SUBCLASS_OF_ID === 2105307014 || peer.SUBCLASS_OF_ID === 3653762072) {
        if ("userId" in peer) {
          return new tl_1.Api.PeerUser({ userId: peer.userId });
        }
      }
      peer = getInputPeer(peer, false, false);
      if (peer instanceof tl_1.Api.InputPeerUser) {
        return new tl_1.Api.PeerUser({ userId: peer.userId });
      } else if (peer instanceof tl_1.Api.InputPeerChat) {
        return new tl_1.Api.PeerChat({ chatId: peer.chatId });
      } else if (peer instanceof tl_1.Api.InputPeerChannel) {
        return new tl_1.Api.PeerChannel({ channelId: peer.channelId });
      }
    } catch (e) {
    }
    _raiseCastFail(peer, "peer");
  }
  function sanitizeParseMode(mode) {
    if (mode === "md" || mode === "markdown") {
      return markdown_1.MarkdownParser;
    }
    if (mode === "md2" || mode === "markdownv2") {
      return markdownv2_1.MarkdownV2Parser;
    }
    if (mode == "html") {
      return html_1.HTMLParser;
    }
    if (typeof mode == "object") {
      if ("parse" in mode && "unparse" in mode) {
        return mode;
      }
    }
    throw new Error(`Invalid parse mode type ${mode}`);
  }
  function getPeerId(peer, addMark = true) {
    if (typeof peer == "string" && parseID(peer)) {
      peer = (0, Helpers_1.returnBigInt)(peer);
    }
    if (big_integer_1.default.isInstance(peer)) {
      return addMark ? peer.toString() : resolveId(peer)[0].toString();
    }
    if (peer instanceof tl_1.Api.InputPeerSelf) {
      _raiseCastFail(peer, "int (you might want to use client.get_peer_id)");
    }
    try {
      peer = getPeer(peer);
    } catch (e) {
      _raiseCastFail(peer, "int");
    }
    if (peer instanceof tl_1.Api.PeerUser) {
      return peer.userId.toString();
    } else if (peer instanceof tl_1.Api.PeerChat) {
      peer.chatId = resolveId((0, Helpers_1.returnBigInt)(peer.chatId))[0];
      return addMark ? peer.chatId.negate().toString() : peer.chatId.toString();
    } else if (typeof peer == "object" && "channelId" in peer) {
      peer.channelId = resolveId((0, Helpers_1.returnBigInt)(peer.channelId))[0];
      if (!addMark) {
        return peer.channelId.toString();
      }
      return "-100" + peer.channelId.toString();
    }
    _raiseCastFail(peer, "int");
  }
  function resolveId(markedId) {
    if (markedId.greaterOrEquals(big_integer_1.default.zero)) {
      return [markedId, tl_1.Api.PeerUser];
    }
    const m = markedId.toString().match(/-100([^0]\d*)/);
    if (m) {
      return [(0, big_integer_1.default)(m[1]), tl_1.Api.PeerChannel];
    }
    return [markedId.negate(), tl_1.Api.PeerChat];
  }
  function getMessageId(message2) {
    if (!message2) {
      return void 0;
    } else if (typeof message2 === "number") {
      return message2;
    } else if (message2.SUBCLASS_OF_ID === 2030045667 || "id" in message2) {
      return message2.id;
    } else {
      throw new Error(`Invalid message type: ${message2.constructor.name}`);
    }
  }
  function parsePhone(phone) {
    phone = phone.toString().replace(/[()\s-]/gm, "");
    if (phone.startsWith("+") && phone.split("+").length - 1 == 1) {
      return !isNaN(Number(phone)) ? phone.replace("+", "") : void 0;
    }
  }
  function parseID(id) {
    const isValid = /^(-?[0-9][0-9]*)$/.test(id);
    return isValid ? (0, big_integer_1.default)(id) : void 0;
  }
  function resolveInviteLink(link) {
    throw new Error("not implemented");
  }
  function parseUsername(username) {
    username = username.trim();
    const m = username.match(USERNAME_RE) || username.match(TG_JOIN_RE);
    if (m) {
      username = username.replace(m[0], "");
      if (m[1]) {
        return {
          username,
          isInvite: true
        };
      } else {
        username = rtrim(username, "/");
      }
    }
    if (username.match(VALID_USERNAME_RE)) {
      return {
        username: username.toLowerCase(),
        isInvite: false
      };
    } else {
      return {
        username: void 0,
        isInvite: false
      };
    }
  }
  function rtrim(s, mask) {
    while (~mask.indexOf(s[s.length - 1])) {
      s = s.slice(0, -1);
    }
    return s;
  }
  function getDisplayName(entity) {
    if (entity instanceof tl_1.Api.User) {
      if (entity.lastName && entity.firstName) {
        return `${entity.firstName} ${entity.lastName}`;
      } else if (entity.firstName) {
        return entity.firstName;
      } else if (entity.lastName) {
        return entity.lastName;
      } else {
        return "";
      }
    } else if (entity instanceof tl_1.Api.Chat || entity instanceof tl_1.Api.Channel) {
      return entity.title;
    }
    return "";
  }
  return Utils;
}
var forward = {};
var hasRequiredForward;
function requireForward() {
  if (hasRequiredForward) return forward;
  hasRequiredForward = 1;
  Object.defineProperty(forward, "__esModule", { value: true });
  forward.Forward = void 0;
  const chatGetter_1 = requireChatGetter();
  const senderGetter_1 = requireSenderGetter();
  const Helpers_1 = requireHelpers();
  const Utils_1 = requireUtils();
  const inspect_1 = requireInspect();
  class Forward extends senderGetter_1.SenderGetter {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    constructor(client2, original, entities) {
      super();
      this.originalFwd = original;
      let senderId = void 0;
      let sender = void 0;
      let inputSender = void 0;
      let peer = void 0;
      let chat = void 0;
      let inputChat = void 0;
      if (original.fromId) {
        const ty = (0, Helpers_1._entityType)(original.fromId);
        if (ty === Helpers_1._EntityType.USER) {
          senderId = (0, Utils_1.getPeerId)(original.fromId);
          [sender, inputSender] = (0, Utils_1._getEntityPair)(senderId, entities, client2._entityCache);
        } else if (ty === Helpers_1._EntityType.CHANNEL || ty === Helpers_1._EntityType.CHAT) {
          peer = original.fromId;
          [chat, inputChat] = (0, Utils_1._getEntityPair)((0, Utils_1.getPeerId)(peer), entities, client2._entityCache);
        }
      }
      chatGetter_1.ChatGetter.initChatClass(this, {
        chatPeer: peer,
        chat,
        inputChat
      });
      senderGetter_1.SenderGetter.initSenderClass(this, {
        senderId: senderId ? (0, Helpers_1.returnBigInt)(senderId) : void 0,
        sender,
        inputSender
      });
      this._client = client2;
    }
  }
  forward.Forward = Forward;
  return forward;
}
var file = {};
var hasRequiredFile;
function requireFile() {
  if (hasRequiredFile) return file;
  hasRequiredFile = 1;
  Object.defineProperty(file, "__esModule", { value: true });
  file.File = void 0;
  const api_12 = requireApi();
  const Utils_1 = requireUtils();
  const Helpers_1 = requireHelpers();
  const inspect_1 = requireInspect();
  class File2 {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    constructor(media) {
      this.media = media;
    }
    get id() {
      throw new Error("Unsupported");
    }
    get name() {
      return this._fromAttr(api_12.Api.DocumentAttributeFilename, "fileName");
    }
    get mimeType() {
      if (this.media instanceof api_12.Api.Photo) {
        return "image/jpeg";
      } else if (this.media instanceof api_12.Api.Document) {
        return this.media.mimeType;
      }
    }
    get width() {
      return this._fromAttr([api_12.Api.DocumentAttributeImageSize, api_12.Api.DocumentAttributeVideo], "w");
    }
    get height() {
      return this._fromAttr([api_12.Api.DocumentAttributeImageSize, api_12.Api.DocumentAttributeVideo], "h");
    }
    get duration() {
      return this._fromAttr([api_12.Api.DocumentAttributeAudio, api_12.Api.DocumentAttributeVideo], "duration");
    }
    get title() {
      return this._fromAttr(api_12.Api.DocumentAttributeAudio, "title");
    }
    get performer() {
      return this._fromAttr(api_12.Api.DocumentAttributeAudio, "performer");
    }
    get emoji() {
      return this._fromAttr(api_12.Api.DocumentAttributeSticker, "alt");
    }
    get stickerSet() {
      return this._fromAttr(api_12.Api.DocumentAttributeSticker, "stickerset");
    }
    get size() {
      if (this.media instanceof api_12.Api.Photo) {
        return (0, Utils_1._photoSizeByteCount)(this.media.sizes[this.media.sizes.length - 1]);
      } else if (this.media instanceof api_12.Api.Document) {
        return this.media.size;
      }
    }
    _fromAttr(cls, field) {
      if (this.media instanceof api_12.Api.Document) {
        for (const attr of this.media.attributes) {
          if (attr instanceof cls) {
            return attr[field];
          }
        }
      }
    }
  }
  file.File = File2;
  return file;
}
var users = {};
var Logger = {};
var hasRequiredLogger;
function requireLogger() {
  if (hasRequiredLogger) return Logger;
  hasRequiredLogger = 1;
  Object.defineProperty(Logger, "__esModule", { value: true });
  Logger.Logger = Logger.LogLevel = void 0;
  const platform_1 = requirePlatform();
  var LogLevel;
  (function(LogLevel2) {
    LogLevel2["NONE"] = "none";
    LogLevel2["ERROR"] = "error";
    LogLevel2["WARN"] = "warn";
    LogLevel2["INFO"] = "info";
    LogLevel2["DEBUG"] = "debug";
  })(LogLevel || (Logger.LogLevel = LogLevel = {}));
  let Logger$1 = class Logger {
    constructor(level) {
      this.levels = ["error", "warn", "info", "debug"];
      this._logLevel = level || LogLevel.INFO;
      this.isBrowser = !platform_1.isNode;
      if (!this.isBrowser) {
        this.colors = {
          start: "\x1B[2m",
          warn: "\x1B[35m",
          info: "\x1B[33m",
          debug: "\x1B[36m",
          error: "\x1B[31m",
          end: "\x1B[0m"
        };
      } else {
        this.colors = {
          start: "%c",
          warn: "color : #ff00ff",
          info: "color : #ffff00",
          debug: "color : #00ffff",
          error: "color : #ff0000",
          end: ""
        };
      }
      this.messageFormat = "[%t] [%l] - [%m]";
      this.tzOffset = (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4;
    }
    /**
     *
     * @param level {string}
     * @returns {boolean}
     */
    canSend(level) {
      return this._logLevel ? this.levels.indexOf(this._logLevel) >= this.levels.indexOf(level) : false;
    }
    /**
     * @param message {string}
     */
    warn(message2) {
      this._log(LogLevel.WARN, message2, this.colors.warn);
    }
    /**
     * @param message {string}
     */
    info(message2) {
      this._log(LogLevel.INFO, message2, this.colors.info);
    }
    /**
     * @param message {string}
     */
    debug(message2) {
      this._log(LogLevel.DEBUG, message2, this.colors.debug);
    }
    /**
     * @param message {string}
     */
    error(message2) {
      this._log(LogLevel.ERROR, message2, this.colors.error);
    }
    format(message2, level) {
      return this.messageFormat.replace("%t", this.getDateTime()).replace("%l", level.toUpperCase()).replace("%m", message2);
    }
    get logLevel() {
      return this._logLevel;
    }
    setLevel(level) {
      this._logLevel = level;
    }
    static setLevel(level) {
      console.log("Logger.setLevel is deprecated, it will has no effect. Please, use client.setLogLevel instead.");
    }
    /**
     * @param level {string}
     * @param message {string}
     * @param color {string}
     */
    _log(level, message2, color) {
      if (this.canSend(level)) {
        this.log(level, message2, color);
      } else {
        return;
      }
    }
    /**
     * Override this function for custom Logger. <br />
     *
     * @remarks use `this.isBrowser` to check and handle for different environment.
     * @param level {string}
     * @param message {string}
     * @param color {string}
     */
    log(level, message2, color) {
      if (!this.isBrowser) {
        console.log(color + this.format(message2, level) + this.colors.end);
      } else {
        console.log(this.colors.start + this.format(message2, level), color);
      }
    }
    getDateTime() {
      return new Date(Date.now() - this.tzOffset).toISOString().slice(0, -1);
    }
  };
  Logger.Logger = Logger$1;
  return Logger;
}
var RequestState = {};
var Deferred = {};
var hasRequiredDeferred;
function requireDeferred() {
  if (hasRequiredDeferred) return Deferred;
  hasRequiredDeferred = 1;
  Object.defineProperty(Deferred, "__esModule", { value: true });
  let Deferred$1 = class Deferred2 {
    constructor() {
      this.promise = new Promise((resolve, reject) => {
        this.reject = reject;
        this.resolve = resolve;
      });
    }
    static resolved(value) {
      const deferred = new Deferred2();
      deferred.resolve(value);
      return deferred;
    }
  };
  Deferred.default = Deferred$1;
  return Deferred;
}
var hasRequiredRequestState;
function requireRequestState() {
  if (hasRequiredRequestState) return RequestState;
  hasRequiredRequestState = 1;
  var __importDefault = RequestState && RequestState.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(RequestState, "__esModule", { value: true });
  RequestState.RequestState = void 0;
  const Deferred_1 = __importDefault(requireDeferred());
  let RequestState$1 = class RequestState {
    constructor(request) {
      this.containerId = void 0;
      this.msgId = void 0;
      this.request = request;
      this.data = request.getBytes();
      this.after = void 0;
      this.result = void 0;
      this.finished = new Deferred_1.default();
      this.resetPromise();
    }
    isReady() {
      if (!this.after) {
        return true;
      }
      return this.after.finished.promise;
    }
    resetPromise() {
      var _a;
      (_a = this.reject) === null || _a === void 0 ? void 0 : _a.call(this);
      this.promise = new Promise((resolve, reject) => {
        this.resolve = resolve;
        this.reject = reject;
      });
    }
  };
  RequestState.RequestState = RequestState$1;
  return RequestState;
}
var hasRequiredUsers;
function requireUsers() {
  if (hasRequiredUsers) return users;
  hasRequiredUsers = 1;
  var __importDefault = users && users.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(users, "__esModule", { value: true });
  users.invoke = invoke;
  users.getMe = getMe;
  users.isBot = isBot;
  users.isUserAuthorized = isUserAuthorized;
  users.getEntity = getEntity;
  users.getInputEntity = getInputEntity;
  users._getEntityFromString = _getEntityFromString;
  users.getPeerId = getPeerId;
  users._getPeer = _getPeer;
  users._getInputDialog = _getInputDialog;
  users._getInputNotify = _getInputNotify;
  users._selfId = _selfId;
  const tl_1 = requireTl();
  const Utils_1 = requireUtils();
  const Helpers_1 = requireHelpers();
  const __1 = requireTelegram();
  const big_integer_1 = __importDefault(requireBigInteger());
  const Logger_1 = requireLogger();
  const RequestState_1 = requireRequestState();
  async function invoke(client2, request, dcId, otherSender) {
    if (request.classType !== "request") {
      throw new Error("You can only invoke MTProtoRequests");
    }
    let sender = client2._sender;
    if (dcId) {
      sender = await client2.getSender(dcId);
    }
    if (otherSender != void 0) {
      sender = otherSender;
    }
    if (sender == void 0) {
      throw new Error("Cannot send requests while disconnected. You need to call .connect()");
    }
    if (sender.userDisconnected) {
      throw new Error("Cannot send requests while disconnected. Please reconnect.");
    }
    await client2._connectedDeferred.promise;
    await request.resolve(client2, __1.utils);
    client2._lastRequest = (/* @__PURE__ */ new Date()).getTime();
    const state = new RequestState_1.RequestState(request);
    let attempt = 0;
    for (attempt = 0; attempt < client2._requestRetries; attempt++) {
      sender.addStateToQueue(state);
      try {
        const result = await state.promise;
        state.finished.resolve();
        client2.session.processEntities(result);
        client2._entityCache.add(result);
        return result;
      } catch (e) {
        if (e instanceof __1.errors.ServerError || e.errorMessage === "RPC_CALL_FAIL" || e.errorMessage === "RPC_MCGET_FAIL") {
          client2._log.warn(`Telegram is having internal issues ${e.constructor.name}`);
          await (0, Helpers_1.sleep)(2e3);
        } else if (e instanceof __1.errors.FloodWaitError || e instanceof __1.errors.FloodTestPhoneWaitError) {
          if (e.seconds <= client2.floodSleepThreshold) {
            client2._log.info(`Sleeping for ${e.seconds}s on flood wait (Caused by ${request.className})`);
            await (0, Helpers_1.sleep)(e.seconds * 1e3);
          } else {
            state.finished.resolve();
            throw e;
          }
        } else if (e instanceof __1.errors.PhoneMigrateError || e instanceof __1.errors.NetworkMigrateError || e instanceof __1.errors.UserMigrateError) {
          client2._log.info(`Phone migrated to ${e.newDc}`);
          const shouldRaise = e instanceof __1.errors.PhoneMigrateError || e instanceof __1.errors.NetworkMigrateError;
          if (shouldRaise && await client2.isUserAuthorized()) {
            state.finished.resolve();
            throw e;
          }
          await client2._switchDC(e.newDc);
          sender = dcId === void 0 ? client2._sender : await client2.getSender(dcId);
        } else if (e instanceof __1.errors.MsgWaitError) {
          await state.isReady();
          state.after = void 0;
        } else if (e.message === "CONNECTION_NOT_INITED") {
          await client2.disconnect();
          await (0, Helpers_1.sleep)(2e3);
          await client2.connect();
        } else {
          state.finished.resolve();
          throw e;
        }
      }
      state.resetPromise();
    }
    throw new Error(`Request was unsuccessful ${attempt} time(s)`);
  }
  async function getMe(client2, inputPeer) {
    if (inputPeer && client2._selfInputPeer) {
      return client2._selfInputPeer;
    }
    const me = (await client2.invoke(new tl_1.Api.users.GetUsers({ id: [new tl_1.Api.InputUserSelf()] })))[0];
    client2._bot = me.bot;
    if (!client2._selfInputPeer) {
      client2._selfInputPeer = __1.utils.getInputPeer(me, false);
    }
    return inputPeer ? client2._selfInputPeer : me;
  }
  async function isBot(client2) {
    if (client2._bot === void 0) {
      const me = await client2.getMe();
      if (me) {
        return !(me instanceof tl_1.Api.InputPeerUser) ? me.bot : void 0;
      }
    }
    return client2._bot;
  }
  async function isUserAuthorized(client2) {
    try {
      await client2.invoke(new tl_1.Api.updates.GetState());
      return true;
    } catch (e) {
      return false;
    }
  }
  async function getEntity(client2, entity) {
    const single = !(0, Helpers_1.isArrayLike)(entity);
    let entityArray = [];
    if ((0, Helpers_1.isArrayLike)(entity)) {
      entityArray = entity;
    } else {
      entityArray.push(entity);
    }
    const inputs = [];
    for (const x of entityArray) {
      if (typeof x === "string") {
        const valid = (0, Utils_1.parseID)(x);
        if (valid) {
          inputs.push(await client2.getInputEntity(valid));
        } else {
          inputs.push(x);
        }
      } else {
        inputs.push(await client2.getInputEntity(x));
      }
    }
    const lists = /* @__PURE__ */ new Map([
      [Helpers_1._EntityType.USER, []],
      [Helpers_1._EntityType.CHAT, []],
      [Helpers_1._EntityType.CHANNEL, []]
    ]);
    for (const x of inputs) {
      try {
        lists.get((0, Helpers_1._entityType)(x)).push(x);
      } catch (e) {
      }
    }
    let users2 = lists.get(Helpers_1._EntityType.USER);
    let chats2 = lists.get(Helpers_1._EntityType.CHAT);
    let channels = lists.get(Helpers_1._EntityType.CHANNEL);
    if (users2.length) {
      users2 = await client2.invoke(new tl_1.Api.users.GetUsers({
        id: users2
      }));
    }
    if (chats2.length) {
      const chatIds = chats2.map((x) => x.chatId);
      chats2 = (await client2.invoke(new tl_1.Api.messages.GetChats({ id: chatIds }))).chats;
    }
    if (channels.length) {
      channels = (await client2.invoke(new tl_1.Api.channels.GetChannels({ id: channels }))).chats;
    }
    const idEntity = /* @__PURE__ */ new Map();
    for (const user of users2) {
      idEntity.set((0, Utils_1.getPeerId)(user), user);
    }
    for (const channel of channels) {
      idEntity.set((0, Utils_1.getPeerId)(channel), channel);
    }
    for (const chat of chats2) {
      idEntity.set((0, Utils_1.getPeerId)(chat), chat);
    }
    const result = [];
    for (const x of inputs) {
      if (typeof x === "string") {
        result.push(await _getEntityFromString(client2, x));
      } else if (!(x instanceof tl_1.Api.InputPeerSelf)) {
        result.push(idEntity.get((0, Utils_1.getPeerId)(x)));
      } else {
        for (const [key, u] of idEntity.entries()) {
          if (u instanceof tl_1.Api.User && u.self) {
            result.push(u);
            break;
          }
        }
      }
    }
    return single ? result[0] : result;
  }
  async function getInputEntity(client2, peer) {
    try {
      return __1.utils.getInputPeer(peer);
    } catch (e) {
    }
    try {
      if (typeof peer == "string") {
        const valid = (0, Utils_1.parseID)(peer);
        if (valid) {
          const res = client2._entityCache.get(peer);
          if (res) {
            return res;
          }
        }
      }
      if (typeof peer === "number" || typeof peer === "bigint" || big_integer_1.default.isInstance(peer)) {
        const res = client2._entityCache.get(peer.toString());
        if (res) {
          return res;
        }
      }
      if (typeof peer == "object" && !big_integer_1.default.isInstance(peer) && peer.SUBCLASS_OF_ID === 47470215) {
        const res = client2._entityCache.get(__1.utils.getPeerId(peer));
        if (res) {
          return res;
        }
      }
    } catch (e) {
    }
    if (typeof peer == "string") {
      if (["me", "this", "self"].includes(peer)) {
        return new tl_1.Api.InputPeerSelf();
      }
    }
    try {
      if (peer != void 0) {
        return client2.session.getInputEntity(peer);
      }
    } catch (e) {
    }
    if (typeof peer === "string") {
      return __1.utils.getInputPeer(await _getEntityFromString(client2, peer));
    }
    if (typeof peer === "number") {
      peer = (0, Helpers_1.returnBigInt)(peer);
    }
    peer = __1.utils.getPeer(peer);
    if (peer instanceof tl_1.Api.PeerUser) {
      const users2 = await client2.invoke(new tl_1.Api.users.GetUsers({
        id: [
          new tl_1.Api.InputUser({
            userId: peer.userId,
            accessHash: big_integer_1.default.zero
          })
        ]
      }));
      if (users2.length && !(users2[0] instanceof tl_1.Api.UserEmpty)) {
        return __1.utils.getInputPeer(users2[0]);
      }
    } else if (peer instanceof tl_1.Api.PeerChat) {
      return new tl_1.Api.InputPeerChat({
        chatId: peer.chatId
      });
    } else if (peer instanceof tl_1.Api.PeerChannel) {
      try {
        const channels = await client2.invoke(new tl_1.Api.channels.GetChannels({
          id: [
            new tl_1.Api.InputChannel({
              channelId: peer.channelId,
              accessHash: big_integer_1.default.zero
            })
          ]
        }));
        return __1.utils.getInputPeer(channels.chats[0]);
      } catch (e) {
        if (client2._errorHandler) {
          await client2._errorHandler(e);
        }
        if (client2._log.canSend(Logger_1.LogLevel.ERROR)) {
          console.error(e);
        }
      }
    }
    throw new Error(`Could not find the input entity for ${JSON.stringify(peer)}.
         Please read https://docs.telethon.dev/en/stable/concepts/entities.html to find out more details.`);
  }
  async function _getEntityFromString(client2, string) {
    const phone = __1.utils.parsePhone(string);
    if (phone) {
      try {
        const result = await client2.invoke(new tl_1.Api.contacts.GetContacts({
          hash: big_integer_1.default.zero
        }));
        if (!(result instanceof tl_1.Api.contacts.ContactsNotModified)) {
          for (const user of result.users) {
            if (user instanceof tl_1.Api.User && user.phone === phone) {
              return user;
            }
          }
        }
      } catch (e) {
        if (e.errorMessage === "BOT_METHOD_INVALID") {
          throw new Error("Cannot get entity by phone number as a bot (try using integer IDs, not strings)");
        }
        throw e;
      }
    }
    const id = __1.utils.parseID(string);
    if (id != void 0) {
      return getInputEntity(client2, id);
    } else if (["me", "this"].includes(string.toLowerCase())) {
      return client2.getMe();
    } else {
      const { username, isInvite } = __1.utils.parseUsername(string);
      if (isInvite) {
        const invite = await client2.invoke(new tl_1.Api.messages.CheckChatInvite({
          hash: username
        }));
        if (invite instanceof tl_1.Api.ChatInvite) {
          throw new Error("Cannot get entity from a channel (or group) that you are not part of. Join the group and retry");
        } else if (invite instanceof tl_1.Api.ChatInviteAlready) {
          return invite.chat;
        }
      } else if (username) {
        try {
          const result = await client2.invoke(new tl_1.Api.contacts.ResolveUsername({ username }));
          const pid = __1.utils.getPeerId(result.peer, false);
          if (result.peer instanceof tl_1.Api.PeerUser) {
            for (const x of result.users) {
              if ((0, Helpers_1.returnBigInt)(x.id).equals((0, Helpers_1.returnBigInt)(pid))) {
                return x;
              }
            }
          } else {
            for (const x of result.chats) {
              if ((0, Helpers_1.returnBigInt)(x.id).equals((0, Helpers_1.returnBigInt)(pid))) {
                return x;
              }
            }
          }
        } catch (e) {
          if (e.errorMessage === "USERNAME_NOT_OCCUPIED") {
            throw new Error(`No user has "${username}" as username`);
          }
          throw e;
        }
      }
    }
    throw new Error(`Cannot find any entity corresponding to "${string}"`);
  }
  async function getPeerId(client2, peer, addMark = true) {
    if (typeof peer == "string") {
      const valid = (0, Utils_1.parseID)(peer);
      if (valid) {
        return __1.utils.getPeerId(peer, addMark);
      } else {
        peer = await client2.getInputEntity(peer);
      }
    }
    if (typeof peer == "number" || typeof peer == "bigint" || big_integer_1.default.isInstance(peer)) {
      return __1.utils.getPeerId(peer, addMark);
    }
    if (peer.SUBCLASS_OF_ID == 47470215 || peer.SUBCLASS_OF_ID == 3374092470) {
      peer = await client2.getInputEntity(peer);
    }
    if (peer instanceof tl_1.Api.InputPeerSelf) {
      peer = await client2.getMe(true);
    }
    return __1.utils.getPeerId(peer, addMark);
  }
  async function _getPeer(client2, peer) {
    if (!peer) {
      return void 0;
    }
    const [i, cls] = __1.utils.resolveId((0, Helpers_1.returnBigInt)(await client2.getPeerId(peer)));
    return new cls({
      userId: i,
      channelId: i,
      chatId: i
    });
  }
  async function _getInputDialog(client2, dialog2) {
    try {
      if (dialog2.SUBCLASS_OF_ID == 2719782805) {
        dialog2.peer = await client2.getInputEntity(dialog2.peer);
        return dialog2;
      } else if (dialog2.SUBCLASS_OF_ID == 3374092470) {
        return new tl_1.Api.InputDialogPeer({
          peer: dialog2
        });
      }
    } catch (e) {
    }
    return new tl_1.Api.InputDialogPeer({
      peer: dialog2
    });
  }
  async function _getInputNotify(client2, notify) {
    try {
      if (notify.SUBCLASS_OF_ID == 1486362133) {
        if (notify instanceof tl_1.Api.InputNotifyPeer) {
          notify.peer = await client2.getInputEntity(notify.peer);
        }
        return notify;
      }
    } catch (e) {
    }
    return new tl_1.Api.InputNotifyPeer({
      peer: await client2.getInputEntity(notify)
    });
  }
  function _selfId(client2) {
    return client2._selfInputPeer ? client2._selfInputPeer.userId : void 0;
  }
  return users;
}
var messageButton = {};
var button = {};
var hasRequiredButton;
function requireButton() {
  if (hasRequiredButton) return button;
  hasRequiredButton = 1;
  Object.defineProperty(button, "__esModule", { value: true });
  button.Button = void 0;
  const api_12 = requireApi();
  const __1 = requireTelegram();
  const Helpers_1 = requireHelpers();
  const inspect_1 = requireInspect();
  class Button {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    constructor(button2, resize, singleUse, selective) {
      this.button = button2;
      this.resize = resize;
      this.singleUse = singleUse;
      this.selective = selective;
    }
    static _isInline(button2) {
      return button2 instanceof api_12.Api.KeyboardButtonCallback || button2 instanceof api_12.Api.KeyboardButtonSwitchInline || button2 instanceof api_12.Api.KeyboardButtonUrl || button2 instanceof api_12.Api.KeyboardButtonUrlAuth || button2 instanceof api_12.Api.InputKeyboardButtonUrlAuth;
    }
    static inline(text, data) {
      if (!data) {
        data = Buffer.from(text, "utf-8");
      }
      if (data.length > 64) {
        throw new Error("Too many bytes for the data");
      }
      return new api_12.Api.KeyboardButtonCallback({
        text,
        data
      });
    }
    static switchInline(text, query = "", samePeer = false) {
      return new api_12.Api.KeyboardButtonSwitchInline({
        text,
        query,
        samePeer
      });
    }
    static url(text, url) {
      return new api_12.Api.KeyboardButtonUrl({
        text,
        url: url || text
      });
    }
    static auth(text, url, bot, writeAccess, fwdText) {
      return new api_12.Api.InputKeyboardButtonUrlAuth({
        text,
        url: url || text,
        bot: __1.utils.getInputUser(bot || new api_12.Api.InputUserSelf()),
        requestWriteAccess: writeAccess,
        fwdText
      });
    }
    static text(text, resize, singleUse, selective) {
      return new this(new api_12.Api.KeyboardButton({ text }), resize, singleUse, selective);
    }
    static requestLocation(text, resize, singleUse, selective) {
      return new this(new api_12.Api.KeyboardButtonRequestGeoLocation({ text }), resize, singleUse, selective);
    }
    static requestPhone(text, resize, singleUse, selective) {
      return new this(new api_12.Api.KeyboardButtonRequestPhone({ text }), resize, singleUse, selective);
    }
    static requestPoll(text, resize, singleUse, selective) {
      return new this(new api_12.Api.KeyboardButtonRequestPoll({ text }), resize, singleUse, selective);
    }
    static clear() {
      return new api_12.Api.ReplyKeyboardHide({});
    }
    static forceReply() {
      return new api_12.Api.ReplyKeyboardForceReply({});
    }
  }
  button.Button = Button;
  return button;
}
var Password = {};
var hasRequiredPassword;
function requirePassword() {
  if (hasRequiredPassword) return Password;
  hasRequiredPassword = 1;
  var __importDefault = Password && Password.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(Password, "__esModule", { value: true });
  Password.computeCheck = computeCheck;
  Password.computeDigest = computeDigest;
  const tl_1 = requireTl();
  const Helpers_1 = requireHelpers();
  const big_integer_1 = __importDefault(requireBigInteger());
  const CryptoFile_1 = __importDefault(requireCryptoFile());
  const SIZE_FOR_HASH = 256;
  function checkPrimeAndGood(primeBytes, g) {
    const goodPrime = Buffer.from([
      199,
      28,
      174,
      185,
      198,
      177,
      201,
      4,
      142,
      108,
      82,
      47,
      112,
      241,
      63,
      115,
      152,
      13,
      64,
      35,
      142,
      62,
      33,
      193,
      73,
      52,
      208,
      55,
      86,
      61,
      147,
      15,
      72,
      25,
      138,
      10,
      167,
      193,
      64,
      88,
      34,
      148,
      147,
      210,
      37,
      48,
      244,
      219,
      250,
      51,
      111,
      110,
      10,
      201,
      37,
      19,
      149,
      67,
      174,
      212,
      76,
      206,
      124,
      55,
      32,
      253,
      81,
      246,
      148,
      88,
      112,
      90,
      198,
      140,
      212,
      254,
      107,
      107,
      19,
      171,
      220,
      151,
      70,
      81,
      41,
      105,
      50,
      132,
      84,
      241,
      143,
      175,
      140,
      89,
      95,
      100,
      36,
      119,
      254,
      150,
      187,
      42,
      148,
      29,
      91,
      205,
      29,
      74,
      200,
      204,
      73,
      136,
      7,
      8,
      250,
      155,
      55,
      142,
      60,
      79,
      58,
      144,
      96,
      190,
      230,
      124,
      249,
      164,
      164,
      166,
      149,
      129,
      16,
      81,
      144,
      126,
      22,
      39,
      83,
      181,
      107,
      15,
      107,
      65,
      13,
      186,
      116,
      216,
      168,
      75,
      42,
      20,
      179,
      20,
      78,
      14,
      241,
      40,
      71,
      84,
      253,
      23,
      237,
      149,
      13,
      89,
      101,
      180,
      185,
      221,
      70,
      88,
      45,
      177,
      23,
      141,
      22,
      156,
      107,
      196,
      101,
      176,
      214,
      255,
      156,
      163,
      146,
      143,
      239,
      91,
      154,
      228,
      228,
      24,
      252,
      21,
      232,
      62,
      190,
      160,
      248,
      127,
      169,
      255,
      94,
      237,
      112,
      5,
      13,
      237,
      40,
      73,
      244,
      123,
      249,
      89,
      217,
      86,
      133,
      12,
      233,
      41,
      133,
      31,
      13,
      129,
      21,
      246,
      53,
      177,
      5,
      238,
      46,
      78,
      21,
      208,
      75,
      36,
      84,
      191,
      111,
      79,
      173,
      240,
      52,
      177,
      4,
      3,
      17,
      156,
      216,
      227,
      185,
      47,
      204,
      91
    ]);
    if (goodPrime.equals(primeBytes)) {
      if ([3, 4, 5, 7].includes(g)) {
        return;
      }
    }
    throw new Error("Changing passwords unsupported");
  }
  function isGoodLarge(number, p) {
    return number.greater((0, big_integer_1.default)(0)) && p.subtract(number).greater((0, big_integer_1.default)(0));
  }
  function numBytesForHash(number) {
    return Buffer.concat([Buffer.alloc(SIZE_FOR_HASH - number.length), number]);
  }
  function bigNumForHash(g) {
    return (0, Helpers_1.readBufferFromBigInt)(g, SIZE_FOR_HASH, false);
  }
  function isGoodModExpFirst(modexp, prime) {
    const diff = prime.subtract(modexp);
    const minDiffBitsCount = 2048 - 64;
    const maxModExpSize = 256;
    return !(diff.lesser((0, big_integer_1.default)(0)) || diff.bitLength().toJSNumber() < minDiffBitsCount || modexp.bitLength().toJSNumber() < minDiffBitsCount || Math.floor((modexp.bitLength().toJSNumber() + 7) / 8) > maxModExpSize);
  }
  function xor(a, b) {
    const length = Math.min(a.length, b.length);
    for (let i = 0; i < length; i++) {
      a[i] = a[i] ^ b[i];
    }
    return a;
  }
  function pbkdf2sha512(password, salt, iterations) {
    return CryptoFile_1.default.pbkdf2Sync(password, salt, iterations, 64, "sha512");
  }
  async function computeHash(algo, password) {
    const hash1 = await (0, Helpers_1.sha256)(Buffer.concat([algo.salt1, Buffer.from(password, "utf-8"), algo.salt1]));
    const hash2 = await (0, Helpers_1.sha256)(Buffer.concat([algo.salt2, hash1, algo.salt2]));
    const hash3 = await pbkdf2sha512(hash2, algo.salt1, 1e5);
    return (0, Helpers_1.sha256)(Buffer.concat([algo.salt2, hash3, algo.salt2]));
  }
  async function computeDigest(algo, password) {
    try {
      checkPrimeAndGood(algo.p, algo.g);
    } catch (e) {
      throw new Error("bad p/g in password");
    }
    const value = (0, Helpers_1.modExp)((0, big_integer_1.default)(algo.g), (0, Helpers_1.readBigIntFromBuffer)(await computeHash(algo, password), false), (0, Helpers_1.readBigIntFromBuffer)(algo.p, false));
    return bigNumForHash(value);
  }
  async function computeCheck(request, password) {
    const algo = request.currentAlgo;
    if (!(algo instanceof tl_1.Api.PasswordKdfAlgoSHA256SHA256PBKDF2HMACSHA512iter100000SHA256ModPow)) {
      throw new Error(`Unsupported password algorithm ${algo === null || algo === void 0 ? void 0 : algo.className}`);
    }
    const srp_B = request.srp_B;
    const srpId = request.srpId;
    if (!srp_B || !srpId) {
      throw new Error(`Undefined srp_b  ${request}`);
    }
    const pwHash = await computeHash(algo, password);
    const p = (0, Helpers_1.readBigIntFromBuffer)(algo.p, false);
    const g = algo.g;
    const B = (0, Helpers_1.readBigIntFromBuffer)(srp_B, false);
    try {
      checkPrimeAndGood(algo.p, g);
    } catch (e) {
      throw new Error("bad /g in password");
    }
    if (!isGoodLarge(B, p)) {
      throw new Error("bad b in check");
    }
    const x = (0, Helpers_1.readBigIntFromBuffer)(pwHash, false);
    const pForHash = numBytesForHash(algo.p);
    const gForHash = bigNumForHash((0, big_integer_1.default)(g));
    const bForHash = numBytesForHash(srp_B);
    const gX = (0, Helpers_1.modExp)((0, big_integer_1.default)(g), x, p);
    const k = (0, Helpers_1.readBigIntFromBuffer)(await (0, Helpers_1.sha256)(Buffer.concat([pForHash, gForHash])), false);
    const kgX = (0, Helpers_1.bigIntMod)(k.multiply(gX), p);
    const generateAndCheckRandom = async () => {
      const randomSize = 256;
      while (true) {
        const random = (0, Helpers_1.generateRandomBytes)(randomSize);
        const a2 = (0, Helpers_1.readBigIntFromBuffer)(random, false);
        const A = (0, Helpers_1.modExp)((0, big_integer_1.default)(g), a2, p);
        if (isGoodModExpFirst(A, p)) {
          const aForHash2 = bigNumForHash(A);
          const u2 = (0, Helpers_1.readBigIntFromBuffer)(await (0, Helpers_1.sha256)(Buffer.concat([aForHash2, bForHash])), false);
          if (u2.greater((0, big_integer_1.default)(0))) {
            return {
              a: a2,
              aForHash: aForHash2,
              u: u2
            };
          }
        }
      }
    };
    const { a, aForHash, u } = await generateAndCheckRandom();
    const gB = (0, Helpers_1.bigIntMod)(B.subtract(kgX), p);
    if (!isGoodModExpFirst(gB, p)) {
      throw new Error("bad gB");
    }
    const ux = u.multiply(x);
    const aUx = a.add(ux);
    const S = (0, Helpers_1.modExp)(gB, aUx, p);
    const [K, pSha, gSha, salt1Sha, salt2Sha] = await Promise.all([
      (0, Helpers_1.sha256)(bigNumForHash(S)),
      (0, Helpers_1.sha256)(pForHash),
      (0, Helpers_1.sha256)(gForHash),
      (0, Helpers_1.sha256)(algo.salt1),
      (0, Helpers_1.sha256)(algo.salt2)
    ]);
    const M1 = await (0, Helpers_1.sha256)(Buffer.concat([
      xor(pSha, gSha),
      salt1Sha,
      salt2Sha,
      aForHash,
      bForHash,
      K
    ]));
    return new tl_1.Api.InputCheckPasswordSRP({
      srpId,
      A: Buffer.from(aForHash),
      M1
    });
  }
  return Password;
}
var hasRequiredMessageButton;
function requireMessageButton() {
  if (hasRequiredMessageButton) return messageButton;
  hasRequiredMessageButton = 1;
  Object.defineProperty(messageButton, "__esModule", { value: true });
  messageButton.MessageButton = void 0;
  const api_12 = requireApi();
  const button_1 = requireButton();
  const Helpers_1 = requireHelpers();
  const Password_1 = requirePassword();
  const inspect_1 = requireInspect();
  class MessageButton {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    constructor(client2, original, chat, bot, msgId) {
      this.button = original;
      this._bot = bot;
      this._chat = chat;
      this._msgId = msgId;
      this._client = client2;
    }
    get client() {
      return this._client;
    }
    get text() {
      return !(this.button instanceof button_1.Button) ? this.button.text : "";
    }
    get data() {
      if (this.button instanceof api_12.Api.KeyboardButtonCallback) {
        return this.button.data;
      }
    }
    get inlineQuery() {
      if (this.button instanceof api_12.Api.KeyboardButtonSwitchInline) {
        return this.button.query;
      }
    }
    get url() {
      if (this.button instanceof api_12.Api.KeyboardButtonUrl) {
        return this.button.url;
      }
    }
    /**
    	     * Emulates the behaviour of clicking this button.
    
    	     If it's a normal `KeyboardButton` with text, a message will be
    	     sent, and the sent `Message <Message>` returned.
    
    	     If it's an inline `KeyboardButtonCallback` with text and data,
    	     it will be "clicked" and the `BotCallbackAnswer` returned.
    
    	     If it's an inline `KeyboardButtonSwitchInline` button, the
    	     `StartBot` will be invoked and the resulting updates
    	     returned.
    
    	     If it's a `KeyboardButtonUrl`, the URL of the button will
    	     be returned.
    
    	     If it's a `KeyboardButtonRequestPhone`, you must indicate that you
    	     want to ``sharePhone=True`` in order to share it. Sharing it is not a
    	     default because it is a privacy concern and could happen accidentally.
    
    	     You may also use ``sharePhone=phone`` to share a specific number, in
    	     which case either `str` or `InputMediaContact` should be used.
    
    	     If it's a `KeyboardButtonRequestGeoLocation`, you must pass a
    	     tuple in ``shareGeo=[longitude, latitude]``. Note that Telegram seems
    	     to have some heuristics to determine impossible locations, so changing
    	     this value a lot quickly may not work as expected. You may also pass a
    	     `InputGeoPoint` if you find the order confusing.
    	     */
    async click({ sharePhone = false, shareGeo = [0, 0], password }) {
      if (this.button instanceof api_12.Api.KeyboardButton) {
        return this._client.sendMessage(this._chat, {
          message: this.button.text,
          parseMode: void 0
        });
      } else if (this.button instanceof api_12.Api.KeyboardButtonCallback) {
        let encryptedPassword;
        if (password != void 0) {
          const pwd = await this.client.invoke(new api_12.Api.account.GetPassword());
          encryptedPassword = await (0, Password_1.computeCheck)(pwd, password);
        }
        const request = new api_12.Api.messages.GetBotCallbackAnswer({
          peer: this._chat,
          msgId: this._msgId,
          data: this.button.data,
          password: encryptedPassword
        });
        try {
          return await this._client.invoke(request);
        } catch (e) {
          if (e.errorMessage == "BOT_RESPONSE_TIMEOUT") {
            return null;
          }
          throw e;
        }
      } else if (this.button instanceof api_12.Api.KeyboardButtonSwitchInline) {
        return this._client.invoke(new api_12.Api.messages.StartBot({
          bot: this._bot,
          peer: this._chat,
          startParam: this.button.query
        }));
      } else if (this.button instanceof api_12.Api.KeyboardButtonUrl) {
        return this.button.url;
      } else if (this.button instanceof api_12.Api.KeyboardButtonGame) {
        const request = new api_12.Api.messages.GetBotCallbackAnswer({
          peer: this._chat,
          msgId: this._msgId,
          game: true
        });
        try {
          return await this._client.invoke(request);
        } catch (e) {
          if (e.errorMessage == "BOT_RESPONSE_TIMEOUT") {
            return null;
          }
          throw e;
        }
      } else if (this.button instanceof api_12.Api.KeyboardButtonRequestPhone) {
        if (!sharePhone) {
          throw new Error("cannot click on phone buttons unless sharePhone=true");
        }
        if (sharePhone == true || typeof sharePhone == "string") {
          const me = await this._client.getMe();
          sharePhone = new api_12.Api.InputMediaContact({
            phoneNumber: (sharePhone == true ? me.phone : sharePhone) || "",
            firstName: me.firstName || "",
            lastName: me.lastName || "",
            vcard: ""
          });
        }
        throw new Error("Not supported for now");
      } else if (this.button instanceof api_12.Api.InputWebFileGeoPointLocation) {
        if (!shareGeo) {
          throw new Error("cannot click on geo buttons unless shareGeo=[longitude, latitude]");
        }
        throw new Error("Not supported for now");
      }
    }
  }
  messageButton.MessageButton = MessageButton;
  return messageButton;
}
var hasRequiredMessage;
function requireMessage() {
  if (hasRequiredMessage) return message;
  hasRequiredMessage = 1;
  var __createBinding = message && message.__createBinding || (Object.create ? (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() {
        return m[k];
      } };
    }
    Object.defineProperty(o, k2, desc);
  }) : (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    o[k2] = m[k];
  }));
  var __setModuleDefault = message && message.__setModuleDefault || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
  }) : function(o, v) {
    o["default"] = v;
  });
  var __importStar = message && message.__importStar || function(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    }
    __setModuleDefault(result, mod);
    return result;
  };
  Object.defineProperty(message, "__esModule", { value: true });
  message.CustomMessage = void 0;
  const senderGetter_1 = requireSenderGetter();
  const api_12 = requireApi();
  const chatGetter_1 = requireChatGetter();
  const utils = __importStar(requireUtils());
  const forward_1 = requireForward();
  const file_1 = requireFile();
  const Helpers_1 = requireHelpers();
  const users_1 = requireUsers();
  const Logger_1 = requireLogger();
  const messageButton_1 = requireMessageButton();
  const inspect_1 = requireInspect();
  class CustomMessage extends senderGetter_1.SenderGetter {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    init({ id, peerId = void 0, date = void 0, out = void 0, mentioned = void 0, mediaUnread = void 0, silent = void 0, post = void 0, fromId = void 0, replyTo = void 0, message: message2 = void 0, fwdFrom = void 0, viaBotId = void 0, media = void 0, replyMarkup = void 0, entities = void 0, views = void 0, editDate = void 0, postAuthor = void 0, groupedId = void 0, fromScheduled = void 0, legacy = void 0, editHide = void 0, pinned = void 0, restrictionReason = void 0, forwards = void 0, replies = void 0, action = void 0, reactions = void 0, noforwards = void 0, ttlPeriod = void 0, _entities = /* @__PURE__ */ new Map() }) {
      if (!id)
        throw new Error("id is a required attribute for Message");
      let senderId = void 0;
      if (fromId) {
        senderId = utils.getPeerId(fromId);
      } else if (peerId) {
        if (post || !out && peerId instanceof api_12.Api.PeerUser) {
          senderId = utils.getPeerId(peerId);
        }
      }
      this._entities = _entities;
      this.out = out;
      this.mentioned = mentioned;
      this.mediaUnread = mediaUnread;
      this.silent = silent;
      this.post = post;
      this.post = post;
      this.fromScheduled = fromScheduled;
      this.legacy = legacy;
      this.editHide = editHide;
      this.ttlPeriod = ttlPeriod;
      this.id = id;
      this.fromId = fromId;
      this.peerId = peerId;
      this.fwdFrom = fwdFrom;
      this.viaBotId = viaBotId;
      this.replyTo = replyTo;
      this.date = date;
      this.message = message2;
      this.media = media instanceof api_12.Api.MessageMediaEmpty ? media : void 0;
      this.replyMarkup = replyMarkup;
      this.entities = entities;
      this.views = views;
      this.forwards = forwards;
      this.replies = replies;
      this.editDate = editDate;
      this.pinned = pinned;
      this.postAuthor = postAuthor;
      this.groupedId = groupedId;
      this.restrictionReason = restrictionReason;
      this.action = action;
      this.noforwards = noforwards;
      this.reactions = reactions;
      this._client = void 0;
      this._text = void 0;
      this._file = void 0;
      this._replyMessage = void 0;
      this._buttons = void 0;
      this._buttonsFlat = void 0;
      this._buttonsCount = 0;
      this._viaBot = void 0;
      this._viaInputBot = void 0;
      this._actionEntities = void 0;
      chatGetter_1.ChatGetter.initChatClass(this, { chatPeer: peerId, broadcast: post });
      senderGetter_1.SenderGetter.initSenderClass(this, {
        senderId: senderId ? (0, Helpers_1.returnBigInt)(senderId) : void 0
      });
      this._forward = void 0;
    }
    constructor(args) {
      super();
      this.init(args);
    }
    _finishInit(client2, entities, inputChat) {
      this._client = client2;
      const cache = client2._entityCache;
      if (this.senderId) {
        [this._sender, this._inputSender] = utils._getEntityPair(this.senderId.toString(), entities, cache);
      }
      if (this.chatId) {
        [this._chat, this._inputChat] = utils._getEntityPair(this.chatId.toString(), entities, cache);
      }
      if (inputChat) {
        this._inputChat = inputChat;
      }
      if (this.viaBotId) {
        [this._viaBot, this._viaInputBot] = utils._getEntityPair(this.viaBotId.toString(), entities, cache);
      }
      if (this.fwdFrom) {
        this._forward = new forward_1.Forward(this._client, this.fwdFrom, entities);
      }
      if (this.action) {
        if (this.action instanceof api_12.Api.MessageActionChatAddUser || this.action instanceof api_12.Api.MessageActionChatCreate) {
          this._actionEntities = this.action.users.map((i) => entities.get(i.toString()));
        } else if (this.action instanceof api_12.Api.MessageActionChatDeleteUser) {
          this._actionEntities = [
            entities.get(this.action.userId.toString())
          ];
        } else if (this.action instanceof api_12.Api.MessageActionChatJoinedByLink) {
          this._actionEntities = [
            entities.get(utils.getPeerId(new api_12.Api.PeerChannel({
              channelId: this.action.inviterId
            })))
          ];
        } else if (this.action instanceof api_12.Api.MessageActionChannelMigrateFrom) {
          this._actionEntities = [
            entities.get(utils.getPeerId(new api_12.Api.PeerChat({ chatId: this.action.chatId })))
          ];
        }
      }
    }
    get client() {
      return this._client;
    }
    get text() {
      if (this._text === void 0 && this._client) {
        if (!this._client.parseMode) {
          this._text = this.message;
        } else {
          this._text = this._client.parseMode.unparse(this.message || "", this.entities || []);
        }
      }
      return this._text || "";
    }
    set text(value) {
      this._text = value;
      if (this._client && this._client.parseMode) {
        [this.message, this.entities] = this._client.parseMode.parse(value);
      } else {
        this.message = value;
        this.entities = [];
      }
    }
    get rawText() {
      return this.message || "";
    }
    /**
     * @param {string} value
     */
    set rawText(value) {
      this.message = value;
      this.entities = [];
      this._text = "";
    }
    get isReply() {
      return !!this.replyTo;
    }
    get forward() {
      return this._forward;
    }
    async _refetchSender() {
      await this._reloadMessage();
    }
    /**
     * Re-fetches this message to reload the sender and chat entities,
     * along with their input versions.
     * @private
     */
    async _reloadMessage() {
      if (!this._client)
        return;
      let msg = void 0;
      try {
        const chat = this.isChannel ? await this.getInputChat() : void 0;
        let temp = await this._client.getMessages(chat, { ids: this.id });
        if (temp) {
          msg = temp[0];
        }
      } catch (e) {
        this._client._log.error("Got error while trying to finish init message with id " + this.id);
        if (this._client._errorHandler) {
          await this._client._errorHandler(e);
        }
        if (this._client._log.canSend(Logger_1.LogLevel.ERROR)) {
          console.error(e);
        }
      }
      if (msg == void 0)
        return;
      this._sender = msg._sender;
      this._inputSender = msg._inputSender;
      this._chat = msg._chat;
      this._inputChat = msg._inputChat;
      this._viaBot = msg._viaBot;
      this._viaInputBot = msg._viaInputBot;
      this._forward = msg._forward;
      this._actionEntities = msg._actionEntities;
    }
    /**
     * Returns a list of lists of `MessageButton <MessageButton>`, if any.
     * Otherwise, it returns `undefined`.
     */
    get buttons() {
      if (!this._buttons && this.replyMarkup) {
        if (!this.inputChat) {
          return;
        }
        try {
          const bot = this._neededMarkupBot();
          this._setButtons(this.inputChat, bot);
        } catch (e) {
          return;
        }
      }
      return this._buttons;
    }
    /**
     * Returns `buttons` when that property fails (this is rarely needed).
     */
    async getButtons() {
      if (!this.buttons && this.replyMarkup) {
        const chat = await this.getInputChat();
        if (!chat)
          return;
        let bot;
        try {
          bot = this._neededMarkupBot();
        } catch (e) {
          await this._reloadMessage();
          bot = this._neededMarkupBot();
        }
        this._setButtons(chat, bot);
      }
      return this._buttons;
    }
    get buttonCount() {
      if (!this._buttonsCount) {
        if (this.replyMarkup instanceof api_12.Api.ReplyInlineMarkup || this.replyMarkup instanceof api_12.Api.ReplyKeyboardMarkup) {
          this._buttonsCount = this.replyMarkup.rows.map((r) => r.buttons.length).reduce(function(a, b) {
            return a + b;
          }, 0);
        } else {
          this._buttonsCount = 0;
        }
      }
      return this._buttonsCount;
    }
    get file() {
      if (!this._file) {
        const media = this.photo || this.document;
        if (media) {
          this._file = new file_1.File(media);
        }
      }
      return this._file;
    }
    get photo() {
      if (this.media instanceof api_12.Api.MessageMediaPhoto) {
        if (this.media.photo instanceof api_12.Api.Photo)
          return this.media.photo;
      } else if (this.action instanceof api_12.Api.MessageActionChatEditPhoto) {
        return this.action.photo;
      } else {
        return this.webPreview && this.webPreview.photo instanceof api_12.Api.Photo ? this.webPreview.photo : void 0;
      }
      return void 0;
    }
    get document() {
      if (this.media instanceof api_12.Api.MessageMediaDocument) {
        if (this.media.document instanceof api_12.Api.Document)
          return this.media.document;
      } else {
        const web = this.webPreview;
        return web && web.document instanceof api_12.Api.Document ? web.document : void 0;
      }
      return void 0;
    }
    get webPreview() {
      if (this.media instanceof api_12.Api.MessageMediaWebPage) {
        if (this.media.webpage instanceof api_12.Api.WebPage)
          return this.media.webpage;
      }
    }
    get audio() {
      return this._documentByAttribute(api_12.Api.DocumentAttributeAudio, (attr) => !attr.voice);
    }
    get voice() {
      return this._documentByAttribute(api_12.Api.DocumentAttributeAudio, (attr) => !!attr.voice);
    }
    get video() {
      return this._documentByAttribute(api_12.Api.DocumentAttributeVideo);
    }
    get videoNote() {
      return this._documentByAttribute(api_12.Api.DocumentAttributeVideo, (attr) => !!attr.roundMessage);
    }
    get gif() {
      return this._documentByAttribute(api_12.Api.DocumentAttributeAnimated);
    }
    get sticker() {
      return this._documentByAttribute(api_12.Api.DocumentAttributeSticker);
    }
    get contact() {
      if (this.media instanceof api_12.Api.MessageMediaContact) {
        return this.media;
      }
    }
    get game() {
      if (this.media instanceof api_12.Api.MessageMediaGame) {
        return this.media.game;
      }
    }
    get geo() {
      if (this.media instanceof api_12.Api.MessageMediaGeo || this.media instanceof api_12.Api.MessageMediaGeoLive || this.media instanceof api_12.Api.MessageMediaVenue) {
        return this.media.geo;
      }
    }
    get invoice() {
      if (this.media instanceof api_12.Api.MessageMediaInvoice) {
        return this.media;
      }
    }
    get poll() {
      if (this.media instanceof api_12.Api.MessageMediaPoll) {
        return this.media;
      }
    }
    get venue() {
      if (this.media instanceof api_12.Api.MessageMediaVenue) {
        return this.media;
      }
    }
    get dice() {
      if (this.media instanceof api_12.Api.MessageMediaDice) {
        return this.media;
      }
    }
    get actionEntities() {
      return this._actionEntities;
    }
    get viaBot() {
      return this._viaBot;
    }
    get viaInputBot() {
      return this._viaInputBot;
    }
    get replyToMsgId() {
      var _a;
      return (_a = this.replyTo) === null || _a === void 0 ? void 0 : _a.replyToMsgId;
    }
    get toId() {
      if (this._client && !this.out && this.isPrivate) {
        return new api_12.Api.PeerUser({
          userId: (0, users_1._selfId)(this._client)
        });
      }
      return this.peerId;
    }
    getEntitiesText(cls) {
      let ent = this.entities;
      if (!ent || ent.length == 0)
        return;
      if (cls) {
        ent = ent.filter((v) => v instanceof cls);
      }
      const texts = utils.getInnerText(this.message || "", ent);
      const zip = (rows) => rows[0].map((_, c) => rows.map((row) => row[c]));
      return zip([ent, texts]);
    }
    async getReplyMessage() {
      if (!this._replyMessage && this._client) {
        if (!this.replyTo)
          return void 0;
        this._replyMessage = (await this._client.getMessages(this.isChannel ? await this.getInputChat() : void 0, {
          ids: new api_12.Api.InputMessageReplyTo({ id: this.id })
        }))[0];
        if (!this._replyMessage) {
          this._replyMessage = (await this._client.getMessages(this.isChannel ? this._inputChat : void 0, {
            ids: this.replyToMsgId
          }))[0];
        }
      }
      return this._replyMessage;
    }
    async respond(params) {
      if (this._client) {
        return this._client.sendMessage(await this.getInputChat(), params);
      }
    }
    async reply(params) {
      if (this._client) {
        params.replyTo = this.id;
        return this._client.sendMessage(await this.getInputChat(), params);
      }
    }
    async forwardTo(entity) {
      if (this._client) {
        entity = await this._client.getInputEntity(entity);
        const params = {
          messages: [this.id],
          fromPeer: await this.getInputChat()
        };
        return this._client.forwardMessages(entity, params);
      }
    }
    async edit(params) {
      const param = params;
      if (this.fwdFrom || !this._client)
        return void 0;
      if (param.linkPreview == void 0) {
        param.linkPreview = !!this.webPreview;
      }
      if (param.buttons == void 0) {
        param.buttons = this.replyMarkup;
      }
      param.message = this.id;
      return this._client.editMessage(await this.getInputChat(), param);
    }
    async delete({ revoke } = { revoke: false }) {
      if (this._client) {
        return this._client.deleteMessages(await this.getInputChat(), [this.id], {
          revoke
        });
      }
    }
    async pin(params) {
      if (this._client) {
        const entity = await this.getInputChat();
        if (entity === void 0) {
          throw Error("Failed to pin message due to cannot get input chat.");
        }
        return this._client.pinMessage(entity, this.id, params);
      }
    }
    async unpin(params) {
      if (this._client) {
        const entity = await this.getInputChat();
        if (entity === void 0) {
          throw Error("Failed to unpin message due to cannot get input chat.");
        }
        return this._client.unpinMessage(entity, this.id, params);
      }
    }
    async downloadMedia(params) {
      if (this._client)
        return this._client.downloadMedia(this, params || {});
    }
    async markAsRead() {
      if (this._client) {
        const entity = await this.getInputChat();
        if (entity === void 0) {
          throw Error(`Failed to mark message id ${this.id} as read due to cannot get input chat.`);
        }
        return this._client.markAsRead(entity, this.id);
      }
    }
    async click({ i, j, text, filter, data, sharePhone, shareGeo, password }) {
      if (!this.client) {
        return;
      }
      if (data) {
        const chat = await this.getInputChat();
        if (!chat) {
          return;
        }
        const button3 = new api_12.Api.KeyboardButtonCallback({
          text: "",
          data
        });
        return await new messageButton_1.MessageButton(this.client, button3, chat, void 0, this.id).click({
          sharePhone,
          shareGeo,
          password
        });
      }
      if (this.poll) {
        let findPoll = function(answers) {
          if (i != void 0) {
            if (Array.isArray(i)) {
              const corrects = [];
              for (let x = 0; x < i.length; x++) {
                corrects.push(answers[x].option);
              }
              return corrects;
            }
            return [answers[i].option];
          }
          if (text != void 0) {
            if (typeof text == "function") {
              for (const answer of answers) {
                if (text(answer.text)) {
                  return [answer.option];
                }
              }
            } else {
              for (const answer of answers) {
                if (answer.text.text == text) {
                  return [answer.option];
                }
              }
            }
            return;
          }
          if (filter != void 0) {
            for (const answer of answers) {
              if (filter(answer)) {
                return [answer.option];
              }
            }
            return;
          }
        };
        const options = findPoll(this.poll.poll.answers) || [];
        return await this.client.invoke(new api_12.Api.messages.SendVote({
          peer: this.inputChat,
          msgId: this.id,
          options
        }));
      }
      if (!await this.getButtons()) {
        return;
      }
      function findButton(self2) {
        if (!self2._buttonsFlat || !self2._buttons) {
          return;
        }
        if (Array.isArray(i)) {
          i = i[0];
        }
        if (text != void 0) {
          if (typeof text == "function") {
            for (const button3 of self2._buttonsFlat) {
              if (text(button3.text)) {
                return button3;
              }
            }
          } else {
            for (const button3 of self2._buttonsFlat) {
              if (button3.text == text) {
                return button3;
              }
            }
          }
          return;
        }
        if (filter != void 0) {
          for (const button3 of self2._buttonsFlat) {
            if (filter(button3)) {
              return button3;
            }
          }
          return;
        }
        if (i == void 0) {
          i = 0;
        }
        if (j == void 0) {
          return self2._buttonsFlat[i];
        } else {
          return self2._buttons[i][j];
        }
      }
      const button2 = findButton(this);
      if (button2) {
        return await button2.click({
          sharePhone,
          shareGeo,
          password
        });
      }
    }
    /**
     * Helper methods to set the buttons given the input sender and chat.
     */
    _setButtons(chat, bot) {
      if (this.client && (this.replyMarkup instanceof api_12.Api.ReplyInlineMarkup || this.replyMarkup instanceof api_12.Api.ReplyKeyboardMarkup)) {
        this._buttons = [];
        this._buttonsFlat = [];
        for (const row of this.replyMarkup.rows) {
          const tmp = [];
          for (const button2 of row.buttons) {
            const btn = new messageButton_1.MessageButton(this.client, button2, chat, bot, this.id);
            tmp.push(btn);
            this._buttonsFlat.push(btn);
          }
          this._buttons.push(tmp);
        }
      }
    }
    /**
    	     *Returns the input peer of the bot that's needed for the reply markup.
    
    	     This is necessary for `KeyboardButtonSwitchInline` since we need
    	     to know what bot we want to start. Raises ``Error`` if the bot
    	     cannot be found but is needed. Returns `None` if it's not needed.
    	     */
    _neededMarkupBot() {
      if (!this.client || this.replyMarkup == void 0) {
        return;
      }
      if (!(this.replyMarkup instanceof api_12.Api.ReplyInlineMarkup || this.replyMarkup instanceof api_12.Api.ReplyKeyboardMarkup)) {
        return;
      }
      for (const row of this.replyMarkup.rows) {
        for (const button2 of row.buttons) {
          if (button2 instanceof api_12.Api.KeyboardButtonSwitchInline) {
            if (button2.samePeer || !this.viaBotId) {
              const bot = this._inputSender;
              if (!bot)
                throw new Error("No input sender");
              return bot;
            } else {
              const ent = this.client._entityCache.get(this.viaBotId);
              if (!ent)
                throw new Error("No input sender");
              return ent;
            }
          }
        }
      }
    }
    // TODO fix this
    _documentByAttribute(kind, condition) {
      const doc = this.document;
      if (doc) {
        for (const attr of doc.attributes) {
          if (attr instanceof kind) {
            if (condition == void 0 || typeof condition == "function" && condition(attr)) {
              return doc;
            }
            return void 0;
          }
        }
      }
    }
  }
  message.CustomMessage = CustomMessage;
  return message;
}
var hasRequiredPatched;
function requirePatched() {
  if (hasRequiredPatched) return patched;
  hasRequiredPatched = 1;
  Object.defineProperty(patched, "__esModule", { value: true });
  patched.patchAll = patchAll;
  const api_12 = requireApi();
  const message_1 = requireMessage();
  function getGetter(obj, prop) {
    while (obj) {
      let getter = Object.getOwnPropertyDescriptor(obj, prop);
      if (getter && getter.get) {
        return getter.get;
      }
      obj = Object.getPrototypeOf(obj);
    }
  }
  function getSetter(obj, prop) {
    while (obj) {
      let getter = Object.getOwnPropertyDescriptor(obj, prop);
      if (getter && getter.set) {
        return getter.set;
      }
      obj = Object.getPrototypeOf(obj);
    }
  }
  const getInstanceMethods = (obj) => {
    let keys = {
      methods: /* @__PURE__ */ new Set(),
      setters: /* @__PURE__ */ new Set(),
      getters: /* @__PURE__ */ new Set()
    };
    let topObject = obj;
    const mapAllMethods = (property) => {
      const getter = getGetter(topObject, property);
      const setter = getSetter(topObject, property);
      if (getter) {
        keys["getters"].add(property);
      } else if (setter) {
        keys["setters"].add(property);
      } else {
        if (!(property == "constructor")) {
          keys["methods"].add(property);
        }
      }
    };
    do {
      Object.getOwnPropertyNames(obj).map(mapAllMethods);
      obj = Object.getPrototypeOf(obj);
    } while (
      // not the the Object prototype methods (hasOwnProperty, etc...)
      obj && Object.getPrototypeOf(obj)
    );
    return keys;
  };
  function patchClass(clazz) {
    const { getters, setters, methods } = getInstanceMethods(message_1.CustomMessage.prototype);
    for (const getter of getters) {
      Object.defineProperty(clazz.prototype, getter, {
        get: getGetter(message_1.CustomMessage.prototype, getter)
      });
    }
    for (const setter of setters) {
      Object.defineProperty(clazz.prototype, setter, {
        set: getSetter(message_1.CustomMessage.prototype, setter)
      });
    }
    for (const method of methods) {
      clazz.prototype[method] = message_1.CustomMessage.prototype[method];
    }
  }
  function patchAll() {
    patchClass(api_12.Api.Message);
    patchClass(api_12.Api.MessageService);
    patchClass(api_12.Api.MessageEmpty);
  }
  return patched;
}
var hasRequiredTl;
function requireTl() {
  if (hasRequiredTl) return tl;
  hasRequiredTl = 1;
  (function(exports$1) {
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.serializeDate = exports$1.serializeBytes = exports$1.Api = void 0;
    const api_12 = requireApi();
    Object.defineProperty(exports$1, "Api", { enumerable: true, get: function() {
      return api_12.Api;
    } });
    const patched_1 = requirePatched();
    (0, patched_1.patchAll)();
    var generationHelpers_1 = requireGenerationHelpers();
    Object.defineProperty(exports$1, "serializeBytes", { enumerable: true, get: function() {
      return generationHelpers_1.serializeBytes;
    } });
    Object.defineProperty(exports$1, "serializeDate", { enumerable: true, get: function() {
      return generationHelpers_1.serializeDate;
    } });
  })(tl);
  return tl;
}
var TelegramClient = {};
var telegramBaseClient = {};
var connection = {};
var Connection = {};
var extensions = {};
var BinaryWriter = {};
var hasRequiredBinaryWriter;
function requireBinaryWriter() {
  if (hasRequiredBinaryWriter) return BinaryWriter;
  hasRequiredBinaryWriter = 1;
  Object.defineProperty(BinaryWriter, "__esModule", { value: true });
  BinaryWriter.BinaryWriter = void 0;
  let BinaryWriter$1 = class BinaryWriter {
    constructor(stream) {
      this._buffers = [stream];
    }
    write(buffer) {
      this._buffers.push(buffer);
    }
    getValue() {
      return Buffer.concat(this._buffers);
    }
  };
  BinaryWriter.BinaryWriter = BinaryWriter$1;
  return BinaryWriter;
}
var BinaryReader = {};
var errors = {};
var RPCBaseErrors = {};
var hasRequiredRPCBaseErrors;
function requireRPCBaseErrors() {
  if (hasRequiredRPCBaseErrors) return RPCBaseErrors;
  hasRequiredRPCBaseErrors = 1;
  Object.defineProperty(RPCBaseErrors, "__esModule", { value: true });
  RPCBaseErrors.TimedOutError = RPCBaseErrors.ServerError = RPCBaseErrors.FloodError = RPCBaseErrors.AuthKeyError = RPCBaseErrors.NotFoundError = RPCBaseErrors.ForbiddenError = RPCBaseErrors.UnauthorizedError = RPCBaseErrors.BadRequestError = RPCBaseErrors.InvalidDCError = RPCBaseErrors.RPCError = void 0;
  const ts_custom_error_1 = require$$0;
  class RPCError extends ts_custom_error_1.CustomError {
    constructor(message2, request, code) {
      super("{0}: {1}{2}".replace("{0}", (code === null || code === void 0 ? void 0 : code.toString()) || "").replace("{1}", message2 || "").replace("{2}", RPCError._fmtRequest(request)));
      this.code = code;
      this.errorMessage = message2;
    }
    static _fmtRequest(request) {
      if (request) {
        return ` (caused by ${request.className})`;
      } else {
        return "";
      }
    }
  }
  RPCBaseErrors.RPCError = RPCError;
  class InvalidDCError extends RPCError {
    constructor(message2, request, code) {
      super(message2, request, code);
      this.code = code || 303;
      this.errorMessage = message2 || "ERROR_SEE_OTHER";
    }
  }
  RPCBaseErrors.InvalidDCError = InvalidDCError;
  class BadRequestError extends RPCError {
    constructor() {
      super(...arguments);
      this.code = 400;
      this.errorMessage = "BAD_REQUEST";
    }
  }
  RPCBaseErrors.BadRequestError = BadRequestError;
  class UnauthorizedError extends RPCError {
    constructor() {
      super(...arguments);
      this.code = 401;
      this.errorMessage = "UNAUTHORIZED";
    }
  }
  RPCBaseErrors.UnauthorizedError = UnauthorizedError;
  class ForbiddenError extends RPCError {
    constructor() {
      super(...arguments);
      this.code = 403;
      this.errorMessage = "FORBIDDEN";
    }
  }
  RPCBaseErrors.ForbiddenError = ForbiddenError;
  class NotFoundError extends RPCError {
    constructor() {
      super(...arguments);
      this.code = 404;
      this.errorMessage = "NOT_FOUND";
    }
  }
  RPCBaseErrors.NotFoundError = NotFoundError;
  class AuthKeyError extends RPCError {
    constructor() {
      super(...arguments);
      this.code = 406;
      this.errorMessage = "AUTH_KEY";
    }
  }
  RPCBaseErrors.AuthKeyError = AuthKeyError;
  class FloodError extends RPCError {
    constructor() {
      super(...arguments);
      this.code = 420;
      this.errorMessage = "FLOOD";
    }
  }
  RPCBaseErrors.FloodError = FloodError;
  class ServerError extends RPCError {
    constructor() {
      super(...arguments);
      this.code = 500;
      this.errorMessage = "INTERNAL";
    }
  }
  RPCBaseErrors.ServerError = ServerError;
  class TimedOutError extends RPCError {
    constructor() {
      super(...arguments);
      this.code = 503;
      this.errorMessage = "Timeout";
    }
  }
  RPCBaseErrors.TimedOutError = TimedOutError;
  return RPCBaseErrors;
}
var RPCErrorList = {};
var hasRequiredRPCErrorList;
function requireRPCErrorList() {
  if (hasRequiredRPCErrorList) return RPCErrorList;
  hasRequiredRPCErrorList = 1;
  Object.defineProperty(RPCErrorList, "__esModule", { value: true });
  RPCErrorList.rpcErrorRe = RPCErrorList.MsgWaitError = RPCErrorList.EmailUnconfirmedError = RPCErrorList.NetworkMigrateError = RPCErrorList.FileMigrateError = RPCErrorList.FloodTestPhoneWaitError = RPCErrorList.FloodWaitError = RPCErrorList.SlowModeWaitError = RPCErrorList.PhoneMigrateError = RPCErrorList.UserMigrateError = void 0;
  const RPCBaseErrors_1 = requireRPCBaseErrors();
  class UserMigrateError extends RPCBaseErrors_1.InvalidDCError {
    constructor(args) {
      const newDc = Number(args.capture || 0);
      super(`The user whose identity is being used to execute queries is associated with DC ${newDc}` + RPCBaseErrors_1.RPCError._fmtRequest(args.request), args.request);
      this.message = `The user whose identity is being used to execute queries is associated with DC ${newDc}` + RPCBaseErrors_1.RPCError._fmtRequest(args.request);
      this.newDc = newDc;
    }
  }
  RPCErrorList.UserMigrateError = UserMigrateError;
  class PhoneMigrateError extends RPCBaseErrors_1.InvalidDCError {
    constructor(args) {
      const newDc = Number(args.capture || 0);
      super(`The phone number a user is trying to use for authorization is associated with DC ${newDc}` + RPCBaseErrors_1.RPCError._fmtRequest(args.request), args.request);
      this.message = `The phone number a user is trying to use for authorization is associated with DC ${newDc}` + RPCBaseErrors_1.RPCError._fmtRequest(args.request);
      this.newDc = newDc;
    }
  }
  RPCErrorList.PhoneMigrateError = PhoneMigrateError;
  class SlowModeWaitError extends RPCBaseErrors_1.FloodError {
    constructor(args) {
      const seconds = Number(args.capture || 0);
      super(`A wait of ${seconds} seconds is required before sending another message in this chat` + RPCBaseErrors_1.RPCError._fmtRequest(args.request), args.request);
      this.message = `A wait of ${seconds} seconds is required before sending another message in this chat` + RPCBaseErrors_1.RPCError._fmtRequest(args.request);
      this.seconds = seconds;
    }
  }
  RPCErrorList.SlowModeWaitError = SlowModeWaitError;
  class FloodWaitError extends RPCBaseErrors_1.FloodError {
    constructor(args) {
      const seconds = Number(args.capture || 0);
      super(`A wait of ${seconds} seconds is required` + RPCBaseErrors_1.RPCError._fmtRequest(args.request), args.request);
      this.message = `A wait of ${seconds} seconds is required` + RPCBaseErrors_1.RPCError._fmtRequest(args.request);
      this.seconds = seconds;
    }
  }
  RPCErrorList.FloodWaitError = FloodWaitError;
  class FloodTestPhoneWaitError extends RPCBaseErrors_1.FloodError {
    constructor(args) {
      const seconds = Number(args.capture || 0);
      super(`A wait of ${seconds} seconds is required in the test servers` + RPCBaseErrors_1.RPCError._fmtRequest(args.request), args.request);
      this.message = `A wait of ${seconds} seconds is required in the test servers` + RPCBaseErrors_1.RPCError._fmtRequest(args.request);
      this.seconds = seconds;
    }
  }
  RPCErrorList.FloodTestPhoneWaitError = FloodTestPhoneWaitError;
  class FileMigrateError extends RPCBaseErrors_1.InvalidDCError {
    constructor(args) {
      const newDc = Number(args.capture || 0);
      super(`The file to be accessed is currently stored in DC ${newDc}` + RPCBaseErrors_1.RPCError._fmtRequest(args.request), args.request);
      this.message = `The file to be accessed is currently stored in DC ${newDc}` + RPCBaseErrors_1.RPCError._fmtRequest(args.request);
      this.newDc = newDc;
    }
  }
  RPCErrorList.FileMigrateError = FileMigrateError;
  class NetworkMigrateError extends RPCBaseErrors_1.InvalidDCError {
    constructor(args) {
      const newDc = Number(args.capture || 0);
      super(`The source IP address is associated with DC ${newDc}` + RPCBaseErrors_1.RPCError._fmtRequest(args.request), args.request);
      this.message = `The source IP address is associated with DC ${newDc}` + RPCBaseErrors_1.RPCError._fmtRequest(args.request);
      this.newDc = newDc;
    }
  }
  RPCErrorList.NetworkMigrateError = NetworkMigrateError;
  class EmailUnconfirmedError extends RPCBaseErrors_1.BadRequestError {
    constructor(args) {
      const codeLength = Number(args.capture || 0);
      super(`Email unconfirmed, the length of the code must be ${codeLength}${RPCBaseErrors_1.RPCError._fmtRequest(args.request)}`, args.request, 400);
      this.message = `Email unconfirmed, the length of the code must be ${codeLength}${RPCBaseErrors_1.RPCError._fmtRequest(args.request)}`;
      this.codeLength = codeLength;
    }
  }
  RPCErrorList.EmailUnconfirmedError = EmailUnconfirmedError;
  class MsgWaitError extends RPCBaseErrors_1.FloodError {
    constructor(args) {
      super(`Message failed to be sent.${RPCBaseErrors_1.RPCError._fmtRequest(args.request)}`, args.request);
      this.message = `Message failed to be sent.${RPCBaseErrors_1.RPCError._fmtRequest(args.request)}`;
    }
  }
  RPCErrorList.MsgWaitError = MsgWaitError;
  RPCErrorList.rpcErrorRe = /* @__PURE__ */ new Map([
    [/FILE_MIGRATE_(\d+)/, FileMigrateError],
    [/FLOOD_TEST_PHONE_WAIT_(\d+)/, FloodTestPhoneWaitError],
    [/FLOOD_WAIT_(\d+)/, FloodWaitError],
    [/FLOOD_PREMIUM_WAIT_(\d+)/, FloodWaitError],
    [/MSG_WAIT_(.*)/, MsgWaitError],
    [/PHONE_MIGRATE_(\d+)/, PhoneMigrateError],
    [/SLOWMODE_WAIT_(\d+)/, SlowModeWaitError],
    [/USER_MIGRATE_(\d+)/, UserMigrateError],
    [/NETWORK_MIGRATE_(\d+)/, NetworkMigrateError],
    [/EMAIL_UNCONFIRMED_(\d+)/, EmailUnconfirmedError]
  ]);
  return RPCErrorList;
}
var Common = {};
var hasRequiredCommon$1;
function requireCommon$1() {
  if (hasRequiredCommon$1) return Common;
  hasRequiredCommon$1 = 1;
  Object.defineProperty(Common, "__esModule", { value: true });
  Common.BadMessageError = Common.CdnFileTamperedError = Common.SecurityError = Common.InvalidBufferError = Common.InvalidChecksumError = Common.TypeNotFoundError = Common.ReadCancelledError = void 0;
  class ReadCancelledError extends Error {
    constructor() {
      super("The read operation was cancelled.");
    }
  }
  Common.ReadCancelledError = ReadCancelledError;
  class TypeNotFoundError extends Error {
    constructor(invalidConstructorId, remaining) {
      super(`Could not find a matching Constructor ID for the TLObject that was supposed to be
        read with ID ${invalidConstructorId}. Most likely, a TLObject was trying to be read when
         it should not be read. Remaining bytes: ${remaining.length}`);
      if (typeof alert !== "undefined") {
        alert(`Missing MTProto Entity: Please, make sure to add TL definition for ID ${invalidConstructorId}`);
      }
      this.invalidConstructorId = invalidConstructorId;
      this.remaining = remaining;
    }
  }
  Common.TypeNotFoundError = TypeNotFoundError;
  class InvalidChecksumError extends Error {
    constructor(checksum, validChecksum) {
      super(`Invalid checksum (${checksum} when ${validChecksum} was expected). This packet should be skipped.`);
      this.checksum = checksum;
      this.validChecksum = validChecksum;
    }
  }
  Common.InvalidChecksumError = InvalidChecksumError;
  class InvalidBufferError extends Error {
    constructor(payload) {
      let code = void 0;
      if (payload.length === 4) {
        code = -payload.readInt32LE(0);
        super(`Invalid response buffer (HTTP code ${code})`);
      } else {
        super(`Invalid response buffer (too short ${payload})`);
      }
      this.code = code;
      this.payload = payload;
    }
  }
  Common.InvalidBufferError = InvalidBufferError;
  class SecurityError extends Error {
    constructor(...args) {
      if (!args.length) {
        args = ["A security check failed."];
      }
      super(...args);
    }
  }
  Common.SecurityError = SecurityError;
  class CdnFileTamperedError extends SecurityError {
    constructor() {
      super("The CDN file has been altered and its download cancelled.");
    }
  }
  Common.CdnFileTamperedError = CdnFileTamperedError;
  class BadMessageError extends Error {
    constructor(request, code) {
      let errorMessage = BadMessageError.ErrorMessages[code] || `Unknown error code (this should not happen): ${code}.`;
      errorMessage += `  Caused by ${request.className}`;
      super(errorMessage);
      this.errorMessage = errorMessage;
      this.code = code;
    }
  }
  Common.BadMessageError = BadMessageError;
  BadMessageError.ErrorMessages = {
    16: "msg_id too low (most likely, client time is wrong it would be worthwhile to synchronize it using msg_id notifications and re-send the original message with the “correct” msg_id or wrap it in a container with a new msg_id if the original message had waited too long on the client to be transmitted).",
    17: "msg_id too high (similar to the previous case, the client time has to be synchronized, and the message re-sent with the correct msg_id).",
    18: "Incorrect two lower order msg_id bits (the server expects client message msg_id to be divisible by 4).",
    19: "Container msg_id is the same as msg_id of a previously received message (this must never happen).",
    20: "Message too old, and it cannot be verified whether the server has received a message with this msg_id or not.",
    32: "msg_seqno too low (the server has already received a message with a lower msg_id but with either a higher or an equal and odd seqno).",
    33: "msg_seqno too high (similarly, there is a message with a higher msg_id but with either a lower or an equal and odd seqno).",
    34: "An even msg_seqno expected (irrelevant message), but odd received.",
    35: "Odd msg_seqno expected (relevant message), but even received.",
    48: "Incorrect server salt (in this case, the bad_server_salt response is received with the correct salt, and the message is to be re-sent with it).",
    64: "Invalid container."
  };
  return Common;
}
var hasRequiredErrors;
function requireErrors() {
  if (hasRequiredErrors) return errors;
  hasRequiredErrors = 1;
  (function(exports$1) {
    var __createBinding = errors && errors.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = errors && errors.__exportStar || function(m, exports$12) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports$12, p)) __createBinding(exports$12, m, p);
    };
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.RPCMessageToError = RPCMessageToError;
    const RPCBaseErrors_1 = requireRPCBaseErrors();
    const RPCErrorList_1 = requireRPCErrorList();
    function RPCMessageToError(rpcError, request) {
      for (const [msgRegex, Cls] of RPCErrorList_1.rpcErrorRe) {
        const m = rpcError.errorMessage.match(msgRegex);
        if (m) {
          const capture = m.length === 2 ? parseInt(m[1]) : null;
          return new Cls({ request, capture });
        }
      }
      return new RPCBaseErrors_1.RPCError(rpcError.errorMessage, request, rpcError.errorCode);
    }
    __exportStar(requireCommon$1(), exports$1);
    __exportStar(requireRPCBaseErrors(), exports$1);
    __exportStar(requireRPCErrorList(), exports$1);
  })(errors);
  return errors;
}
var core = {};
var TLMessage = {};
var hasRequiredTLMessage;
function requireTLMessage() {
  if (hasRequiredTLMessage) return TLMessage;
  hasRequiredTLMessage = 1;
  Object.defineProperty(TLMessage, "__esModule", { value: true });
  TLMessage.TLMessage = void 0;
  let TLMessage$1 = class TLMessage {
    constructor(msgId, seqNo, obj) {
      this.msgId = msgId;
      this.seqNo = seqNo;
      this.obj = obj;
      this.classType = "constructor";
    }
  };
  TLMessage.TLMessage = TLMessage$1;
  TLMessage$1.SIZE_OVERHEAD = 12;
  TLMessage$1.classType = "constructor";
  return TLMessage;
}
var RPCResult = {};
var hasRequiredRPCResult;
function requireRPCResult() {
  if (hasRequiredRPCResult) return RPCResult;
  hasRequiredRPCResult = 1;
  Object.defineProperty(RPCResult, "__esModule", { value: true });
  RPCResult.RPCResult = void 0;
  const api_12 = requireApi();
  const _1 = requireCore();
  let RPCResult$1 = class RPCResult2 {
    constructor(reqMsgId, body, error) {
      this.CONSTRUCTOR_ID = 4082920705;
      this.reqMsgId = reqMsgId;
      this.body = body;
      this.error = error;
      this.classType = "constructor";
    }
    static async fromReader(reader) {
      const msgId = reader.readLong();
      const innerCode = reader.readInt(false);
      if (innerCode === api_12.Api.RpcError.CONSTRUCTOR_ID) {
        return new RPCResult2(msgId, void 0, api_12.Api.RpcError.fromReader(reader));
      }
      if (innerCode === _1.GZIPPacked.CONSTRUCTOR_ID) {
        return new RPCResult2(msgId, (await _1.GZIPPacked.fromReader(reader)).data);
      }
      reader.seek(-4);
      return new RPCResult2(msgId, reader.read(), void 0);
    }
  };
  RPCResult.RPCResult = RPCResult$1;
  RPCResult$1.CONSTRUCTOR_ID = 4082920705;
  RPCResult$1.classType = "constructor";
  return RPCResult;
}
var MessageContainer = {};
var hasRequiredMessageContainer;
function requireMessageContainer() {
  if (hasRequiredMessageContainer) return MessageContainer;
  hasRequiredMessageContainer = 1;
  Object.defineProperty(MessageContainer, "__esModule", { value: true });
  MessageContainer.MessageContainer = void 0;
  const TLMessage_1 = requireTLMessage();
  let MessageContainer$1 = class MessageContainer2 {
    constructor(messages2) {
      this.CONSTRUCTOR_ID = 1945237724;
      this.messages = messages2;
      this.classType = "constructor";
    }
    static async fromReader(reader) {
      const messages2 = [];
      const length = reader.readInt();
      for (let x = 0; x < length; x++) {
        const msgId = reader.readLong();
        const seqNo = reader.readInt();
        const length2 = reader.readInt();
        const before = reader.tellPosition();
        const obj = reader.tgReadObject();
        reader.setPosition(before + length2);
        const tlMessage = new TLMessage_1.TLMessage(msgId, seqNo, obj);
        messages2.push(tlMessage);
      }
      return new MessageContainer2(messages2);
    }
  };
  MessageContainer.MessageContainer = MessageContainer$1;
  MessageContainer$1.CONSTRUCTOR_ID = 1945237724;
  MessageContainer$1.classType = "constructor";
  MessageContainer$1.MAXIMUM_SIZE = 1044456 - 8;
  MessageContainer$1.MAXIMUM_LENGTH = 100;
  return MessageContainer;
}
var GZIPPacked = {};
var hasRequiredGZIPPacked;
function requireGZIPPacked() {
  if (hasRequiredGZIPPacked) return GZIPPacked;
  hasRequiredGZIPPacked = 1;
  Object.defineProperty(GZIPPacked, "__esModule", { value: true });
  GZIPPacked.GZIPPacked = void 0;
  const __1 = requireTl();
  const pako_1 = requirePako();
  let GZIPPacked$1 = class GZIPPacked2 {
    constructor(data) {
      this.data = data;
      this.CONSTRUCTOR_ID = 812830625;
      this.classType = "constructor";
    }
    static async gzipIfSmaller(contentRelated, data) {
      if (contentRelated && data.length > 512) {
        const gzipped = await new GZIPPacked2(data).toBytes();
        if (gzipped.length < data.length) {
          return gzipped;
        }
      }
      return data;
    }
    static gzip(input) {
      return Buffer.from(input);
    }
    static ungzip(input) {
      return Buffer.from((0, pako_1.inflate)(input));
    }
    async toBytes() {
      const g = Buffer.alloc(4);
      g.writeUInt32LE(GZIPPacked2.CONSTRUCTOR_ID, 0);
      return Buffer.concat([
        g,
        (0, __1.serializeBytes)(await GZIPPacked2.gzip(this.data))
      ]);
    }
    static async read(reader) {
      const constructor = reader.readInt(false);
      if (constructor !== GZIPPacked2.CONSTRUCTOR_ID) {
        throw new Error("not equal");
      }
      return GZIPPacked2.gzip(reader.tgReadBytes());
    }
    static async fromReader(reader) {
      const data = reader.tgReadBytes();
      return new GZIPPacked2(await GZIPPacked2.ungzip(data));
    }
  };
  GZIPPacked.GZIPPacked = GZIPPacked$1;
  GZIPPacked$1.CONSTRUCTOR_ID = 812830625;
  GZIPPacked$1.classType = "constructor";
  return GZIPPacked;
}
var hasRequiredCore;
function requireCore() {
  if (hasRequiredCore) return core;
  hasRequiredCore = 1;
  (function(exports$1) {
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.GZIPPacked = exports$1.MessageContainer = exports$1.TLMessage = exports$1.RPCResult = exports$1.coreObjects = void 0;
    const TLMessage_1 = requireTLMessage();
    Object.defineProperty(exports$1, "TLMessage", { enumerable: true, get: function() {
      return TLMessage_1.TLMessage;
    } });
    const RPCResult_1 = requireRPCResult();
    Object.defineProperty(exports$1, "RPCResult", { enumerable: true, get: function() {
      return RPCResult_1.RPCResult;
    } });
    const MessageContainer_1 = requireMessageContainer();
    Object.defineProperty(exports$1, "MessageContainer", { enumerable: true, get: function() {
      return MessageContainer_1.MessageContainer;
    } });
    const GZIPPacked_1 = requireGZIPPacked();
    Object.defineProperty(exports$1, "GZIPPacked", { enumerable: true, get: function() {
      return GZIPPacked_1.GZIPPacked;
    } });
    exports$1.coreObjects = /* @__PURE__ */ new Map([
      [RPCResult_1.RPCResult.CONSTRUCTOR_ID, RPCResult_1.RPCResult],
      [GZIPPacked_1.GZIPPacked.CONSTRUCTOR_ID, GZIPPacked_1.GZIPPacked],
      [MessageContainer_1.MessageContainer.CONSTRUCTOR_ID, MessageContainer_1.MessageContainer]
    ]);
  })(core);
  return core;
}
var AllTLObjects = {};
var hasRequiredAllTLObjects;
function requireAllTLObjects() {
  if (hasRequiredAllTLObjects) return AllTLObjects;
  hasRequiredAllTLObjects = 1;
  Object.defineProperty(AllTLObjects, "__esModule", { value: true });
  AllTLObjects.tlobjects = AllTLObjects.LAYER = void 0;
  AllTLObjects.LAYER = 198;
  const _1 = requireTl();
  const tlobjects = {};
  AllTLObjects.tlobjects = tlobjects;
  for (const tl2 of Object.values(_1.Api)) {
    if ("CONSTRUCTOR_ID" in tl2) {
      tlobjects[tl2.CONSTRUCTOR_ID] = tl2;
    } else {
      for (const sub of Object.values(tl2)) {
        tlobjects[sub.CONSTRUCTOR_ID] = sub;
      }
    }
  }
  return AllTLObjects;
}
var hasRequiredBinaryReader;
function requireBinaryReader() {
  if (hasRequiredBinaryReader) return BinaryReader;
  hasRequiredBinaryReader = 1;
  Object.defineProperty(BinaryReader, "__esModule", { value: true });
  BinaryReader.BinaryReader = void 0;
  const errors_1 = requireErrors();
  const core_1 = requireCore();
  const AllTLObjects_1 = requireAllTLObjects();
  const Helpers_1 = requireHelpers();
  let BinaryReader$1 = class BinaryReader {
    /**
     * Small utility class to read binary data.
     * @param data {Buffer}
     */
    constructor(data) {
      this.stream = data;
      this._last = void 0;
      this.offset = 0;
    }
    // region Reading
    // "All numbers are written as little endian."
    // https://core.telegram.org/mtproto
    /**
     * Reads a single byte value.
     */
    readByte() {
      return this.read(1)[0];
    }
    /**
     * Reads an integer (4 bytes or 32 bits) value.
     * @param signed {Boolean}
     */
    readInt(signed = true) {
      let res;
      if (signed) {
        res = this.stream.readInt32LE(this.offset);
      } else {
        res = this.stream.readUInt32LE(this.offset);
      }
      this.offset += 4;
      return res;
    }
    /**
     * Reads a long integer (8 bytes or 64 bits) value.
     * @param signed
     * @returns {BigInteger}
     */
    readLong(signed = true) {
      return this.readLargeInt(64, signed);
    }
    /**
     * Reads a real floating point (4 bytes) value.
     * @returns {number}
     */
    readFloat() {
      return this.read(4).readFloatLE(0);
    }
    /**
     * Reads a real floating point (8 bytes) value.
     * @returns {BigInteger}
     */
    readDouble() {
      return this.read(8).readDoubleLE(0);
    }
    /**
     * Reads a n-bits long integer value.
     * @param bits
     * @param signed {Boolean}
     */
    readLargeInt(bits, signed = true) {
      const buffer = this.read(Math.floor(bits / 8));
      return (0, Helpers_1.readBigIntFromBuffer)(buffer, true, signed);
    }
    /**
     * Read the given amount of bytes, or -1 to read all remaining.
     * @param length {number}
     * @param checkLength {boolean} whether to check if the length overflows or not.
     */
    read(length = -1, checkLength = true) {
      if (length === -1) {
        length = this.stream.length - this.offset;
      }
      const result = this.stream.slice(this.offset, this.offset + length);
      this.offset += length;
      if (checkLength && result.length !== length) {
        throw Error(`No more data left to read (need ${length}, got ${result.length}: ${result}); last read ${this._last}`);
      }
      this._last = result;
      return result;
    }
    /**
     * Gets the byte array representing the current buffer as a whole.
     * @returns {Buffer}
     */
    getBuffer() {
      return this.stream;
    }
    // endregion
    // region Telegram custom reading
    /**
     * Reads a Telegram-encoded byte array, without the need of
     * specifying its length.
     * @returns {Buffer}
     */
    tgReadBytes() {
      const firstByte = this.readByte();
      let padding;
      let length;
      if (firstByte === 254) {
        length = this.readByte() | this.readByte() << 8 | this.readByte() << 16;
        padding = length % 4;
      } else {
        length = firstByte;
        padding = (length + 1) % 4;
      }
      const data = this.read(length);
      if (padding > 0) {
        padding = 4 - padding;
        this.read(padding);
      }
      return data;
    }
    /**
     * Reads a Telegram-encoded string.
     * @returns {string}
     */
    tgReadString() {
      return this.tgReadBytes().toString("utf-8");
    }
    /**
     * Reads a Telegram boolean value.
     * @returns {boolean}
     */
    tgReadBool() {
      const value = this.readInt(false);
      if (value === 2574415285) {
        return true;
      } else if (value === 3162085175) {
        return false;
      } else {
        throw new Error(`Invalid boolean code ${value.toString(16)}`);
      }
    }
    /**
     * Reads and converts Unix time (used by Telegram)
     * into a Javascript {Date} object.
     * @returns {Date}
     */
    tgReadDate() {
      const value = this.readInt();
      return new Date(value * 1e3);
    }
    /**
     * Reads a Telegram object.
     */
    tgReadObject() {
      const constructorId = this.readInt(false);
      let clazz = AllTLObjects_1.tlobjects[constructorId];
      if (clazz === void 0) {
        const value = constructorId;
        if (value === 2574415285) {
          return true;
        } else if (value === 3162085175) {
          return false;
        } else if (value === 481674261) {
          const temp = [];
          const length = this.readInt();
          for (let i = 0; i < length; i++) {
            temp.push(this.tgReadObject());
          }
          return temp;
        }
        clazz = core_1.coreObjects.get(constructorId);
        if (clazz === void 0) {
          this.seek(-4);
          const pos = this.tellPosition();
          const error = new errors_1.TypeNotFoundError(constructorId, this.read());
          this.setPosition(pos);
          throw error;
        }
      }
      return clazz.fromReader(this);
    }
    /**
     * Reads a vector (a list) of Telegram objects.
     * @returns {[Buffer]}
     */
    tgReadVector() {
      if (this.readInt(false) !== 481674261) {
        throw new Error("Invalid constructor code, vector was expected");
      }
      const count = this.readInt();
      const temp = [];
      for (let i = 0; i < count; i++) {
        temp.push(this.tgReadObject());
      }
      return temp;
    }
    // endregion
    // region Position related
    /**
     * Tells the current position on the stream.
     * @returns {number}
     */
    tellPosition() {
      return this.offset;
    }
    /**
     * Sets the current position on the stream.
     * @param position
     */
    setPosition(position) {
      this.offset = position;
    }
    /**
     * Seeks the stream position given an offset from the current position.
     * The offset may be negative.
     * @param offset
     */
    seek(offset) {
      this.offset += offset;
    }
  };
  BinaryReader.BinaryReader = BinaryReader$1;
  return BinaryReader;
}
var PromisedWebSockets = {};
var hasRequiredPromisedWebSockets;
function requirePromisedWebSockets() {
  if (hasRequiredPromisedWebSockets) return PromisedWebSockets;
  hasRequiredPromisedWebSockets = 1;
  Object.defineProperty(PromisedWebSockets, "__esModule", { value: true });
  PromisedWebSockets.PromisedWebSockets = void 0;
  const websocket_1 = requireWebsocket();
  const async_mutex_1 = requireLib$1();
  const platform_1 = requirePlatform();
  const mutex = new async_mutex_1.Mutex();
  const closeError = new Error("WebSocket was closed");
  let PromisedWebSockets$1 = class PromisedWebSockets {
    constructor() {
      this.client = void 0;
      this.stream = Buffer.alloc(0);
      this.closed = true;
    }
    async readExactly(number) {
      let readData = Buffer.alloc(0);
      while (true) {
        const thisTime = await this.read(number);
        readData = Buffer.concat([readData, thisTime]);
        number = number - thisTime.length;
        if (!number) {
          return readData;
        }
      }
    }
    async read(number) {
      if (this.closed) {
        throw closeError;
      }
      await this.canRead;
      if (this.closed) {
        throw closeError;
      }
      const toReturn = this.stream.slice(0, number);
      this.stream = this.stream.slice(number);
      if (this.stream.length === 0) {
        this.canRead = new Promise((resolve) => {
          this.resolveRead = resolve;
        });
      }
      return toReturn;
    }
    async readAll() {
      if (this.closed || !await this.canRead) {
        throw closeError;
      }
      const toReturn = this.stream;
      this.stream = Buffer.alloc(0);
      this.canRead = new Promise((resolve) => {
        this.resolveRead = resolve;
      });
      return toReturn;
    }
    getWebSocketLink(ip, port, testServers) {
      if (port === 443) {
        return `wss://${ip}:${port}/apiws${testServers ? "_test" : ""}`;
      } else {
        return `ws://${ip}:${port}/apiws${testServers ? "_test" : ""}`;
      }
    }
    async connect(port, ip, testServers = false) {
      this.stream = Buffer.alloc(0);
      this.canRead = new Promise((resolve) => {
        this.resolveRead = resolve;
      });
      this.closed = false;
      this.website = this.getWebSocketLink(ip, port, testServers);
      this.client = new websocket_1.w3cwebsocket(this.website, "binary");
      return new Promise((resolve, reject) => {
        if (this.client) {
          this.client.onopen = () => {
            this.receive();
            resolve(this);
          };
          this.client.onerror = (error) => {
            reject(error);
          };
          this.client.onclose = () => {
            if (this.resolveRead) {
              this.resolveRead(false);
            }
            this.closed = true;
          };
          if (platform_1.isBrowser) {
            window.addEventListener("offline", async () => {
              await this.close();
              if (this.resolveRead) {
                this.resolveRead(false);
              }
            });
          }
        }
      });
    }
    write(data) {
      if (this.closed) {
        throw closeError;
      }
      if (this.client) {
        this.client.send(data);
      }
    }
    async close() {
      if (this.client) {
        await this.client.close();
      }
      this.closed = true;
    }
    async receive() {
      if (this.client) {
        this.client.onmessage = async (message2) => {
          const release = await mutex.acquire();
          try {
            let data;
            data = Buffer.from(await new Response(message2.data).arrayBuffer());
            this.stream = Buffer.concat([this.stream, data]);
            if (this.resolveRead) {
              this.resolveRead(true);
            }
          } finally {
            release();
          }
        };
      }
    }
    toString() {
      return "PromisedWebSocket";
    }
  };
  PromisedWebSockets.PromisedWebSockets = PromisedWebSockets$1;
  return PromisedWebSockets;
}
var PromisedNetSockets = {};
var net = {};
var hasRequiredNet;
function requireNet() {
  if (hasRequiredNet) return net;
  hasRequiredNet = 1;
  (function(exports$1) {
    var __createBinding = net && net.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = net && net.__exportStar || function(m, exports$12) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports$12, p)) __createBinding(exports$12, m, p);
    };
    Object.defineProperty(exports$1, "__esModule", { value: true });
    __exportStar(require$$4, exports$1);
  })(net);
  return net;
}
var socks = {};
var hasRequiredSocks;
function requireSocks() {
  if (hasRequiredSocks) return socks;
  hasRequiredSocks = 1;
  (function(exports$1) {
    var __createBinding = socks && socks.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = socks && socks.__exportStar || function(m, exports$12) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports$12, p)) __createBinding(exports$12, m, p);
    };
    Object.defineProperty(exports$1, "__esModule", { value: true });
    __exportStar(requireBuild(), exports$1);
  })(socks);
  return socks;
}
var hasRequiredPromisedNetSockets;
function requirePromisedNetSockets() {
  if (hasRequiredPromisedNetSockets) return PromisedNetSockets;
  hasRequiredPromisedNetSockets = 1;
  var __createBinding = PromisedNetSockets && PromisedNetSockets.__createBinding || (Object.create ? (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() {
        return m[k];
      } };
    }
    Object.defineProperty(o, k2, desc);
  }) : (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    o[k2] = m[k];
  }));
  var __setModuleDefault = PromisedNetSockets && PromisedNetSockets.__setModuleDefault || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
  }) : function(o, v) {
    o["default"] = v;
  });
  var __importStar = PromisedNetSockets && PromisedNetSockets.__importStar || function(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    }
    __setModuleDefault(result, mod);
    return result;
  };
  Object.defineProperty(PromisedNetSockets, "__esModule", { value: true });
  PromisedNetSockets.PromisedNetSockets = void 0;
  const net2 = __importStar(requireNet());
  const socks_1 = requireSocks();
  const async_mutex_1 = requireLib$1();
  const mutex = new async_mutex_1.Mutex();
  const closeError = new Error("NetSocket was closed");
  let PromisedNetSockets$1 = class PromisedNetSockets {
    constructor(proxy) {
      this.client = void 0;
      this.closed = true;
      this.stream = Buffer.alloc(0);
      if (proxy) {
        if (!("MTProxy" in proxy)) {
          if (!proxy.ip || !proxy.port || !proxy.socksType) {
            throw new Error(`Invalid sockets params: ip=${proxy.ip}, port=${proxy.port}, socksType=${proxy.socksType}`);
          }
          this.proxy = proxy;
        }
      }
    }
    async readExactly(number) {
      let readData = Buffer.alloc(0);
      while (true) {
        const thisTime = await this.read(number);
        readData = Buffer.concat([readData, thisTime]);
        number = number - thisTime.length;
        if (!number || number === -437) {
          return readData;
        }
      }
    }
    async read(number) {
      if (this.closed) {
        throw closeError;
      }
      await this.canRead;
      if (this.closed) {
        throw closeError;
      }
      const toReturn = this.stream.slice(0, number);
      this.stream = this.stream.slice(number);
      if (this.stream.length === 0) {
        this.canRead = new Promise((resolve) => {
          this.resolveRead = resolve;
        });
      }
      return toReturn;
    }
    async readAll() {
      if (this.closed || !await this.canRead) {
        throw closeError;
      }
      const toReturn = this.stream;
      this.stream = Buffer.alloc(0);
      this.canRead = new Promise((resolve) => {
        this.resolveRead = resolve;
      });
      return toReturn;
    }
    /**
     * Creates a new connection
     * @param port
     * @param ip
     * @returns {Promise<void>}
     */
    async connect(port, ip) {
      this.stream = Buffer.alloc(0);
      let connected = false;
      if (this.proxy) {
        const info = await socks_1.SocksClient.createConnection({
          proxy: {
            host: this.proxy.ip,
            port: this.proxy.port,
            type: this.proxy.socksType,
            userId: this.proxy.username,
            password: this.proxy.password
          },
          command: "connect",
          timeout: (this.proxy.timeout || 5) * 1e3,
          destination: {
            host: ip,
            port
          }
        });
        this.client = info.socket;
        connected = true;
      } else {
        this.client = new net2.Socket();
      }
      this.canRead = new Promise((resolve) => {
        this.resolveRead = resolve;
      });
      this.closed = false;
      return new Promise((resolve, reject) => {
        if (this.client) {
          if (connected) {
            this.receive();
            resolve(this);
          } else {
            this.client.connect(port, ip, () => {
              this.receive();
              resolve(this);
            });
          }
          this.client.on("error", reject);
          this.client.on("close", () => {
            if (this.client && this.client.destroyed) {
              if (this.resolveRead) {
                this.resolveRead(false);
              }
              this.closed = true;
            }
          });
        }
      });
    }
    write(data) {
      if (this.closed) {
        throw closeError;
      }
      if (this.client) {
        this.client.write(data);
      }
    }
    async close() {
      if (this.client) {
        await this.client.destroy();
        this.client.unref();
      }
      this.closed = true;
    }
    async receive() {
      if (this.client) {
        this.client.on("data", async (message2) => {
          const release = await mutex.acquire();
          try {
            let data;
            this.stream = Buffer.concat([this.stream, message2]);
            if (this.resolveRead) {
              this.resolveRead(true);
            }
          } finally {
            release();
          }
        });
      }
    }
    toString() {
      return "PromisedNetSocket";
    }
  };
  PromisedNetSockets.PromisedNetSockets = PromisedNetSockets$1;
  return PromisedNetSockets;
}
var MessagePacker = {};
var hasRequiredMessagePacker;
function requireMessagePacker() {
  if (hasRequiredMessagePacker) return MessagePacker;
  hasRequiredMessagePacker = 1;
  Object.defineProperty(MessagePacker, "__esModule", { value: true });
  MessagePacker.MessagePacker = void 0;
  const core_1 = requireCore();
  const core_2 = requireCore();
  const BinaryWriter_1 = requireBinaryWriter();
  const USE_INVOKE_AFTER_WITH = /* @__PURE__ */ new Set([
    "messages.SendMessage",
    "messages.SendMedia",
    "messages.SendMultiMedia",
    "messages.ForwardMessages",
    "messages.SendInlineBotResult"
  ]);
  let MessagePacker$1 = class MessagePacker {
    constructor(state, logger) {
      this._state = state;
      this._queue = [];
      this._pendingStates = [];
      this._ready = new Promise((resolve) => {
        this.setReady = resolve;
      });
      this._log = logger;
    }
    values() {
      return this._queue;
    }
    append(state, setReady = true, atStart = false) {
      var _a, _b;
      if (state && USE_INVOKE_AFTER_WITH.has(state.request.className)) {
        if (atStart) {
          for (let i = 0; i < this._queue.length; i++) {
            if (USE_INVOKE_AFTER_WITH.has((_a = this._queue[i]) === null || _a === void 0 ? void 0 : _a.request.className)) {
              this._queue[i].after = state;
              break;
            }
          }
        } else {
          for (let i = this._queue.length - 1; i >= 0; i--) {
            if (USE_INVOKE_AFTER_WITH.has((_b = this._queue[i]) === null || _b === void 0 ? void 0 : _b.request.className)) {
              state.after = this._queue[i];
              break;
            }
          }
        }
      }
      if (atStart) {
        this._queue.unshift(state);
      } else {
        this._queue.push(state);
      }
      if (setReady && this.setReady) {
        this.setReady(true);
      }
      if (state && state.request.CONSTRUCTOR_ID !== 1658238041) {
        this._pendingStates.push(state);
        state.promise.catch((err) => {
        }).finally(() => {
          this._pendingStates = this._pendingStates.filter((s) => s !== state);
        });
      }
    }
    prepend(states) {
      states.reverse().forEach((state) => {
        this.append(state, false, true);
      });
      if (this.setReady) {
        this.setReady(true);
      }
    }
    extend(states) {
      states.forEach((state) => {
        this.append(state, false);
      });
      if (this.setReady) {
        this.setReady(true);
      }
    }
    clear() {
      this._queue = [];
      this.append(void 0);
    }
    async wait() {
      if (!this._queue.length) {
        this._ready = new Promise((resolve) => {
          this.setReady = resolve;
        });
        await this._ready;
      }
    }
    async get() {
      if (!this._queue[this._queue.length - 1]) {
        this._queue = this._queue.filter(Boolean);
        return void 0;
      }
      let data;
      let buffer = new BinaryWriter_1.BinaryWriter(Buffer.alloc(0));
      const batch = [];
      let size = 0;
      while (this._queue.length && batch.length <= core_1.MessageContainer.MAXIMUM_LENGTH) {
        const state = this._queue.shift();
        if (!state) {
          continue;
        }
        size += state.data.length + core_2.TLMessage.SIZE_OVERHEAD;
        if (size <= core_1.MessageContainer.MAXIMUM_SIZE) {
          let afterId;
          if (state.after) {
            afterId = state.after.msgId;
          }
          if (state.after) {
            afterId = state.after.msgId;
          }
          state.msgId = await this._state.writeDataAsMessage(buffer, state.data, state.request.classType === "request", afterId);
          this._log.debug(`Assigned msgId = ${state.msgId} to ${state.request.className || state.request.constructor.name}`);
          batch.push(state);
          continue;
        }
        if (batch.length) {
          this._queue.unshift(state);
          break;
        }
        this._log.warn(`Message payload for ${state.request.className || state.request.constructor.name} is too long ${state.data.length} and cannot be sent`);
        state.promise.reject("Request Payload is too big");
        size = 0;
      }
      if (!batch.length) {
        return null;
      }
      if (batch.length > 1) {
        const b = Buffer.alloc(8);
        b.writeUInt32LE(core_1.MessageContainer.CONSTRUCTOR_ID, 0);
        b.writeInt32LE(batch.length, 4);
        data = Buffer.concat([b, buffer.getValue()]);
        buffer = new BinaryWriter_1.BinaryWriter(Buffer.alloc(0));
        const containerId = await this._state.writeDataAsMessage(buffer, data, false);
        for (const s of batch) {
          s.containerId = containerId;
        }
      }
      data = buffer.getValue();
      return { batch, data };
    }
  };
  MessagePacker.MessagePacker = MessagePacker$1;
  return MessagePacker;
}
var AsyncQueue = {};
var hasRequiredAsyncQueue;
function requireAsyncQueue() {
  if (hasRequiredAsyncQueue) return AsyncQueue;
  hasRequiredAsyncQueue = 1;
  Object.defineProperty(AsyncQueue, "__esModule", { value: true });
  AsyncQueue.AsyncQueue = void 0;
  let AsyncQueue$1 = class AsyncQueue {
    constructor() {
      this._queue = [];
      this.canPush = true;
      this.resolvePush = (value) => {
      };
      this.resolveGet = (value) => {
      };
      this.canGet = new Promise((resolve) => {
        this.resolveGet = resolve;
      });
    }
    async push(value) {
      await this.canPush;
      this._queue.push(value);
      this.resolveGet(true);
      this.canPush = new Promise((resolve) => {
        this.resolvePush = resolve;
      });
    }
    async pop() {
      await this.canGet;
      const returned = this._queue.pop();
      this.resolvePush(true);
      this.canGet = new Promise((resolve) => {
        this.resolveGet = resolve;
      });
      return returned;
    }
  };
  AsyncQueue.AsyncQueue = AsyncQueue$1;
  return AsyncQueue;
}
var hasRequiredExtensions;
function requireExtensions() {
  if (hasRequiredExtensions) return extensions;
  hasRequiredExtensions = 1;
  (function(exports$1) {
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.AsyncQueue = exports$1.MessagePacker = exports$1.PromisedNetSockets = exports$1.PromisedWebSockets = exports$1.BinaryReader = exports$1.BinaryWriter = exports$1.Logger = void 0;
    var Logger_1 = requireLogger();
    Object.defineProperty(exports$1, "Logger", { enumerable: true, get: function() {
      return Logger_1.Logger;
    } });
    var BinaryWriter_1 = requireBinaryWriter();
    Object.defineProperty(exports$1, "BinaryWriter", { enumerable: true, get: function() {
      return BinaryWriter_1.BinaryWriter;
    } });
    var BinaryReader_1 = requireBinaryReader();
    Object.defineProperty(exports$1, "BinaryReader", { enumerable: true, get: function() {
      return BinaryReader_1.BinaryReader;
    } });
    var PromisedWebSockets_1 = requirePromisedWebSockets();
    Object.defineProperty(exports$1, "PromisedWebSockets", { enumerable: true, get: function() {
      return PromisedWebSockets_1.PromisedWebSockets;
    } });
    var PromisedNetSockets_1 = requirePromisedNetSockets();
    Object.defineProperty(exports$1, "PromisedNetSockets", { enumerable: true, get: function() {
      return PromisedNetSockets_1.PromisedNetSockets;
    } });
    var MessagePacker_1 = requireMessagePacker();
    Object.defineProperty(exports$1, "MessagePacker", { enumerable: true, get: function() {
      return MessagePacker_1.MessagePacker;
    } });
    var AsyncQueue_1 = requireAsyncQueue();
    Object.defineProperty(exports$1, "AsyncQueue", { enumerable: true, get: function() {
      return AsyncQueue_1.AsyncQueue;
    } });
  })(extensions);
  return extensions;
}
var hasRequiredConnection$1;
function requireConnection$1() {
  if (hasRequiredConnection$1) return Connection;
  hasRequiredConnection$1 = 1;
  Object.defineProperty(Connection, "__esModule", { value: true });
  Connection.ObfuscatedConnection = Connection.PacketCodec = Connection.Connection = void 0;
  const extensions_1 = requireExtensions();
  let Connection$1 = class Connection {
    constructor({ ip, port, dcId, loggers, proxy, socket, testServers }) {
      this._ip = ip;
      this._port = port;
      this._dcId = dcId;
      this._log = loggers;
      this._proxy = proxy;
      this._connected = false;
      this._sendTask = void 0;
      this._recvTask = void 0;
      this._codec = void 0;
      this._obfuscation = void 0;
      this._sendArray = new extensions_1.AsyncQueue();
      this._recvArray = new extensions_1.AsyncQueue();
      this.socket = new socket(proxy);
      this._testServers = testServers;
    }
    async _connect() {
      this._log.debug("Connecting");
      this._codec = new this.PacketCodecClass(this);
      await this.socket.connect(this._port, this._ip, this._testServers);
      this._log.debug("Finished connecting");
      await this._initConn();
    }
    async connect() {
      await this._connect();
      this._connected = true;
      if (!this._sendTask) {
        this._sendTask = this._sendLoop();
      }
      this._recvTask = this._recvLoop();
    }
    async disconnect() {
      if (!this._connected) {
        return;
      }
      this._connected = false;
      void this._recvArray.push(void 0);
      await this.socket.close();
    }
    async send(data) {
      if (!this._connected) {
        throw new Error("Not connected");
      }
      await this._sendArray.push(data);
    }
    async recv() {
      while (this._connected) {
        const result = await this._recvArray.pop();
        if (result) {
          return result;
        }
      }
      throw new Error("Not connected");
    }
    async _sendLoop() {
      try {
        while (this._connected) {
          const data = await this._sendArray.pop();
          if (!data) {
            this._sendTask = void 0;
            return;
          }
          await this._send(data);
        }
      } catch (e) {
        this._log.info("The server closed the connection while sending");
      }
    }
    isConnected() {
      return this._connected;
    }
    async _recvLoop() {
      let data;
      while (this._connected) {
        try {
          data = await this._recv();
          if (!data) {
            throw new Error("no data received");
          }
        } catch (e) {
          this._log.info("connection closed");
          this.disconnect();
          return;
        }
        await this._recvArray.push(data);
      }
    }
    async _initConn() {
      if (this._codec.tag) {
        await this.socket.write(this._codec.tag);
      }
    }
    async _send(data) {
      const encodedPacket = this._codec.encodePacket(data);
      this.socket.write(encodedPacket);
    }
    async _recv() {
      return await this._codec.readPacket(this.socket);
    }
    toString() {
      return `${this._ip}:${this._port}/${this.constructor.name.replace("Connection", "")}`;
    }
  };
  Connection.Connection = Connection$1;
  class ObfuscatedConnection extends Connection$1 {
    constructor() {
      super(...arguments);
      this.ObfuscatedIO = void 0;
    }
    async _initConn() {
      this._obfuscation = new this.ObfuscatedIO(this);
      await this._obfuscation.initHeader();
      this.socket.write(this._obfuscation.header);
    }
    async _send(data) {
      this._obfuscation.write(this._codec.encodePacket(data));
    }
    async _recv() {
      return await this._codec.readPacket(this._obfuscation);
    }
  }
  Connection.ObfuscatedConnection = ObfuscatedConnection;
  class PacketCodec {
    constructor(connection2) {
      this._conn = connection2;
    }
    encodePacket(data) {
      throw new Error("Not Implemented");
    }
    async readPacket(reader) {
      throw new Error("Not Implemented");
    }
  }
  Connection.PacketCodec = PacketCodec;
  return Connection;
}
var TCPFull = {};
var hasRequiredTCPFull;
function requireTCPFull() {
  if (hasRequiredTCPFull) return TCPFull;
  hasRequiredTCPFull = 1;
  Object.defineProperty(TCPFull, "__esModule", { value: true });
  TCPFull.ConnectionTCPFull = TCPFull.FullPacketCodec = void 0;
  const Connection_1 = requireConnection$1();
  const Helpers_1 = requireHelpers();
  const errors_1 = requireErrors();
  class FullPacketCodec extends Connection_1.PacketCodec {
    constructor(connection2) {
      super(connection2);
      this._sendCounter = 0;
    }
    encodePacket(data) {
      const length = data.length + 12;
      const e = Buffer.alloc(8);
      e.writeInt32LE(length, 0);
      e.writeInt32LE(this._sendCounter, 4);
      data = Buffer.concat([e, data]);
      const crc = Buffer.alloc(4);
      crc.writeUInt32LE((0, Helpers_1.crc32)(data), 0);
      this._sendCounter += 1;
      return Buffer.concat([data, crc]);
    }
    /**
     *
     * @param reader {PromisedWebSockets}
     * @returns {Promise<*>}
     */
    async readPacket(reader) {
      const packetLenSeq = await reader.readExactly(8);
      if (packetLenSeq === void 0) {
        return Buffer.alloc(0);
      }
      const packetLen = packetLenSeq.readInt32LE(0);
      if (packetLen < 0) {
        const body2 = await reader.readExactly(4);
        throw new errors_1.InvalidBufferError(body2);
      }
      let body = await reader.readExactly(packetLen - 8);
      const checksum = body.slice(-4).readUInt32LE(0);
      body = body.slice(0, -4);
      const validChecksum = (0, Helpers_1.crc32)(Buffer.concat([packetLenSeq, body]));
      if (!(validChecksum === checksum)) {
        throw new errors_1.InvalidChecksumError(checksum, validChecksum);
      }
      return body;
    }
  }
  TCPFull.FullPacketCodec = FullPacketCodec;
  class ConnectionTCPFull extends Connection_1.Connection {
    constructor() {
      super(...arguments);
      this.PacketCodecClass = FullPacketCodec;
    }
  }
  TCPFull.ConnectionTCPFull = ConnectionTCPFull;
  return TCPFull;
}
var TCPAbridged = {};
var hasRequiredTCPAbridged;
function requireTCPAbridged() {
  if (hasRequiredTCPAbridged) return TCPAbridged;
  hasRequiredTCPAbridged = 1;
  var __importDefault = TCPAbridged && TCPAbridged.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(TCPAbridged, "__esModule", { value: true });
  TCPAbridged.ConnectionTCPAbridged = TCPAbridged.AbridgedPacketCodec = void 0;
  const Helpers_1 = requireHelpers();
  const Connection_1 = requireConnection$1();
  const big_integer_1 = __importDefault(requireBigInteger());
  class AbridgedPacketCodec extends Connection_1.PacketCodec {
    constructor(props) {
      super(props);
      this.tag = AbridgedPacketCodec.tag;
      this.obfuscateTag = AbridgedPacketCodec.obfuscateTag;
    }
    encodePacket(data) {
      let length = data.length >> 2;
      let temp;
      if (length < 127) {
        const b = Buffer.alloc(1);
        b.writeUInt8(length, 0);
        temp = b;
      } else {
        temp = Buffer.concat([
          Buffer.from("7f", "hex"),
          (0, Helpers_1.readBufferFromBigInt)((0, big_integer_1.default)(length), 3)
        ]);
      }
      return Buffer.concat([temp, data]);
    }
    async readPacket(reader) {
      const readData = await reader.read(1);
      let length = readData[0];
      if (length >= 127) {
        length = Buffer.concat([
          await reader.read(3),
          Buffer.alloc(1)
        ]).readInt32LE(0);
      }
      return reader.read(length << 2);
    }
  }
  TCPAbridged.AbridgedPacketCodec = AbridgedPacketCodec;
  AbridgedPacketCodec.tag = Buffer.from("ef", "hex");
  AbridgedPacketCodec.obfuscateTag = Buffer.from("efefefef", "hex");
  class ConnectionTCPAbridged extends Connection_1.Connection {
    constructor() {
      super(...arguments);
      this.PacketCodecClass = AbridgedPacketCodec;
    }
  }
  TCPAbridged.ConnectionTCPAbridged = ConnectionTCPAbridged;
  return TCPAbridged;
}
var TCPObfuscated = {};
var CTR = {};
var crypto$1 = {};
var converters = {};
var hasRequiredConverters;
function requireConverters() {
  if (hasRequiredConverters) return converters;
  hasRequiredConverters = 1;
  (function(exports$1) {
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.ab2i = exports$1.i2ab = exports$1.isBigEndian = void 0;
    exports$1.i2abLow = i2abLow;
    exports$1.i2abBig = i2abBig;
    exports$1.ab2iLow = ab2iLow;
    exports$1.ab2iBig = ab2iBig;
    function i2abLow(buf) {
      const uint8 = new Uint8Array(buf.length * 4);
      let i = 0;
      for (let j = 0; j < buf.length; j++) {
        const int = buf[j];
        uint8[i++] = int >>> 24;
        uint8[i++] = int >> 16 & 255;
        uint8[i++] = int >> 8 & 255;
        uint8[i++] = int & 255;
      }
      return uint8.buffer;
    }
    function i2abBig(buf) {
      return buf.buffer;
    }
    function ab2iLow(ab) {
      const uint8 = new Uint8Array(ab);
      const buf = new Uint32Array(uint8.length / 4);
      for (let i = 0; i < uint8.length; i += 4) {
        buf[i / 4] = uint8[i] << 24 ^ uint8[i + 1] << 16 ^ uint8[i + 2] << 8 ^ uint8[i + 3];
      }
      return buf;
    }
    function ab2iBig(ab) {
      return new Uint32Array(ab);
    }
    exports$1.isBigEndian = new Uint8Array(new Uint32Array([16909060]))[0] === 1;
    exports$1.i2ab = exports$1.isBigEndian ? i2abBig : i2abLow;
    exports$1.ab2i = exports$1.isBigEndian ? ab2iBig : ab2iLow;
  })(converters);
  return converters;
}
var words = {};
var hasRequiredWords;
function requireWords() {
  if (hasRequiredWords) return words;
  hasRequiredWords = 1;
  Object.defineProperty(words, "__esModule", { value: true });
  words.s2i = s2i;
  words.getWords = getWords;
  words.xor = xor;
  function s2i(str, pos) {
    return str.charCodeAt(pos) << 24 ^ str.charCodeAt(pos + 1) << 16 ^ str.charCodeAt(pos + 2) << 8 ^ str.charCodeAt(pos + 3);
  }
  function getWords(key) {
    if (key instanceof Uint32Array) {
      return key;
    }
    if (typeof key === "string") {
      if (key.length % 4 !== 0)
        for (let i = key.length % 4; i <= 4; i++)
          key += "\0x00";
      const buf = new Uint32Array(key.length / 4);
      for (let i = 0; i < key.length; i += 4)
        buf[i / 4] = s2i(key, i);
      return buf;
    }
    if (key instanceof Uint8Array) {
      const buf = new Uint32Array(key.length / 4);
      for (let i = 0; i < key.length; i += 4) {
        buf[i / 4] = key[i] << 24 ^ key[i + 1] << 16 ^ key[i + 2] << 8 ^ key[i + 3];
      }
      return buf;
    }
    throw new Error("Unable to create 32-bit words");
  }
  function xor(left, right, to = left) {
    for (let i = 0; i < left.length; i++)
      to[i] = left[i] ^ right[i];
  }
  return words;
}
var hasRequiredCrypto;
function requireCrypto() {
  if (hasRequiredCrypto) return crypto$1;
  hasRequiredCrypto = 1;
  var __importDefault = crypto$1 && crypto$1.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(crypto$1, "__esModule", { value: true });
  crypto$1.Hash = crypto$1.CTR = crypto$1.Counter = void 0;
  crypto$1.createDecipheriv = createDecipheriv;
  crypto$1.createCipheriv = createCipheriv;
  crypto$1.randomBytes = randomBytes;
  crypto$1.pbkdf2Sync = pbkdf2Sync;
  crypto$1.createHash = createHash;
  const aes_1 = __importDefault(require$$1$1);
  const converters_1 = requireConverters();
  const words_1 = requireWords();
  class Counter {
    constructor(initialValue) {
      this._counter = Buffer.from(initialValue);
    }
    increment() {
      for (let i = 15; i >= 0; i--) {
        if (this._counter[i] === 255) {
          this._counter[i] = 0;
        } else {
          this._counter[i]++;
          break;
        }
      }
    }
  }
  crypto$1.Counter = Counter;
  class CTR2 {
    constructor(key, counter) {
      if (!(counter instanceof Counter)) {
        counter = new Counter(counter);
      }
      this._counter = counter;
      this._remainingCounter = void 0;
      this._remainingCounterIndex = 16;
      this._aes = new aes_1.default((0, words_1.getWords)(key));
    }
    update(plainText) {
      return this.encrypt(plainText);
    }
    encrypt(plainText) {
      const encrypted = Buffer.from(plainText);
      for (let i = 0; i < encrypted.length; i++) {
        if (this._remainingCounterIndex === 16) {
          this._remainingCounter = Buffer.from((0, converters_1.i2ab)(this._aes.encrypt((0, converters_1.ab2i)(this._counter._counter))));
          this._remainingCounterIndex = 0;
          this._counter.increment();
        }
        if (this._remainingCounter) {
          encrypted[i] ^= this._remainingCounter[this._remainingCounterIndex++];
        }
      }
      return encrypted;
    }
  }
  crypto$1.CTR = CTR2;
  function createDecipheriv(algorithm, key, iv) {
    if (algorithm.includes("ECB")) {
      throw new Error("Not supported");
    } else {
      return new CTR2(key, iv);
    }
  }
  function createCipheriv(algorithm, key, iv) {
    if (algorithm.includes("ECB")) {
      throw new Error("Not supported");
    } else {
      return new CTR2(key, iv);
    }
  }
  function randomBytes(count) {
    const bytes = new Uint8Array(count);
    crypto.getRandomValues(bytes);
    return bytes;
  }
  class Hash {
    constructor(algorithm) {
      this.algorithm = algorithm;
    }
    update(data) {
      this.data = new Uint8Array(data);
    }
    async digest() {
      if (this.data) {
        if (this.algorithm === "sha1") {
          return Buffer.from(await self.crypto.subtle.digest("SHA-1", this.data));
        } else if (this.algorithm === "sha256") {
          return Buffer.from(await self.crypto.subtle.digest("SHA-256", this.data));
        }
      }
      return Buffer.alloc(0);
    }
  }
  crypto$1.Hash = Hash;
  async function pbkdf2Sync(password, salt, iterations, ...args) {
    const passwordKey = await crypto.subtle.importKey("raw", password, { name: "PBKDF2" }, false, ["deriveBits"]);
    return Buffer.from(await crypto.subtle.deriveBits({
      name: "PBKDF2",
      hash: "SHA-512",
      salt,
      iterations
    }, passwordKey, 512));
  }
  function createHash(algorithm) {
    return new Hash(algorithm);
  }
  return crypto$1;
}
var hasRequiredCTR;
function requireCTR() {
  if (hasRequiredCTR) return CTR;
  hasRequiredCTR = 1;
  var __createBinding = CTR && CTR.__createBinding || (Object.create ? (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() {
        return m[k];
      } };
    }
    Object.defineProperty(o, k2, desc);
  }) : (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    o[k2] = m[k];
  }));
  var __setModuleDefault = CTR && CTR.__setModuleDefault || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
  }) : function(o, v) {
    o["default"] = v;
  });
  var __importStar = CTR && CTR.__importStar || function(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    }
    __setModuleDefault(result, mod);
    return result;
  };
  Object.defineProperty(CTR, "__esModule", { value: true });
  CTR.CTR = void 0;
  const crypto2 = __importStar(requireCrypto());
  let CTR$1 = class CTR {
    constructor(key, iv) {
      if (!Buffer.isBuffer(key) || !Buffer.isBuffer(iv) || iv.length !== 16) {
        throw new Error("Key and iv need to be a buffer");
      }
      this.cipher = crypto2.createCipheriv("AES-256-CTR", key, iv);
    }
    encrypt(data) {
      return Buffer.from(this.cipher.update(data));
    }
  };
  CTR.CTR = CTR$1;
  return CTR;
}
var hasRequiredTCPObfuscated;
function requireTCPObfuscated() {
  if (hasRequiredTCPObfuscated) return TCPObfuscated;
  hasRequiredTCPObfuscated = 1;
  Object.defineProperty(TCPObfuscated, "__esModule", { value: true });
  TCPObfuscated.ConnectionTCPObfuscated = void 0;
  const Helpers_1 = requireHelpers();
  const Connection_1 = requireConnection$1();
  const TCPAbridged_1 = requireTCPAbridged();
  const CTR_1 = requireCTR();
  class ObfuscatedIO {
    constructor(connection2) {
      this.header = void 0;
      this.connection = connection2.socket;
      this._packetClass = connection2.PacketCodecClass;
    }
    async initHeader() {
      const keywords = [
        Buffer.from("50567247", "hex"),
        Buffer.from("474554", "hex"),
        Buffer.from("504f5354", "hex"),
        Buffer.from("eeeeeeee", "hex")
      ];
      let random;
      while (true) {
        random = (0, Helpers_1.generateRandomBytes)(64);
        if (random[0] !== 239 && !random.slice(4, 8).equals(Buffer.alloc(4))) {
          let ok = true;
          for (const key of keywords) {
            if (key.equals(random.slice(0, 4))) {
              ok = false;
              break;
            }
          }
          if (ok) {
            break;
          }
        }
      }
      random = random.toJSON().data;
      const randomReversed = Buffer.from(random.slice(8, 56)).reverse();
      const encryptKey = Buffer.from(random.slice(8, 40));
      const encryptIv = Buffer.from(random.slice(40, 56));
      const decryptKey = Buffer.from(randomReversed.slice(0, 32));
      const decryptIv = Buffer.from(randomReversed.slice(32, 48));
      const encryptor = new CTR_1.CTR(encryptKey, encryptIv);
      const decryptor = new CTR_1.CTR(decryptKey, decryptIv);
      random = Buffer.concat([
        Buffer.from(random.slice(0, 56)),
        this._packetClass.obfuscateTag,
        Buffer.from(random.slice(60))
      ]);
      random = Buffer.concat([
        Buffer.from(random.slice(0, 56)),
        Buffer.from(encryptor.encrypt(random).slice(56, 64)),
        Buffer.from(random.slice(64))
      ]);
      this.header = random;
      this._encrypt = encryptor;
      this._decrypt = decryptor;
    }
    async read(n) {
      const data = await this.connection.readExactly(n);
      return this._decrypt.encrypt(data);
    }
    write(data) {
      this.connection.write(this._encrypt.encrypt(data));
    }
  }
  class ConnectionTCPObfuscated extends Connection_1.ObfuscatedConnection {
    constructor() {
      super(...arguments);
      this.ObfuscatedIO = ObfuscatedIO;
      this.PacketCodecClass = TCPAbridged_1.AbridgedPacketCodec;
    }
  }
  TCPObfuscated.ConnectionTCPObfuscated = ConnectionTCPObfuscated;
  return TCPObfuscated;
}
var hasRequiredConnection;
function requireConnection() {
  if (hasRequiredConnection) return connection;
  hasRequiredConnection = 1;
  (function(exports$1) {
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.ConnectionTCPObfuscated = exports$1.ConnectionTCPAbridged = exports$1.ConnectionTCPFull = exports$1.Connection = void 0;
    var Connection_1 = requireConnection$1();
    Object.defineProperty(exports$1, "Connection", { enumerable: true, get: function() {
      return Connection_1.Connection;
    } });
    var TCPFull_1 = requireTCPFull();
    Object.defineProperty(exports$1, "ConnectionTCPFull", { enumerable: true, get: function() {
      return TCPFull_1.ConnectionTCPFull;
    } });
    var TCPAbridged_1 = requireTCPAbridged();
    Object.defineProperty(exports$1, "ConnectionTCPAbridged", { enumerable: true, get: function() {
      return TCPAbridged_1.ConnectionTCPAbridged;
    } });
    var TCPObfuscated_1 = requireTCPObfuscated();
    Object.defineProperty(exports$1, "ConnectionTCPObfuscated", { enumerable: true, get: function() {
      return TCPObfuscated_1.ConnectionTCPObfuscated;
    } });
  })(connection);
  return connection;
}
var sessions = {};
var Memory = {};
var Abstract = {};
var hasRequiredAbstract;
function requireAbstract() {
  if (hasRequiredAbstract) return Abstract;
  hasRequiredAbstract = 1;
  Object.defineProperty(Abstract, "__esModule", { value: true });
  Abstract.Session = void 0;
  class Session {
  }
  Abstract.Session = Session;
  return Abstract;
}
var hasRequiredMemory;
function requireMemory() {
  if (hasRequiredMemory) return Memory;
  hasRequiredMemory = 1;
  var __importDefault = Memory && Memory.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(Memory, "__esModule", { value: true });
  Memory.MemorySession = void 0;
  const Abstract_1 = requireAbstract();
  const tl_1 = requireTl();
  const big_integer_1 = __importDefault(requireBigInteger());
  const Utils_1 = requireUtils();
  const Helpers_1 = requireHelpers();
  const __1 = requireTelegram();
  class MemorySession extends Abstract_1.Session {
    constructor() {
      super();
      this._serverAddress = void 0;
      this._dcId = 0;
      this._port = void 0;
      this._takeoutId = void 0;
      this._entities = /* @__PURE__ */ new Set();
      this._updateStates = {};
    }
    setDC(dcId, serverAddress, port) {
      this._dcId = dcId | 0;
      this._serverAddress = serverAddress;
      this._port = port;
    }
    get dcId() {
      return this._dcId;
    }
    get serverAddress() {
      return this._serverAddress;
    }
    get port() {
      return this._port;
    }
    get authKey() {
      return this._authKey;
    }
    set authKey(value) {
      this._authKey = value;
    }
    get takeoutId() {
      return this._takeoutId;
    }
    set takeoutId(value) {
      this._takeoutId = value;
    }
    getAuthKey(dcId) {
      if (dcId && dcId !== this.dcId) {
        return void 0;
      }
      return this.authKey;
    }
    setAuthKey(authKey, dcId) {
      if (dcId && dcId !== this.dcId) {
        return void 0;
      }
      this.authKey = authKey;
    }
    close() {
    }
    save() {
    }
    async load() {
    }
    delete() {
    }
    _entityValuesToRow(id, hash, username, phone, name) {
      return [id, hash, username, phone, name];
    }
    _entityToRow(e) {
      if (!(e.classType === "constructor")) {
        return;
      }
      let p;
      let markedId;
      try {
        p = (0, Utils_1.getInputPeer)(e, false);
        markedId = (0, Utils_1.getPeerId)(p);
      } catch (e2) {
        return;
      }
      let pHash;
      if (p instanceof tl_1.Api.InputPeerUser || p instanceof tl_1.Api.InputPeerChannel) {
        pHash = p.accessHash;
      } else if (p instanceof tl_1.Api.InputPeerChat) {
        pHash = big_integer_1.default.zero;
      } else {
        return;
      }
      let username = e.username;
      if (username) {
        username = username.toLowerCase();
      }
      const phone = e.phone;
      const name = (0, Utils_1.getDisplayName)(e);
      return this._entityValuesToRow(markedId, pHash, username, phone, name);
    }
    _entitiesToRows(tlo) {
      let entities = [];
      if (!(tlo.classType === "constructor") && (0, Helpers_1.isArrayLike)(tlo)) {
        entities = tlo;
      } else {
        if (typeof tlo === "object") {
          if ("user" in tlo) {
            entities.push(tlo.user);
          }
          if ("chat" in tlo) {
            entities.push(tlo.chat);
          }
          if ("channel" in tlo) {
            entities.push(tlo.channel);
          }
          if ("chats" in tlo && (0, Helpers_1.isArrayLike)(tlo.chats)) {
            entities = entities.concat(tlo.chats);
          }
          if ("users" in tlo && (0, Helpers_1.isArrayLike)(tlo.users)) {
            entities = entities.concat(tlo.users);
          }
        }
      }
      const rows = [];
      for (const e of entities) {
        const row = this._entityToRow(e);
        if (row) {
          rows.push(row);
        }
      }
      return rows;
    }
    processEntities(tlo) {
      const entitiesSet = this._entitiesToRows(tlo);
      for (const e of entitiesSet) {
        this._entities.add(e);
      }
    }
    getEntityRowsByPhone(phone) {
      for (const e of this._entities) {
        if (e[3] === phone) {
          return [e[0], e[1]];
        }
      }
    }
    getEntityRowsByUsername(username) {
      for (const e of this._entities) {
        if (e[2] === username) {
          return [e[0], e[1]];
        }
      }
    }
    getEntityRowsByName(name) {
      for (const e of this._entities) {
        if (e[4] === name) {
          return [e[0], e[1]];
        }
      }
    }
    getEntityRowsById(id, exact = true) {
      if (exact) {
        for (const e of this._entities) {
          if (e[0] === id) {
            return [e[0], e[1]];
          }
        }
      } else {
        const ids = [
          __1.utils.getPeerId(new tl_1.Api.PeerUser({ userId: (0, Helpers_1.returnBigInt)(id) })),
          __1.utils.getPeerId(new tl_1.Api.PeerChat({ chatId: (0, Helpers_1.returnBigInt)(id) })),
          __1.utils.getPeerId(new tl_1.Api.PeerChannel({ channelId: (0, Helpers_1.returnBigInt)(id) }))
        ];
        for (const e of this._entities) {
          if (ids.includes(e[0])) {
            return [e[0], e[1]];
          }
        }
      }
    }
    getInputEntity(key) {
      let exact;
      if (typeof key === "object" && !big_integer_1.default.isInstance(key) && key.SUBCLASS_OF_ID) {
        if (key.SUBCLASS_OF_ID == 3374092470 || key.SUBCLASS_OF_ID == 3865689926 || key.SUBCLASS_OF_ID == 1089602301) {
          return key;
        }
        return __1.utils.getInputPeer(key);
      } else {
        if (typeof key === "object") {
          key = __1.utils.getPeerId(key);
          exact = true;
        } else {
          exact = false;
        }
      }
      if (big_integer_1.default.isInstance(key) || typeof key == "bigint" || typeof key == "number") {
        key = key.toString();
      }
      let result = void 0;
      if (typeof key === "string") {
        const phone = __1.utils.parsePhone(key);
        if (phone) {
          result = this.getEntityRowsByPhone(phone);
        } else {
          const { username, isInvite } = __1.utils.parseUsername(key);
          if (username && !isInvite) {
            result = this.getEntityRowsByUsername(username);
          }
        }
        if (!result) {
          const id = __1.utils.parseID(key);
          if (id) {
            result = this.getEntityRowsById(id, exact);
          }
        }
        if (!result) {
          result = this.getEntityRowsByName(key);
        }
      }
      if (result) {
        let entityId = result[0];
        const entityHash = (0, big_integer_1.default)(result[1]);
        const resolved = __1.utils.resolveId((0, Helpers_1.returnBigInt)(entityId));
        entityId = resolved[0];
        const kind = resolved[1];
        if (kind === tl_1.Api.PeerUser) {
          return new tl_1.Api.InputPeerUser({
            userId: entityId,
            accessHash: entityHash
          });
        } else if (kind === tl_1.Api.PeerChat) {
          return new tl_1.Api.InputPeerChat({ chatId: entityId });
        } else if (kind === tl_1.Api.PeerChannel) {
          return new tl_1.Api.InputPeerChannel({
            channelId: entityId,
            accessHash: entityHash
          });
        }
      } else {
        throw new Error("Could not find input entity with key " + key);
      }
      throw new Error("Could not find input entity with key " + key);
    }
  }
  Memory.MemorySession = MemorySession;
  return Memory;
}
var StringSession = {};
var AuthKey = {};
var hasRequiredAuthKey;
function requireAuthKey() {
  if (hasRequiredAuthKey) return AuthKey;
  hasRequiredAuthKey = 1;
  Object.defineProperty(AuthKey, "__esModule", { value: true });
  AuthKey.AuthKey = void 0;
  const Helpers_1 = requireHelpers();
  const extensions_1 = requireExtensions();
  const Helpers_2 = requireHelpers();
  let AuthKey$1 = class AuthKey2 {
    constructor(value, hash) {
      if (!hash || !value) {
        return;
      }
      this._key = value;
      this._hash = hash;
      const reader = new extensions_1.BinaryReader(hash);
      this.auxHash = reader.readLong(false);
      reader.read(4);
      this.keyId = reader.readLong(false);
    }
    async setKey(value) {
      if (!value) {
        this._key = this.auxHash = this.keyId = this._hash = void 0;
        return;
      }
      if (value instanceof AuthKey2) {
        this._key = value._key;
        this.auxHash = value.auxHash;
        this.keyId = value.keyId;
        this._hash = value._hash;
        return;
      }
      this._key = value;
      this._hash = await (0, Helpers_1.sha1)(this._key);
      const reader = new extensions_1.BinaryReader(this._hash);
      this.auxHash = reader.readLong(false);
      reader.read(4);
      this.keyId = reader.readLong(false);
    }
    async waitForKey() {
      while (!this.keyId) {
        await (0, Helpers_2.sleep)(20);
      }
    }
    getKey() {
      return this._key;
    }
    // TODO : This doesn't really fit here, it's only used in authentication
    /**
     * Calculates the new nonce hash based on the current class fields' values
     * @param newNonce
     * @param number
     * @returns {bigInt.BigInteger}
     */
    async calcNewNonceHash(newNonce, number) {
      if (this.auxHash) {
        const nonce = (0, Helpers_1.toSignedLittleBuffer)(newNonce, 32);
        const n = Buffer.alloc(1);
        n.writeUInt8(number, 0);
        const data = Buffer.concat([
          nonce,
          Buffer.concat([n, (0, Helpers_1.readBufferFromBigInt)(this.auxHash, 8, true)])
        ]);
        const shaData = (await (0, Helpers_1.sha1)(data)).slice(4, 20);
        return (0, Helpers_1.readBigIntFromBuffer)(shaData, true, true);
      }
      throw new Error("Auth key not set");
    }
    equals(other) {
      var _a;
      return other instanceof this.constructor && this._key && Buffer.isBuffer(other.getKey()) && ((_a = other.getKey()) === null || _a === void 0 ? void 0 : _a.equals(this._key));
    }
  };
  AuthKey.AuthKey = AuthKey$1;
  return AuthKey;
}
var hasRequiredStringSession;
function requireStringSession() {
  if (hasRequiredStringSession) return StringSession;
  hasRequiredStringSession = 1;
  Object.defineProperty(StringSession, "__esModule", { value: true });
  StringSession.StringSession = void 0;
  const Memory_1 = requireMemory();
  const extensions_1 = requireExtensions();
  const AuthKey_1 = requireAuthKey();
  const CURRENT_VERSION = "1";
  let StringSession$1 = class StringSession2 extends Memory_1.MemorySession {
    /**
    	     * This session file can be easily saved and loaded as a string. According
    	     * to the initial design, it contains only the data that is necessary for
    	     * successful connection and authentication, so takeout ID is not stored.
    
    	     * It is thought to be used where you don't want to create any on-disk
    	     * files but would still like to be able to save and load existing sessions
    	     * by other means.
    
    	     * You can use custom `encode` and `decode` functions, if present:
    
    	     * `encode` definition must be ``function encode(value: Buffer) -> string:``.
    	     * `decode` definition must be ``function decode(value: string) -> Buffer:``.
    	     * @param session {string|null}
    	     */
    constructor(session) {
      super();
      if (session) {
        if (session[0] !== CURRENT_VERSION) {
          throw new Error("Not a valid string");
        }
        session = session.slice(1);
        const r = StringSession2.decode(session);
        const reader = new extensions_1.BinaryReader(r);
        this._dcId = reader.read(1).readUInt8(0);
        if (session.length == 352) {
          const ip_v4 = reader.read(4);
          this._serverAddress = ip_v4[0].toString() + "." + ip_v4[1].toString() + "." + ip_v4[2].toString() + "." + ip_v4[3].toString();
        } else {
          const serverAddressLen = reader.read(2).readInt16BE(0);
          if (serverAddressLen > 100) {
            reader.offset -= 2;
            this._serverAddress = reader.read(16).toString("hex").match(/.{1,4}/g).map((val) => val.replace(/^0+/, "")).join(":").replace(/0000\:/g, ":").replace(/:{2,}/g, "::");
          } else {
            this._serverAddress = reader.read(serverAddressLen).toString();
          }
        }
        this._port = reader.read(2).readInt16BE(0);
        this._key = reader.read(-1);
      }
    }
    /**
     * @param x {Buffer}
     * @returns {string}
     */
    static encode(x) {
      return x.toString("base64");
    }
    /**
     * @param x {string}
     * @returns {Buffer}
     */
    static decode(x) {
      return Buffer.from(x, "base64");
    }
    async load() {
      if (this._key) {
        this._authKey = new AuthKey_1.AuthKey();
        await this._authKey.setKey(this._key);
      }
    }
    save() {
      if (!this.authKey || !this.serverAddress || !this.port) {
        return "";
      }
      const key = this.authKey.getKey();
      if (!key) {
        return "";
      }
      const dcBuffer = Buffer.from([this.dcId]);
      const addressBuffer = Buffer.from(this.serverAddress);
      const addressLengthBuffer = Buffer.alloc(2);
      addressLengthBuffer.writeInt16BE(addressBuffer.length, 0);
      const portBuffer = Buffer.alloc(2);
      portBuffer.writeInt16BE(this.port, 0);
      return CURRENT_VERSION + StringSession2.encode(Buffer.concat([
        dcBuffer,
        addressLengthBuffer,
        addressBuffer,
        portBuffer,
        key
      ]));
    }
  };
  StringSession.StringSession = StringSession$1;
  return StringSession;
}
var StoreSession = {};
var localStorage$1 = {};
var hasRequiredLocalStorage;
function requireLocalStorage() {
  if (hasRequiredLocalStorage) return localStorage$1;
  hasRequiredLocalStorage = 1;
  Object.defineProperty(localStorage$1, "__esModule", { value: true });
  localStorage$1.LocalStorage = void 0;
  localStorage$1.LocalStorage = requireLocalStorage$1().LocalStorage;
  return localStorage$1;
}
var hasRequiredStoreSession;
function requireStoreSession() {
  if (hasRequiredStoreSession) return StoreSession;
  hasRequiredStoreSession = 1;
  var __importDefault = StoreSession && StoreSession.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(StoreSession, "__esModule", { value: true });
  StoreSession.StoreSession = void 0;
  const Memory_1 = requireMemory();
  const store2_1 = __importDefault(requireStore2());
  const AuthKey_1 = requireAuthKey();
  let StoreSession$1 = class StoreSession extends Memory_1.MemorySession {
    constructor(sessionName, divider = ":") {
      super();
      if (sessionName === "session") {
        throw new Error("Session name can't be 'session'. Please use a different name.");
      }
      if (typeof localStorage === "undefined" || localStorage === null) {
        const LocalStorage = requireLocalStorage().LocalStorage;
        this.store = store2_1.default.area(sessionName, new LocalStorage("./" + sessionName));
      } else {
        this.store = store2_1.default.area(sessionName, localStorage);
      }
      if (divider == void 0) {
        divider = ":";
      }
      this.sessionName = sessionName + divider;
    }
    async load() {
      let authKey = this.store.get(this.sessionName + "authKey");
      if (authKey && typeof authKey === "object") {
        this._authKey = new AuthKey_1.AuthKey();
        if ("data" in authKey) {
          authKey = Buffer.from(authKey.data);
        }
        await this._authKey.setKey(authKey);
      }
      const dcId = this.store.get(this.sessionName + "dcId");
      if (dcId) {
        this._dcId = dcId;
      }
      const port = this.store.get(this.sessionName + "port");
      if (port) {
        this._port = port;
      }
      const serverAddress = this.store.get(this.sessionName + "serverAddress");
      if (serverAddress) {
        this._serverAddress = serverAddress;
      }
    }
    setDC(dcId, serverAddress, port) {
      this.store.set(this.sessionName + "dcId", dcId);
      this.store.set(this.sessionName + "port", port);
      this.store.set(this.sessionName + "serverAddress", serverAddress);
      super.setDC(dcId, serverAddress, port);
    }
    set authKey(value) {
      this._authKey = value;
      this.store.set(this.sessionName + "authKey", value === null || value === void 0 ? void 0 : value.getKey());
    }
    get authKey() {
      return this._authKey;
    }
    processEntities(tlo) {
      const rows = this._entitiesToRows(tlo);
      if (!rows) {
        return;
      }
      for (const row of rows) {
        row.push((/* @__PURE__ */ new Date()).getTime().toString());
        this.store.set(this.sessionName + row[0], row);
      }
    }
    getEntityRowsById(id, exact = true) {
      return this.store.get(this.sessionName + id.toString());
    }
  };
  StoreSession.StoreSession = StoreSession$1;
  return StoreSession;
}
var hasRequiredSessions;
function requireSessions() {
  if (hasRequiredSessions) return sessions;
  hasRequiredSessions = 1;
  (function(exports$1) {
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.Session = exports$1.StoreSession = exports$1.StringSession = exports$1.MemorySession = void 0;
    var Memory_1 = requireMemory();
    Object.defineProperty(exports$1, "MemorySession", { enumerable: true, get: function() {
      return Memory_1.MemorySession;
    } });
    var StringSession_1 = requireStringSession();
    Object.defineProperty(exports$1, "StringSession", { enumerable: true, get: function() {
      return StringSession_1.StringSession;
    } });
    var StoreSession_1 = requireStoreSession();
    Object.defineProperty(exports$1, "StoreSession", { enumerable: true, get: function() {
      return StoreSession_1.StoreSession;
    } });
    var Abstract_1 = requireAbstract();
    Object.defineProperty(exports$1, "Session", { enumerable: true, get: function() {
      return Abstract_1.Session;
    } });
  })(sessions);
  return sessions;
}
var os = {};
var hasRequiredOs;
function requireOs() {
  if (hasRequiredOs) return os;
  hasRequiredOs = 1;
  var __createBinding = os && os.__createBinding || (Object.create ? (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() {
        return m[k];
      } };
    }
    Object.defineProperty(o, k2, desc);
  }) : (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    o[k2] = m[k];
  }));
  var __setModuleDefault = os && os.__setModuleDefault || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
  }) : function(o, v) {
    o["default"] = v;
  });
  var __importStar = os && os.__importStar || function(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    }
    __setModuleDefault(result, mod);
    return result;
  };
  Object.defineProperty(os, "__esModule", { value: true });
  const os$1 = __importStar(require$$2);
  os.default = os$1;
  return os;
}
var entityCache = {};
var hasRequiredEntityCache;
function requireEntityCache() {
  if (hasRequiredEntityCache) return entityCache;
  hasRequiredEntityCache = 1;
  var __importDefault = entityCache && entityCache.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(entityCache, "__esModule", { value: true });
  entityCache.EntityCache = void 0;
  const Utils_1 = requireUtils();
  const Helpers_1 = requireHelpers();
  const tl_1 = requireTl();
  const big_integer_1 = __importDefault(requireBigInteger());
  class EntityCache {
    constructor() {
      this.cacheMap = /* @__PURE__ */ new Map();
    }
    add(entities) {
      const temp = [];
      if (!(0, Helpers_1.isArrayLike)(entities)) {
        if (entities != void 0) {
          if (typeof entities == "object") {
            if ("chats" in entities) {
              temp.push(...entities.chats);
            }
            if ("users" in entities) {
              temp.push(...entities.users);
            }
            if ("user" in entities) {
              temp.push(entities.user);
            }
          }
        }
        if (temp.length) {
          entities = temp;
        } else {
          return;
        }
      }
      for (const entity of entities) {
        try {
          const pid = (0, Utils_1.getPeerId)(entity);
          if (!this.cacheMap.has(pid.toString())) {
            this.cacheMap.set(pid.toString(), (0, Utils_1.getInputPeer)(entity));
          }
        } catch (e) {
        }
      }
    }
    get(item) {
      if (item == void 0) {
        throw new Error("No cached entity for the given key");
      }
      item = (0, Helpers_1.returnBigInt)(item);
      if (item.lesser(big_integer_1.default.zero)) {
        let res;
        try {
          res = this.cacheMap.get((0, Utils_1.getPeerId)(item).toString());
          if (res) {
            return res;
          }
        } catch (e) {
          throw new Error("Invalid key will not have entity");
        }
      }
      for (const cls of [tl_1.Api.PeerUser, tl_1.Api.PeerChat, tl_1.Api.PeerChannel]) {
        const result = this.cacheMap.get((0, Utils_1.getPeerId)(new cls({
          userId: item,
          chatId: item,
          channelId: item
        })).toString());
        if (result) {
          return result;
        }
      }
      throw new Error("No cached entity for the given key");
    }
  }
  entityCache.EntityCache = EntityCache;
  return entityCache;
}
var network = {};
var MTProtoPlainSender = {};
var MTProtoState = {};
var IGE = {};
var hasRequiredIGE;
function requireIGE() {
  if (hasRequiredIGE) return IGE;
  hasRequiredIGE = 1;
  Object.defineProperty(IGE, "__esModule", { value: true });
  IGE.IGE = void 0;
  const Helpers2 = requireHelpers();
  const { IGE: aes_ige } = require$$1$1;
  class IGENEW {
    constructor(key, iv) {
      this.ige = new aes_ige(key, iv);
    }
    /**
     * Decrypts the given text in 16-bytes blocks by using the given key and 32-bytes initialization vector
     * @param cipherText {Buffer}
     * @returns {Buffer}
     */
    decryptIge(cipherText) {
      return Helpers2.convertToLittle(this.ige.decrypt(cipherText));
    }
    /**
     * Encrypts the given text in 16-bytes blocks by using the given key and 32-bytes initialization vector
     * @param plainText {Buffer}
     * @returns {Buffer}
     */
    encryptIge(plainText) {
      const padding = plainText.length % 16;
      if (padding) {
        plainText = Buffer.concat([
          plainText,
          Helpers2.generateRandomBytes(16 - padding)
        ]);
      }
      return Helpers2.convertToLittle(this.ige.encrypt(plainText));
    }
  }
  IGE.IGE = IGENEW;
  return IGE;
}
var hasRequiredMTProtoState;
function requireMTProtoState() {
  if (hasRequiredMTProtoState) return MTProtoState;
  hasRequiredMTProtoState = 1;
  var __importDefault = MTProtoState && MTProtoState.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(MTProtoState, "__esModule", { value: true });
  MTProtoState.MTProtoState = void 0;
  const big_integer_1 = __importDefault(requireBigInteger());
  const __1 = requireTelegram();
  const tl_1 = requireTl();
  const Helpers_1 = requireHelpers();
  const core_1 = requireCore();
  const extensions_1 = requireExtensions();
  const IGE_1 = requireIGE();
  const errors_1 = requireErrors();
  let MTProtoState$1 = class MTProtoState {
    /**
    	     *
    	     `telethon.network.mtprotosender.MTProtoSender` needs to hold a state
    	     in order to be able to encrypt and decrypt incoming/outgoing messages,
    	     as well as generating the message IDs. Instances of this class hold
    	     together all the required information.
    
    	     It doesn't make sense to use `telethon.sessions.abstract.Session` for
    	     the sender because the sender should *not* be concerned about storing
    	     this information to disk, as one may create as many senders as they
    	     desire to any other data center, or some CDN. Using the same session
    	     for all these is not a good idea as each need their own authkey, and
    	     the concept of "copying" sessions with the unnecessary entities or
    	     updates state for these connections doesn't make sense.
    
    	     While it would be possible to have a `MTProtoPlainState` that does no
    	     encryption so that it was usable through the `MTProtoLayer` and thus
    	     avoid the need for a `MTProtoPlainSender`, the `MTProtoLayer` is more
    	     focused to efficiency and this state is also more advanced (since it
    	     supports gzipping and invoking after other message IDs). There are too
    	     many methods that would be needed to make it convenient to use for the
    	     authentication process, at which point the `MTProtoPlainSender` is better
    	     * @param authKey
    	     * @param loggers
    	     * @param securityChecks
    	     */
    constructor(authKey, loggers, securityChecks = true) {
      this.authKey = authKey;
      this._log = loggers;
      this.timeOffset = 0;
      this.salt = big_integer_1.default.zero;
      this._sequence = 0;
      this.id = this._lastMsgId = big_integer_1.default.zero;
      this.msgIds = [];
      this.securityChecks = securityChecks;
      this.reset();
    }
    /**
     * Resets the state
     */
    reset() {
      this.id = __1.helpers.generateRandomLong(true);
      this._sequence = 0;
      this._lastMsgId = big_integer_1.default.zero;
      this.msgIds = [];
    }
    /**
     * Updates the message ID to a new one,
     * used when the time offset changed.
     * @param message
     */
    updateMessageId(message2) {
      message2.msgId = this._getNewMsgId();
    }
    /**
     * Calculate the key based on Telegram guidelines, specifying whether it's the client or not
     * @param authKey
     * @param msgKey
     * @param client
     * @returns {{iv: Buffer, key: Buffer}}
     */
    async _calcKey(authKey, msgKey, client2) {
      const x = client2 ? 0 : 8;
      const [sha256a, sha256b] = await Promise.all([
        (0, Helpers_1.sha256)(Buffer.concat([msgKey, authKey.slice(x, x + 36)])),
        (0, Helpers_1.sha256)(Buffer.concat([authKey.slice(x + 40, x + 76), msgKey]))
      ]);
      const key = Buffer.concat([
        sha256a.slice(0, 8),
        sha256b.slice(8, 24),
        sha256a.slice(24, 32)
      ]);
      const iv = Buffer.concat([
        sha256b.slice(0, 8),
        sha256a.slice(8, 24),
        sha256b.slice(24, 32)
      ]);
      return { key, iv };
    }
    /**
     * Writes a message containing the given data into buffer.
     * Returns the message id.
     * @param buffer
     * @param data
     * @param contentRelated
     * @param afterId
     */
    async writeDataAsMessage(buffer, data, contentRelated, afterId) {
      const msgId = this._getNewMsgId();
      const seqNo = this._getSeqNo(contentRelated);
      let body;
      if (!afterId) {
        body = await core_1.GZIPPacked.gzipIfSmaller(contentRelated, data);
      } else {
        body = await core_1.GZIPPacked.gzipIfSmaller(contentRelated, new tl_1.Api.InvokeAfterMsg({
          msgId: afterId,
          query: {
            getBytes() {
              return data;
            }
          }
        }).getBytes());
      }
      const s = Buffer.alloc(4);
      s.writeInt32LE(seqNo, 0);
      const b = Buffer.alloc(4);
      b.writeInt32LE(body.length, 0);
      const m = (0, Helpers_1.toSignedLittleBuffer)(msgId, 8);
      buffer.write(Buffer.concat([m, s, b]));
      buffer.write(body);
      return msgId;
    }
    /**
     * Encrypts the given message data using the current authorization key
     * following MTProto 2.0 guidelines core.telegram.org/mtproto/description.
     * @param data
     */
    async encryptMessageData(data) {
      if (!this.authKey) {
        throw new Error("Auth key unset");
      }
      await this.authKey.waitForKey();
      const authKey = this.authKey.getKey();
      if (!authKey) {
        throw new Error("Auth key unset");
      }
      if (!this.salt || !this.id || !authKey || !this.authKey.keyId) {
        throw new Error("Unset params");
      }
      const s = (0, Helpers_1.toSignedLittleBuffer)(this.salt, 8);
      const i = (0, Helpers_1.toSignedLittleBuffer)(this.id, 8);
      data = Buffer.concat([Buffer.concat([s, i]), data]);
      const padding = __1.helpers.generateRandomBytes(__1.helpers.mod(-(data.length + 12), 16) + 12);
      const msgKeyLarge = await (0, Helpers_1.sha256)(Buffer.concat([authKey.slice(88, 88 + 32), data, padding]));
      const msgKey = msgKeyLarge.slice(8, 24);
      const { iv, key } = await this._calcKey(authKey, msgKey, true);
      const keyId = __1.helpers.readBufferFromBigInt(this.authKey.keyId, 8);
      return Buffer.concat([
        keyId,
        msgKey,
        new IGE_1.IGE(key, iv).encryptIge(Buffer.concat([data, padding]))
      ]);
    }
    /**
     * Inverse of `encrypt_message_data` for incoming server messages.
     * @param body
     */
    async decryptMessageData(body) {
      if (!this.authKey) {
        throw new Error("Auth key unset");
      }
      if (body.length < 8) {
        throw new errors_1.InvalidBufferError(body);
      }
      const keyId = __1.helpers.readBigIntFromBuffer(body.slice(0, 8));
      if (!this.authKey.keyId || keyId.neq(this.authKey.keyId)) {
        throw new errors_1.SecurityError("Server replied with an invalid auth key");
      }
      const authKey = this.authKey.getKey();
      if (!authKey) {
        throw new errors_1.SecurityError("Unset AuthKey");
      }
      const msgKey = body.slice(8, 24);
      const { iv, key } = await this._calcKey(authKey, msgKey, false);
      body = new IGE_1.IGE(key, iv).decryptIge(body.slice(24));
      const ourKey = await (0, Helpers_1.sha256)(Buffer.concat([authKey.slice(96, 96 + 32), body]));
      if (!msgKey.equals(ourKey.slice(8, 24))) {
        throw new errors_1.SecurityError("Received msg_key doesn't match with expected one");
      }
      const reader = new extensions_1.BinaryReader(body);
      reader.readLong();
      const serverId = reader.readLong();
      if (serverId.neq(this.id)) ;
      const remoteMsgId = reader.readLong();
      if (this.msgIds.includes(remoteMsgId.toString()) && this.securityChecks) {
        throw new errors_1.SecurityError("Duplicate msgIds");
      }
      if (this.msgIds.length > 500) {
        this.msgIds.shift();
      }
      this.msgIds.push(remoteMsgId.toString());
      const remoteSequence = reader.readInt();
      reader.readInt();
      const obj = reader.tgReadObject();
      return new core_1.TLMessage(remoteMsgId, remoteSequence, obj);
    }
    /**
     * Generates a new unique message ID based on the current
     * time (in ms) since epoch, applying a known time offset.
     * @private
     */
    _getNewMsgId() {
      const now = (/* @__PURE__ */ new Date()).getTime() / 1e3 + this.timeOffset;
      const nanoseconds = Math.floor((now - Math.floor(now)) * 1e9);
      let newMsgId = (0, big_integer_1.default)(Math.floor(now)).shiftLeft((0, big_integer_1.default)(32)).or((0, big_integer_1.default)(nanoseconds).shiftLeft((0, big_integer_1.default)(2)));
      if (this._lastMsgId.greaterOrEquals(newMsgId)) {
        newMsgId = this._lastMsgId.add((0, big_integer_1.default)(4));
      }
      this._lastMsgId = newMsgId;
      return newMsgId;
    }
    /**
     * Updates the time offset to the correct
     * one given a known valid message ID.
     * @param correctMsgId {BigInteger}
     */
    updateTimeOffset(correctMsgId) {
      const bad = this._getNewMsgId();
      const old = this.timeOffset;
      const now = Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3);
      const correct = correctMsgId.shiftRight((0, big_integer_1.default)(32)).toJSNumber();
      this.timeOffset = correct - now;
      if (this.timeOffset !== old) {
        this._lastMsgId = big_integer_1.default.zero;
        this._log.debug(`Updated time offset (old offset ${old}, bad ${bad}, good ${correctMsgId}, new ${this.timeOffset})`);
      }
      return this.timeOffset;
    }
    /**
     * Generates the next sequence number depending on whether
     * it should be for a content-related query or not.
     * @param contentRelated
     * @private
     */
    _getSeqNo(contentRelated) {
      if (contentRelated) {
        const result = this._sequence * 2 + 1;
        this._sequence += 1;
        return result;
      } else {
        return this._sequence * 2;
      }
    }
  };
  MTProtoState.MTProtoState = MTProtoState$1;
  return MTProtoState;
}
var hasRequiredMTProtoPlainSender;
function requireMTProtoPlainSender() {
  if (hasRequiredMTProtoPlainSender) return MTProtoPlainSender;
  hasRequiredMTProtoPlainSender = 1;
  var __importDefault = MTProtoPlainSender && MTProtoPlainSender.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(MTProtoPlainSender, "__esModule", { value: true });
  MTProtoPlainSender.MTProtoPlainSender = void 0;
  const big_integer_1 = __importDefault(requireBigInteger());
  const MTProtoState_1 = requireMTProtoState();
  const Helpers_1 = requireHelpers();
  const errors_1 = requireErrors();
  const extensions_1 = requireExtensions();
  let MTProtoPlainSender$1 = class MTProtoPlainSender {
    /**
     * Initializes the MTProto plain sender.
     * @param connection connection: the Connection to be used.
     * @param loggers
     */
    constructor(connection2, loggers) {
      this._state = new MTProtoState_1.MTProtoState(void 0, loggers);
      this._connection = connection2;
    }
    /**
     * Sends and receives the result for the given request.
     * @param request
     */
    async send(request) {
      let body = request.getBytes();
      let msgId = this._state._getNewMsgId();
      const m = (0, Helpers_1.toSignedLittleBuffer)(msgId, 8);
      const b = Buffer.alloc(4);
      b.writeInt32LE(body.length, 0);
      const res = Buffer.concat([
        Buffer.concat([Buffer.alloc(8), m, b]),
        body
      ]);
      await this._connection.send(res);
      body = await this._connection.recv();
      if (body.length < 8) {
        throw new errors_1.InvalidBufferError(body);
      }
      const reader = new extensions_1.BinaryReader(body);
      const authKeyId = reader.readLong();
      if (authKeyId.neq((0, big_integer_1.default)(0))) {
        throw new Error("Bad authKeyId");
      }
      msgId = reader.readLong();
      if (msgId.eq((0, big_integer_1.default)(0))) {
        throw new Error("Bad msgId");
      }
      const length = reader.readInt();
      if (length <= 0) {
        throw new Error("Bad length");
      }
      return reader.tgReadObject();
    }
  };
  MTProtoPlainSender.MTProtoPlainSender = MTProtoPlainSender$1;
  return MTProtoPlainSender;
}
var Authenticator = {};
var Factorizator = {};
var hasRequiredFactorizator;
function requireFactorizator() {
  if (hasRequiredFactorizator) return Factorizator;
  hasRequiredFactorizator = 1;
  var __importDefault = Factorizator && Factorizator.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(Factorizator, "__esModule", { value: true });
  Factorizator.Factorizator = void 0;
  const big_integer_1 = __importDefault(requireBigInteger());
  const Helpers_1 = requireHelpers();
  let Factorizator$1 = class Factorizator2 {
    /**
     * Calculates the greatest common divisor
     * @param a {BigInteger}
     * @param b {BigInteger}
     * @returns {BigInteger}
     */
    static gcd(a, b) {
      while (b.neq(big_integer_1.default.zero)) {
        const temp = b;
        b = a.remainder(b);
        a = temp;
      }
      return a;
    }
    /**
     * Factorizes the given number and returns both the divisor and the number divided by the divisor
     * @param pq {BigInteger}
     * @returns {{p: *, q: *}}
     */
    static factorize(pq) {
      if (pq.remainder(2).equals(big_integer_1.default.zero)) {
        return { p: (0, big_integer_1.default)(2), q: pq.divide((0, big_integer_1.default)(2)) };
      }
      let y = big_integer_1.default.randBetween((0, big_integer_1.default)(1), pq.minus(1));
      const c = big_integer_1.default.randBetween((0, big_integer_1.default)(1), pq.minus(1));
      const m = big_integer_1.default.randBetween((0, big_integer_1.default)(1), pq.minus(1));
      let g = big_integer_1.default.one;
      let r = big_integer_1.default.one;
      let q = big_integer_1.default.one;
      let x = big_integer_1.default.zero;
      let ys = big_integer_1.default.zero;
      let k;
      while (g.eq(big_integer_1.default.one)) {
        x = y;
        for (let i = 0; (0, big_integer_1.default)(i).lesser(r); i++) {
          y = (0, Helpers_1.modExp)(y, (0, big_integer_1.default)(2), pq).add(c).remainder(pq);
        }
        k = big_integer_1.default.zero;
        while (k.lesser(r) && g.eq(big_integer_1.default.one)) {
          ys = y;
          const condition = big_integer_1.default.min(m, r.minus(k));
          for (let i = 0; (0, big_integer_1.default)(i).lesser(condition); i++) {
            y = (0, Helpers_1.modExp)(y, (0, big_integer_1.default)(2), pq).add(c).remainder(pq);
            q = q.multiply(x.minus(y).abs()).remainder(pq);
          }
          g = Factorizator2.gcd(q, pq);
          k = k.add(m);
        }
        r = r.multiply(2);
      }
      if (g.eq(pq)) {
        while (true) {
          ys = (0, Helpers_1.modExp)(ys, (0, big_integer_1.default)(2), pq).add(c).remainder(pq);
          g = Factorizator2.gcd(x.minus(ys).abs(), pq);
          if (g.greater(1)) {
            break;
          }
        }
      }
      const p = g;
      q = pq.divide(g);
      return p < q ? { p, q } : { p: q, q: p };
    }
  };
  Factorizator.Factorizator = Factorizator$1;
  return Factorizator;
}
var RSA = {};
var hasRequiredRSA;
function requireRSA() {
  if (hasRequiredRSA) return RSA;
  hasRequiredRSA = 1;
  (function(exports$1) {
    var __rest = RSA && RSA.__rest || function(s, e) {
      var t = {};
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
      if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
          if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
            t[p[i]] = s[p[i]];
        }
      return t;
    };
    var __importDefault = RSA && RSA.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1._serverKeys = void 0;
    exports$1.encrypt = encrypt;
    const big_integer_1 = __importDefault(requireBigInteger());
    const Helpers_1 = requireHelpers();
    const PUBLIC_KEYS = [
      {
        fingerprint: (0, big_integer_1.default)("-3414540481677951611"),
        n: (0, big_integer_1.default)("29379598170669337022986177149456128565388431120058863768162556424047512191330847455146576344487764408661701890505066208632169112269581063774293102577308490531282748465986139880977280302242772832972539403531316010870401287642763009136156734339538042419388722777357134487746169093539093850251243897188928735903389451772730245253062963384108812842079887538976360465290946139638691491496062099570836476454855996319192747663615955633778034897140982517446405334423701359108810182097749467210509584293428076654573384828809574217079944388301239431309115013843331317877374435868468779972014486325557807783825502498215169806323"),
        e: 65537
      },
      {
        fingerprint: (0, big_integer_1.default)("-5595554452916591101"),
        n: (0, big_integer_1.default)("25342889448840415564971689590713473206898847759084779052582026594546022463853940585885215951168491965708222649399180603818074200620463776135424884632162512403163793083921641631564740959529419359595852941166848940585952337613333022396096584117954892216031229237302943701877588456738335398602461675225081791820393153757504952636234951323237820036543581047826906120927972487366805292115792231423684261262330394324750785450942589751755390156647751460719351439969059949569615302809050721500330239005077889855323917509948255722081644689442127297605422579707142646660768825302832201908302295573257427896031830742328565032949"),
        e: 65537
      }
    ];
    exports$1._serverKeys = /* @__PURE__ */ new Map();
    PUBLIC_KEYS.forEach((_a) => {
      var { fingerprint } = _a, keyInfo = __rest(_a, ["fingerprint"]);
      exports$1._serverKeys.set(fingerprint.toString(), keyInfo);
    });
    async function encrypt(fingerprint, data) {
      const key = exports$1._serverKeys.get(fingerprint.toString());
      if (!key) {
        return void 0;
      }
      const rand = (0, Helpers_1.generateRandomBytes)(235 - data.length);
      const toEncrypt = Buffer.concat([await (0, Helpers_1.sha1)(data), data, rand]);
      const payload = (0, Helpers_1.readBigIntFromBuffer)(toEncrypt, false);
      const encrypted = (0, Helpers_1.modExp)(payload, (0, big_integer_1.default)(key.e), key.n);
      return (0, Helpers_1.readBufferFromBigInt)(encrypted, 256, false);
    }
  })(RSA);
  return RSA;
}
var hasRequiredAuthenticator;
function requireAuthenticator() {
  if (hasRequiredAuthenticator) return Authenticator;
  hasRequiredAuthenticator = 1;
  var __importDefault = Authenticator && Authenticator.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(Authenticator, "__esModule", { value: true });
  Authenticator.doAuthentication = doAuthentication;
  const Helpers_1 = requireHelpers();
  const tl_1 = requireTl();
  const errors_1 = requireErrors();
  const Factorizator_1 = requireFactorizator();
  const RSA_1 = requireRSA();
  const IGE_1 = requireIGE();
  const big_integer_1 = __importDefault(requireBigInteger());
  const extensions_1 = requireExtensions();
  const AuthKey_1 = requireAuthKey();
  const RETRIES = 20;
  async function doAuthentication(sender, log) {
    let bytes = (0, Helpers_1.generateRandomBytes)(16);
    const nonce = (0, Helpers_1.readBigIntFromBuffer)(bytes, false, true);
    const resPQ = await sender.send(new tl_1.Api.ReqPqMulti({ nonce }));
    log.debug("Starting authKey generation step 1");
    if (!(resPQ instanceof tl_1.Api.ResPQ)) {
      throw new errors_1.SecurityError(`Step 1 answer was ${resPQ}`);
    }
    if (resPQ.nonce.neq(nonce)) {
      throw new errors_1.SecurityError("Step 1 invalid nonce from server");
    }
    const pq = (0, Helpers_1.readBigIntFromBuffer)(resPQ.pq, false, true);
    log.debug("Finished authKey generation step 1");
    const { p, q } = Factorizator_1.Factorizator.factorize(pq);
    const pBuffer = (0, Helpers_1.getByteArray)(p);
    const qBuffer = (0, Helpers_1.getByteArray)(q);
    bytes = (0, Helpers_1.generateRandomBytes)(32);
    const newNonce = (0, Helpers_1.readBigIntFromBuffer)(bytes, true, true);
    const pqInnerData = new tl_1.Api.PQInnerData({
      pq: (0, Helpers_1.getByteArray)(pq),
      // unsigned
      p: pBuffer,
      q: qBuffer,
      nonce: resPQ.nonce,
      serverNonce: resPQ.serverNonce,
      newNonce
    }).getBytes();
    if (pqInnerData.length > 144) {
      throw new errors_1.SecurityError("Step 1 invalid nonce from server");
    }
    let targetFingerprint;
    let targetKey;
    for (const fingerprint of resPQ.serverPublicKeyFingerprints) {
      targetKey = RSA_1._serverKeys.get(fingerprint.toString());
      if (targetKey !== void 0) {
        targetFingerprint = fingerprint;
        break;
      }
    }
    if (targetFingerprint === void 0 || targetKey === void 0) {
      throw new errors_1.SecurityError("Step 2 could not find a valid key for fingerprints");
    }
    const padding = (0, Helpers_1.generateRandomBytes)(192 - pqInnerData.length);
    const dataWithPadding = Buffer.concat([pqInnerData, padding]);
    const dataPadReversed = Buffer.from(dataWithPadding).reverse();
    let encryptedData;
    for (let i = 0; i < RETRIES; i++) {
      const tempKey = (0, Helpers_1.generateRandomBytes)(32);
      const shaDigestKeyWithData = await (0, Helpers_1.sha256)(Buffer.concat([tempKey, dataWithPadding]));
      const dataWithHash = Buffer.concat([
        dataPadReversed,
        shaDigestKeyWithData
      ]);
      const ige2 = new IGE_1.IGE(tempKey, Buffer.alloc(32));
      const aesEncrypted = ige2.encryptIge(dataWithHash);
      const tempKeyXor = (0, Helpers_1.bufferXor)(tempKey, await (0, Helpers_1.sha256)(aesEncrypted));
      const keyAesEncrypted = Buffer.concat([tempKeyXor, aesEncrypted]);
      const keyAesEncryptedInt = (0, Helpers_1.readBigIntFromBuffer)(keyAesEncrypted, false, false);
      if (keyAesEncryptedInt.greaterOrEquals(targetKey.n)) {
        log.debug("Aes key greater than RSA. retrying");
        continue;
      }
      const encryptedDataBuffer = (0, Helpers_1.modExp)(keyAesEncryptedInt, (0, big_integer_1.default)(targetKey.e), targetKey.n);
      encryptedData = (0, Helpers_1.readBufferFromBigInt)(encryptedDataBuffer, 256, false, false);
      break;
    }
    if (encryptedData === void 0) {
      throw new errors_1.SecurityError("Step 2 could create a secure encrypted key");
    }
    log.debug("Step 2 : Generated a secure aes encrypted data");
    const serverDhParams = await sender.send(new tl_1.Api.ReqDHParams({
      nonce: resPQ.nonce,
      serverNonce: resPQ.serverNonce,
      p: pBuffer,
      q: qBuffer,
      publicKeyFingerprint: targetFingerprint,
      encryptedData
    }));
    if (!(serverDhParams instanceof tl_1.Api.ServerDHParamsOk || serverDhParams instanceof tl_1.Api.ServerDHParamsFail)) {
      throw new Error(`Step 2.1 answer was ${serverDhParams}`);
    }
    if (serverDhParams.nonce.neq(resPQ.nonce)) {
      throw new errors_1.SecurityError("Step 2 invalid nonce from server");
    }
    if (serverDhParams.serverNonce.neq(resPQ.serverNonce)) {
      throw new errors_1.SecurityError("Step 2 invalid server nonce from server");
    }
    if (serverDhParams instanceof tl_1.Api.ServerDHParamsFail) {
      const sh = await (0, Helpers_1.sha1)((0, Helpers_1.toSignedLittleBuffer)(newNonce, 32).slice(4, 20));
      const nnh = (0, Helpers_1.readBigIntFromBuffer)(sh, true, true);
      if (serverDhParams.newNonceHash.neq(nnh)) {
        throw new errors_1.SecurityError("Step 2 invalid DH fail nonce from server");
      }
    }
    if (!(serverDhParams instanceof tl_1.Api.ServerDHParamsOk)) {
      throw new Error(`Step 2.2 answer was ${serverDhParams}`);
    }
    log.debug("Finished authKey generation step 2");
    log.debug("Starting authKey generation step 3");
    const { key, iv } = await (0, Helpers_1.generateKeyDataFromNonce)(resPQ.serverNonce, newNonce);
    if (serverDhParams.encryptedAnswer.length % 16 !== 0) {
      throw new errors_1.SecurityError("Step 3 AES block size mismatch");
    }
    const ige = new IGE_1.IGE(key, iv);
    const plainTextAnswer = ige.decryptIge(serverDhParams.encryptedAnswer);
    const reader = new extensions_1.BinaryReader(plainTextAnswer);
    reader.read(20);
    const serverDhInner = reader.tgReadObject();
    if (!(serverDhInner instanceof tl_1.Api.ServerDHInnerData)) {
      throw new Error(`Step 3 answer was ${serverDhInner}`);
    }
    if (serverDhInner.nonce.neq(resPQ.nonce)) {
      throw new errors_1.SecurityError("Step 3 Invalid nonce in encrypted answer");
    }
    if (serverDhInner.serverNonce.neq(resPQ.serverNonce)) {
      throw new errors_1.SecurityError("Step 3 Invalid server nonce in encrypted answer");
    }
    const dhPrime = (0, Helpers_1.readBigIntFromBuffer)(serverDhInner.dhPrime, false, false);
    const ga = (0, Helpers_1.readBigIntFromBuffer)(serverDhInner.gA, false, false);
    const timeOffset = serverDhInner.serverTime - Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3);
    const b = (0, Helpers_1.readBigIntFromBuffer)((0, Helpers_1.generateRandomBytes)(256), false, false);
    const gb = (0, Helpers_1.modExp)((0, big_integer_1.default)(serverDhInner.g), b, dhPrime);
    const gab = (0, Helpers_1.modExp)(ga, b, dhPrime);
    const clientDhInner = new tl_1.Api.ClientDHInnerData({
      nonce: resPQ.nonce,
      serverNonce: resPQ.serverNonce,
      retryId: big_integer_1.default.zero,
      // TODO Actual retry ID
      gB: (0, Helpers_1.getByteArray)(gb, false)
    }).getBytes();
    const clientDdhInnerHashed = Buffer.concat([
      await (0, Helpers_1.sha1)(clientDhInner),
      clientDhInner
    ]);
    const clientDhEncrypted = ige.encryptIge(clientDdhInnerHashed);
    const dhGen = await sender.send(new tl_1.Api.SetClientDHParams({
      nonce: resPQ.nonce,
      serverNonce: resPQ.serverNonce,
      encryptedData: clientDhEncrypted
    }));
    const nonceTypes = [tl_1.Api.DhGenOk, tl_1.Api.DhGenRetry, tl_1.Api.DhGenFail];
    const nonceTypesString = ["DhGenOk", "DhGenRetry", "DhGenFail"];
    if (!(dhGen instanceof nonceTypes[0] || dhGen instanceof nonceTypes[1] || dhGen instanceof nonceTypes[2])) {
      throw new Error(`Step 3.1 answer was ${dhGen}`);
    }
    const { name } = dhGen.constructor;
    if (dhGen.nonce.neq(resPQ.nonce)) {
      throw new errors_1.SecurityError(`Step 3 invalid ${name} nonce from server`);
    }
    if (dhGen.serverNonce.neq(resPQ.serverNonce)) {
      throw new errors_1.SecurityError(`Step 3 invalid ${name} server nonce from server`);
    }
    const authKey = new AuthKey_1.AuthKey();
    await authKey.setKey((0, Helpers_1.getByteArray)(gab));
    const nonceNumber = 1 + nonceTypesString.indexOf(dhGen.className);
    const newNonceHash = await authKey.calcNewNonceHash(newNonce, nonceNumber);
    const dhHash = dhGen[`newNonceHash${nonceNumber}`];
    if (dhHash.neq(newNonceHash)) {
      throw new errors_1.SecurityError("Step 3 invalid new nonce hash");
    }
    if (!(dhGen instanceof tl_1.Api.DhGenOk)) {
      throw new Error(`Step 3.2 answer was ${dhGen}`);
    }
    log.debug("Finished authKey generation step 3");
    return { authKey, timeOffset };
  }
  return Authenticator;
}
var MTProtoSender = {};
var PendingState = {};
var hasRequiredPendingState;
function requirePendingState() {
  if (hasRequiredPendingState) return PendingState;
  hasRequiredPendingState = 1;
  Object.defineProperty(PendingState, "__esModule", { value: true });
  PendingState.PendingState = void 0;
  let PendingState$1 = class PendingState {
    constructor() {
      this._pending = /* @__PURE__ */ new Map();
    }
    set(msgId, state) {
      this._pending.set(msgId.toString(), state);
    }
    get(msgId) {
      return this._pending.get(msgId.toString());
    }
    getAndDelete(msgId) {
      const state = this.get(msgId);
      this.delete(msgId);
      return state;
    }
    values() {
      return Array.from(this._pending.values());
    }
    delete(msgId) {
      this._pending.delete(msgId.toString());
    }
    clear() {
      this._pending.clear();
    }
  };
  PendingState.PendingState = PendingState$1;
  return PendingState;
}
var hasRequiredMTProtoSender;
function requireMTProtoSender() {
  if (hasRequiredMTProtoSender) return MTProtoSender;
  hasRequiredMTProtoSender = 1;
  var __importDefault = MTProtoSender && MTProtoSender.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(MTProtoSender, "__esModule", { value: true });
  MTProtoSender.MTProtoSender = void 0;
  const AuthKey_1 = requireAuthKey();
  const MTProtoState_1 = requireMTProtoState();
  const extensions_1 = requireExtensions();
  const core_1 = requireCore();
  const tl_1 = requireTl();
  const big_integer_1 = __importDefault(requireBigInteger());
  const Helpers_1 = requireHelpers();
  const RequestState_1 = requireRequestState();
  const Authenticator_1 = requireAuthenticator();
  const MTProtoPlainSender_1 = requireMTProtoPlainSender();
  const errors_1 = requireErrors();
  const _1 = requireNetwork();
  const Logger_1 = requireLogger();
  const async_mutex_1 = requireLib$1();
  const PendingState_1 = requirePendingState();
  var MsgsAck = tl_1.Api.MsgsAck;
  let MTProtoSender$1 = class MTProtoSender2 {
    /**
     * @param authKey
     * @param opts
     */
    constructor(authKey, opts) {
      this._exportedSenderPromises = /* @__PURE__ */ new Map();
      const args = Object.assign(Object.assign({}, MTProtoSender2.DEFAULT_OPTIONS), opts);
      this._finishedConnecting = false;
      this._cancelSend = false;
      this._connection = void 0;
      this._log = args.logger;
      this._dcId = args.dcId;
      this._retries = args.retries;
      this._currentRetries = 0;
      this._reconnectRetries = args.reconnectRetries;
      this._delay = args.delay;
      this._autoReconnect = args.autoReconnect;
      this._connectTimeout = args.connectTimeout;
      this._authKeyCallback = args.authKeyCallback;
      this._updateCallback = args.updateCallback;
      this._autoReconnectCallback = args.autoReconnectCallback;
      this._isMainSender = args.isMainSender;
      this._senderCallback = args.senderCallback;
      this._client = args.client;
      this._onConnectionBreak = args.onConnectionBreak;
      this._securityChecks = args.securityChecks;
      this._connectMutex = new async_mutex_1.Mutex();
      this._exportedSenderPromises = args._exportedSenderPromises;
      this.userDisconnected = false;
      this.isConnecting = false;
      this._authenticated = false;
      this._userConnected = false;
      this.isReconnecting = false;
      this._reconnecting = false;
      this._disconnected = true;
      this._sendLoopHandle = null;
      this._recvLoopHandle = null;
      this.authKey = authKey || new AuthKey_1.AuthKey();
      this._state = new MTProtoState_1.MTProtoState(this.authKey, this._log, this._securityChecks);
      this._sendQueue = new extensions_1.MessagePacker(this._state, this._log);
      this._pendingState = new PendingState_1.PendingState();
      this._pendingAck = /* @__PURE__ */ new Set();
      this._lastAcks = [];
      this._handlers = {
        [core_1.RPCResult.CONSTRUCTOR_ID.toString()]: this._handleRPCResult.bind(this),
        [core_1.MessageContainer.CONSTRUCTOR_ID.toString()]: this._handleContainer.bind(this),
        [core_1.GZIPPacked.CONSTRUCTOR_ID.toString()]: this._handleGzipPacked.bind(this),
        [tl_1.Api.Pong.CONSTRUCTOR_ID.toString()]: this._handlePong.bind(this),
        [tl_1.Api.BadServerSalt.CONSTRUCTOR_ID.toString()]: this._handleBadServerSalt.bind(this),
        [tl_1.Api.BadMsgNotification.CONSTRUCTOR_ID.toString()]: this._handleBadNotification.bind(this),
        [tl_1.Api.MsgDetailedInfo.CONSTRUCTOR_ID.toString()]: this._handleDetailedInfo.bind(this),
        [tl_1.Api.MsgNewDetailedInfo.CONSTRUCTOR_ID.toString()]: this._handleNewDetailedInfo.bind(this),
        [tl_1.Api.NewSessionCreated.CONSTRUCTOR_ID.toString()]: this._handleNewSessionCreated.bind(this),
        [tl_1.Api.MsgsAck.CONSTRUCTOR_ID.toString()]: this._handleAck.bind(this),
        [tl_1.Api.FutureSalts.CONSTRUCTOR_ID.toString()]: this._handleFutureSalts.bind(this),
        [tl_1.Api.MsgsStateReq.CONSTRUCTOR_ID.toString()]: this._handleStateForgotten.bind(this),
        [tl_1.Api.MsgResendReq.CONSTRUCTOR_ID.toString()]: this._handleStateForgotten.bind(this),
        [tl_1.Api.MsgsAllInfo.CONSTRUCTOR_ID.toString()]: this._handleMsgAll.bind(this)
      };
    }
    set dcId(dcId) {
      this._dcId = dcId;
    }
    get dcId() {
      return this._dcId;
    }
    // Public API
    /**
     * Connects to the specified given connection using the given auth key.
     */
    async connect(connection2, force) {
      this.userDisconnected = false;
      if (this._userConnected && !force) {
        this._log.info("User is already connected!");
        return false;
      }
      this.isConnecting = true;
      this._connection = connection2;
      this._finishedConnecting = false;
      for (let attempt = 0; attempt < this._retries; attempt++) {
        try {
          await this._connect();
          if (this._updateCallback) {
            this._updateCallback(this._client, new _1.UpdateConnectionState(_1.UpdateConnectionState.connected));
          }
          this._finishedConnecting = true;
          break;
        } catch (err) {
          if (this._updateCallback && attempt === 0) {
            this._updateCallback(this._client, new _1.UpdateConnectionState(_1.UpdateConnectionState.disconnected));
          }
          this._log.error(`WebSocket connection failed attempt: ${attempt + 1}`);
          if (this._client._errorHandler) {
            await this._client._errorHandler(err);
          }
          if (this._log.canSend(Logger_1.LogLevel.ERROR)) {
            console.error(err);
          }
          await (0, Helpers_1.sleep)(this._delay);
        }
      }
      this.isConnecting = false;
      return this._finishedConnecting;
    }
    isConnected() {
      return this._userConnected;
    }
    _transportConnected() {
      return !this._reconnecting && this._connection && this._connection._connected;
    }
    /**
     * Cleanly disconnects the instance from the network, cancels
     * all pending requests, and closes the send and receive loops.
     */
    async disconnect() {
      this.userDisconnected = true;
      this._log.warn("Disconnecting...");
      await this._disconnect();
    }
    /**
    	     *
    	     This method enqueues the given request to be sent. Its send
    	     state will be saved until a response arrives, and a ``Future``
    	     that will be resolved when the response arrives will be returned:
    
    	     .. code-block:: javascript
    
    	     async def method():
    	     # Sending (enqueued for the send loop)
    	     future = sender.send(request)
    	     # Receiving (waits for the receive loop to read the result)
    	     result = await future
    
    	     Designed like this because Telegram may send the response at
    	     any point, and it can send other items while one waits for it.
    	     Once the response for this future arrives, it is set with the
    	     received result, quite similar to how a ``receive()`` call
    	     would otherwise work.
    
    	     Since the receiving part is "built in" the future, it's
    	     impossible to await receive a result that was never sent.
    	     * @param request
    	     * @returns {RequestState}
    	     */
    send(request) {
      const state = new RequestState_1.RequestState(request);
      this._log.debug(`Send ${request.className}`);
      this._sendQueue.append(state);
      return state.promise;
    }
    addStateToQueue(state) {
      this._sendQueue.append(state);
    }
    /**
     * Performs the actual connection, retrying, generating the
     * authorization key if necessary, and starting the send and
     * receive loops.
     * @returns {Promise<void>}
     * @private
     */
    async _connect() {
      const connection2 = this._connection;
      if (!connection2.isConnected()) {
        this._log.info("Connecting to {0}...".replace("{0}", connection2.toString()));
        await connection2.connect();
        this._log.debug("Connection success!");
      }
      if (!this.authKey.getKey()) {
        const plain = new MTProtoPlainSender_1.MTProtoPlainSender(connection2, this._log);
        this._log.debug("New auth_key attempt ...");
        const res = await (0, Authenticator_1.doAuthentication)(plain, this._log);
        this._log.debug("Generated new auth_key successfully");
        await this.authKey.setKey(res.authKey);
        this._state.timeOffset = res.timeOffset;
        if (this._authKeyCallback) {
          await this._authKeyCallback(this.authKey, this._dcId);
        }
      } else {
        this._authenticated = true;
        this._log.debug("Already have an auth key ...");
      }
      this._userConnected = true;
      this.isReconnecting = false;
      if (!this._sendLoopHandle) {
        this._log.debug("Starting send loop");
        this._sendLoopHandle = this._sendLoop();
      }
      if (!this._recvLoopHandle) {
        this._log.debug("Starting receive loop");
        this._recvLoopHandle = this._recvLoop();
      }
      this._log.info("Connection to %s complete!".replace("%s", connection2.toString()));
    }
    async _disconnect() {
      const connection2 = this._connection;
      if (this._updateCallback) {
        this._updateCallback(this._client, new _1.UpdateConnectionState(_1.UpdateConnectionState.disconnected));
      }
      if (connection2 === void 0) {
        this._log.info("Not disconnecting (already have no connection)");
        return;
      }
      this._log.info("Disconnecting from %s...".replace("%s", connection2.toString()));
      this._userConnected = false;
      this._log.debug("Closing current connection...");
      await connection2.disconnect();
    }
    _cancelLoops() {
      this._cancelSend = true;
      this.cancellableRecvLoopPromise.cancel();
    }
    /**
     * This loop is responsible for popping items off the send
     * queue, encrypting them, and sending them over the network.
     * Besides `connect`, only this method ever sends data.
     * @returns {Promise<void>}
     * @private
     */
    async _sendLoop() {
      this._sendQueue.prepend(this._pendingState.values());
      this._pendingState.clear();
      while (this._userConnected && !this.isReconnecting) {
        const appendAcks = () => {
          if (this._pendingAck.size) {
            const ack = new RequestState_1.RequestState(new MsgsAck({ msgIds: Array(...this._pendingAck) }));
            this._sendQueue.append(ack);
            this._lastAcks.push(ack);
            if (this._lastAcks.length >= 10) {
              this._lastAcks.shift();
            }
            this._pendingAck.clear();
          }
        };
        appendAcks();
        this._log.debug(`Waiting for messages to send... ${this.isReconnecting}`);
        await this._sendQueue.wait();
        appendAcks();
        const res = await this._sendQueue.get();
        this._log.debug(`Got ${res === null || res === void 0 ? void 0 : res.batch.length} message(s) to send`);
        if (this.isReconnecting) {
          this._log.debug("Reconnecting");
          this._sendLoopHandle = void 0;
          return;
        }
        if (!res) {
          continue;
        }
        let { data } = res;
        const { batch } = res;
        this._log.debug(`Encrypting ${batch.length} message(s) in ${data.length} bytes for sending`);
        this._log.debug(`Sending   ${batch.map((m) => m.request.className)}`);
        data = await this._state.encryptMessageData(data);
        for (const state of batch) {
          if (!Array.isArray(state)) {
            if (state.request.classType === "request") {
              this._pendingState.set(state.msgId, state);
            }
          } else {
            for (const s of state) {
              if (s.request.classType === "request") {
                this._pendingState.set(s.msgId, s);
              }
            }
          }
        }
        try {
          await this._connection.send(data);
        } catch (e) {
          if (!this.userDisconnected) {
            this._log.debug(`Connection closed while sending data ${e}`);
            if (this._log.canSend(Logger_1.LogLevel.DEBUG)) {
              console.error(e);
            }
            this.reconnect();
          }
          this._sendLoopHandle = void 0;
          return;
        }
        this._log.debug("Encrypted messages put in a queue to be sent");
      }
      this._sendLoopHandle = void 0;
    }
    async _recvLoop() {
      let body;
      let message2;
      while (this._userConnected && !this.isReconnecting) {
        this._log.debug("Receiving items from the network...");
        try {
          body = await this._connection.recv();
        } catch (e) {
          if (this._currentRetries > this._reconnectRetries) {
            for (const state of this._pendingState.values()) {
              state.reject("Maximum reconnection retries reached. Aborting!");
            }
            this.userDisconnected = true;
            return;
          }
          if (!this.userDisconnected) {
            this._log.warn("Connection closed while receiving data");
            if (this._log.canSend(Logger_1.LogLevel.WARN)) {
              console.error(e);
            }
            this.reconnect();
          }
          this._recvLoopHandle = void 0;
          return;
        }
        try {
          message2 = await this._state.decryptMessageData(body);
        } catch (e) {
          this._log.debug(`Error while receiving items from the network ${e}`);
          if (e instanceof errors_1.TypeNotFoundError) {
            this._log.info(`Type ${e.invalidConstructorId} not found, remaining data ${e.remaining}`);
            continue;
          } else if (e instanceof errors_1.SecurityError) {
            this._log.warn(`Security error while unpacking a received message: ${e}`);
            continue;
          } else if (e instanceof errors_1.InvalidBufferError) {
            if (e.code === 404) {
              this._handleBadAuthKey();
            } else {
              this._log.warn(`Invalid buffer ${e.code} for dc ${this._dcId}`);
              this.reconnect();
            }
            this._recvLoopHandle = void 0;
            return;
          } else {
            this._log.error("Unhandled error while receiving data");
            if (this._client._errorHandler) {
              await this._client._errorHandler(e);
            }
            if (this._log.canSend(Logger_1.LogLevel.ERROR)) {
              console.log(e);
            }
            this.reconnect();
            this._recvLoopHandle = void 0;
            return;
          }
        }
        try {
          await this._processMessage(message2);
        } catch (e) {
          if (e instanceof errors_1.RPCError) {
            if (e.message === "AUTH_KEY_UNREGISTERED" || e.message === "SESSION_REVOKED") {
              this._handleBadAuthKey(true);
            }
          } else {
            this._log.error("Unhandled error while receiving data");
            if (this._client._errorHandler) {
              await this._client._errorHandler(e);
            }
            if (this._log.canSend(Logger_1.LogLevel.ERROR)) {
              console.log(e);
            }
          }
        }
        this._currentRetries = 0;
      }
      this._recvLoopHandle = void 0;
    }
    // Response Handlers
    _handleBadAuthKey(shouldSkipForMain = false) {
      if (shouldSkipForMain && this._isMainSender) {
        return;
      }
      this._log.warn(`Broken authorization key for dc ${this._dcId}, resetting...`);
      if (this._isMainSender && this._updateCallback) {
        this._updateCallback(this._client, new _1.UpdateConnectionState(_1.UpdateConnectionState.broken));
      } else if (!this._isMainSender && this._onConnectionBreak) {
        this._onConnectionBreak(this._dcId);
      }
    }
    /**
     * Adds the given message to the list of messages that must be
     * acknowledged and dispatches control to different ``_handle_*``
     * method based on its type.
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    async _processMessage(message2) {
      this._pendingAck.add(message2.msgId);
      message2.obj = await message2.obj;
      let handler = this._handlers[message2.obj.CONSTRUCTOR_ID.toString()];
      if (!handler) {
        handler = this._handleUpdate.bind(this);
      }
      await handler(message2);
    }
    /**
     * Pops the states known to match the given ID from pending messages.
     * This method should be used when the response isn't specific.
     * @param msgId
     * @returns {*[]}
     * @private
     */
    _popStates(msgId) {
      var _a;
      const state = this._pendingState.getAndDelete(msgId);
      if (state) {
        return [state];
      }
      const toPop = [];
      for (const pendingState of this._pendingState.values()) {
        if ((_a = pendingState.containerId) === null || _a === void 0 ? void 0 : _a.equals(msgId)) {
          toPop.push(pendingState.msgId);
        }
      }
      if (toPop.length) {
        const temp = [];
        for (const x of toPop) {
          temp.push(this._pendingState.getAndDelete(x));
        }
        return temp;
      }
      for (const ack of this._lastAcks) {
        if (ack.msgId === msgId) {
          return [ack];
        }
      }
      return [];
    }
    /**
     * Handles the result for Remote Procedure Calls:
     * rpc_result#f35c6d01 req_msg_id:long result:bytes = RpcResult;
     * This is where the future results for sent requests are set.
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    _handleRPCResult(message2) {
      const result = message2.obj;
      const state = this._pendingState.getAndDelete(result.reqMsgId);
      this._log.debug(`Handling RPC result for message ${result.reqMsgId}`);
      if (!state) {
        try {
          const reader = new extensions_1.BinaryReader(result.body);
          if (!(reader.tgReadObject() instanceof tl_1.Api.upload.File)) {
            throw new errors_1.TypeNotFoundError(0, Buffer.alloc(0));
          }
        } catch (e) {
          if (e instanceof errors_1.TypeNotFoundError) {
            this._log.info(`Received response without parent request: ${result.body}`);
            return;
          }
          throw e;
        }
        return;
      }
      if (result.error) {
        const error = (0, errors_1.RPCMessageToError)(result.error, state.request);
        this._sendQueue.append(new RequestState_1.RequestState(new MsgsAck({ msgIds: [state.msgId] })));
        state.reject(error);
        throw error;
      } else {
        try {
          const reader = new extensions_1.BinaryReader(result.body);
          const read = state.request.readResult(reader);
          this._log.debug(`Handling RPC result ${read === null || read === void 0 ? void 0 : read.className}`);
          state.resolve(read);
        } catch (err) {
          state.reject(err);
          throw err;
        }
      }
    }
    /**
     * Processes the inner messages of a container with many of them:
     * msg_container#73f1f8dc messages:vector<%Message> = MessageContainer;
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    async _handleContainer(message2) {
      this._log.debug("Handling container");
      for (const innerMessage of message2.obj.messages) {
        await this._processMessage(innerMessage);
      }
    }
    /**
     * Unpacks the data from a gzipped object and processes it:
     * gzip_packed#3072cfa1 packed_data:bytes = Object;
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    async _handleGzipPacked(message2) {
      this._log.debug("Handling gzipped data");
      const reader = new extensions_1.BinaryReader(message2.obj.data);
      message2.obj = reader.tgReadObject();
      await this._processMessage(message2);
    }
    async _handleUpdate(message2) {
      if (message2.obj.SUBCLASS_OF_ID !== 2331323052) {
        this._log.warn(`Note: ${message2.obj.className} is not an update, not dispatching it`);
        return;
      }
      this._log.debug("Handling update " + message2.obj.className);
      if (this._updateCallback) {
        this._updateCallback(this._client, message2.obj);
      }
    }
    /**
     * Handles pong results, which don't come inside a ``RPCResult``
     * but are still sent through a request:
     * pong#347773c5 msg_id:long ping_id:long = Pong;
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    async _handlePong(message2) {
      const pong = message2.obj;
      this._log.debug(`Handling pong for message ${pong.msgId}`);
      const state = this._pendingState.get(pong.msgId.toString());
      this._pendingState.delete(pong.msgId.toString());
      if (state) {
        state.resolve(pong);
      }
    }
    /**
     * Corrects the currently used server salt to use the right value
     * before enqueuing the rejected message to be re-sent:
     * bad_server_salt#edab447b bad_msg_id:long bad_msg_seqno:int
     * error_code:int new_server_salt:long = BadMsgNotification;
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    async _handleBadServerSalt(message2) {
      const badSalt = message2.obj;
      this._log.debug(`Handling bad salt for message ${badSalt.badMsgId}`);
      this._state.salt = badSalt.newServerSalt;
      const states = this._popStates(badSalt.badMsgId);
      this._sendQueue.extend(states);
      this._log.debug(`${states.length} message(s) will be resent`);
    }
    /**
     * Adjusts the current state to be correct based on the
     * received bad message notification whenever possible:
     * bad_msg_notification#a7eff811 bad_msg_id:long bad_msg_seqno:int
     * error_code:int = BadMsgNotification;
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    async _handleBadNotification(message2) {
      const badMsg = message2.obj;
      const states = this._popStates(badMsg.badMsgId);
      this._log.debug(`Handling bad msg ${JSON.stringify(badMsg)}`);
      if ([16, 17].includes(badMsg.errorCode)) {
        const to = this._state.updateTimeOffset((0, big_integer_1.default)(message2.msgId));
        this._log.info(`System clock is wrong, set time offset to ${to}s`);
      } else if (badMsg.errorCode === 32) {
        this._state._sequence += 64;
      } else if (badMsg.errorCode === 33) {
        this._state._sequence -= 16;
      } else {
        for (const state of states) {
          state.reject(new errors_1.BadMessageError(state.request, badMsg.errorCode));
        }
        return;
      }
      this._sendQueue.extend(states);
      this._log.debug(`${states.length} messages will be resent due to bad msg`);
    }
    /**
     * Updates the current status with the received detailed information:
     * msg_detailed_info#276d3ec6 msg_id:long answer_msg_id:long
     * bytes:int status:int = MsgDetailedInfo;
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    async _handleDetailedInfo(message2) {
      const msgId = message2.obj.answerMsgId;
      this._log.debug(`Handling detailed info for message ${msgId}`);
      this._pendingAck.add(msgId);
    }
    /**
     * Updates the current status with the received detailed information:
     * msg_new_detailed_info#809db6df answer_msg_id:long
     * bytes:int status:int = MsgDetailedInfo;
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    async _handleNewDetailedInfo(message2) {
      const msgId = message2.obj.answerMsgId;
      this._log.debug(`Handling new detailed info for message ${msgId}`);
      this._pendingAck.add(msgId);
    }
    /**
     * Updates the current status with the received session information:
     * new_session_created#9ec20908 first_msg_id:long unique_id:long
     * server_salt:long = NewSession;
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    async _handleNewSessionCreated(message2) {
      this._log.debug("Handling new session created");
      this._state.salt = message2.obj.serverSalt;
    }
    /**
     * Handles a server acknowledge about our messages. Normally these can be ignored
     */
    _handleAck() {
    }
    /**
     * Handles future salt results, which don't come inside a
     * ``rpc_result`` but are still sent through a request:
     *     future_salts#ae500895 req_msg_id:long now:int
     *     salts:vector<future_salt> = FutureSalts;
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    async _handleFutureSalts(message2) {
      this._log.debug(`Handling future salts for message ${message2.msgId}`);
      const state = this._pendingState.getAndDelete(message2.msgId);
      if (state) {
        state.resolve(message2.obj);
      }
    }
    /**
     * Handles both :tl:`MsgsStateReq` and :tl:`MsgResendReq` by
     * enqueuing a :tl:`MsgsStateInfo` to be sent at a later point.
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    async _handleStateForgotten(message2) {
      this._sendQueue.append(new RequestState_1.RequestState(new tl_1.Api.MsgsStateInfo({
        reqMsgId: message2.msgId,
        info: String.fromCharCode(1).repeat(message2.obj.msgIds)
      })));
    }
    /**
     * Handles :tl:`MsgsAllInfo` by doing nothing (yet).
     * @param message
     * @returns {Promise<void>}
     * @private
     */
    async _handleMsgAll(message2) {
    }
    reconnect() {
      if (this._userConnected && !this.isReconnecting) {
        this.isReconnecting = true;
        this._currentRetries++;
        if (this._isMainSender) {
          this._log.debug("Reconnecting all senders");
          for (const promise of this._exportedSenderPromises.values()) {
            promise.then((sender) => {
              if (sender && !sender._isMainSender) {
                sender.reconnect();
              }
            }).catch((error) => {
              this._log.warn("Error getting sender to reconnect to");
            });
          }
        }
        (0, Helpers_1.sleep)(1e3).then(() => {
          this._log.info("Started reconnecting");
          this._reconnect();
        });
      }
    }
    async _reconnect() {
      try {
        this._log.warn("[Reconnect] Closing current connection...");
        await this._disconnect();
      } catch (err) {
        this._log.warn("Error happened while disconnecting");
        if (this._client._errorHandler) {
          await this._client._errorHandler(err);
        }
        if (this._log.canSend(Logger_1.LogLevel.ERROR)) {
          console.error(err);
        }
      }
      this._log.debug(`Adding ${this._sendQueue._pendingStates.length} old request to resend`);
      for (let i = 0; i < this._sendQueue._pendingStates.length; i++) {
        if (this._sendQueue._pendingStates[i].msgId != void 0) {
          this._pendingState.set(this._sendQueue._pendingStates[i].msgId, this._sendQueue._pendingStates[i]);
        }
      }
      this._sendQueue.clear();
      this._state.reset();
      const connection2 = this._connection;
      const newConnection = new connection2.constructor({
        ip: connection2._ip,
        port: connection2._port,
        dcId: connection2._dcId,
        loggers: connection2._log,
        proxy: connection2._proxy,
        testServers: connection2._testServers,
        socket: this._client.networkSocket
      });
      await this.connect(newConnection, true);
      this.isReconnecting = false;
      this._sendQueue.prepend(this._pendingState.values());
      this._pendingState.clear();
      if (this._autoReconnectCallback) {
        await this._autoReconnectCallback();
      }
    }
  };
  MTProtoSender.MTProtoSender = MTProtoSender$1;
  MTProtoSender$1.DEFAULT_OPTIONS = {
    logger: null,
    reconnectRetries: Infinity,
    retries: Infinity,
    delay: 2e3,
    autoReconnect: true,
    connectTimeout: null,
    authKeyCallback: null,
    updateCallback: null,
    autoReconnectCallback: null,
    isMainSender: null,
    senderCallback: null,
    onConnectionBreak: void 0,
    securityChecks: true
  };
  return MTProtoSender;
}
var hasRequiredNetwork;
function requireNetwork() {
  if (hasRequiredNetwork) return network;
  hasRequiredNetwork = 1;
  (function(exports$1) {
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.ConnectionTCPObfuscated = exports$1.ConnectionTCPAbridged = exports$1.ConnectionTCPFull = exports$1.Connection = exports$1.UpdateConnectionState = exports$1.MTProtoSender = exports$1.doAuthentication = exports$1.MTProtoPlainSender = void 0;
    var MTProtoPlainSender_1 = requireMTProtoPlainSender();
    Object.defineProperty(exports$1, "MTProtoPlainSender", { enumerable: true, get: function() {
      return MTProtoPlainSender_1.MTProtoPlainSender;
    } });
    var Authenticator_1 = requireAuthenticator();
    Object.defineProperty(exports$1, "doAuthentication", { enumerable: true, get: function() {
      return Authenticator_1.doAuthentication;
    } });
    var MTProtoSender_1 = requireMTProtoSender();
    Object.defineProperty(exports$1, "MTProtoSender", { enumerable: true, get: function() {
      return MTProtoSender_1.MTProtoSender;
    } });
    class UpdateConnectionState {
      constructor(state) {
        this.state = state;
      }
    }
    exports$1.UpdateConnectionState = UpdateConnectionState;
    UpdateConnectionState.disconnected = -1;
    UpdateConnectionState.connected = 1;
    UpdateConnectionState.broken = 0;
    var connection_1 = requireConnection();
    Object.defineProperty(exports$1, "Connection", { enumerable: true, get: function() {
      return connection_1.Connection;
    } });
    Object.defineProperty(exports$1, "ConnectionTCPFull", { enumerable: true, get: function() {
      return connection_1.ConnectionTCPFull;
    } });
    Object.defineProperty(exports$1, "ConnectionTCPAbridged", { enumerable: true, get: function() {
      return connection_1.ConnectionTCPAbridged;
    } });
    Object.defineProperty(exports$1, "ConnectionTCPObfuscated", { enumerable: true, get: function() {
      return connection_1.ConnectionTCPObfuscated;
    } });
  })(network);
  return network;
}
var TCPMTProxy = {};
var hasRequiredTCPMTProxy;
function requireTCPMTProxy() {
  if (hasRequiredTCPMTProxy) return TCPMTProxy;
  hasRequiredTCPMTProxy = 1;
  Object.defineProperty(TCPMTProxy, "__esModule", { value: true });
  TCPMTProxy.ConnectionTCPMTProxyAbridged = TCPMTProxy.TCPMTProxy = void 0;
  const Connection_1 = requireConnection$1();
  const TCPAbridged_1 = requireTCPAbridged();
  const Helpers_1 = requireHelpers();
  const CTR_1 = requireCTR();
  class MTProxyIO {
    constructor(connection2) {
      this.header = void 0;
      this.connection = connection2.socket;
      this._packetClass = connection2.PacketCodecClass;
      this._secret = connection2._secret;
      this._dcId = connection2._dcId;
    }
    async initHeader() {
      let secret = this._secret;
      const isDD = secret.length == 17 && secret[0] == 221;
      secret = isDD ? secret.slice(1) : secret;
      if (secret.length != 16) {
        throw new Error("MTProxy secret must be a hex-string representing 16 bytes");
      }
      const keywords = [
        Buffer.from("50567247", "hex"),
        Buffer.from("474554", "hex"),
        Buffer.from("504f5354", "hex"),
        Buffer.from("eeeeeeee", "hex")
      ];
      let random;
      while (true) {
        random = (0, Helpers_1.generateRandomBytes)(64);
        if (random[0] !== 239 && !random.slice(4, 8).equals(Buffer.alloc(4))) {
          let ok = true;
          for (const key of keywords) {
            if (key.equals(random.slice(0, 4))) {
              ok = false;
              break;
            }
          }
          if (ok) {
            break;
          }
        }
      }
      random = random.toJSON().data;
      const randomReversed = Buffer.from(random.slice(8, 56)).reverse();
      const encryptKey = await (0, Helpers_1.sha256)(Buffer.concat([Buffer.from(random.slice(8, 40)), secret]));
      const encryptIv = Buffer.from(random.slice(40, 56));
      const decryptKey = await (0, Helpers_1.sha256)(Buffer.concat([Buffer.from(randomReversed.slice(0, 32)), secret]));
      const decryptIv = Buffer.from(randomReversed.slice(32, 48));
      const encryptor = new CTR_1.CTR(encryptKey, encryptIv);
      const decryptor = new CTR_1.CTR(decryptKey, decryptIv);
      random = Buffer.concat([
        Buffer.from(random.slice(0, 56)),
        this._packetClass.obfuscateTag,
        Buffer.from(random.slice(60))
      ]);
      const dcIdBytes = Buffer.alloc(2);
      dcIdBytes.writeInt8(this._dcId, 0);
      random = Buffer.concat([
        Buffer.from(random.slice(0, 60)),
        dcIdBytes,
        Buffer.from(random.slice(62))
      ]);
      random = Buffer.concat([
        Buffer.from(random.slice(0, 56)),
        Buffer.from(encryptor.encrypt(random).slice(56, 64)),
        Buffer.from(random.slice(64))
      ]);
      this.header = random;
      this._encrypt = encryptor;
      this._decrypt = decryptor;
    }
    async read(n) {
      const data = await this.connection.readExactly(n);
      return this._decrypt.encrypt(data);
    }
    write(data) {
      this.connection.write(this._encrypt.encrypt(data));
    }
  }
  let TCPMTProxy$1 = class TCPMTProxy extends Connection_1.ObfuscatedConnection {
    constructor({ ip, port, dcId, loggers, proxy, socket, testServers }) {
      super({
        ip: proxy.ip,
        port: proxy.port,
        dcId,
        loggers,
        socket,
        proxy,
        testServers
      });
      this.ObfuscatedIO = MTProxyIO;
      if (!("MTProxy" in proxy)) {
        throw new Error("This connection only supports MPTProxies");
      }
      if (!proxy.secret) {
        throw new Error("You need to provide the secret for the MTProxy");
      }
      if (proxy.secret && proxy.secret.match(/^[0-9a-f]+$/i)) {
        this._secret = Buffer.from(proxy.secret, "hex");
      } else {
        this._secret = Buffer.from(proxy.secret, "base64");
      }
    }
  };
  TCPMTProxy.TCPMTProxy = TCPMTProxy$1;
  class ConnectionTCPMTProxyAbridged extends TCPMTProxy$1 {
    constructor() {
      super(...arguments);
      this.PacketCodecClass = TCPAbridged_1.AbridgedPacketCodec;
    }
  }
  TCPMTProxy.ConnectionTCPMTProxyAbridged = ConnectionTCPMTProxyAbridged;
  return TCPMTProxy;
}
var hasRequiredTelegramBaseClient;
function requireTelegramBaseClient() {
  if (hasRequiredTelegramBaseClient) return telegramBaseClient;
  hasRequiredTelegramBaseClient = 1;
  var __importDefault = telegramBaseClient && telegramBaseClient.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(telegramBaseClient, "__esModule", { value: true });
  telegramBaseClient.TelegramBaseClient = void 0;
  const __1 = requireTelegram();
  const Helpers_1 = requireHelpers();
  const connection_1 = requireConnection();
  const sessions_1 = requireSessions();
  const extensions_1 = requireExtensions();
  const tl_1 = requireTl();
  const os_1 = __importDefault(requireOs());
  const entityCache_1 = requireEntityCache();
  const markdown_1 = requireMarkdown();
  const network_1 = requireNetwork();
  const AllTLObjects_1 = requireAllTLObjects();
  const TCPMTProxy_1 = requireTCPMTProxy();
  const async_mutex_1 = requireLib$1();
  const Logger_1 = requireLogger();
  const platform_1 = requirePlatform();
  const Deferred_1 = __importDefault(requireDeferred());
  const EXPORTED_SENDER_RECONNECT_TIMEOUT = 1e3;
  const EXPORTED_SENDER_RELEASE_TIMEOUT = 3e4;
  const DEFAULT_DC_ID = 4;
  const DEFAULT_IPV4_IP = platform_1.isNode ? "149.154.167.91" : "vesta.web.telegram.org";
  const DEFAULT_IPV6_IP = "2001:067c:04e8:f004:0000:0000:0000:000a";
  const clientParamsDefault = {
    connection: platform_1.isNode ? connection_1.ConnectionTCPFull : connection_1.ConnectionTCPObfuscated,
    networkSocket: platform_1.isNode ? extensions_1.PromisedNetSockets : extensions_1.PromisedWebSockets,
    useIPV6: false,
    timeout: 10,
    requestRetries: 5,
    connectionRetries: Infinity,
    retryDelay: 1e3,
    downloadRetries: 5,
    autoReconnect: true,
    sequentialUpdates: false,
    floodSleepThreshold: 60,
    deviceModel: "",
    systemVersion: "",
    appVersion: "",
    langCode: "en",
    systemLangCode: "en",
    _securityChecks: true,
    useWSS: platform_1.isBrowser ? window.location.protocol == "https:" : false,
    testServers: false
  };
  class TelegramBaseClient {
    constructor(session, apiId, apiHash, clientParams) {
      this.__version__ = __1.version;
      this._ALBUMS = /* @__PURE__ */ new Map();
      this._exportedSenderPromises = /* @__PURE__ */ new Map();
      this._exportedSenderReleaseTimeouts = /* @__PURE__ */ new Map();
      clientParams = Object.assign(Object.assign({}, clientParamsDefault), clientParams);
      if (!apiId || !apiHash) {
        throw new Error("Your API ID or Hash cannot be empty or undefined");
      }
      if (clientParams.baseLogger) {
        this._log = clientParams.baseLogger;
      } else {
        this._log = new extensions_1.Logger();
      }
      this._log.info("Running gramJS version " + __1.version);
      if (session && typeof session == "string") {
        session = new sessions_1.StoreSession(session);
      }
      if (!(session instanceof sessions_1.Session)) {
        throw new Error("Only StringSession and StoreSessions are supported currently :( ");
      }
      this._floodSleepThreshold = clientParams.floodSleepThreshold;
      this.session = session;
      this.apiId = apiId;
      this.apiHash = apiHash;
      this._useIPV6 = clientParams.useIPV6;
      this._requestRetries = clientParams.requestRetries;
      this._downloadRetries = clientParams.downloadRetries;
      this._connectionRetries = clientParams.connectionRetries;
      this._reconnectRetries = clientParams.reconnectRetries;
      this._retryDelay = clientParams.retryDelay || 0;
      this._timeout = clientParams.timeout;
      this._autoReconnect = clientParams.autoReconnect;
      this._proxy = clientParams.proxy;
      this._semaphore = new async_mutex_1.Semaphore(clientParams.maxConcurrentDownloads || 1);
      this.testServers = clientParams.testServers || false;
      this.networkSocket = clientParams.networkSocket || extensions_1.PromisedNetSockets;
      if (!(clientParams.connection instanceof Function)) {
        throw new Error("Connection should be a class not an instance");
      }
      this._connection = clientParams.connection;
      let initProxy;
      if (this._proxy && "MTProxy" in this._proxy) {
        this._connection = TCPMTProxy_1.ConnectionTCPMTProxyAbridged;
        initProxy = new tl_1.Api.InputClientProxy({
          address: this._proxy.ip,
          port: this._proxy.port
        });
      }
      this._initRequest = new tl_1.Api.InitConnection({
        apiId: this.apiId,
        deviceModel: clientParams.deviceModel || os_1.default.type().toString() || "Unknown",
        systemVersion: clientParams.systemVersion || os_1.default.release().toString() || "1.0",
        appVersion: clientParams.appVersion || "1.0",
        langCode: clientParams.langCode,
        langPack: "",
        // this should be left empty.
        systemLangCode: clientParams.systemLangCode,
        proxy: initProxy
      });
      this._eventBuilders = [];
      this._floodWaitedRequests = {};
      this._borrowedSenderPromises = {};
      this._bot = void 0;
      this._selfInputPeer = void 0;
      this.useWSS = clientParams.useWSS;
      this._securityChecks = !!clientParams.securityChecks;
      if (this.useWSS && this._proxy) {
        throw new Error("Cannot use SSL with proxies. You need to disable the useWSS client param in TelegramClient");
      }
      this._entityCache = new entityCache_1.EntityCache();
      this._config = void 0;
      this._loopStarted = false;
      this._reconnecting = false;
      this._destroyed = false;
      this._isSwitchingDc = false;
      this._connectedDeferred = new Deferred_1.default();
      this._parseMode = markdown_1.MarkdownParser;
    }
    get floodSleepThreshold() {
      return this._floodSleepThreshold;
    }
    set floodSleepThreshold(value) {
      this._floodSleepThreshold = Math.min(value || 0, 24 * 60 * 60);
    }
    set maxConcurrentDownloads(value) {
      this._semaphore._value = value;
    }
    // region connecting
    async _initSession() {
      await this.session.load();
      if (!this.session.serverAddress) {
        this.session.setDC(DEFAULT_DC_ID, this._useIPV6 ? DEFAULT_IPV6_IP : DEFAULT_IPV4_IP, this.useWSS ? 443 : 80);
      } else {
        this._useIPV6 = this.session.serverAddress.includes(":");
      }
    }
    get connected() {
      return this._sender && this._sender.isConnected();
    }
    async disconnect() {
      await this._disconnect();
      await Promise.all(Object.values(this._exportedSenderPromises).map((promises) => {
        return Object.values(promises).map((promise) => {
          return promise && promise.then((sender) => {
            if (sender) {
              return sender.disconnect();
            }
            return void 0;
          });
        });
      }).flat());
      Object.values(this._exportedSenderReleaseTimeouts).forEach((timeouts) => {
        Object.values(timeouts).forEach((releaseTimeout) => {
          clearTimeout(releaseTimeout);
        });
      });
      this._exportedSenderPromises.clear();
    }
    get disconnected() {
      return !this._sender || this._sender._disconnected;
    }
    async _disconnect() {
      var _a;
      await ((_a = this._sender) === null || _a === void 0 ? void 0 : _a.disconnect());
    }
    /**
     * Disconnects all senders and removes all handlers
     * Disconnect is safer as it will not remove your event handlers
     */
    async destroy() {
      this._destroyed = true;
      await Promise.all([
        this.disconnect(),
        ...Object.values(this._borrowedSenderPromises).map((promise) => {
          return promise.then((sender) => sender.disconnect());
        })
      ]);
      this._eventBuilders = [];
    }
    /** @hidden */
    async _authKeyCallback(authKey, dcId) {
      this.session.setAuthKey(authKey, dcId);
      await this.session.save();
    }
    /** @hidden */
    async _cleanupExportedSender(dcId) {
      if (this.session.dcId !== dcId) {
        this.session.setAuthKey(void 0, dcId);
      }
      let sender = await this._exportedSenderPromises.get(dcId);
      this._exportedSenderPromises.delete(dcId);
      await (sender === null || sender === void 0 ? void 0 : sender.disconnect());
    }
    /** @hidden */
    async _connectSender(sender, dcId) {
      const dc = await this.getDC(dcId, !!sender.authKey.getKey());
      while (true) {
        try {
          await sender.connect(new this._connection({
            ip: dc.ipAddress,
            port: dc.port,
            dcId,
            loggers: this._log,
            proxy: this._proxy,
            testServers: this.testServers,
            socket: this.networkSocket
          }), false);
          if (this.session.dcId !== dcId && !sender._authenticated) {
            this._log.info(`Exporting authorization for data center ${dc.ipAddress} with layer ${AllTLObjects_1.LAYER}`);
            const auth2 = await this.invoke(new tl_1.Api.auth.ExportAuthorization({ dcId }));
            this._initRequest.query = new tl_1.Api.auth.ImportAuthorization({
              id: auth2.id,
              bytes: auth2.bytes
            });
            const req = new tl_1.Api.InvokeWithLayer({
              layer: AllTLObjects_1.LAYER,
              query: this._initRequest
            });
            await sender.send(req);
            sender._authenticated = true;
          }
          sender.dcId = dcId;
          sender.userDisconnected = false;
          return sender;
        } catch (err) {
          if (err.errorMessage === "DC_ID_INVALID") {
            sender._authenticated = true;
            sender.userDisconnected = false;
            return sender;
          }
          if (this._errorHandler) {
            await this._errorHandler(err);
          } else if (this._log.canSend(Logger_1.LogLevel.ERROR)) {
            console.error(err);
          }
          await (0, Helpers_1.sleep)(1e3);
          await sender.disconnect();
        }
      }
    }
    /** @hidden */
    async _borrowExportedSender(dcId, shouldReconnect, existingSender) {
      if (!this._exportedSenderPromises.get(dcId) || shouldReconnect) {
        this._exportedSenderPromises.set(dcId, this._connectSender(existingSender || this._createExportedSender(dcId), dcId));
      }
      let sender;
      try {
        sender = await this._exportedSenderPromises.get(dcId);
        if (!sender.isConnected()) {
          if (sender.isConnecting) {
            await (0, Helpers_1.sleep)(EXPORTED_SENDER_RECONNECT_TIMEOUT);
            return this._borrowExportedSender(dcId, false, sender);
          } else {
            return this._borrowExportedSender(dcId, true, sender);
          }
        }
      } catch (err) {
        if (this._errorHandler) {
          await this._errorHandler(err);
        }
        if (this._log.canSend(Logger_1.LogLevel.ERROR)) {
          console.error(err);
        }
        return this._borrowExportedSender(dcId, true);
      }
      if (this._exportedSenderReleaseTimeouts.get(dcId)) {
        clearTimeout(this._exportedSenderReleaseTimeouts.get(dcId));
        this._exportedSenderReleaseTimeouts.delete(dcId);
      }
      this._exportedSenderReleaseTimeouts.set(dcId, setTimeout(() => {
        this._exportedSenderReleaseTimeouts.delete(dcId);
        if (sender._pendingState.values().length) {
          console.log("sender already has some hanging states. reconnecting");
          sender._reconnect();
          this._borrowExportedSender(dcId, false, sender);
        } else {
          sender.disconnect();
        }
      }, EXPORTED_SENDER_RELEASE_TIMEOUT));
      return sender;
    }
    /** @hidden */
    _createExportedSender(dcId) {
      return new network_1.MTProtoSender(this.session.getAuthKey(dcId), {
        logger: this._log,
        dcId,
        retries: this._connectionRetries,
        delay: this._retryDelay,
        autoReconnect: this._autoReconnect,
        connectTimeout: this._timeout,
        authKeyCallback: this._authKeyCallback.bind(this),
        isMainSender: dcId === this.session.dcId,
        onConnectionBreak: this._cleanupExportedSender.bind(this),
        client: this,
        securityChecks: this._securityChecks,
        _exportedSenderPromises: this._exportedSenderPromises,
        reconnectRetries: this._reconnectRetries
      });
    }
    /** @hidden */
    getSender(dcId) {
      return dcId ? this._borrowExportedSender(dcId) : Promise.resolve(this._sender);
    }
    // endregion
    async getDC(dcId, download) {
      throw new Error("Cannot be called from here!");
    }
    invoke(request) {
      throw new Error("Cannot be called from here!");
    }
    setLogLevel(level) {
      this._log.setLevel(level);
    }
    get logger() {
      return this._log;
    }
    /**
     * Custom error handler for the client
     * @example
     * ```ts
     * client.onError = async (error)=>{
     *         console.log("error is",error)
     *     }
     * ```
     */
    set onError(handler) {
      this._errorHandler = async (error) => {
        try {
          await handler(error);
        } catch (e) {
          if (this._log.canSend(Logger_1.LogLevel.ERROR)) {
            e.message = `Error ${e.message} thrown while handling top-level error: ${error.message}`;
            console.error(e);
          }
        }
      };
    }
  }
  telegramBaseClient.TelegramBaseClient = TelegramBaseClient;
  return telegramBaseClient;
}
var auth = {};
var hasRequiredAuth;
function requireAuth() {
  if (hasRequiredAuth) return auth;
  hasRequiredAuth = 1;
  var __createBinding = auth && auth.__createBinding || (Object.create ? (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() {
        return m[k];
      } };
    }
    Object.defineProperty(o, k2, desc);
  }) : (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    o[k2] = m[k];
  }));
  var __setModuleDefault = auth && auth.__setModuleDefault || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
  }) : function(o, v) {
    o["default"] = v;
  });
  var __importStar = auth && auth.__importStar || function(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    }
    __setModuleDefault(result, mod);
    return result;
  };
  Object.defineProperty(auth, "__esModule", { value: true });
  auth.start = start;
  auth.checkAuthorization = checkAuthorization;
  auth.signInUser = signInUser;
  auth.signInUserWithQrCode = signInUserWithQrCode;
  auth.sendCode = sendCode;
  auth.signInWithPassword = signInWithPassword;
  auth.signInBot = signInBot;
  auth._authFlow = _authFlow;
  const tl_1 = requireTl();
  const utils = __importStar(requireUtils());
  const Helpers_1 = requireHelpers();
  const Password_1 = requirePassword();
  const QR_CODE_TIMEOUT = 3e4;
  async function start(client2, authParams) {
    if (!client2.connected) {
      await client2.connect();
    }
    if (await client2.checkAuthorization()) {
      return;
    }
    const apiCredentials = {
      apiId: client2.apiId,
      apiHash: client2.apiHash
    };
    await _authFlow(client2, apiCredentials, authParams);
  }
  async function checkAuthorization(client2) {
    try {
      await client2.invoke(new tl_1.Api.updates.GetState());
      return true;
    } catch (e) {
      return false;
    }
  }
  async function signInUser(client2, apiCredentials, authParams) {
    let phoneNumber;
    let phoneCodeHash;
    let isCodeViaApp = false;
    while (1) {
      try {
        if (typeof authParams.phoneNumber === "function") {
          try {
            phoneNumber = await authParams.phoneNumber();
          } catch (err) {
            if (err.errorMessage === "RESTART_AUTH_WITH_QR") {
              return client2.signInUserWithQrCode(apiCredentials, authParams);
            }
            throw err;
          }
        } else {
          phoneNumber = authParams.phoneNumber;
        }
        const sendCodeResult = await client2.sendCode(apiCredentials, phoneNumber, authParams.forceSMS);
        phoneCodeHash = sendCodeResult.phoneCodeHash;
        isCodeViaApp = sendCodeResult.isCodeViaApp;
        if (typeof phoneCodeHash !== "string") {
          throw new Error("Failed to retrieve phone code hash");
        }
        break;
      } catch (err) {
        if (typeof authParams.phoneNumber !== "function") {
          throw err;
        }
        const shouldWeStop = await authParams.onError(err);
        if (shouldWeStop) {
          throw new Error("AUTH_USER_CANCEL");
        }
      }
    }
    let phoneCode;
    let isRegistrationRequired = false;
    let termsOfService;
    while (1) {
      try {
        try {
          phoneCode = await authParams.phoneCode(isCodeViaApp);
        } catch (err) {
          if (err.errorMessage === "RESTART_AUTH") {
            return client2.signInUser(apiCredentials, authParams);
          }
        }
        if (!phoneCode) {
          throw new Error("Code is empty");
        }
        const result = await client2.invoke(new tl_1.Api.auth.SignIn({
          phoneNumber,
          phoneCodeHash,
          phoneCode
        }));
        if (result instanceof tl_1.Api.auth.AuthorizationSignUpRequired) {
          isRegistrationRequired = true;
          termsOfService = result.termsOfService;
          break;
        }
        return result.user;
      } catch (err) {
        if (err.errorMessage === "SESSION_PASSWORD_NEEDED") {
          return client2.signInWithPassword(apiCredentials, authParams);
        } else {
          const shouldWeStop = await authParams.onError(err);
          if (shouldWeStop) {
            throw new Error("AUTH_USER_CANCEL");
          }
        }
      }
    }
    if (isRegistrationRequired) {
      while (1) {
        try {
          let lastName;
          let firstName = "first name";
          if (authParams.firstAndLastNames) {
            const result = await authParams.firstAndLastNames();
            firstName = result[0];
            lastName = result[1];
          }
          if (!firstName) {
            throw new Error("First name is required");
          }
          const { user } = await client2.invoke(new tl_1.Api.auth.SignUp({
            phoneNumber,
            phoneCodeHash,
            firstName,
            lastName
          }));
          if (termsOfService) {
            await client2.invoke(new tl_1.Api.help.AcceptTermsOfService({
              id: termsOfService.id
            }));
          }
          return user;
        } catch (err) {
          const shouldWeStop = await authParams.onError(err);
          if (shouldWeStop) {
            throw new Error("AUTH_USER_CANCEL");
          }
        }
      }
    }
    await authParams.onError(new Error("Auth failed"));
    return client2.signInUser(apiCredentials, authParams);
  }
  async function signInUserWithQrCode(client2, apiCredentials, authParams) {
    let isScanningComplete = false;
    if (authParams.qrCode == void 0) {
      throw new Error("qrCode callback not defined");
    }
    const inputPromise = (async () => {
      while (1) {
        if (isScanningComplete) {
          break;
        }
        const result = await client2.invoke(new tl_1.Api.auth.ExportLoginToken({
          apiId: Number(apiCredentials.apiId),
          apiHash: apiCredentials.apiHash,
          exceptIds: []
        }));
        if (!(result instanceof tl_1.Api.auth.LoginToken)) {
          throw new Error("Unexpected");
        }
        const { token, expires } = result;
        await Promise.race([
          authParams.qrCode({ token, expires }),
          (0, Helpers_1.sleep)(QR_CODE_TIMEOUT)
        ]);
        await (0, Helpers_1.sleep)(QR_CODE_TIMEOUT);
      }
    })();
    const updatePromise = new Promise((resolve) => {
      client2.addEventHandler((update) => {
        if (update instanceof tl_1.Api.UpdateLoginToken) {
          resolve(void 0);
        }
      });
    });
    try {
      await Promise.race([updatePromise, inputPromise]);
    } catch (err) {
      throw err;
    } finally {
      isScanningComplete = true;
    }
    try {
      const result2 = await client2.invoke(new tl_1.Api.auth.ExportLoginToken({
        apiId: Number(apiCredentials.apiId),
        apiHash: apiCredentials.apiHash,
        exceptIds: []
      }));
      if (result2 instanceof tl_1.Api.auth.LoginTokenSuccess && result2.authorization instanceof tl_1.Api.auth.Authorization) {
        return result2.authorization.user;
      } else if (result2 instanceof tl_1.Api.auth.LoginTokenMigrateTo) {
        await client2._switchDC(result2.dcId);
        const migratedResult = await client2.invoke(new tl_1.Api.auth.ImportLoginToken({
          token: result2.token
        }));
        if (migratedResult instanceof tl_1.Api.auth.LoginTokenSuccess && migratedResult.authorization instanceof tl_1.Api.auth.Authorization) {
          return migratedResult.authorization.user;
        } else {
          client2._log.error(`Received unknown result while scanning QR ${result2.className}`);
          throw new Error(`Received unknown result while scanning QR ${result2.className}`);
        }
      } else {
        client2._log.error(`Received unknown result while scanning QR ${result2.className}`);
        throw new Error(`Received unknown result while scanning QR ${result2.className}`);
      }
    } catch (err) {
      if (err.errorMessage === "SESSION_PASSWORD_NEEDED") {
        return client2.signInWithPassword(apiCredentials, authParams);
      }
      throw err;
    }
    await authParams.onError(new Error("QR auth failed"));
    throw new Error("QR auth failed");
  }
  async function sendCode(client2, apiCredentials, phoneNumber, forceSMS = false) {
    try {
      const { apiId, apiHash } = apiCredentials;
      const sendResult = await client2.invoke(new tl_1.Api.auth.SendCode({
        phoneNumber,
        apiId,
        apiHash,
        settings: new tl_1.Api.CodeSettings({})
      }));
      if (sendResult instanceof tl_1.Api.auth.SentCodeSuccess)
        throw new Error("logged in right after sending the code");
      if (!forceSMS || sendResult.type instanceof tl_1.Api.auth.SentCodeTypeSms) {
        return {
          phoneCodeHash: sendResult.phoneCodeHash,
          isCodeViaApp: sendResult.type instanceof tl_1.Api.auth.SentCodeTypeApp
        };
      }
      const resendResult = await client2.invoke(new tl_1.Api.auth.ResendCode({
        phoneNumber,
        phoneCodeHash: sendResult.phoneCodeHash
      }));
      if (resendResult instanceof tl_1.Api.auth.SentCodeSuccess)
        throw new Error("logged in right after resending the code");
      return {
        phoneCodeHash: resendResult.phoneCodeHash,
        isCodeViaApp: resendResult.type instanceof tl_1.Api.auth.SentCodeTypeApp
      };
    } catch (err) {
      if (err.errorMessage === "AUTH_RESTART") {
        return client2.sendCode(apiCredentials, phoneNumber, forceSMS);
      } else {
        throw err;
      }
    }
  }
  async function signInWithPassword(client2, apiCredentials, authParams) {
    let emptyPassword = false;
    while (1) {
      try {
        const passwordSrpResult = await client2.invoke(new tl_1.Api.account.GetPassword());
        if (!authParams.password) {
          emptyPassword = true;
          break;
        }
        const password = await authParams.password(passwordSrpResult.hint);
        if (!password) {
          throw new Error("Password is empty");
        }
        const passwordSrpCheck = await (0, Password_1.computeCheck)(passwordSrpResult, password);
        const { user } = await client2.invoke(new tl_1.Api.auth.CheckPassword({
          password: passwordSrpCheck
        }));
        return user;
      } catch (err) {
        const shouldWeStop = await authParams.onError(err);
        if (shouldWeStop) {
          throw new Error("AUTH_USER_CANCEL");
        }
      }
    }
    if (emptyPassword) {
      throw new Error("Account has 2FA enabled.");
    }
    return void 0;
  }
  async function signInBot(client2, apiCredentials, authParams) {
    const { apiId, apiHash } = apiCredentials;
    let { botAuthToken } = authParams;
    if (!botAuthToken) {
      throw new Error("a valid BotToken is required");
    }
    if (typeof botAuthToken === "function") {
      let token;
      while (true) {
        token = await botAuthToken();
        if (token) {
          botAuthToken = token;
          break;
        }
      }
    }
    const { user } = await client2.invoke(new tl_1.Api.auth.ImportBotAuthorization({
      apiId,
      apiHash,
      botAuthToken
    }));
    return user;
  }
  async function _authFlow(client2, apiCredentials, authParams) {
    const me = "phoneNumber" in authParams ? await client2.signInUser(apiCredentials, authParams) : await client2.signInBot(apiCredentials, authParams);
    client2._log.info("Signed in successfully as " + utils.getDisplayName(me));
  }
  return auth;
}
var bots = {};
var inlineResults = {};
var inlineResult = {};
var hasRequiredInlineResult;
function requireInlineResult() {
  if (hasRequiredInlineResult) return inlineResult;
  hasRequiredInlineResult = 1;
  Object.defineProperty(inlineResult, "__esModule", { value: true });
  inlineResult.InlineResult = void 0;
  const api_12 = requireApi();
  const Helpers_1 = requireHelpers();
  const inspect_1 = requireInspect();
  const Utils_1 = requireUtils();
  class InlineResult {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    constructor(client2, original, queryId, entity) {
      this._ARTICLE = "article";
      this._PHOTO = "photo";
      this._GIF = "gif";
      this._VIDEO = "video";
      this._VIDEO_GIF = "mpeg4_gif";
      this._AUDIO = "audio";
      this._DOCUMENT = "document";
      this._LOCATION = "location";
      this._VENUE = "venue";
      this._CONTACT = "contact";
      this._GAME = "game";
      this._client = client2;
      this.result = original;
      this._queryId = queryId;
      this._entity = entity;
    }
    get type() {
      return this.result.type;
    }
    get message() {
      return this.result.sendMessage;
    }
    get description() {
      return this.result.description;
    }
    get url() {
      if (this.result instanceof api_12.Api.BotInlineResult) {
        return this.result.url;
      }
    }
    get photo() {
      if (this.result instanceof api_12.Api.BotInlineResult) {
        return this.result.thumb;
      } else {
        return this.result.photo;
      }
    }
    get document() {
      if (this.result instanceof api_12.Api.BotInlineResult) {
        return this.result.content;
      } else {
        return this.result.document;
      }
    }
    async click(entity, replyTo, silent = false, clearDraft = false, hideVia = false) {
      if (entity) {
        entity = await this._client.getInputEntity(entity);
      } else if (this._entity) {
        entity = this._entity;
      } else {
        throw new Error("You must provide the entity where the result should be sent to");
      }
      let replyObject = void 0;
      if (replyTo != void 0) {
        replyObject = new api_12.Api.InputReplyToMessage({
          replyToMsgId: (0, Utils_1.getMessageId)(replyTo)
        });
      }
      const request = new api_12.Api.messages.SendInlineBotResult({
        peer: entity,
        queryId: this._queryId,
        id: this.result.id,
        silent,
        clearDraft,
        hideVia,
        replyTo: replyObject
      });
      return await this._client.invoke(request);
    }
  }
  inlineResult.InlineResult = InlineResult;
  return inlineResult;
}
var hasRequiredInlineResults;
function requireInlineResults() {
  if (hasRequiredInlineResults) return inlineResults;
  hasRequiredInlineResults = 1;
  Object.defineProperty(inlineResults, "__esModule", { value: true });
  inlineResults.InlineResults = void 0;
  const inlineResult_1 = requireInlineResult();
  const Helpers_1 = requireHelpers();
  const inspect_1 = requireInspect();
  class InlineResults extends Array {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    constructor(client2, original, entity) {
      super(...original.results.map((res) => new inlineResult_1.InlineResult(client2, res, original.queryId, entity)));
      this.result = original;
      this.queryId = original.queryId;
      this.cacheTime = original.cacheTime;
      this._validUntil = (/* @__PURE__ */ new Date()).getTime() / 1e3 + this.cacheTime;
      this.users = original.users;
      this.gallery = Boolean(original.gallery);
      this.nextOffset = original.nextOffset;
      this.switchPm = original.switchPm;
    }
    resultsValid() {
      return (/* @__PURE__ */ new Date()).getTime() / 1e3 < this._validUntil;
    }
  }
  inlineResults.InlineResults = InlineResults;
  return inlineResults;
}
var hasRequiredBots;
function requireBots() {
  if (hasRequiredBots) return bots;
  hasRequiredBots = 1;
  Object.defineProperty(bots, "__esModule", { value: true });
  bots.inlineQuery = inlineQuery;
  const tl_1 = requireTl();
  const inlineResults_1 = requireInlineResults();
  var GetInlineBotResults = tl_1.Api.messages.GetInlineBotResults;
  async function inlineQuery(client2, bot, query, entity, offset, geoPoint) {
    bot = await client2.getInputEntity(bot);
    let peer = new tl_1.Api.InputPeerSelf();
    if (entity) {
      peer = await client2.getInputEntity(entity);
    }
    const result = await client2.invoke(new GetInlineBotResults({
      bot,
      peer,
      query,
      offset: offset || "",
      geoPoint
    }));
    return new inlineResults_1.InlineResults(client2, result, entity ? peer : void 0);
  }
  return bots;
}
var buttons = {};
var hasRequiredButtons;
function requireButtons() {
  if (hasRequiredButtons) return buttons;
  hasRequiredButtons = 1;
  Object.defineProperty(buttons, "__esModule", { value: true });
  buttons.buildReplyMarkup = buildReplyMarkup;
  const tl_1 = requireTl();
  const button_1 = requireButton();
  const messageButton_1 = requireMessageButton();
  const Helpers_1 = requireHelpers();
  function buildReplyMarkup(buttons2, inlineOnly = false) {
    if (buttons2 == void 0) {
      return void 0;
    }
    if ("SUBCLASS_OF_ID" in buttons2) {
      if (buttons2.SUBCLASS_OF_ID == 3806400242) {
        return buttons2;
      }
    }
    if (!(0, Helpers_1.isArrayLike)(buttons2)) {
      buttons2 = [[buttons2]];
    } else if (!buttons2 || !(0, Helpers_1.isArrayLike)(buttons2[0])) {
      buttons2 = [buttons2];
    }
    let isInline = false;
    let isNormal = false;
    let resize = void 0;
    const singleUse = false;
    const selective = false;
    const rows = [];
    for (const row of buttons2) {
      const current = [];
      for (let button2 of row) {
        if (button2 instanceof button_1.Button) {
          if (button2.resize != void 0) {
            resize = button2.resize;
          }
          if (button2.singleUse != void 0) {
            resize = button2.singleUse;
          }
          if (button2.selective != void 0) {
            resize = button2.selective;
          }
          button2 = button2.button;
        } else if (button2 instanceof messageButton_1.MessageButton) {
          button2 = button2.button;
        }
        const inline = button_1.Button._isInline(button2);
        if (!isInline && inline) {
          isInline = true;
        }
        if (!isNormal && inline) {
          isNormal = false;
        }
        if (button2.SUBCLASS_OF_ID == 195916963) {
          current.push(button2);
        }
      }
      if (current) {
        rows.push(new tl_1.Api.KeyboardButtonRow({
          buttons: current
        }));
      }
    }
    if (inlineOnly && isNormal) {
      throw new Error("You cannot use non-inline buttons here");
    } else if (isInline === isNormal && isNormal) {
      throw new Error("You cannot mix inline with normal buttons");
    } else if (isInline) {
      return new tl_1.Api.ReplyInlineMarkup({
        rows
      });
    }
    return new tl_1.Api.ReplyKeyboardMarkup({
      rows,
      resize,
      singleUse,
      selective
    });
  }
  return buttons;
}
var downloads = {};
var requestIter = {};
var hasRequiredRequestIter;
function requireRequestIter() {
  if (hasRequiredRequestIter) return requestIter;
  hasRequiredRequestIter = 1;
  var __asyncValues = requestIter && requestIter.__asyncValues || function(o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i);
    function verb(n) {
      i[n] = o[n] && function(v) {
        return new Promise(function(resolve, reject) {
          v = o[n](v), settle(resolve, reject, v.done, v.value);
        });
      };
    }
    function settle(resolve, reject, d, v) {
      Promise.resolve(v).then(function(v2) {
        resolve({ value: v2, done: d });
      }, reject);
    }
  };
  Object.defineProperty(requestIter, "__esModule", { value: true });
  requestIter.RequestIter = void 0;
  const Helpers_1 = requireHelpers();
  const _1 = requireTelegram();
  class RequestIter {
    constructor(client2, limit, params = {}, args = {}) {
      this.client = client2;
      this.reverse = params.reverse;
      this.waitTime = params.waitTime;
      this.limit = Math.max(!limit ? Number.MAX_SAFE_INTEGER : limit, 0);
      this.left = this.limit;
      this.buffer = void 0;
      this.kwargs = args;
      this.index = 0;
      this.total = void 0;
      this.lastLoad = 0;
    }
    async _init(kwargs) {
    }
    [Symbol.asyncIterator]() {
      this.buffer = void 0;
      this.index = 0;
      this.lastLoad = 0;
      this.left = this.limit;
      return {
        next: async () => {
          if (this.buffer == void 0) {
            this.buffer = [];
            if (await this._init(this.kwargs)) {
              this.left = this.buffer.length;
            }
          }
          if (this.left <= 0) {
            return {
              value: void 0,
              done: true
            };
          }
          if (this.index == this.buffer.length) {
            if (this.waitTime) {
              await (0, Helpers_1.sleep)(this.waitTime - ((/* @__PURE__ */ new Date()).getTime() / 1e3 - this.lastLoad));
            }
            this.lastLoad = (/* @__PURE__ */ new Date()).getTime() / 1e3;
            this.index = 0;
            this.buffer = [];
            const nextChunk = await this._loadNextChunk();
            if (nextChunk === false) {
              return {
                value: void 0,
                done: true
              };
            }
            if (nextChunk) {
              this.left = this.buffer.length;
            }
          }
          if (!this.buffer || !this.buffer.length) {
            return {
              value: void 0,
              done: true
            };
          }
          const result = this.buffer[this.index];
          this.left -= 1;
          this.index += 1;
          return {
            value: result,
            done: false
          };
        }
      };
    }
    async collect() {
      var _a, e_1, _b, _c;
      const result = new _1.helpers.TotalList();
      try {
        for (var _d = true, _e = __asyncValues(this), _f; _f = await _e.next(), _a = _f.done, !_a; _d = true) {
          _c = _f.value;
          _d = false;
          const message2 = _c;
          result.push(message2);
        }
      } catch (e_1_1) {
        e_1 = { error: e_1_1 };
      } finally {
        try {
          if (!_d && !_a && (_b = _e.return)) await _b.call(_e);
        } finally {
          if (e_1) throw e_1.error;
        }
      }
      result.total = this.total;
      return result;
    }
    async _loadNextChunk() {
      throw new Error("Not Implemented");
    }
  }
  requestIter.RequestIter = RequestIter;
  return requestIter;
}
var fs = {};
var hasRequiredFs;
function requireFs() {
  if (hasRequiredFs) return fs;
  hasRequiredFs = 1;
  (function(exports$1) {
    var __createBinding = fs && fs.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = fs && fs.__exportStar || function(m, exports$12) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports$12, p)) __createBinding(exports$12, m, p);
    };
    Object.defineProperty(exports$1, "__esModule", { value: true });
    __exportStar(require$$0$1, exports$1);
  })(fs);
  return fs;
}
var path = {};
var hasRequiredPath;
function requirePath() {
  if (hasRequiredPath) return path;
  hasRequiredPath = 1;
  var __importDefault = path && path.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(path, "__esModule", { value: true });
  const path_1 = __importDefault(require$$0$2);
  path.default = path_1.default;
  return path;
}
var hasRequiredDownloads;
function requireDownloads() {
  if (hasRequiredDownloads) return downloads;
  hasRequiredDownloads = 1;
  var __createBinding = downloads && downloads.__createBinding || (Object.create ? (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() {
        return m[k];
      } };
    }
    Object.defineProperty(o, k2, desc);
  }) : (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    o[k2] = m[k];
  }));
  var __setModuleDefault = downloads && downloads.__setModuleDefault || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
  }) : function(o, v) {
    o["default"] = v;
  });
  var __importStar = downloads && downloads.__importStar || function(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    }
    __setModuleDefault(result, mod);
    return result;
  };
  var __asyncValues = downloads && downloads.__asyncValues || function(o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i);
    function verb(n) {
      i[n] = o[n] && function(v) {
        return new Promise(function(resolve, reject) {
          v = o[n](v), settle(resolve, reject, v.done, v.value);
        });
      };
    }
    function settle(resolve, reject, d, v) {
      Promise.resolve(v).then(function(v2) {
        resolve({ value: v2, done: d });
      }, reject);
    }
  };
  var __importDefault = downloads && downloads.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(downloads, "__esModule", { value: true });
  downloads.GenericDownloadIter = downloads.DirectDownloadIter = void 0;
  downloads.iterDownload = iterDownload;
  downloads.downloadFileV2 = downloadFileV2;
  downloads.downloadMedia = downloadMedia;
  downloads._downloadDocument = _downloadDocument;
  downloads._downloadContact = _downloadContact;
  downloads._downloadWebDocument = _downloadWebDocument;
  downloads._downloadCachedPhotoSize = _downloadCachedPhotoSize;
  downloads._downloadPhoto = _downloadPhoto;
  downloads.downloadProfilePhoto = downloadProfilePhoto;
  const tl_1 = requireTl();
  const Utils_1 = requireUtils();
  const Helpers_1 = requireHelpers();
  const __1 = requireTelegram();
  const requestIter_1 = requireRequestIter();
  const errors_1 = requireErrors();
  const fs_1 = requireFs();
  const extensions_1 = requireExtensions();
  const fs2 = __importStar(requireFs());
  const path_1 = __importDefault(requirePath());
  const big_integer_1 = __importDefault(requireBigInteger());
  const MIN_CHUNK_SIZE = 4096;
  const TIMED_OUT_SLEEP = 1e3;
  const MAX_CHUNK_SIZE = 512 * 1024;
  class DirectDownloadIter extends requestIter_1.RequestIter {
    constructor() {
      super(...arguments);
      this._timedOut = false;
    }
    async _init({ fileLocation, dcId, offset, stride, chunkSize, requestSize, fileSize, msgData }) {
      this.request = new tl_1.Api.upload.GetFile({
        location: fileLocation,
        offset,
        limit: requestSize
      });
      this.total = fileSize;
      this._stride = stride;
      this._chunkSize = chunkSize;
      this._lastPart = void 0;
      this._timedOut = false;
      this._sender = await this.client.getSender(dcId);
    }
    async _loadNextChunk() {
      const current = await this._request();
      this.buffer.push(current);
      if (current.length < this.request.limit) {
        this.left = this.buffer.length;
        await this.close();
        return true;
      } else {
        this.request.offset = this.request.offset.add(this._stride);
      }
    }
    async _request() {
      try {
        this._sender = await this.client.getSender(this._sender.dcId);
        const result = await this.client.invokeWithSender(this.request, this._sender);
        this._timedOut = false;
        if (result instanceof tl_1.Api.upload.FileCdnRedirect) {
          throw new Error("CDN Not supported. Please Add an issue in github");
        }
        return result.bytes;
      } catch (e) {
        if (e.errorMessage == "TIMEOUT") {
          if (this._timedOut) {
            this.client._log.warn("Got two timeouts in a row while downloading file");
            throw e;
          }
          this._timedOut = true;
          this.client._log.info("Got timeout while downloading file, retrying once");
          await (0, Helpers_1.sleep)(TIMED_OUT_SLEEP);
          return await this._request();
        } else if (e instanceof errors_1.FileMigrateError) {
          this.client._log.info("File lives in another DC");
          this._sender = await this.client.getSender(e.newDc);
          return await this._request();
        } else if (e.errorMessage == "FILEREF_UPGRADE_NEEDED") {
          throw e;
        } else {
          throw e;
        }
      }
    }
    async close() {
      this.client._log.debug("Finished downloading file ...");
    }
    [Symbol.asyncIterator]() {
      return super[Symbol.asyncIterator]();
    }
  }
  downloads.DirectDownloadIter = DirectDownloadIter;
  class GenericDownloadIter extends DirectDownloadIter {
    async _loadNextChunk() {
      let data = Buffer.alloc(0);
      const bad = this.request.offset.mod(this.request.limit).toJSNumber();
      const before = this.request.offset;
      this.request.offset = this.request.offset.subtract(bad);
      let done = false;
      while (!done && data.length - bad < this._chunkSize) {
        const current = await this._request();
        this.request.offset = this.request.offset.add(this.request.limit);
        data = Buffer.concat([data, current]);
        done = current.length < this.request.limit;
      }
      this.request.offset = before;
      for (let i = bad; i < data.length; i += this._stride) {
        this.buffer.push(data.slice(i, i + this._chunkSize));
        this.request.offset = this.request.offset.add(this._stride);
      }
      if (done) {
        this.left = this.buffer.length;
        await this.close();
        return;
      }
      if (this.buffer[this.buffer.length - 1].length != this._chunkSize) {
        this._lastPart = this.buffer.pop();
        this.request.offset = this.request.offset.subtract(this._stride);
      }
    }
  }
  downloads.GenericDownloadIter = GenericDownloadIter;
  function iterDownload(client2, { file: file2, offset = big_integer_1.default.zero, stride, limit, chunkSize, requestSize = MAX_CHUNK_SIZE, fileSize, dcId, msgData }) {
    const info = __1.utils.getFileInfo(file2);
    if (info.dcId != void 0) {
      dcId = info.dcId;
    }
    if (fileSize == void 0) {
      fileSize = info.size;
    }
    file2 = info.location;
    if (chunkSize == void 0) {
      chunkSize = requestSize;
    }
    if (limit == void 0 && fileSize != void 0) {
      limit = Math.floor(fileSize.add(chunkSize).subtract(1).divide(chunkSize).toJSNumber());
    }
    if (stride == void 0) {
      stride = chunkSize;
    } else if (stride < chunkSize) {
      throw new Error("Stride must be >= chunkSize");
    }
    requestSize -= requestSize % MIN_CHUNK_SIZE;
    if (requestSize < MIN_CHUNK_SIZE) {
      requestSize = MIN_CHUNK_SIZE;
    } else if (requestSize > MAX_CHUNK_SIZE) {
      requestSize = MAX_CHUNK_SIZE;
    }
    let cls;
    if (chunkSize == requestSize && offset.divide(MAX_CHUNK_SIZE).eq(big_integer_1.default.zero) && stride % MIN_CHUNK_SIZE == 0 && (limit == void 0 || offset.divide(limit).eq(big_integer_1.default.zero))) {
      cls = DirectDownloadIter;
      client2._log.info(`Starting direct file download in chunks of ${requestSize} at ${offset}, stride ${stride}`);
    } else {
      cls = GenericDownloadIter;
      client2._log.info(`Starting indirect file download in chunks of ${requestSize} at ${offset}, stride ${stride}`);
    }
    return new cls(client2, limit, {}, {
      fileLocation: file2,
      dcId,
      offset,
      stride,
      chunkSize,
      requestSize,
      fileSize,
      msgData
    });
  }
  function getWriter(outputFile) {
    if (!outputFile || Buffer.isBuffer(outputFile)) {
      return new extensions_1.BinaryWriter(Buffer.alloc(0));
    } else if (typeof outputFile == "string") {
      return (0, fs_1.createWriteStream)(outputFile);
    } else {
      return outputFile;
    }
  }
  function closeWriter(writer) {
    if ("close" in writer && writer.close) {
      writer.close();
    }
  }
  function returnWriterValue(writer) {
    if (writer instanceof extensions_1.BinaryWriter) {
      return writer.getValue();
    }
    if (writer instanceof fs2.WriteStream) {
      if (typeof writer.path == "string") {
        return path_1.default.resolve(writer.path);
      } else {
        return Buffer.from(writer.path);
      }
    }
  }
  async function downloadFileV2(client2, inputLocation, { outputFile = void 0, partSizeKb = void 0, fileSize = void 0, progressCallback = void 0, dcId = void 0, msgData = void 0 }) {
    var _a, e_1, _b, _c;
    if (!partSizeKb) {
      if (!fileSize) {
        partSizeKb = 64;
      } else {
        partSizeKb = __1.utils.getAppropriatedPartSize(fileSize);
      }
    }
    const partSize = Math.floor(partSizeKb * 1024);
    if (partSize % MIN_CHUNK_SIZE != 0) {
      throw new Error("The part size must be evenly divisible by 4096");
    }
    const writer = getWriter(outputFile);
    let downloaded = big_integer_1.default.zero;
    try {
      try {
        for (var _d = true, _e = __asyncValues(iterDownload(client2, {
          file: inputLocation,
          requestSize: partSize,
          dcId,
          msgData
        })), _f; _f = await _e.next(), _a = _f.done, !_a; _d = true) {
          _c = _f.value;
          _d = false;
          const chunk = _c;
          await writer.write(chunk);
          downloaded = downloaded.add(chunk.length);
          if (progressCallback) {
            await progressCallback(downloaded, (0, big_integer_1.default)(fileSize || big_integer_1.default.zero));
          }
        }
      } catch (e_1_1) {
        e_1 = { error: e_1_1 };
      } finally {
        try {
          if (!_d && !_a && (_b = _e.return)) await _b.call(_e);
        } finally {
          if (e_1) throw e_1.error;
        }
      }
      return returnWriterValue(writer);
    } finally {
      closeWriter(writer);
    }
  }
  async function downloadMedia(client2, messageOrMedia, outputFile, thumb, progressCallback) {
    let msgData;
    let date;
    let media;
    if (messageOrMedia instanceof tl_1.Api.Message) {
      media = messageOrMedia.media;
      date = messageOrMedia.date;
      msgData = messageOrMedia.inputChat ? [messageOrMedia.inputChat, messageOrMedia.id] : void 0;
    } else {
      media = messageOrMedia;
      date = Date.now();
    }
    if (typeof media == "string") {
      throw new Error("not implemented");
    }
    if (media instanceof tl_1.Api.MessageMediaWebPage) {
      if (media.webpage instanceof tl_1.Api.WebPage) {
        media = media.webpage.document || media.webpage.photo;
      }
    }
    if (media instanceof tl_1.Api.MessageMediaPhoto || media instanceof tl_1.Api.Photo) {
      return _downloadPhoto(client2, media, outputFile, date, thumb, progressCallback);
    } else if (media instanceof tl_1.Api.MessageMediaDocument || media instanceof tl_1.Api.Document) {
      return _downloadDocument(client2, media, outputFile, date, thumb, progressCallback, msgData);
    } else if (media instanceof tl_1.Api.MessageMediaContact) {
      return _downloadContact();
    } else if (media instanceof tl_1.Api.WebDocument || media instanceof tl_1.Api.WebDocumentNoProxy) {
      return _downloadWebDocument();
    } else {
      return Buffer.alloc(0);
    }
  }
  async function _downloadDocument(client2, doc, outputFile, date, thumb, progressCallback, msgData) {
    if (doc instanceof tl_1.Api.MessageMediaDocument) {
      if (!doc.document) {
        return Buffer.alloc(0);
      }
      doc = doc.document;
    }
    if (!(doc instanceof tl_1.Api.Document)) {
      return Buffer.alloc(0);
    }
    let size;
    if (thumb == void 0) {
      outputFile = getProperFilename(outputFile, "document", "." + (__1.utils.getExtension(doc) || "bin"), date);
    } else {
      outputFile = getProperFilename(outputFile, "photo", ".jpg", date);
      size = getThumb(doc.thumbs || [], thumb);
      if (size instanceof tl_1.Api.PhotoCachedSize || size instanceof tl_1.Api.PhotoStrippedSize) {
        return _downloadCachedPhotoSize(size, outputFile);
      }
    }
    return await downloadFileV2(client2, new tl_1.Api.InputDocumentFileLocation({
      id: doc.id,
      accessHash: doc.accessHash,
      fileReference: doc.fileReference,
      thumbSize: size && "type" in size ? size.type : ""
    }), {
      outputFile,
      fileSize: size && "size" in size ? (0, big_integer_1.default)(size.size) : doc.size,
      progressCallback,
      msgData
    });
  }
  async function _downloadContact(client2, media, args) {
    throw new Error("not implemented");
  }
  async function _downloadWebDocument(client2, media, args) {
    throw new Error("not implemented");
  }
  function getThumb(thumbs, thumb) {
    function sortThumb(thumb2) {
      if (thumb2 instanceof tl_1.Api.PhotoStrippedSize) {
        return thumb2.bytes.length;
      }
      if (thumb2 instanceof tl_1.Api.PhotoCachedSize) {
        return thumb2.bytes.length;
      }
      if (thumb2 instanceof tl_1.Api.PhotoSize) {
        return thumb2.size;
      }
      if (thumb2 instanceof tl_1.Api.PhotoSizeProgressive) {
        return Math.max(...thumb2.sizes);
      }
      if (thumb2 instanceof tl_1.Api.VideoSize) {
        return thumb2.size;
      }
      return 0;
    }
    thumbs = thumbs.sort((a, b) => sortThumb(a) - sortThumb(b));
    const correctThumbs = [];
    for (const t of thumbs) {
      if (!(t instanceof tl_1.Api.PhotoPathSize)) {
        correctThumbs.push(t);
      }
    }
    if (thumb == void 0) {
      return correctThumbs.pop();
    } else if (typeof thumb == "number") {
      return correctThumbs[thumb];
    } else if (typeof thumb == "string") {
      for (const t of correctThumbs) {
        if ("type" in t && t.type == thumb) {
          return t;
        }
      }
    } else if (thumb instanceof tl_1.Api.PhotoSize || thumb instanceof tl_1.Api.PhotoCachedSize || thumb instanceof tl_1.Api.PhotoStrippedSize || thumb instanceof tl_1.Api.VideoSize) {
      return thumb;
    }
  }
  async function _downloadCachedPhotoSize(size, outputFile) {
    let data;
    if (size instanceof tl_1.Api.PhotoStrippedSize) {
      data = (0, Utils_1.strippedPhotoToJpg)(size.bytes);
    } else {
      data = size.bytes;
    }
    const writer = getWriter(outputFile);
    try {
      await writer.write(data);
    } finally {
      closeWriter(writer);
    }
    return returnWriterValue(writer);
  }
  function getProperFilename(file2, fileType, extension, date) {
    if (!file2 || typeof file2 != "string") {
      return file2;
    }
    if (fs2.existsSync(file2) && fs2.lstatSync(file2).isDirectory()) {
      let fullName = fileType + date + extension;
      return path_1.default.join(file2, fullName);
    }
    return file2;
  }
  async function _downloadPhoto(client2, photo, file2, date, thumb, progressCallback) {
    if (photo instanceof tl_1.Api.MessageMediaPhoto) {
      if (photo.photo instanceof tl_1.Api.PhotoEmpty || !photo.photo) {
        return Buffer.alloc(0);
      }
      photo = photo.photo;
    }
    if (!(photo instanceof tl_1.Api.Photo)) {
      return Buffer.alloc(0);
    }
    const photoSizes = [...photo.sizes || [], ...photo.videoSizes || []];
    const size = getThumb(photoSizes, thumb);
    if (!size || size instanceof tl_1.Api.PhotoSizeEmpty) {
      return Buffer.alloc(0);
    }
    if (!date) {
      date = Date.now();
    }
    file2 = getProperFilename(file2, "photo", ".jpg", date);
    if (size instanceof tl_1.Api.PhotoCachedSize || size instanceof tl_1.Api.PhotoStrippedSize) {
      return _downloadCachedPhotoSize(size, file2);
    }
    let fileSize;
    if (size instanceof tl_1.Api.PhotoSizeProgressive) {
      fileSize = Math.max(...size.sizes);
    } else {
      fileSize = "size" in size ? size.size : 512;
    }
    return downloadFileV2(client2, new tl_1.Api.InputPhotoFileLocation({
      id: photo.id,
      accessHash: photo.accessHash,
      fileReference: photo.fileReference,
      thumbSize: "type" in size ? size.type : ""
    }), {
      outputFile: file2,
      fileSize: (0, big_integer_1.default)(fileSize),
      progressCallback,
      dcId: photo.dcId
    });
  }
  async function downloadProfilePhoto(client2, entity, fileParams) {
    let photo;
    if (typeof entity == "object" && "photo" in entity) {
      photo = entity.photo;
    } else {
      entity = await client2.getEntity(entity);
      if ("photo" in entity) {
        photo = entity.photo;
      } else {
        throw new Error(`Could not get photo from ${entity ? entity.className : void 0}`);
      }
    }
    let dcId;
    let loc;
    if (photo instanceof tl_1.Api.UserProfilePhoto || photo instanceof tl_1.Api.ChatPhoto) {
      dcId = photo.dcId;
      loc = new tl_1.Api.InputPeerPhotoFileLocation({
        peer: __1.utils.getInputPeer(entity),
        photoId: photo.photoId,
        big: fileParams.isBig
      });
    } else {
      return Buffer.alloc(0);
    }
    return client2.downloadFile(loc, {
      outputFile: fileParams.outputFile,
      dcId
    });
  }
  return downloads;
}
var messages = {};
var uploads = {};
var hasRequiredUploads;
function requireUploads() {
  if (hasRequiredUploads) return uploads;
  hasRequiredUploads = 1;
  var __importDefault = uploads && uploads.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(uploads, "__esModule", { value: true });
  uploads.CustomFile = void 0;
  uploads.uploadFile = uploadFile;
  uploads._fileToMedia = _fileToMedia;
  uploads._sendAlbum = _sendAlbum;
  uploads.sendFile = sendFile;
  const tl_1 = requireTl();
  const Helpers_1 = requireHelpers();
  const Utils_1 = requireUtils();
  const path_1 = __importDefault(requirePath());
  const fs_1 = requireFs();
  const index_1 = requireTelegram();
  const messageParse_1 = requireMessageParse();
  const messages_1 = requireMessages();
  const big_integer_1 = __importDefault(requireBigInteger());
  class CustomFile {
    constructor(name, size, path2, buffer) {
      this.name = name;
      this.size = size;
      this.path = path2;
      this.buffer = buffer;
    }
  }
  uploads.CustomFile = CustomFile;
  class CustomBuffer {
    constructor(options) {
      this.options = options;
      if (!options.buffer && !options.filePath) {
        throw new Error("Either one of `buffer` or `filePath` should be specified");
      }
    }
    async slice(begin, end) {
      const { buffer, filePath } = this.options;
      if (buffer) {
        return buffer.slice(begin, end);
      } else if (filePath) {
        const buffSize = end - begin;
        const buff = Buffer.alloc(buffSize);
        const fHandle = await fs_1.promises.open(filePath, "r");
        await fHandle.read(buff, 0, buffSize, begin);
        await fHandle.close();
        return Buffer.from(buff);
      }
      return Buffer.alloc(0);
    }
  }
  const KB_TO_BYTES = 1024;
  const LARGE_FILE_THRESHOLD = 10 * 1024 * 1024;
  const DISCONNECT_SLEEP = 1e3;
  const BUFFER_SIZE_20MB = 20 * 1024 * 1024;
  async function getFileBuffer(file2, fileSize, maxBufferSize) {
    const options = {};
    if (fileSize > maxBufferSize && file2 instanceof CustomFile) {
      options.filePath = file2.path;
    } else {
      options.buffer = Buffer.from(await fileToBuffer(file2));
    }
    return new CustomBuffer(options);
  }
  async function uploadFile(client2, fileParams) {
    const { file: file2, onProgress } = fileParams;
    let { workers } = fileParams;
    const { name, size } = file2;
    const fileId = (0, Helpers_1.readBigIntFromBuffer)((0, Helpers_1.generateRandomBytes)(8), true, true);
    const isLarge = size > LARGE_FILE_THRESHOLD;
    const partSize = (0, Utils_1.getAppropriatedPartSize)((0, big_integer_1.default)(size)) * KB_TO_BYTES;
    const partCount = Math.floor((size + partSize - 1) / partSize);
    const buffer = await getFileBuffer(file2, size, fileParams.maxBufferSize || BUFFER_SIZE_20MB - 1);
    await client2.getSender(client2.session.dcId);
    if (!workers || !size) {
      workers = 1;
    }
    if (workers >= partCount) {
      workers = partCount;
    }
    let progress = 0;
    if (onProgress) {
      onProgress(progress);
    }
    for (let i = 0; i < partCount; i += workers) {
      const sendingParts = [];
      let end = i + workers;
      if (end > partCount) {
        end = partCount;
      }
      for (let j = i; j < end; j++) {
        let endPart = (j + 1) * partSize;
        if (endPart > size) {
          endPart = size;
        }
        if (endPart == j * partSize) {
          break;
        }
        const bytes = await buffer.slice(j * partSize, endPart);
        sendingParts.push((async (jMemo, bytesMemo) => {
          while (true) {
            let sender;
            try {
              sender = await client2.getSender(client2.session.dcId);
              await sender.send(isLarge ? new tl_1.Api.upload.SaveBigFilePart({
                fileId,
                filePart: jMemo,
                fileTotalParts: partCount,
                bytes: bytesMemo
              }) : new tl_1.Api.upload.SaveFilePart({
                fileId,
                filePart: jMemo,
                bytes: bytesMemo
              }));
            } catch (err) {
              if (sender && !sender.isConnected()) {
                await (0, Helpers_1.sleep)(DISCONNECT_SLEEP);
                continue;
              } else if (err instanceof index_1.errors.FloodWaitError) {
                await (0, Helpers_1.sleep)(err.seconds * 1e3);
                continue;
              }
              throw err;
            }
            if (onProgress) {
              if (onProgress.isCanceled) {
                throw new Error("USER_CANCELED");
              }
              progress += 1 / partCount;
              onProgress(progress);
            }
            break;
          }
        })(j, bytes));
      }
      await Promise.all(sendingParts);
    }
    return isLarge ? new tl_1.Api.InputFileBig({
      id: fileId,
      parts: partCount,
      name
    }) : new tl_1.Api.InputFile({
      id: fileId,
      parts: partCount,
      name,
      md5Checksum: ""
      // This is not a "flag", so not sure if we can make it optional.
    });
  }
  async function _fileToMedia(client2, { file: file2, forceDocument, fileSize, progressCallback, attributes, thumb, voiceNote = false, videoNote = false, supportsStreaming = false, mimeType, asImage, workers = 1 }) {
    if (!file2) {
      return { fileHandle: void 0, media: void 0, image: void 0 };
    }
    const isImage = index_1.utils.isImage(file2);
    if (asImage == void 0) {
      asImage = isImage && !forceDocument;
    }
    if (typeof file2 == "object" && !Buffer.isBuffer(file2) && !(file2 instanceof tl_1.Api.InputFile) && !(file2 instanceof tl_1.Api.InputFileBig) && !(file2 instanceof CustomFile) && !("read" in file2)) {
      try {
        return {
          fileHandle: void 0,
          media: index_1.utils.getInputMedia(file2, {
            isPhoto: asImage,
            attributes,
            forceDocument,
            voiceNote,
            videoNote,
            supportsStreaming
          }),
          image: asImage
        };
      } catch (e) {
        return {
          fileHandle: void 0,
          media: void 0,
          image: isImage
        };
      }
    }
    let media;
    let fileHandle;
    let createdFile;
    if (file2 instanceof tl_1.Api.InputFile || file2 instanceof tl_1.Api.InputFileBig) {
      fileHandle = file2;
    } else if (typeof file2 == "string" && (file2.startsWith("https://") || file2.startsWith("http://"))) {
      if (asImage) {
        media = new tl_1.Api.InputMediaPhotoExternal({ url: file2 });
      } else {
        media = new tl_1.Api.InputMediaDocumentExternal({ url: file2 });
      }
    } else if (!(typeof file2 == "string") || (await fs_1.promises.lstat(file2)).isFile()) {
      if (typeof file2 == "string") {
        createdFile = new CustomFile(path_1.default.basename(file2), (await fs_1.promises.stat(file2)).size, file2);
      } else if (typeof File !== "undefined" && file2 instanceof File || file2 instanceof CustomFile) {
        createdFile = file2;
      } else {
        let name;
        if ("name" in file2) {
          name = file2.name;
        } else {
          name = "unnamed";
        }
        if (Buffer.isBuffer(file2)) {
          createdFile = new CustomFile(name, file2.length, "", file2);
        }
      }
      if (!createdFile) {
        throw new Error(`Could not create file from ${JSON.stringify(file2)}`);
      }
      fileHandle = await uploadFile(client2, {
        file: createdFile,
        onProgress: progressCallback,
        workers
      });
    } else {
      throw new Error(`"Not a valid path nor a url ${file2}`);
    }
    if (media != void 0) ;
    else if (fileHandle == void 0) {
      throw new Error(`Failed to convert ${file2} to media. Not an existing file or an HTTP URL`);
    } else if (asImage) {
      media = new tl_1.Api.InputMediaUploadedPhoto({
        file: fileHandle
      });
    } else {
      let res = index_1.utils.getAttributes(file2, {
        mimeType,
        attributes,
        forceDocument: forceDocument && !isImage,
        voiceNote,
        videoNote,
        supportsStreaming,
        thumb
      });
      attributes = res.attrs;
      mimeType = res.mimeType;
      let uploadedThumb;
      if (!thumb) {
        uploadedThumb = void 0;
      } else {
        if (typeof thumb == "string") {
          uploadedThumb = new CustomFile(path_1.default.basename(thumb), (await fs_1.promises.stat(thumb)).size, thumb);
        } else if (typeof File !== "undefined" && thumb instanceof File) {
          uploadedThumb = thumb;
        } else {
          let name;
          if ("name" in thumb) {
            name = thumb.name;
          } else {
            name = "unnamed";
          }
          if (Buffer.isBuffer(thumb)) {
            uploadedThumb = new CustomFile(name, thumb.length, "", thumb);
          }
        }
        if (!uploadedThumb) {
          throw new Error(`Could not create file from ${file2}`);
        }
        uploadedThumb = await uploadFile(client2, {
          file: uploadedThumb,
          workers: 1
        });
      }
      media = new tl_1.Api.InputMediaUploadedDocument({
        file: fileHandle,
        mimeType,
        attributes,
        thumb: uploadedThumb,
        forceFile: forceDocument && !isImage
      });
    }
    return {
      fileHandle,
      media,
      image: asImage
    };
  }
  async function _sendAlbum(client2, entity, { file: file2, caption, forceDocument = false, fileSize, clearDraft = false, progressCallback, replyTo, attributes, thumb, parseMode, voiceNote = false, videoNote = false, silent, supportsStreaming = false, scheduleDate, workers = 1, noforwards, commentTo, topMsgId }) {
    entity = await client2.getInputEntity(entity);
    let files = [];
    if (!Array.isArray(file2)) {
      files = [file2];
    } else {
      files = file2;
    }
    if (!Array.isArray(caption)) {
      if (!caption) {
        caption = "";
      }
      caption = [caption];
    }
    const captions = [];
    for (const c of caption) {
      captions.push(await (0, messageParse_1._parseMessageText)(client2, c, parseMode));
    }
    if (commentTo != void 0) {
      const discussionData = await (0, messages_1.getCommentData)(client2, entity, commentTo);
      entity = discussionData.entity;
      replyTo = discussionData.replyTo;
    } else {
      replyTo = index_1.utils.getMessageId(replyTo);
    }
    if (!attributes) {
      attributes = [];
    }
    let index = 0;
    const albumFiles = [];
    for (const file3 of files) {
      let { fileHandle, media, image } = await _fileToMedia(client2, {
        file: file3,
        forceDocument,
        fileSize,
        progressCallback,
        // @ts-ignore
        attributes: attributes[index],
        thumb,
        voiceNote,
        videoNote,
        supportsStreaming,
        workers
      });
      index++;
      if (media instanceof tl_1.Api.InputMediaUploadedPhoto || media instanceof tl_1.Api.InputMediaPhotoExternal) {
        const r = await client2.invoke(new tl_1.Api.messages.UploadMedia({
          peer: entity,
          media
        }));
        if (r instanceof tl_1.Api.MessageMediaPhoto) {
          media = (0, Utils_1.getInputMedia)(r.photo);
        }
      } else if (media instanceof tl_1.Api.InputMediaUploadedDocument) {
        const r = await client2.invoke(new tl_1.Api.messages.UploadMedia({
          peer: entity,
          media
        }));
        if (r instanceof tl_1.Api.MessageMediaDocument) {
          media = (0, Utils_1.getInputMedia)(r.document);
        }
      }
      let text = "";
      let msgEntities = [];
      if (captions.length) {
        [text, msgEntities] = captions.shift();
      }
      albumFiles.push(new tl_1.Api.InputSingleMedia({
        media,
        message: text,
        entities: msgEntities
      }));
    }
    let replyObject = void 0;
    if (replyTo != void 0) {
      replyObject = new tl_1.Api.InputReplyToMessage({
        replyToMsgId: (0, Utils_1.getMessageId)(replyTo),
        topMsgId: (0, Utils_1.getMessageId)(topMsgId)
      });
    }
    const result = await client2.invoke(new tl_1.Api.messages.SendMultiMedia({
      peer: entity,
      replyTo: replyObject,
      multiMedia: albumFiles,
      silent,
      scheduleDate,
      clearDraft,
      noforwards
    }));
    const randomIds = albumFiles.map((m) => m.randomId);
    return client2._getResponseMessage(randomIds, result, entity);
  }
  async function sendFile(client2, entity, { file: file2, caption, forceDocument = false, fileSize, clearDraft = false, progressCallback, replyTo, attributes, thumb, parseMode, formattingEntities, voiceNote = false, videoNote = false, buttons: buttons2, silent, supportsStreaming = false, scheduleDate, workers = 1, noforwards, commentTo, topMsgId }) {
    if (!file2) {
      throw new Error("You need to specify a file");
    }
    if (!caption) {
      caption = "";
    }
    entity = await client2.getInputEntity(entity);
    if (commentTo != void 0) {
      const discussionData = await (0, messages_1.getCommentData)(client2, entity, commentTo);
      entity = discussionData.entity;
      replyTo = discussionData.replyTo;
    } else {
      replyTo = index_1.utils.getMessageId(replyTo);
    }
    if (Array.isArray(file2)) {
      return await _sendAlbum(client2, entity, {
        file: file2,
        caption,
        replyTo,
        parseMode,
        attributes,
        silent,
        scheduleDate,
        supportsStreaming,
        clearDraft,
        forceDocument,
        noforwards,
        topMsgId
      });
    }
    if (Array.isArray(caption)) {
      caption = caption[0] || "";
    }
    let msgEntities;
    if (formattingEntities != void 0) {
      msgEntities = formattingEntities;
    } else {
      [caption, msgEntities] = await (0, messageParse_1._parseMessageText)(client2, caption, parseMode);
    }
    const { fileHandle, media, image } = await _fileToMedia(client2, {
      file: file2,
      forceDocument,
      fileSize,
      progressCallback,
      // @ts-ignore
      attributes,
      thumb,
      voiceNote,
      videoNote,
      supportsStreaming,
      workers
    });
    if (media == void 0) {
      throw new Error(`Cannot use ${file2} as file.`);
    }
    const markup = client2.buildReplyMarkup(buttons2);
    let replyObject = void 0;
    if (replyTo != void 0) {
      replyObject = new tl_1.Api.InputReplyToMessage({
        replyToMsgId: (0, Utils_1.getMessageId)(replyTo),
        topMsgId: (0, Utils_1.getMessageId)(topMsgId)
      });
    }
    const request = new tl_1.Api.messages.SendMedia({
      peer: entity,
      media,
      replyTo: replyObject,
      message: caption,
      entities: msgEntities,
      replyMarkup: markup,
      silent,
      scheduleDate,
      clearDraft,
      noforwards
    });
    const result = await client2.invoke(request);
    return client2._getResponseMessage(request, result, entity);
  }
  function fileToBuffer(file2) {
    if (typeof File !== "undefined" && file2 instanceof File) {
      return new Response(file2).arrayBuffer();
    } else if (file2 instanceof CustomFile) {
      if (file2.buffer != void 0) {
        return file2.buffer;
      } else {
        return fs_1.promises.readFile(file2.path);
      }
    } else {
      throw new Error("Could not create buffer from file " + file2);
    }
  }
  return uploads;
}
var hasRequiredMessages;
function requireMessages() {
  if (hasRequiredMessages) return messages;
  hasRequiredMessages = 1;
  var __asyncValues = messages && messages.__asyncValues || function(o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i);
    function verb(n) {
      i[n] = o[n] && function(v) {
        return new Promise(function(resolve, reject) {
          v = o[n](v), settle(resolve, reject, v.done, v.value);
        });
      };
    }
    function settle(resolve, reject, d, v) {
      Promise.resolve(v).then(function(v2) {
        resolve({ value: v2, done: d });
      }, reject);
    }
  };
  var __importDefault = messages && messages.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(messages, "__esModule", { value: true });
  messages._IDsIter = messages._MessagesIter = void 0;
  messages.iterMessages = iterMessages;
  messages.getMessages = getMessages;
  messages.sendMessage = sendMessage;
  messages.forwardMessages = forwardMessages;
  messages.editMessage = editMessage;
  messages.deleteMessages = deleteMessages;
  messages.pinMessage = pinMessage;
  messages.unpinMessage = unpinMessage;
  messages._pin = _pin;
  messages.markAsRead = markAsRead;
  messages.getCommentData = getCommentData;
  const tl_1 = requireTl();
  const requestIter_1 = requireRequestIter();
  const Helpers_1 = requireHelpers();
  const Utils_1 = requireUtils();
  const __1 = requireTelegram();
  const messageParse_1 = requireMessageParse();
  const users_1 = requireUsers();
  const big_integer_1 = __importDefault(requireBigInteger());
  const uploads_1 = requireUploads();
  const _MAX_CHUNK_SIZE = 100;
  class _MessagesIter extends requestIter_1.RequestIter {
    async _init({ entity, offsetId, minId, maxId, fromUser, offsetDate, addOffset, filter, search, replyTo }) {
      var _a, e_1, _b, _c;
      if (entity) {
        this.entity = await this.client.getInputEntity(entity);
      } else {
        this.entity = void 0;
        if (this.reverse) {
          throw new Error("Cannot reverse global search");
        }
      }
      if (this.reverse) {
        offsetId = Math.max(offsetId, minId);
        if (offsetId && maxId) {
          if (maxId - offsetId <= 1) {
            return false;
          }
        }
        if (!maxId) {
          maxId = Number.MAX_SAFE_INTEGER;
        }
      } else {
        offsetId = Math.max(offsetId, maxId);
        if (offsetId && minId) {
          if (offsetId - minId <= 1) {
            return false;
          }
        }
      }
      if (this.reverse) {
        if (offsetId) {
          offsetId += 1;
        } else if (!offsetDate) {
          offsetId = 1;
        }
      }
      if (fromUser) {
        fromUser = await this.client.getInputEntity(fromUser);
      }
      if (!this.entity && fromUser) {
        this.entity = new tl_1.Api.InputPeerEmpty();
      }
      if (!filter) {
        filter = new tl_1.Api.InputMessagesFilterEmpty();
      }
      if (!this.entity) {
        this.request = new tl_1.Api.messages.SearchGlobal({
          q: search || "",
          filter,
          minDate: void 0,
          // TODO fix this smh
          maxDate: offsetDate,
          offsetRate: void 0,
          offsetPeer: new tl_1.Api.InputPeerEmpty(),
          offsetId,
          limit: 1
        });
      } else if (replyTo !== void 0) {
        this.request = new tl_1.Api.messages.GetReplies({
          peer: this.entity,
          msgId: replyTo,
          offsetId,
          offsetDate,
          addOffset,
          limit: 0,
          maxId: 0,
          minId: 0,
          hash: big_integer_1.default.zero
        });
      } else if (search !== void 0 || !(filter instanceof tl_1.Api.InputMessagesFilterEmpty) || fromUser !== void 0) {
        this.request = new tl_1.Api.messages.Search({
          peer: this.entity,
          q: search || "",
          filter: typeof filter === "function" ? new filter() : filter,
          minDate: void 0,
          maxDate: offsetDate,
          offsetId,
          addOffset,
          limit: 0,
          maxId: 0,
          minId: 0,
          hash: (0, Helpers_1.generateRandomBigInt)(),
          fromId: fromUser
        });
        if (!(filter instanceof tl_1.Api.InputMessagesFilterEmpty) && offsetDate && !search && !offsetId) {
          try {
            for (var _d = true, _e = __asyncValues(this.client.iterMessages(this.entity, {
              limit: 1,
              offsetDate
            })), _f; _f = await _e.next(), _a = _f.done, !_a; _d = true) {
              _c = _f.value;
              _d = false;
              const m = _c;
              this.request.offsetId = m.id + 1;
            }
          } catch (e_1_1) {
            e_1 = { error: e_1_1 };
          } finally {
            try {
              if (!_d && !_a && (_b = _e.return)) await _b.call(_e);
            } finally {
              if (e_1) throw e_1.error;
            }
          }
        }
      } else {
        this.request = new tl_1.Api.messages.GetHistory({
          peer: this.entity,
          limit: 1,
          offsetDate,
          offsetId,
          minId: 0,
          maxId: 0,
          addOffset,
          hash: big_integer_1.default.zero
        });
      }
      if (this.limit <= 0) {
        const result = await this.client.invoke(this.request);
        if (result instanceof tl_1.Api.messages.MessagesNotModified) {
          this.total = result.count;
        } else {
          if ("count" in result) {
            this.total = result.count;
          } else {
            this.total = result.messages.length;
          }
        }
        return false;
      }
      if (!this.waitTime) {
        this.waitTime = this.limit > 3e3 ? 1 : 0;
      }
      if (this.reverse && !(this.request instanceof tl_1.Api.messages.SearchGlobal)) {
        this.request.addOffset -= _MAX_CHUNK_SIZE;
      }
      this.addOffset = addOffset;
      this.maxId = maxId;
      this.minId = minId;
      this.lastId = this.reverse ? 0 : Number.MAX_SAFE_INTEGER;
    }
    async _loadNextChunk() {
      var _a;
      if (!this.request) {
        throw new Error("Request not set yet");
      }
      this.request.limit = Math.min(this.left, _MAX_CHUNK_SIZE);
      if (this.reverse && this.request.limit != _MAX_CHUNK_SIZE) {
        if (!(this.request instanceof tl_1.Api.messages.SearchGlobal)) {
          this.request.addOffset = this.addOffset - this.request.limit;
        }
      }
      const r = await this.client.invoke(this.request);
      if (r instanceof tl_1.Api.messages.MessagesNotModified) {
        return true;
      }
      if ("count" in r) {
        this.total = r.count;
      } else {
        this.total = r.messages.length;
      }
      const entities = /* @__PURE__ */ new Map();
      for (const x of [...r.users, ...r.chats]) {
        entities.set((0, Utils_1.getPeerId)(x), x);
      }
      const messages2 = this.reverse ? r.messages.reverse() : r.messages;
      for (const message2 of messages2) {
        if (!this._messageInRange(message2)) {
          return true;
        }
        this.lastId = message2.id;
        try {
          message2._finishInit(this.client, entities, this.entity);
        } catch (e) {
        }
        message2._entities = entities;
        (_a = this.buffer) === null || _a === void 0 ? void 0 : _a.push(message2);
      }
      if (r.messages.length < this.request.limit) {
        return true;
      }
      if (this.buffer) {
        this._updateOffset(this.buffer[this.buffer.length - 1], r);
      } else {
        return true;
      }
    }
    _messageInRange(message2) {
      if (this.entity) {
        if (this.reverse) {
          if (message2.id <= this.lastId || message2.id >= this.maxId) {
            return false;
          }
        } else {
          if (message2.id >= this.lastId || message2.id <= this.minId) {
            return false;
          }
        }
      }
      return true;
    }
    [Symbol.asyncIterator]() {
      return super[Symbol.asyncIterator]();
    }
    _updateOffset(lastMessage, response) {
      if (!this.request) {
        throw new Error("Request not set yet");
      }
      this.request.offsetId = Number(lastMessage.id);
      if (this.reverse) {
        this.request.offsetId += 1;
      }
      if (this.request instanceof tl_1.Api.messages.Search) {
        this.request.maxDate = -1;
      } else {
        if (!(this.request instanceof tl_1.Api.messages.SearchGlobal)) {
          this.request.offsetDate = lastMessage.date;
        }
      }
      if (this.request instanceof tl_1.Api.messages.SearchGlobal) {
        if (lastMessage.inputChat) {
          this.request.offsetPeer = lastMessage.inputChat;
        } else {
          this.request.offsetPeer = new tl_1.Api.InputPeerEmpty();
        }
        this.request.offsetRate = response.nextRate;
      }
    }
  }
  messages._MessagesIter = _MessagesIter;
  class _IDsIter extends requestIter_1.RequestIter {
    async _init({ entity, ids }) {
      this.total = ids.length;
      this._ids = this.reverse ? ids.reverse() : ids;
      this._offset = 0;
      this._entity = entity ? await this.client.getInputEntity(entity) : void 0;
      this._ty = this._entity ? (0, Helpers_1._entityType)(this._entity) : void 0;
      if (!this.waitTime) {
        this.waitTime = this.limit > 300 ? 10 : 0;
      }
    }
    [Symbol.asyncIterator]() {
      return super[Symbol.asyncIterator]();
    }
    async _loadNextChunk() {
      var _a, _b, _c;
      const ids = this._ids.slice(this._offset, this._offset + _MAX_CHUNK_SIZE);
      if (!ids.length) {
        return false;
      }
      this._offset += _MAX_CHUNK_SIZE;
      let fromId;
      let r;
      if (this._ty == Helpers_1._EntityType.CHANNEL) {
        try {
          r = await this.client.invoke(new tl_1.Api.channels.GetMessages({
            channel: this._entity,
            id: ids
          }));
        } catch (e) {
          if (e.errorMessage == "MESSAGE_IDS_EMPTY") {
            r = new tl_1.Api.messages.MessagesNotModified({
              count: ids.length
            });
          } else {
            throw e;
          }
        }
      } else {
        r = await this.client.invoke(new tl_1.Api.messages.GetMessages({
          id: ids
        }));
        if (this._entity) {
          fromId = await (0, users_1._getPeer)(this.client, this._entity);
        }
      }
      if (r instanceof tl_1.Api.messages.MessagesNotModified) {
        (_a = this.buffer) === null || _a === void 0 ? void 0 : _a.push(...Array(ids.length));
        return;
      }
      const entities = /* @__PURE__ */ new Map();
      for (const entity of [...r.users, ...r.chats]) {
        entities.set(__1.utils.getPeerId(entity), entity);
      }
      let message2;
      for (message2 of r.messages) {
        if (message2 instanceof tl_1.Api.MessageEmpty || fromId && __1.utils.getPeerId(message2.peerId) != __1.utils.getPeerId(fromId)) {
          (_b = this.buffer) === null || _b === void 0 ? void 0 : _b.push(void 0);
        } else {
          const temp = message2;
          temp._finishInit(this.client, entities, this._entity);
          temp._entities = entities;
          (_c = this.buffer) === null || _c === void 0 ? void 0 : _c.push(temp);
        }
      }
    }
  }
  messages._IDsIter = _IDsIter;
  const IterMessagesDefaults = {
    limit: void 0,
    offsetDate: void 0,
    offsetId: 0,
    maxId: 0,
    minId: 0,
    addOffset: 0,
    search: void 0,
    filter: void 0,
    fromUser: void 0,
    waitTime: void 0,
    ids: void 0,
    reverse: false,
    replyTo: void 0,
    scheduled: false
  };
  function iterMessages(client2, entity, options) {
    const { limit, offsetDate, offsetId, maxId, minId, addOffset, search, filter, fromUser, waitTime, ids, reverse, replyTo } = Object.assign(Object.assign({}, IterMessagesDefaults), options);
    if (ids) {
      let idsArray;
      if (!(0, Helpers_1.isArrayLike)(ids)) {
        idsArray = [ids];
      } else {
        idsArray = ids;
      }
      return new _IDsIter(client2, idsArray.length, {
        reverse,
        waitTime
      }, {
        entity,
        ids: idsArray
      });
    }
    return new _MessagesIter(client2, limit, {
      waitTime,
      reverse
    }, {
      entity,
      offsetId,
      minId,
      maxId,
      fromUser,
      offsetDate,
      addOffset,
      filter,
      search,
      replyTo
    });
  }
  async function getMessages(client2, entity, params) {
    var _a, e_2, _b, _c;
    if (Object.keys(params).length == 1 && params.limit === void 0) {
      if (params.minId === void 0 && params.maxId === void 0) {
        params.limit = void 0;
      } else {
        params.limit = 1;
      }
    }
    const it = client2.iterMessages(entity, params);
    const ids = params.ids;
    if (ids && !(0, Helpers_1.isArrayLike)(ids)) {
      try {
        for (var _d = true, it_1 = __asyncValues(it), it_1_1; it_1_1 = await it_1.next(), _a = it_1_1.done, !_a; _d = true) {
          _c = it_1_1.value;
          _d = false;
          const message2 = _c;
          return [message2];
        }
      } catch (e_2_1) {
        e_2 = { error: e_2_1 };
      } finally {
        try {
          if (!_d && !_a && (_b = it_1.return)) await _b.call(it_1);
        } finally {
          if (e_2) throw e_2.error;
        }
      }
      return [];
    }
    return await it.collect();
  }
  async function sendMessage(client2, entity, { message: message2, replyTo, attributes, parseMode, formattingEntities, linkPreview = true, file: file2, thumb, forceDocument, clearDraft, buttons: buttons2, silent, supportStreaming, schedule, noforwards, commentTo, topMsgId } = {}) {
    if (file2) {
      return client2.sendFile(entity, {
        file: file2,
        caption: message2 ? typeof message2 == "string" ? message2 : message2.message : "",
        forceDocument,
        clearDraft,
        replyTo,
        attributes,
        thumb,
        supportsStreaming: supportStreaming,
        parseMode,
        formattingEntities,
        silent,
        scheduleDate: schedule,
        buttons: buttons2,
        noforwards,
        commentTo,
        topMsgId
      });
    }
    entity = await client2.getInputEntity(entity);
    if (commentTo != void 0) {
      const discussionData = await getCommentData(client2, entity, commentTo);
      entity = discussionData.entity;
      replyTo = discussionData.replyTo;
    }
    let markup, request;
    let replyObject = void 0;
    if (replyTo != void 0) {
      replyObject = new tl_1.Api.InputReplyToMessage({
        replyToMsgId: (0, Utils_1.getMessageId)(replyTo),
        topMsgId: (0, Utils_1.getMessageId)(topMsgId)
      });
    }
    if (message2 && message2 instanceof tl_1.Api.Message) {
      if (buttons2 == void 0) {
        markup = message2.replyMarkup;
      } else {
        markup = client2.buildReplyMarkup(buttons2);
      }
      if (silent == void 0) {
        silent = message2.silent;
      }
      if (message2.media && !(message2.media instanceof tl_1.Api.MessageMediaWebPage)) {
        return client2.sendFile(entity, {
          file: message2.media,
          caption: message2.message,
          silent,
          replyTo,
          buttons: markup,
          formattingEntities: message2.entities,
          scheduleDate: schedule
        });
      }
      request = new tl_1.Api.messages.SendMessage({
        peer: entity,
        message: message2.message || "",
        silent,
        replyTo: replyObject,
        replyMarkup: markup,
        entities: message2.entities,
        clearDraft,
        noWebpage: !(message2.media instanceof tl_1.Api.MessageMediaWebPage),
        scheduleDate: schedule,
        noforwards
      });
      message2 = message2.message;
    } else {
      if (formattingEntities == void 0) {
        [message2, formattingEntities] = await (0, messageParse_1._parseMessageText)(client2, message2 || "", parseMode);
      }
      if (!message2) {
        throw new Error("The message cannot be empty unless a file is provided");
      }
      request = new tl_1.Api.messages.SendMessage({
        peer: entity,
        message: message2.toString(),
        entities: formattingEntities,
        noWebpage: !linkPreview,
        replyTo: replyObject,
        clearDraft,
        silent,
        replyMarkup: client2.buildReplyMarkup(buttons2),
        scheduleDate: schedule,
        noforwards
      });
    }
    const result = await client2.invoke(request);
    if (result instanceof tl_1.Api.UpdateShortSentMessage) {
      const msg = new tl_1.Api.Message({
        id: result.id,
        peerId: await (0, users_1._getPeer)(client2, entity),
        message: message2,
        date: result.date,
        out: result.out,
        media: result.media,
        entities: result.entities,
        replyMarkup: request.replyMarkup,
        ttlPeriod: result.ttlPeriod
      });
      msg._finishInit(client2, /* @__PURE__ */ new Map(), entity);
      return msg;
    }
    return client2._getResponseMessage(request, result, entity);
  }
  async function forwardMessages(client2, entity, { messages: messages2, fromPeer, silent, schedule, noforwards, dropAuthor }) {
    if (!(0, Helpers_1.isArrayLike)(messages2)) {
      messages2 = [messages2];
    }
    entity = await client2.getInputEntity(entity);
    let fromPeerId;
    if (fromPeer) {
      fromPeer = await client2.getInputEntity(fromPeer);
      fromPeerId = await client2.getPeerId(fromPeer);
    }
    const getKey = (m) => {
      if (m instanceof tl_1.Api.Message) {
        return m.chatId;
      }
      let msgId = (0, Utils_1.parseID)(m);
      if (msgId) {
        if (fromPeerId !== void 0) {
          return fromPeerId;
        }
        throw new Error("fromPeer must be given if integer IDs are used");
      } else {
        throw new Error(`Cannot forward ${m}`);
      }
    };
    const sent = [];
    for (let [chatId, chunk] of (0, Helpers_1.groupBy)(messages2, getKey)) {
      let chat;
      let numbers = [];
      if (typeof chunk[0] == "number") {
        chat = fromPeer;
        numbers = chunk;
      } else {
        chat = await chunk[0].getInputChat();
        numbers = chunk.map((m) => m.id);
      }
      chunk.push();
      const request = new tl_1.Api.messages.ForwardMessages({
        fromPeer: chat,
        id: numbers,
        toPeer: entity,
        silent,
        scheduleDate: schedule,
        noforwards,
        dropAuthor
      });
      const result = await client2.invoke(request);
      sent.push(client2._getResponseMessage(request, result, entity));
    }
    return sent;
  }
  async function editMessage(client2, entity, { message: message2, text, parseMode, formattingEntities, linkPreview = true, file: file2, forceDocument, buttons: buttons2, schedule }) {
    if (typeof message2 === "number" && typeof text === "undefined" && !file2 && !schedule) {
      throw Error("You have to provide either file or text or schedule property.");
    }
    entity = await client2.getInputEntity(entity);
    let id;
    let markup;
    let entities;
    let inputMedia;
    if (file2) {
      const { fileHandle, media, image } = await (0, uploads_1._fileToMedia)(client2, {
        file: file2,
        forceDocument
      });
      inputMedia = media;
    }
    if (message2 instanceof tl_1.Api.Message) {
      id = (0, Utils_1.getMessageId)(message2);
      text = message2.message;
      entities = message2.entities;
      if (buttons2 == void 0) {
        markup = message2.replyMarkup;
      } else {
        markup = client2.buildReplyMarkup(buttons2);
      }
      if (message2.media) {
        inputMedia = (0, Utils_1.getInputMedia)(message2.media, { forceDocument });
      }
    } else {
      if (typeof message2 !== "number") {
        throw Error("editMessageParams.message must be either a number or a Api.Message type");
      }
      id = message2;
      if (formattingEntities == void 0) {
        [text, entities] = await (0, messageParse_1._parseMessageText)(client2, text || "", parseMode);
      } else {
        entities = formattingEntities;
      }
      markup = client2.buildReplyMarkup(buttons2);
    }
    const request = new tl_1.Api.messages.EditMessage({
      peer: entity,
      id,
      message: text,
      noWebpage: !linkPreview,
      entities,
      media: inputMedia,
      replyMarkup: markup,
      scheduleDate: schedule
    });
    const result = await client2.invoke(request);
    return client2._getResponseMessage(request, result, entity);
  }
  async function deleteMessages(client2, entity, messageIds, { revoke = false }) {
    let ty = Helpers_1._EntityType.USER;
    if (entity) {
      entity = await client2.getInputEntity(entity);
      ty = (0, Helpers_1._entityType)(entity);
    }
    const ids = [];
    for (const messageId of messageIds) {
      if (messageId instanceof tl_1.Api.Message || messageId instanceof tl_1.Api.MessageService || messageId instanceof tl_1.Api.MessageEmpty) {
        ids.push(messageId.id);
      } else if (typeof messageId === "number") {
        ids.push(messageId);
      } else {
        throw new Error(`Cannot convert ${messageId} to an integer`);
      }
    }
    const results = [];
    if (ty == Helpers_1._EntityType.CHANNEL) {
      for (const chunk of __1.utils.chunks(ids)) {
        results.push(client2.invoke(new tl_1.Api.channels.DeleteMessages({
          channel: entity,
          id: chunk
        })));
      }
    } else {
      for (const chunk of __1.utils.chunks(ids)) {
        results.push(client2.invoke(new tl_1.Api.messages.DeleteMessages({
          id: chunk,
          revoke
        })));
      }
    }
    return Promise.all(results);
  }
  async function pinMessage(client2, entity, message2, pinMessageParams) {
    return await _pin(client2, entity, message2, false, pinMessageParams === null || pinMessageParams === void 0 ? void 0 : pinMessageParams.notify, pinMessageParams === null || pinMessageParams === void 0 ? void 0 : pinMessageParams.pmOneSide);
  }
  async function unpinMessage(client2, entity, message2, unpinMessageParams) {
    return await _pin(client2, entity, message2, true, unpinMessageParams === null || unpinMessageParams === void 0 ? void 0 : unpinMessageParams.notify, unpinMessageParams === null || unpinMessageParams === void 0 ? void 0 : unpinMessageParams.pmOneSide);
  }
  async function _pin(client2, entity, message2, unpin, notify = false, pmOneSide = false) {
    message2 = __1.utils.getMessageId(message2) || 0;
    if (message2 === 0) {
      return await client2.invoke(new tl_1.Api.messages.UnpinAllMessages({
        peer: entity
      }));
    }
    entity = await client2.getInputEntity(entity);
    const request = new tl_1.Api.messages.UpdatePinnedMessage({
      silent: !notify,
      unpin,
      pmOneside: pmOneSide,
      peer: entity,
      id: message2
    });
    const result = await client2.invoke(request);
    if (unpin || !("updates" in result) || "updates" in result && !result.updates) {
      return;
    }
    return client2._getResponseMessage(request, result, entity);
  }
  async function markAsRead(client2, entity, message2, markAsReadParams) {
    let maxId = (markAsReadParams === null || markAsReadParams === void 0 ? void 0 : markAsReadParams.maxId) || 0;
    const maxIdIsUndefined = (markAsReadParams === null || markAsReadParams === void 0 ? void 0 : markAsReadParams.maxId) === void 0;
    if (maxIdIsUndefined) {
      if (message2) {
        if (Array.isArray(message2)) {
          maxId = Math.max(...message2.map((v) => __1.utils.getMessageId(v)));
        } else {
          maxId = __1.utils.getMessageId(message2);
        }
      }
    }
    entity = await client2.getInputEntity(entity);
    if (markAsReadParams && !markAsReadParams.clearMentions) {
      await client2.invoke(new tl_1.Api.messages.ReadMentions({ peer: entity }));
      if (maxIdIsUndefined && message2 === void 0) {
        return true;
      }
    }
    if ((0, Helpers_1._entityType)(entity) === Helpers_1._EntityType.CHANNEL) {
      return await client2.invoke(new tl_1.Api.channels.ReadHistory({ channel: entity, maxId }));
    } else {
      await client2.invoke(new tl_1.Api.messages.ReadHistory({ peer: entity, maxId }));
      return true;
    }
  }
  async function getCommentData(client2, entity, message2) {
    const result = await client2.invoke(new tl_1.Api.messages.GetDiscussionMessage({
      peer: entity,
      msgId: __1.utils.getMessageId(message2)
    }));
    const relevantMessage = result.messages.reduce((p, c) => p && p.id < c.id ? p : c);
    let chat;
    for (const c of result.chats) {
      if (relevantMessage.peerId instanceof tl_1.Api.PeerChannel && c.id.eq(relevantMessage.peerId.channelId)) {
        chat = c;
        break;
      }
    }
    return {
      entity: __1.utils.getInputPeer(chat),
      replyTo: relevantMessage.id
    };
  }
  return messages;
}
var updates = {};
var Raw = {};
var common = {};
var custom = {};
var hasRequiredCustom;
function requireCustom() {
  if (hasRequiredCustom) return custom;
  hasRequiredCustom = 1;
  (function(exports$1) {
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.ChatGetter = void 0;
    var chatGetter_1 = requireChatGetter();
    Object.defineProperty(exports$1, "ChatGetter", { enumerable: true, get: function() {
      return chatGetter_1.ChatGetter;
    } });
  })(custom);
  return custom;
}
var hasRequiredCommon;
function requireCommon() {
  if (hasRequiredCommon) return common;
  hasRequiredCommon = 1;
  var __importDefault = common && common.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(common, "__esModule", { value: true });
  common.EventCommonSender = common.EventCommon = common.EventBuilder = void 0;
  common._intoIdSet = _intoIdSet;
  const tl_1 = requireTl();
  const custom_1 = requireCustom();
  const Helpers_1 = requireHelpers();
  const __1 = requireTelegram();
  const senderGetter_1 = requireSenderGetter();
  const big_integer_1 = __importDefault(requireBigInteger());
  const Utils_1 = requireUtils();
  async function _intoIdSet(client2, chats2) {
    if (chats2 == void 0) {
      return void 0;
    }
    if (!(0, Helpers_1.isArrayLike)(chats2)) {
      chats2 = [chats2];
    }
    const result = /* @__PURE__ */ new Set();
    for (let chat of chats2) {
      if (typeof chat == "number" || typeof chat == "bigint" || typeof chat == "string" && (0, Utils_1.parseID)(chat) || big_integer_1.default.isInstance(chat)) {
        chat = (0, Helpers_1.returnBigInt)(chat);
        if (chat.lesser(0)) {
          result.add(chat.toString());
        } else {
          result.add(__1.utils.getPeerId(new tl_1.Api.PeerUser({
            userId: chat
          })));
          result.add(__1.utils.getPeerId(new tl_1.Api.PeerChat({
            chatId: chat
          })));
          result.add(__1.utils.getPeerId(new tl_1.Api.PeerChannel({
            channelId: chat
          })));
        }
      } else if (typeof chat == "object" && chat.SUBCLASS_OF_ID == 47470215) {
        result.add(__1.utils.getPeerId(chat));
      } else {
        chat = await client2.getInputEntity(chat);
        if (chat instanceof tl_1.Api.InputPeerSelf) {
          chat = await client2.getMe(true);
        }
        result.add(__1.utils.getPeerId(chat));
      }
    }
    return Array.from(result);
  }
  class EventBuilder {
    constructor(eventParams) {
      var _a;
      this.chats = (_a = eventParams.chats) === null || _a === void 0 ? void 0 : _a.map((x) => x.toString());
      this.blacklistChats = eventParams.blacklistChats || false;
      this.resolved = false;
      this.func = eventParams.func;
    }
    build(update, callback, selfId) {
      if (update)
        return update;
    }
    async resolve(client2) {
      if (this.resolved) {
        return;
      }
      await this._resolve(client2);
      this.resolved = true;
    }
    async _resolve(client2) {
      this.chats = await _intoIdSet(client2, this.chats);
    }
    filter(event) {
      if (!this.resolved) {
        return;
      }
      if (this.chats != void 0) {
        if (event.chatId == void 0) {
          return;
        }
        const inside = this.chats.includes(event.chatId.toString());
        if (inside == this.blacklistChats) {
          return;
        }
      }
      if (this.func && !this.func(event)) {
        return;
      }
      return event;
    }
  }
  common.EventBuilder = EventBuilder;
  class EventCommon extends custom_1.ChatGetter {
    constructor({ chatPeer = void 0, msgId = void 0, broadcast = void 0 }) {
      super();
      this._eventName = "Event";
      custom_1.ChatGetter.initChatClass(this, { chatPeer, broadcast });
      this._entities = /* @__PURE__ */ new Map();
      this._client = void 0;
      this._messageId = msgId;
    }
    _setClient(client2) {
      this._client = client2;
    }
    get client() {
      return this._client;
    }
  }
  common.EventCommon = EventCommon;
  class EventCommonSender extends senderGetter_1.SenderGetter {
    constructor({ chatPeer = void 0, msgId = void 0, broadcast = void 0 }) {
      super();
      this._eventName = "Event";
      custom_1.ChatGetter.initChatClass(this, { chatPeer, broadcast });
      senderGetter_1.SenderGetter.initChatClass(this, { chatPeer, broadcast });
      this._entities = /* @__PURE__ */ new Map();
      this._client = void 0;
      this._messageId = msgId;
    }
    _setClient(client2) {
      this._client = client2;
    }
    get client() {
      return this._client;
    }
  }
  common.EventCommonSender = EventCommonSender;
  return common;
}
var hasRequiredRaw;
function requireRaw() {
  if (hasRequiredRaw) return Raw;
  hasRequiredRaw = 1;
  Object.defineProperty(Raw, "__esModule", { value: true });
  Raw.Raw = void 0;
  const common_1 = requireCommon();
  let Raw$1 = class Raw extends common_1.EventBuilder {
    constructor(params) {
      super({ func: params.func });
      this.types = params.types;
    }
    async resolve(client2) {
      this.resolved = true;
    }
    build(update) {
      return update;
    }
    filter(event) {
      if (this.types) {
        let correct = false;
        for (const type of this.types) {
          if (event instanceof type) {
            correct = true;
            break;
          }
        }
        if (!correct) {
          return;
        }
      }
      return super.filter(event);
    }
  };
  Raw.Raw = Raw$1;
  return Raw;
}
var hasRequiredUpdates;
function requireUpdates() {
  if (hasRequiredUpdates) return updates;
  hasRequiredUpdates = 1;
  Object.defineProperty(updates, "__esModule", { value: true });
  updates.StopPropagation = void 0;
  updates.on = on;
  updates.addEventHandler = addEventHandler;
  updates.removeEventHandler = removeEventHandler;
  updates.listEventHandlers = listEventHandlers;
  updates.catchUp = catchUp;
  updates._handleUpdate = _handleUpdate;
  updates._processUpdate = _processUpdate;
  updates._dispatchUpdate = _dispatchUpdate;
  updates._updateLoop = _updateLoop;
  const tl_1 = requireTl();
  const network_1 = requireNetwork();
  const index_1 = requireTelegram();
  const Helpers_1 = requireHelpers();
  const Logger_1 = requireLogger();
  const PING_INTERVAL = 9e3;
  const PING_TIMEOUT = 1e4;
  const PING_FAIL_ATTEMPTS = 3;
  const PING_FAIL_INTERVAL = 100;
  const PING_DISCONNECT_DELAY = 6e4;
  const PING_INTERVAL_TO_WAKE_UP = 5e3;
  const PING_WAKE_UP_TIMEOUT = 3e3;
  const PING_WAKE_UP_WARNING_TIMEOUT = 1e3;
  class StopPropagation extends Error {
  }
  updates.StopPropagation = StopPropagation;
  function on(client2, event) {
    return (f) => {
      client2.addEventHandler(f, event);
      return f;
    };
  }
  function addEventHandler(client2, callback, event) {
    if (event == void 0) {
      const raw = requireRaw().Raw;
      event = new raw({});
    }
    event.client = client2;
    client2._eventBuilders.push([event, callback]);
  }
  function removeEventHandler(client2, callback, event) {
    client2._eventBuilders = client2._eventBuilders.filter(function(item) {
      return item[0] !== event && item[1] !== callback;
    });
  }
  function listEventHandlers(client2) {
    return client2._eventBuilders;
  }
  function catchUp() {
  }
  function _handleUpdate(client2, update) {
    if (typeof update === "number") {
      if ([-1, 0, 1].includes(update)) {
        _dispatchUpdate(client2, {
          update: new network_1.UpdateConnectionState(update)
        });
        return;
      }
    }
    client2._entityCache.add(update);
    client2.session.processEntities(update);
    if (update instanceof tl_1.Api.Updates || update instanceof tl_1.Api.UpdatesCombined) {
      const entities = /* @__PURE__ */ new Map();
      for (const x of [...update.users, ...update.chats]) {
        entities.set(index_1.utils.getPeerId(x), x);
      }
      for (const u of update.updates) {
        _processUpdate(client2, u, update.updates, entities);
      }
    } else if (update instanceof tl_1.Api.UpdateShort) {
      _processUpdate(client2, update.update);
    } else {
      _processUpdate(client2, update);
    }
  }
  function _processUpdate(client2, update, others, entities) {
    update._entities = entities || /* @__PURE__ */ new Map();
    const args = {
      update
    };
    _dispatchUpdate(client2, args);
  }
  async function _dispatchUpdate(client2, args) {
    for (const [builder, callback] of client2._eventBuilders) {
      if (!builder || !callback) {
        continue;
      }
      if (!builder.resolved) {
        await builder.resolve(client2);
      }
      let event = args.update;
      if (event) {
        if (!client2._selfInputPeer) {
          try {
            await client2.getMe(true);
          } catch (e) {
          }
        }
        if (!(event instanceof network_1.UpdateConnectionState)) ;
        event = builder.build(event, callback, client2._selfInputPeer ? (0, Helpers_1.returnBigInt)(client2._selfInputPeer.userId) : void 0);
        if (event) {
          event._client = client2;
          if ("_eventName" in event) {
            event._setClient(client2);
            event.originalUpdate = args.update;
            event._entities = args.update._entities;
          }
          const filter = await builder.filter(event);
          if (!filter) {
            continue;
          }
          try {
            await callback(event);
          } catch (e) {
            if (e instanceof StopPropagation) {
              break;
            }
            if (client2._errorHandler) {
              await client2._errorHandler(e);
            }
            if (client2._log.canSend(Logger_1.LogLevel.ERROR)) {
              console.error(e);
            }
          }
        }
      }
    }
  }
  async function _updateLoop(client2) {
    let lastPongAt;
    while (!client2._destroyed) {
      await (0, Helpers_1.sleep)(PING_INTERVAL, true);
      if (client2._destroyed)
        break;
      if (client2._sender.isReconnecting || client2._isSwitchingDc) {
        lastPongAt = void 0;
        continue;
      }
      try {
        const ping = () => {
          return client2._sender.send(new tl_1.Api.PingDelayDisconnect({
            pingId: (0, Helpers_1.returnBigInt)((0, Helpers_1.getRandomInt)(Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER)),
            disconnectDelay: PING_DISCONNECT_DELAY
          }));
        };
        const pingAt = Date.now();
        const lastInterval = lastPongAt ? pingAt - lastPongAt : void 0;
        if (!lastInterval || lastInterval < PING_INTERVAL_TO_WAKE_UP) {
          await attempts(() => timeout(ping, PING_TIMEOUT), PING_FAIL_ATTEMPTS, PING_FAIL_INTERVAL);
        } else {
          let wakeUpWarningTimeout = setTimeout(() => {
            _handleUpdate(client2, network_1.UpdateConnectionState.disconnected);
            wakeUpWarningTimeout = void 0;
          }, PING_WAKE_UP_WARNING_TIMEOUT);
          await timeout(ping, PING_WAKE_UP_TIMEOUT);
          if (wakeUpWarningTimeout) {
            clearTimeout(wakeUpWarningTimeout);
            wakeUpWarningTimeout = void 0;
          }
          _handleUpdate(client2, network_1.UpdateConnectionState.connected);
        }
        lastPongAt = Date.now();
      } catch (err) {
        if (client2._errorHandler) {
          await client2._errorHandler(err);
        }
        if (client2._log.canSend(Logger_1.LogLevel.ERROR)) {
          console.error(err);
        }
        lastPongAt = void 0;
        if (client2._sender.isReconnecting || client2._isSwitchingDc) {
          continue;
        }
        client2._sender.reconnect();
      }
      if (Date.now() - (client2._lastRequest || 0) > 30 * 60 * 1e3) {
        try {
          await client2.invoke(new tl_1.Api.updates.GetState());
        } catch (e) {
        }
        lastPongAt = void 0;
      }
    }
    await client2.disconnect();
  }
  async function attempts(cb, times, pause) {
    for (let i = 0; i < times; i++) {
      try {
        return await cb();
      } catch (err) {
        if (i === times - 1) {
          throw err;
        }
        await (0, Helpers_1.sleep)(pause);
      }
    }
    return void 0;
  }
  function timeout(cb, ms) {
    let isResolved = false;
    return Promise.race([
      cb(),
      (0, Helpers_1.sleep)(ms).then(() => isResolved ? void 0 : Promise.reject(new Error("TIMEOUT")))
    ]).finally(() => {
      isResolved = true;
    });
  }
  return updates;
}
var chats = {};
var hasRequiredChats;
function requireChats() {
  if (hasRequiredChats) return chats;
  hasRequiredChats = 1;
  var __importDefault = chats && chats.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(chats, "__esModule", { value: true });
  chats._ParticipantsIter = void 0;
  chats.iterParticipants = iterParticipants;
  chats.getParticipants = getParticipants;
  chats.kickParticipant = kickParticipant;
  const Helpers_1 = requireHelpers();
  const requestIter_1 = requireRequestIter();
  const __1 = requireTelegram();
  const tl_1 = requireTl();
  const big_integer_1 = __importDefault(requireBigInteger());
  const inspect_1 = requireInspect();
  const Utils_1 = requireUtils();
  const _MAX_PARTICIPANTS_CHUNK_SIZE = 200;
  const _MAX_ADMIN_LOG_CHUNK_SIZE = 100;
  class _ChatAction {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    constructor(client2, chat, action, params = {
      delay: 4,
      autoCancel: true
    }) {
      this._client = client2;
      this._chat = chat;
      this._action = action;
      this._delay = params.delay;
      this.autoCancel = params.autoCancel;
      this._request = void 0;
      this._task = null;
      this._running = false;
    }
    async start() {
      this._request = new tl_1.Api.messages.SetTyping({
        peer: this._chat,
        action: this._action
      });
      this._running = true;
      this._update();
    }
    async stop() {
      this._running = false;
      if (this.autoCancel) {
        await this._client.invoke(new tl_1.Api.messages.SetTyping({
          peer: this._chat,
          action: new tl_1.Api.SendMessageCancelAction()
        }));
      }
    }
    async _update() {
      while (this._running) {
        if (this._request != void 0) {
          await this._client.invoke(this._request);
        }
        await (0, Helpers_1.sleep)(this._delay * 1e3);
      }
    }
    progress(current, total) {
      if ("progress" in this._action) {
        this._action.progress = 100 * Math.round(current / total);
      }
    }
  }
  _ChatAction._str_mapping = {
    typing: new tl_1.Api.SendMessageTypingAction(),
    contact: new tl_1.Api.SendMessageChooseContactAction(),
    game: new tl_1.Api.SendMessageGamePlayAction(),
    location: new tl_1.Api.SendMessageGeoLocationAction(),
    "record-audio": new tl_1.Api.SendMessageRecordAudioAction(),
    "record-voice": new tl_1.Api.SendMessageRecordAudioAction(),
    //alias
    "record-round": new tl_1.Api.SendMessageRecordRoundAction(),
    "record-video": new tl_1.Api.SendMessageRecordVideoAction(),
    audio: new tl_1.Api.SendMessageUploadAudioAction({ progress: 1 }),
    voice: new tl_1.Api.SendMessageUploadAudioAction({ progress: 1 }),
    // alias
    song: new tl_1.Api.SendMessageUploadAudioAction({ progress: 1 }),
    // alias
    round: new tl_1.Api.SendMessageUploadRoundAction({ progress: 1 }),
    video: new tl_1.Api.SendMessageUploadVideoAction({ progress: 1 }),
    photo: new tl_1.Api.SendMessageUploadPhotoAction({ progress: 1 }),
    document: new tl_1.Api.SendMessageUploadDocumentAction({ progress: 1 }),
    file: new tl_1.Api.SendMessageUploadDocumentAction({ progress: 1 }),
    // alias
    cancel: new tl_1.Api.SendMessageCancelAction()
  };
  class _ParticipantsIter extends requestIter_1.RequestIter {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    async _init({ entity, filter, offset, search, showTotal }) {
      var _a, _b;
      if (!offset) {
        offset = 0;
      }
      if (filter && filter.constructor === Function) {
        if ([
          tl_1.Api.ChannelParticipantsBanned,
          tl_1.Api.ChannelParticipantsKicked,
          tl_1.Api.ChannelParticipantsSearch,
          tl_1.Api.ChannelParticipantsContacts
        ].includes(filter)) {
          filter = new filter({
            q: ""
          });
        } else {
          filter = new filter();
        }
      }
      entity = await this.client.getInputEntity(entity);
      const ty = __1.helpers._entityType(entity);
      if (search && (filter || ty != __1.helpers._EntityType.CHANNEL)) {
        search = search.toLowerCase();
        this.filterEntity = (entity2) => {
          return __1.utils.getDisplayName(entity2).toLowerCase().includes(search) || ("username" in entity2 ? entity2.username || "" : "").toLowerCase().includes(search);
        };
      } else {
        this.filterEntity = (entity2) => true;
      }
      this.requests = [];
      if (ty == __1.helpers._EntityType.CHANNEL) {
        if (showTotal) {
          const channel = await this.client.invoke(new tl_1.Api.channels.GetFullChannel({
            channel: entity
          }));
          if (!(channel.fullChat instanceof tl_1.Api.ChatFull)) {
            this.total = channel.fullChat.participantsCount;
          }
        }
        if (this.total && this.total <= 0) {
          return false;
        }
        this.requests.push(new tl_1.Api.channels.GetParticipants({
          channel: entity,
          filter: filter || new tl_1.Api.ChannelParticipantsSearch({
            q: search || ""
          }),
          offset,
          limit: _MAX_PARTICIPANTS_CHUNK_SIZE,
          hash: big_integer_1.default.zero
        }));
      } else if (ty == __1.helpers._EntityType.CHAT) {
        if (!("chatId" in entity)) {
          throw new Error("Found chat without id " + JSON.stringify(entity));
        }
        const full = await this.client.invoke(new tl_1.Api.messages.GetFullChat({
          chatId: entity.chatId
        }));
        if (full.fullChat instanceof tl_1.Api.ChatFull) {
          if (!(full.fullChat.participants instanceof tl_1.Api.ChatParticipantsForbidden)) {
            this.total = full.fullChat.participants.participants.length;
          } else {
            this.total = 0;
            return false;
          }
          const users2 = /* @__PURE__ */ new Map();
          for (const user of full.users) {
            users2.set(user.id.toString(), user);
          }
          for (const participant of full.fullChat.participants.participants) {
            const user = users2.get(participant.userId.toString());
            if (!this.filterEntity(user)) {
              continue;
            }
            user.participant = participant;
            (_a = this.buffer) === null || _a === void 0 ? void 0 : _a.push(user);
          }
          return true;
        }
      } else {
        this.total = 1;
        if (this.limit != 0) {
          const user = await this.client.getEntity(entity);
          if (this.filterEntity(user)) {
            user.participant = void 0;
            (_b = this.buffer) === null || _b === void 0 ? void 0 : _b.push(user);
          }
        }
        return true;
      }
    }
    async _loadNextChunk() {
      var _a, _b;
      if (!((_a = this.requests) === null || _a === void 0 ? void 0 : _a.length)) {
        return true;
      }
      this.requests[0].limit = Math.min(this.limit - this.requests[0].offset, _MAX_PARTICIPANTS_CHUNK_SIZE);
      const results = [];
      for (const request of this.requests) {
        results.push(await this.client.invoke(request));
      }
      for (let i = this.requests.length - 1; i >= 0; i--) {
        const participants = results[i];
        if (participants instanceof tl_1.Api.channels.ChannelParticipantsNotModified || !participants.users.length) {
          this.requests.splice(i, 1);
          continue;
        }
        this.requests[i].offset += participants.participants.length;
        const users2 = /* @__PURE__ */ new Map();
        for (const user of participants.users) {
          users2.set(user.id.toString(), user);
        }
        for (const participant of participants.participants) {
          if (!("userId" in participant)) {
            continue;
          }
          const user = users2.get(participant.userId.toString());
          if (this.filterEntity && !this.filterEntity(user)) {
            continue;
          }
          user.participant = participant;
          (_b = this.buffer) === null || _b === void 0 ? void 0 : _b.push(user);
        }
      }
      return void 0;
    }
    [Symbol.asyncIterator]() {
      return super[Symbol.asyncIterator]();
    }
  }
  chats._ParticipantsIter = _ParticipantsIter;
  class _AdminLogIter extends requestIter_1.RequestIter {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    async _init(entity, searchArgs, filterArgs) {
      let eventsFilter = void 0;
      if (filterArgs && Object.values(filterArgs).find((element) => element === true)) {
        eventsFilter = new tl_1.Api.ChannelAdminLogEventsFilter(Object.assign({}, filterArgs));
      }
      this.entity = await this.client.getInputEntity(entity);
      const adminList = [];
      if (searchArgs && searchArgs.admins) {
        for (const admin of searchArgs.admins) {
          adminList.push(await this.client.getInputEntity(admin));
        }
      }
      this.request = new tl_1.Api.channels.GetAdminLog({
        channel: this.entity,
        q: (searchArgs === null || searchArgs === void 0 ? void 0 : searchArgs.search) || "",
        minId: searchArgs === null || searchArgs === void 0 ? void 0 : searchArgs.minId,
        maxId: searchArgs === null || searchArgs === void 0 ? void 0 : searchArgs.maxId,
        limit: 0,
        eventsFilter,
        admins: adminList || void 0
      });
    }
    async _loadNextChunk() {
      if (!this.request) {
        return true;
      }
      this.request.limit = Math.min(this.left, _MAX_ADMIN_LOG_CHUNK_SIZE);
      const r = await this.client.invoke(this.request);
      const entities = /* @__PURE__ */ new Map();
      for (const entity of [...r.users, ...r.chats]) {
        entities.set(__1.utils.getPeerId(entity), entity);
      }
      const eventIds = [];
      for (const e of r.events) {
        eventIds.push(e.id);
      }
      this.request.maxId = (0, Helpers_1.getMinBigInt)([big_integer_1.default.zero, ...eventIds]);
      for (const ev of r.events) {
        if (ev.action instanceof tl_1.Api.ChannelAdminLogEventActionEditMessage) ;
      }
    }
  }
  function iterParticipants(client2, entity, { limit, offset, search, filter, showTotal = true }) {
    return new _ParticipantsIter(client2, limit !== null && limit !== void 0 ? limit : Number.MAX_SAFE_INTEGER, {}, {
      entity,
      filter,
      offset: offset !== null && offset !== void 0 ? offset : 0,
      search,
      showTotal
    });
  }
  async function getParticipants(client2, entity, params) {
    const it = client2.iterParticipants(entity, params);
    return await it.collect();
  }
  async function kickParticipant(client2, entity, participant) {
    const peer = await client2.getInputEntity(entity);
    const user = await client2.getInputEntity(participant);
    let resp;
    let request;
    const type = __1.helpers._entityType(peer);
    if (type === __1.helpers._EntityType.CHAT) {
      request = new tl_1.Api.messages.DeleteChatUser({
        chatId: (0, Helpers_1.returnBigInt)((0, Utils_1.getPeerId)(entity)),
        userId: (0, Helpers_1.returnBigInt)((0, Utils_1.getPeerId)(participant))
      });
      resp = await client2.invoke(request);
    } else if (type === __1.helpers._EntityType.CHANNEL) {
      if (user instanceof tl_1.Api.InputPeerSelf) {
        request = new tl_1.Api.channels.LeaveChannel({
          channel: peer
        });
        resp = await client2.invoke(request);
      } else {
        request = new tl_1.Api.channels.EditBanned({
          channel: peer,
          participant: user,
          bannedRights: new tl_1.Api.ChatBannedRights({
            untilDate: 0,
            viewMessages: true
          })
        });
        resp = await client2.invoke(request);
        await (0, Helpers_1.sleep)(500);
        await client2.invoke(new tl_1.Api.channels.EditBanned({
          channel: peer,
          participant: user,
          bannedRights: new tl_1.Api.ChatBannedRights({ untilDate: 0 })
        }));
      }
    } else {
      throw new Error("You must pass either a channel or a chat");
    }
    return client2._getResponseMessage(request, resp, entity);
  }
  return chats;
}
var dialogs = {};
var dialog = {};
var draft = {};
var hasRequiredDraft;
function requireDraft() {
  if (hasRequiredDraft) return draft;
  hasRequiredDraft = 1;
  Object.defineProperty(draft, "__esModule", { value: true });
  draft.Draft = void 0;
  const Utils_1 = requireUtils();
  const api_12 = requireApi();
  const Helpers_1 = requireHelpers();
  const inspect_1 = requireInspect();
  class Draft {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    constructor(client2, entity, draft2) {
      this._client = client2;
      this._peer = (0, Utils_1.getPeer)(entity);
      this._entity = entity;
      this._inputEntity = entity ? (0, Utils_1.getInputPeer)(entity) : void 0;
      if (!draft2 || !(draft2 instanceof api_12.Api.DraftMessage)) {
        draft2 = new api_12.Api.DraftMessage({
          message: "",
          date: -1
        });
      }
      if (!(draft2 instanceof api_12.Api.DraftMessageEmpty)) {
        this.linkPreview = !draft2.noWebpage;
        this._text = client2.parseMode ? client2.parseMode.unparse(draft2.message, draft2.entities || []) : draft2.message;
        this._rawText = draft2.message;
        this.date = draft2.date;
        const replyTo = draft2.replyTo;
        if (replyTo != void 0) {
          if ("replyToMsgId" in replyTo) {
            this.replyToMsgId = replyTo.replyToMsgId;
          }
        }
      }
    }
    get entity() {
      return this._entity;
    }
    get inputEntity() {
      if (!this._inputEntity) {
        this._inputEntity = this._client._entityCache.get(this._peer);
      }
      return this._inputEntity;
    }
  }
  draft.Draft = Draft;
  return draft;
}
var hasRequiredDialog;
function requireDialog() {
  if (hasRequiredDialog) return dialog;
  hasRequiredDialog = 1;
  Object.defineProperty(dialog, "__esModule", { value: true });
  dialog.Dialog = void 0;
  const api_12 = requireApi();
  const Utils_1 = requireUtils();
  const draft_1 = requireDraft();
  const Helpers_1 = requireHelpers();
  const inspect_1 = requireInspect();
  class Dialog {
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    constructor(client2, dialog2, entities, message2) {
      this._client = client2;
      this.dialog = dialog2;
      this.pinned = !!dialog2.pinned;
      this.folderId = dialog2.folderId;
      this.archived = dialog2.folderId != void 0;
      this.message = message2;
      this.date = this.message.date;
      this.entity = entities.get((0, Utils_1.getPeerId)(dialog2.peer));
      this.inputEntity = (0, Utils_1.getInputPeer)(this.entity);
      if (this.entity) {
        this.id = (0, Helpers_1.returnBigInt)((0, Utils_1.getPeerId)(this.entity));
        this.name = this.title = (0, Utils_1.getDisplayName)(this.entity);
      }
      this.unreadCount = dialog2.unreadCount;
      this.unreadMentionsCount = dialog2.unreadMentionsCount;
      if (!this.entity) {
        throw new Error("Entity not found for dialog");
      }
      this.draft = new draft_1.Draft(client2, this.entity, this.dialog.draft);
      this.isUser = this.entity instanceof api_12.Api.User;
      this.isGroup = !!(this.entity instanceof api_12.Api.Chat || this.entity instanceof api_12.Api.ChatForbidden || this.entity instanceof api_12.Api.Channel && this.entity.megagroup);
      this.isChannel = this.entity instanceof api_12.Api.Channel;
    }
  }
  dialog.Dialog = Dialog;
  return dialog;
}
var hasRequiredDialogs;
function requireDialogs() {
  if (hasRequiredDialogs) return dialogs;
  hasRequiredDialogs = 1;
  var __importDefault = dialogs && dialogs.__importDefault || function(mod) {
    return mod && mod.__esModule ? mod : { "default": mod };
  };
  Object.defineProperty(dialogs, "__esModule", { value: true });
  dialogs._DialogsIter = void 0;
  dialogs.iterDialogs = iterDialogs;
  dialogs.getDialogs = getDialogs;
  const tl_1 = requireTl();
  const requestIter_1 = requireRequestIter();
  const index_1 = requireTelegram();
  const dialog_1 = requireDialog();
  const big_integer_1 = __importDefault(requireBigInteger());
  const Logger_1 = requireLogger();
  const _MAX_CHUNK_SIZE = 100;
  function _dialogMessageKey(peer, messageId) {
    return "" + [
      peer instanceof tl_1.Api.PeerChannel ? peer.channelId : void 0,
      messageId
    ];
  }
  class _DialogsIter extends requestIter_1.RequestIter {
    async _init({ offsetDate, offsetId, offsetPeer, ignorePinned, ignoreMigrated, folder }) {
      this.request = new tl_1.Api.messages.GetDialogs({
        offsetDate,
        offsetId,
        offsetPeer,
        limit: 1,
        hash: big_integer_1.default.zero,
        excludePinned: ignorePinned,
        folderId: folder
      });
      if (this.limit <= 0) {
        const dialogs2 = await this.client.invoke(this.request);
        if ("count" in dialogs2) {
          this.total = dialogs2.count;
        } else {
          this.total = dialogs2.dialogs.length;
        }
        return true;
      }
      this.seen = /* @__PURE__ */ new Set();
      this.offsetDate = offsetDate;
      this.ignoreMigrated = ignoreMigrated;
    }
    [Symbol.asyncIterator]() {
      return super[Symbol.asyncIterator]();
    }
    async _loadNextChunk() {
      var _a;
      if (!this.request || !this.seen || !this.buffer) {
        return;
      }
      this.request.limit = Math.min(this.left, _MAX_CHUNK_SIZE);
      const r = await this.client.invoke(this.request);
      if (r instanceof tl_1.Api.messages.DialogsNotModified) {
        return;
      }
      if ("count" in r) {
        this.total = r.count;
      } else {
        this.total = r.dialogs.length;
      }
      const entities = /* @__PURE__ */ new Map();
      const messages2 = /* @__PURE__ */ new Map();
      for (const entity of [...r.users, ...r.chats]) {
        if (entity instanceof tl_1.Api.UserEmpty || entity instanceof tl_1.Api.ChatEmpty) {
          continue;
        }
        entities.set(index_1.utils.getPeerId(entity), entity);
      }
      for (const m of r.messages) {
        let message2 = m;
        try {
          if (message2 && "_finishInit" in message2) {
            message2._finishInit(this.client, entities, void 0);
          }
        } catch (e) {
          console.log("msg", message2);
          this.client._log.error("Got error while trying to finish init message with id " + m.id);
          if (this.client._log.canSend(Logger_1.LogLevel.ERROR)) {
            console.error(e);
          }
          if (this.client._errorHandler) {
            await this.client._errorHandler(e);
          }
        }
        messages2.set(_dialogMessageKey(message2.peerId, message2.id), message2);
      }
      for (const d of r.dialogs) {
        if (d instanceof tl_1.Api.DialogFolder) {
          continue;
        }
        const message2 = messages2.get(_dialogMessageKey(d.peer, d.topMessage));
        if (this.offsetDate != void 0) {
          const date = message2 === null || message2 === void 0 ? void 0 : message2.date;
          if (date == void 0 || date > this.offsetDate) {
            continue;
          }
        }
        const peerId = index_1.utils.getPeerId(d.peer);
        if (!this.seen.has(peerId)) {
          this.seen.add(peerId);
          if (!entities.has(peerId)) {
            continue;
          }
          const cd = new dialog_1.Dialog(this.client, d, entities, message2);
          if (!this.ignoreMigrated || cd.entity != void 0 && "migratedTo" in cd.entity) {
            this.buffer.push(cd);
          }
        }
      }
      if (r.dialogs.length < this.request.limit || !(r instanceof tl_1.Api.messages.DialogsSlice)) {
        return true;
      }
      let lastMessage;
      for (let dialog2 of r.dialogs.reverse()) {
        lastMessage = messages2.get(_dialogMessageKey(dialog2.peer, dialog2.topMessage));
        if (lastMessage) {
          break;
        }
      }
      this.request.excludePinned = true;
      this.request.offsetId = lastMessage ? lastMessage.id : 0;
      this.request.offsetDate = lastMessage ? lastMessage.date : 0;
      this.request.offsetPeer = (_a = this.buffer[this.buffer.length - 1]) === null || _a === void 0 ? void 0 : _a.inputEntity;
    }
  }
  dialogs._DialogsIter = _DialogsIter;
  function iterDialogs(client2, { limit = void 0, offsetDate = void 0, offsetId = 0, offsetPeer = new tl_1.Api.InputPeerEmpty(), ignorePinned = false, ignoreMigrated = false, folder = void 0, archived = void 0 }) {
    if (archived != void 0) {
      folder = archived ? 1 : 0;
    }
    return new _DialogsIter(client2, limit, {}, {
      offsetDate,
      offsetId,
      offsetPeer,
      ignorePinned,
      ignoreMigrated,
      folder
    });
  }
  async function getDialogs(client2, params) {
    return await client2.iterDialogs(params).collect();
  }
  return dialogs;
}
var _2fa = {};
var hasRequired_2fa;
function require_2fa() {
  if (hasRequired_2fa) return _2fa;
  hasRequired_2fa = 1;
  Object.defineProperty(_2fa, "__esModule", { value: true });
  _2fa.updateTwoFaSettings = updateTwoFaSettings;
  const Helpers_1 = requireHelpers();
  const Password_1 = requirePassword();
  const tl_1 = requireTl();
  const index_1 = requireTelegram();
  async function updateTwoFaSettings(client2, { isCheckPassword, currentPassword, newPassword, hint = "", email, emailCodeCallback, onEmailCodeError }) {
    if (!newPassword && !currentPassword) {
      throw new Error("Neither `currentPassword` nor `newPassword` is present");
    }
    if (email && !(emailCodeCallback && onEmailCodeError)) {
      throw new Error("`email` present without `emailCodeCallback` and `onEmailCodeError`");
    }
    const pwd = await client2.invoke(new tl_1.Api.account.GetPassword());
    if (!(pwd.newAlgo instanceof tl_1.Api.PasswordKdfAlgoUnknown)) {
      pwd.newAlgo.salt1 = Buffer.concat([
        pwd.newAlgo.salt1,
        (0, Helpers_1.generateRandomBytes)(32)
      ]);
    }
    if (!pwd.hasPassword && currentPassword) {
      currentPassword = void 0;
    }
    const password = currentPassword ? await (0, Password_1.computeCheck)(pwd, currentPassword) : new tl_1.Api.InputCheckPasswordEmpty();
    if (isCheckPassword) {
      await client2.invoke(new tl_1.Api.auth.CheckPassword({ password }));
      return;
    }
    if (pwd.newAlgo instanceof tl_1.Api.PasswordKdfAlgoUnknown) {
      throw new Error("Unknown password encryption method");
    }
    try {
      await client2.invoke(new tl_1.Api.account.UpdatePasswordSettings({
        password,
        newSettings: new tl_1.Api.account.PasswordInputSettings({
          newAlgo: pwd.newAlgo,
          newPasswordHash: newPassword ? await (0, Password_1.computeDigest)(pwd.newAlgo, newPassword) : Buffer.alloc(0),
          hint,
          email,
          // not explained what it does and it seems to always be set to empty in tdesktop
          newSecureSettings: void 0
        })
      }));
    } catch (e) {
      if (e instanceof index_1.errors.EmailUnconfirmedError) {
        while (true) {
          try {
            const code = await emailCodeCallback(e.codeLength);
            if (!code) {
              throw new Error("Code is empty");
            }
            await client2.invoke(new tl_1.Api.account.ConfirmPasswordEmail({ code }));
            break;
          } catch (err) {
            onEmailCodeError(err);
          }
        }
      } else {
        throw e;
      }
    }
  }
  return _2fa;
}
var events = {};
var NewMessage = {};
var hasRequiredNewMessage;
function requireNewMessage() {
  if (hasRequiredNewMessage) return NewMessage;
  hasRequiredNewMessage = 1;
  Object.defineProperty(NewMessage, "__esModule", { value: true });
  NewMessage.NewMessageEvent = NewMessage.NewMessage = void 0;
  const common_1 = requireCommon();
  const tl_1 = requireTl();
  const Logger_1 = requireLogger();
  let NewMessage$1 = class NewMessage extends common_1.EventBuilder {
    constructor(newMessageParams = {}) {
      let { chats: chats2, func, incoming, outgoing, fromUsers, forwards, pattern, blacklistChats = false } = newMessageParams;
      if (incoming && outgoing) {
        incoming = outgoing = void 0;
      } else if (incoming != void 0 && outgoing == void 0) {
        outgoing = !incoming;
      } else if (outgoing != void 0 && incoming == void 0) {
        incoming = !outgoing;
      } else if (outgoing == false && incoming == false) {
        throw new Error("Don't create an event handler if you don't want neither incoming nor outgoing!");
      }
      super({ chats: chats2, blacklistChats, func });
      this.incoming = incoming;
      this.outgoing = outgoing;
      this.fromUsers = fromUsers;
      this.forwards = forwards;
      this.pattern = pattern;
      this._noCheck = [
        incoming,
        outgoing,
        chats2,
        pattern,
        fromUsers,
        forwards,
        func
      ].every((v) => v == void 0);
    }
    async _resolve(client2) {
      await super._resolve(client2);
      this.fromUsers = await (0, common_1._intoIdSet)(client2, this.fromUsers);
    }
    build(update, callback, selfId) {
      if (update instanceof tl_1.Api.UpdateNewMessage || update instanceof tl_1.Api.UpdateNewChannelMessage) {
        if (!(update.message instanceof tl_1.Api.Message)) {
          return void 0;
        }
        const event = new NewMessageEvent(update.message, update);
        this.addAttributes(event);
        return event;
      } else if (update instanceof tl_1.Api.UpdateShortMessage) {
        return new NewMessageEvent(new tl_1.Api.Message({
          out: update.out,
          mentioned: update.mentioned,
          mediaUnread: update.mediaUnread,
          silent: update.silent,
          id: update.id,
          peerId: new tl_1.Api.PeerUser({ userId: update.userId }),
          fromId: new tl_1.Api.PeerUser({
            userId: update.out ? selfId : update.userId
          }),
          message: update.message,
          date: update.date,
          fwdFrom: update.fwdFrom,
          viaBotId: update.viaBotId,
          replyTo: update.replyTo,
          entities: update.entities,
          ttlPeriod: update.ttlPeriod
        }), update);
      } else if (update instanceof tl_1.Api.UpdateShortChatMessage) {
        return new NewMessageEvent(new tl_1.Api.Message({
          out: update.out,
          mentioned: update.mentioned,
          mediaUnread: update.mediaUnread,
          silent: update.silent,
          id: update.id,
          peerId: new tl_1.Api.PeerChat({ chatId: update.chatId }),
          fromId: new tl_1.Api.PeerUser({
            userId: update.out ? selfId : update.fromId
          }),
          message: update.message,
          date: update.date,
          fwdFrom: update.fwdFrom,
          viaBotId: update.viaBotId,
          replyTo: update.replyTo,
          entities: update.entities,
          ttlPeriod: update.ttlPeriod
        }), update);
      }
    }
    filter(event) {
      var _a;
      if (this._noCheck) {
        return event;
      }
      if (this.incoming && event.message.out) {
        return;
      }
      if (this.outgoing && !event.message.out) {
        return;
      }
      if (this.forwards != void 0) {
        if (this.forwards != !!event.message.fwdFrom) {
          return;
        }
      }
      if (this.fromUsers != void 0) {
        if (!event.message.senderId || !this.fromUsers.includes(event.message.senderId.toString())) {
          return;
        }
      }
      if (this.pattern) {
        const match = (_a = event.message.message) === null || _a === void 0 ? void 0 : _a.match(this.pattern);
        if (!match) {
          return;
        }
        event.message.patternMatch = match;
      }
      return super.filter(event);
    }
    addAttributes(update) {
    }
  };
  NewMessage.NewMessage = NewMessage$1;
  class NewMessageEvent extends common_1.EventCommon {
    constructor(message2, originalUpdate) {
      super({
        msgId: message2.id,
        chatPeer: message2.peerId,
        broadcast: message2.post
      });
      this.originalUpdate = originalUpdate;
      this.message = message2;
    }
    _setClient(client2) {
      super._setClient(client2);
      const m = this.message;
      try {
        m._finishInit(client2, this.originalUpdate._entities || /* @__PURE__ */ new Map(), void 0);
      } catch (e) {
        client2._log.error("Got error while trying to finish init message with id " + m.id);
        if (client2._errorHandler) {
          client2._errorHandler(e);
        }
        if (client2._log.canSend(Logger_1.LogLevel.ERROR)) {
          console.error(e);
        }
      }
    }
  }
  NewMessage.NewMessageEvent = NewMessageEvent;
  return NewMessage;
}
var hasRequiredEvents;
function requireEvents() {
  if (hasRequiredEvents) return events;
  hasRequiredEvents = 1;
  (function(exports$1) {
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.NewMessageEvent = exports$1.NewMessage = exports$1.Raw = void 0;
    var Raw_1 = requireRaw();
    Object.defineProperty(exports$1, "Raw", { enumerable: true, get: function() {
      return Raw_1.Raw;
    } });
    var NewMessage_1 = requireNewMessage();
    Object.defineProperty(exports$1, "NewMessage", { enumerable: true, get: function() {
      return NewMessage_1.NewMessage;
    } });
    Object.defineProperty(exports$1, "NewMessageEvent", { enumerable: true, get: function() {
      return NewMessage_1.NewMessageEvent;
    } });
  })(events);
  return events;
}
var hasRequiredTelegramClient;
function requireTelegramClient() {
  if (hasRequiredTelegramClient) return TelegramClient;
  hasRequiredTelegramClient = 1;
  var __createBinding = TelegramClient && TelegramClient.__createBinding || (Object.create ? (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() {
        return m[k];
      } };
    }
    Object.defineProperty(o, k2, desc);
  }) : (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    o[k2] = m[k];
  }));
  var __setModuleDefault = TelegramClient && TelegramClient.__setModuleDefault || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
  }) : function(o, v) {
    o["default"] = v;
  });
  var __importStar = TelegramClient && TelegramClient.__importStar || function(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    }
    __setModuleDefault(result, mod);
    return result;
  };
  Object.defineProperty(TelegramClient, "__esModule", { value: true });
  TelegramClient.TelegramClient = void 0;
  const telegramBaseClient_1 = requireTelegramBaseClient();
  const authMethods = __importStar(requireAuth());
  const botMethods = __importStar(requireBots());
  const buttonsMethods = __importStar(requireButtons());
  const downloadMethods = __importStar(requireDownloads());
  const parseMethods = __importStar(requireMessageParse());
  const messageMethods = __importStar(requireMessages());
  const updateMethods = __importStar(requireUpdates());
  const uploadMethods = __importStar(requireUploads());
  const userMethods = __importStar(requireUsers());
  const chatMethods = __importStar(requireChats());
  const dialogMethods = __importStar(requireDialogs());
  const twoFA = __importStar(require_2fa());
  const tl_1 = requireTl();
  const Utils_1 = requireUtils();
  const network_1 = requireNetwork();
  const AllTLObjects_1 = requireAllTLObjects();
  const Helpers_1 = requireHelpers();
  const updates_1 = requireUpdates();
  const Logger_1 = requireLogger();
  const inspect_1 = requireInspect();
  const platform_1 = requirePlatform();
  let TelegramClient$1 = class TelegramClient extends telegramBaseClient_1.TelegramBaseClient {
    /**
     * @param session - a session to be used to save the connection and auth key to. This can be a custom session that inherits MemorySession.
     * @param apiId - The API ID you obtained from https://my.telegram.org.
     * @param apiHash - The API hash you obtained from https://my.telegram.org.
     * @param clientParams - see {@link TelegramClientParams}
     */
    constructor(session, apiId, apiHash, clientParams) {
      super(session, apiId, apiHash, clientParams);
    }
    // region auth
    /**
     * Used to handle all aspects of connecting to telegram.<br/>
     * This method will connect to the telegram servers and check if the user is already logged in.<br/>
     * in the case of a new connection this will sign in if the phone already exists or sign up otherwise<br/>
     * By using this method you are **agreeing to Telegram's Terms of Service** https://core.telegram.org/api/terms.<br/>
     * this method also calls {@link getMe} to tell telegram that we want to receive updates.<br/>
     * @param authParams - see UserAuthParams and BotAuthParams
     * @return nothing
     * @example
     * ```ts
     * // this example assumes you've installed and imported the input package. npm i input.
     * // This package uses CLI to receive input from the user. you can use your own callback function.
     * import { TelegramClient } from "telegram";
     * import { StringSession } from "telegram/sessions";
     *
     * const client = new TelegramClient(new StringSession(''), apiId, apiHash, {});
     * // logging in as a bot account
     * await client.start(botToken="123456:abcdfgh123456789);
     * // logging in as a user account
     * await client.start({
     *   phoneNumber: async () => await input.text("number ?"),
     *   password: async () => await input.text("password?"),
     *   phoneCode: async () => await input.text("Code ?"),
     *   onError: (err) => console.log(err),
     * });
     * >Number ? +1234567897
     * >Code ? 12345
     * >password ? 111111
     * Logged in as user...
     *
     * You can now use the client instance to call other api requests.
     */
    start(authParams) {
      return authMethods.start(this, authParams);
    }
    /**
     * Checks whether the current client is authorized or not. (logged in as a user)
     * @example
     * ```ts
     * await client.connect();
     * if (await client.checkAuthorization()){
     *     console.log("I am logged in!");
     * }else{
     *     console.log("I am connected to telegram servers but not logged in with any account/bot");
     * }
     * ```
     * @return boolean (true of authorized else false)
     */
    checkAuthorization() {
      return authMethods.checkAuthorization(this);
    }
    /**
     * Logs in as a user. Should only be used when not already logged in.<br/>
     * This method will send a code when needed.<br/>
     * This will also sign up if needed.
     * @example
     * ```ts
     * await client.connect();
     * // we should only use this when we are not already authorized.
     * // This function is very similar to `client.start`
     * // The minor difference that start checks if already authorized and supports bots as well.
     * if (!await client.checkAuthorization()){
     *     const phoneNumber = "+123456789";
     *     await client.signIn({
     *         apiId:132456,
     *         apiHash:"132456",
     *     },{
     *     phoneNumber: async () => await input.text("number ?"),
     *     password: async () => await input.text("password?"),
     *     phoneCode: async () => await input.text("Code ?"),
     *     onError: (err) => console.log(err),
     *     })
     *  }
     * ```
     * @param apiCredentials - credentials to be used.
     * @param authParams - user auth params.
     */
    signInUser(apiCredentials, authParams) {
      return authMethods.signInUser(this, apiCredentials, authParams);
    }
    /**
     * logs the user using a QR code to be scanned.<br/>
     * this function generates the QR code that needs to be scanned by mobile.
     * @example
     * '''ts
     * await client.connect();
     * const user = await client.signInUserWithQrCode({ apiId, apiHash },
     * {
     *       onError: async function(p1: Error) {
     *           console.log("error", p1);
     *           // true = stop the authentication processes
     *           return true;
     *       },
     *       qrCode: async (code) => {
     *           console.log("Convert the next string to a QR code and scan it");
     *           console.log(
     *               `tg://login?token=${code.token.toString("base64url")}`
     *           );
     *       },
     *       password: async (hint) => {
     *           // password if needed
     *           return "1111";
     *       }
     *   }
     * );
     * console.log("user is", user);
     *
     * '''
     * @param apiCredentials - credentials to be used.
     * @param authParams - user auth params.
     */
    signInUserWithQrCode(apiCredentials, authParams) {
      return authMethods.signInUserWithQrCode(this, apiCredentials, authParams);
    }
    /**
     * Sends a telegram authentication code to the phone number.
     * @example
     * ```ts
     * await client.connect();
     * const {phoneCodeHash,isCodeViaApp} = await client.sendCode({
     *     apiId:1234,
     *     apiHash:"123456789abcfghj",
     * },"+123456798"});
     * ```
     * @param apiCredentials - credentials to be used.
     * @param phoneNumber - the phone number to send the code to
     * @param forceSMS - whether to send it as an SMS or a normal in app message
     * @return the phone code hash and whether it was sent via app
     */
    sendCode(apiCredentials, phoneNumber, forceSMS = false) {
      return authMethods.sendCode(this, apiCredentials, phoneNumber, forceSMS);
    }
    /**
     * Uses the 2FA password to sign in the account.<br/>
     * This function should be used after the user has signed in with the code they received.
     * @param apiCredentials - credentials to be used.
     * @param authParams - user auth params.
     * @returns the logged in user.
     */
    signInWithPassword(apiCredentials, authParams) {
      return authMethods.signInWithPassword(this, apiCredentials, authParams);
    }
    /**
     * Used to sign in as a bot.
     * @example
     * ```ts
     * await client.connect();
     * const bot = await client.signInBot({
     *     apiId:1234,
     *     apiHash:"12345",
     * },{
     *     botToken:"123456:abcdfghae4fg654",
     * });
     * // we are now logged in as a bot
     * console.log("Logged in",bot);
     * ```
     * @param apiCredentials - credentials to be used.
     * @param authParams - user auth params.
     * @return instance User of the logged in bot.
     */
    signInBot(apiCredentials, authParams) {
      return authMethods.signInBot(this, apiCredentials, authParams);
    }
    /**
    	     * Changes the 2FA settings of the logged in user.
    	     Note that this method may be *incredibly* slow depending on the
    	     prime numbers that must be used during the process to make sure
    	     that everything is safe.
    
    	     Has no effect if both current and new password are omitted.
    
    	     * @param client: The telegram client instance
    	     * @param isCheckPassword: Must be ``true`` if you want to check the current password
    	     * @param currentPassword: The current password, to authorize changing to ``new_password``.
    	     Must be set if changing existing 2FA settings.
    	     Must **not** be set if 2FA is currently disabled.
    	     Passing this by itself will remove 2FA (if correct).
    	     * @param newPassword: The password to set as 2FA.
    	     If 2FA was already enabled, ``currentPassword`` **must** be set.
    	     Leaving this blank or `undefined` will remove the password.
    	     * @param hint: Hint to be displayed by Telegram when it asks for 2FA.
    	     Must be set when changing or creating a new password.
    	     Has no effect if ``newPassword`` is not set.
    	     * @param email: Recovery and verification email. If present, you must also
    	     set `emailCodeCallback`, else it raises an Error.
    	     * @param emailCodeCallback: If an email is provided, a callback that returns the code sent
    	     to it must also be set. This callback may be asynchronous.
    	     It should return a string with the code. The length of the
    	     code will be passed to the callback as an input parameter.
    	     * @param onEmailCodeError: Called when an error happens while sending an email.
    
    	     If the callback returns an invalid code, it will raise an rpc error with the message
    	     ``CODE_INVALID``
    
    	     * @returns Promise<void>
    	     * @throws this method can throw:
    	     "PASSWORD_HASH_INVALID" if you entered a wrong password (or set it to undefined).
    	     "EMAIL_INVALID" if the entered email is wrong
    	     "EMAIL_HASH_EXPIRED" if the user took too long to verify their email
    	     */
    async updateTwoFaSettings({ isCheckPassword, currentPassword, newPassword, hint = "", email, emailCodeCallback, onEmailCodeError }) {
      return twoFA.updateTwoFaSettings(this, {
        isCheckPassword,
        currentPassword,
        newPassword,
        hint,
        email,
        emailCodeCallback,
        onEmailCodeError
      });
    }
    //endregion auth
    //region bot
    /**
     * Makes an inline query to the specified  bot and gets the result list.<br/>
     * This is equivalent to writing `@pic something` in clients
     * @param bot - the bot entity to which the inline query should be made
     * @param query - the query string that should be made for that bot (up to 512 characters). can be empty
     * @param entity - The entity where the inline query is being made from.<br/>
     * Certain bots use this to display different results depending on where it's used, such as private chats, groups or channels.<br/>
     * If specified, it will also be the default entity where the message will be sent after clicked.<br/>
     * Otherwise, the “empty peer” will be used, which some bots may not handle correctly.
     * @param offset - String offset of the results to be returned. can be empty
     * @param geoPoint - The geo point location information to send to the bot for localised results. Available under some bots.
     * @return a list of InlineResults
     * @example
     * ```ts
     * // Makes the query to @pic
     * const results = await client.inlineQuery("pic", "something");
     * // clicks on the first result
     * await results[0].click();
     * ```
     */
    inlineQuery(bot, query, entity, offset, geoPoint) {
      return botMethods.inlineQuery(this, bot, query, entity, offset, geoPoint);
    }
    //endregion
    //region buttons
    /**
    	     * Builds a ReplyInlineMarkup or ReplyKeyboardMarkup for the given buttons.<br/><br/>
    	     * Does nothing if either no buttons are provided or the provided argument is already a reply markup.<br/><br/>
    	     * this function is called internally when passing an array of buttons.
    
    	     * @param buttons - The button, array of buttons, array of array of buttons or markup to convert into a markup.
    	     * @param inlineOnly - Whether the buttons **must** be inline buttons only or not.
    	     * @example
    	     * ```ts
    	     * import {Button} from "telegram/tl/custom/button";
    	     *  // PS this function is not async
    	     * const markup = client.buildReplyMarkup(Button.inline("Hello!"));
    	     *
    	     * await client.sendMessage(chat, {
    	     *     message: "click me!",
    	     *     buttons: markup,
    	     * }
    	     *
    	     * // The following example can also be used in a simpler way like so
    	     *
    	     * await client.sendMessage(chat, {
    	     *     message: "click me!",
    	     *     buttons: [Button.inline("Hello!")],
    	     * }
    	     * ```
    	     */
    buildReplyMarkup(buttons2, inlineOnly = false) {
      return buttonsMethods.buildReplyMarkup(buttons2, inlineOnly);
    }
    //endregion
    //region download
    /**
     * Low-level method to download files from their input location.
     * downloadMedia should generally be used over this.
     * @param inputLocation - The file location from which the file will be downloaded. See getInputLocation source for a complete list of supported types.
     * @param fileParams - {@link DownloadFileParams}
     * @return a Buffer downloaded from the inputFile.
     * @example
     * ```ts
     * const photo = message.photo;
     * const buffer = await client.downloadFile(
     *       new Api.InputPhotoFileLocation({
     *          id: photo.id,
     *          accessHash: photo.accessHash,
     *          fileReference: photo.fileReference,
     *          thumbSize: size.type
     *      }),
     *      {
     *          dcId: photo.dcId,
     *          fileSize: "m",
     *      }
     * );
     * ```
     */
    downloadFile(inputLocation, fileParams = {}) {
      return downloadMethods.downloadFileV2(this, inputLocation, fileParams);
    }
    /**
     * Iterates over a file download, yielding chunks of the file.
     * This method can be used to stream files in a more convenient way, since it offers more control (pausing, resuming, etc.)
     * @param iterFileParams - {@link IterDownloadFunction}
     * @return a Buffer downloaded from the inputFile.
     * @example
     * ```ts
     * const photo = message.photo;
     * for await (const chunk of client.iterDownload({
     *       file: new Api.InputPhotoFileLocation({
     *          id: photo.id,
     *          accessHash: photo.accessHash,
     *          fileReference: photo.fileReference,
     *          thumbSize: size.type
     *      }),
     *      offset: start,
     *      limit: end,
     *      requestSize:2048*1024
     * )){
     *     console.log("Downloaded chunk of size",chunk.length);
     * };
     * ```
     */
    iterDownload(iterFileParams) {
      return downloadMethods.iterDownload(this, iterFileParams);
    }
    //region download
    /**
     * Downloads the profile photo from the given user,chat or channel.<br/>
     * This method will return an empty buffer in case of no profile photo.
     * @param entity - where to download the photo from.
     * @param downloadProfilePhotoParams - {@link DownloadProfilePhotoParams}
     * @return buffer containing the profile photo. can be empty in case of no profile photo.
     * @example
     * ```ts
     * // Download your own profile photo
     * const buffer = await client.downloadProfilePhoto('me')
     * console.log("Downloaded image is",buffer);
     * // if you want to save it as a file you can use the fs module on node for that.
     * import { promises as fs } from 'fs';
     * await fs.writeFile("picture.jpg",buffer);
     * ```
     */
    downloadProfilePhoto(entity, downloadProfilePhotoParams = {
      isBig: false
    }) {
      return downloadMethods.downloadProfilePhoto(this, entity, downloadProfilePhotoParams);
    }
    /**
     * Downloads the given media from a message or a media object.<br/>
     * this will return an empty Buffer in case of wrong or empty media.
     * @param messageOrMedia - instance of a message or a media.
     * @param downloadParams {@link DownloadMediaInterface}
     * @return a buffer containing the downloaded data if outputFile is undefined else nothing.
     * @example ```ts
     * const buffer = await client.downloadMedia(message, {})
     * // to save it to a file later on using fs.
     * import { promises as fs } from 'fs';
     * await fs.writeFile("file",buffer);
     * // to use a progress callback you can pass it like so.
     * const buffer = await client.downloadMedia(message, {
     *     progressCallback : console.log
     * })
     * ```
     */
    downloadMedia(messageOrMedia, downloadParams) {
      return downloadMethods.downloadMedia(this, messageOrMedia, downloadParams === null || downloadParams === void 0 ? void 0 : downloadParams.outputFile, downloadParams === null || downloadParams === void 0 ? void 0 : downloadParams.thumb, downloadParams === null || downloadParams === void 0 ? void 0 : downloadParams.progressCallback);
    }
    //endregion
    //region message parse
    /**
     * This property is the default parse mode used when sending messages. Defaults to {@link MarkdownParser}.<br/>
     * It will always be either undefined or an object with parse and unparse methods.<br/>
     * When setting a different value it should be one of:<br/>
     *<br/>
     *  - Object with parse and unparse methods.<br/>
     *  - A str indicating the parse_mode. For Markdown 'md' or 'markdown' may be used. For HTML, 'html' may be used.<br/>
     * The parse method should be a function accepting a single parameter, the text to parse, and returning a tuple consisting of (parsed message str, [MessageEntity instances]).<br/>
     * <br/>
     * The unparse method should be the inverse of parse such that text == unparse(parse(text)).<br/>
     * <br/>
     * See {@link Api.TypeMessageEntity} for allowed message entities.
     * @example
     * ```ts
     * // gets the current parse mode.
     * console.log("parse mode is :",  client.parseMode)
     * ```
     */
    get parseMode() {
      return this._parseMode;
    }
    /** Setter for parseMode.
     * {@link parseMode}
     * @param mode can be md,markdown for Markdown or html for html. can also pass a custom mode.
     * pass undefined for no parsing.
     * @example
     * // sets the mode to HTML
     * client.setParseMode("html");
     * await client.sendMessage("me",{message:"<u>This is an underline text</u>"});
     * // disable formatting
     * client.setParseMode(undefined);
     * await client.sendMessage("me",{message:"<u> this will be sent as it is</u> ** with no formatting **});
     */
    setParseMode(mode) {
      if (mode) {
        this._parseMode = (0, Utils_1.sanitizeParseMode)(mode);
      } else {
        this._parseMode = void 0;
      }
    }
    //endregion
    // region messages
    /**
     * Iterates over the messages for a given chat.
     * <br/>
     * The default order is from newest to oldest but can be changed with the reverse param.<br/>
     * If either `search`, `filter` or `fromUser` are provided this will use {@link Api.messages.Search} instead of {@link Api.messages.GetHistory}.
     * @remarks
     * Telegram limits GetHistory requests every 10 requests (1 000 messages) therefore a sleep of 1 seconds will be the default for this limit.
     * @param entity - The entity from whom to retrieve the message history.<br/>
     * It may be undefined to perform a global search, or to get messages by their ID from no particular chat<br/>
     * **Note** that some of the offsets will not work if this is the case.<br/>
     * **Note** that if you want to perform a global search, you must set a non-empty search string, a filter. or fromUser.
     * @param iterParams - {@link IterMessagesParams}
     * @yield Instances of custom {@link Message}
     * @example
     * ```ts
     * // From most-recent to oldest
     * for await (const message of client.iterMessages(chat,{}){
     *    console.log(message.id, message.text)
     * }
     *
     * // From oldest to most-recent
     * for await (const message of client.iterMessages(chat,{reverse:true}){
     *    console.log(message.id, message.text)
     * }
     *
     * // Filter by sender
     * for await (const message of client.iterMessages(chat,{fromUser:"me"}){
     *    console.log(message.id, message.text)
     * }
     *
     * // Server-side search with fuzzy text
     * for await (const message of client.iterMessages(chat,{search:"hello"}){
     *    console.log(message.id, message.text)
     * }
     *
     * // Filter by message type:
     * import { Api } from "telegram";
     * for await (const message of client.iterMessages(chat,{filter: Api.InputMessagesFilterPhotos}){
     *    console.log(message.id, message.photo)
     * }
     *
     * // Getting comments from a post in a channel:
     *  * for await (const message of client.iterMessages(chat,{replyTo: 123}){
     *    console.log(message.chat.title,, message.text)
     * }
     * ```
     */
    iterMessages(entity, iterParams = {}) {
      return messageMethods.iterMessages(this, entity, iterParams);
    }
    /**
     * Same as iterMessages() but returns a TotalList instead.<br/>
     * if the `limit` is not set, it will be 1 by default unless both `minId` **and** `maxId` are set. in which case the entire  range will be returned.<br/>
     * @param entity - The entity from whom to retrieve the message history. see {@link iterMessages}.<br/>
     * @param getMessagesParams - see {@link IterMessagesParams}.
     * @return {@link TotalList} of messages.
     * @example
     * ```ts
     * // The totalList has a .total attribute which will show the complete number of messages even if none are fetched.
     * // Get 0 photos and print the total to show how many photos there are
     * import { Api } from "telegram";
     * const photos = await client.getMessages(chat, {limit: 0, filter:Api.InputMessagesFilterPhotos})
     * console.log(photos.total)
     *
     * // Get all the photos
     * const photos = await client.getMessages(chat, {limit: undefined, filter:Api.InputMessagesFilterPhotos})
     *
     // Get messages by ID:
     * const messages = await client.getMessages(chat, {ids:1337})
     * const message_1337 = messages[0];
     * ```
     */
    getMessages(entity, getMessagesParams = {}) {
      return messageMethods.getMessages(this, entity, getMessagesParams);
    }
    /**
     * Sends a message to the specified user, chat or channel.<br/>
     * The default parse mode is the same as the official applications (a custom flavour of markdown). **bold**, `code` or __italic__ are available.<br/>
     * In addition you can send [links](https://example.com) and [mentions](@username) (or using IDs like in the Bot API: [mention](tg://user?id=123456789)) and pre blocks with three backticks.<br/>
     * <br/>
     * Sending a /start command with a parameter (like ?start=data) is also done through this method. Simply send '/start data' to the bot.<br/>
     * <br/>
     * See also Message.respond() and Message.reply().
     *
     * @param entity - Who to sent the message to.
     * @param sendMessageParams - see {@link SendMessageParams}
     * @return
     * The sent custom Message.
     * @example
     * ```ts
     * // Markdown is the default.
     * await client.sendMessage("me",{message:"Hello **world!**});
     *
     * // Defaults to another parse mode.
     * client.setParseMode("HTML");
     *
     * await client.sendMessage('me', {message:'Some <b>bold</b> and <i>italic</i> text'})
     * await client.sendMessage('me', {message:'An <a href="https://example.com">URL</a>'})
     * await client.sendMessage('me', {message:'<a href="tg://user?id=me">Mentions</a>'})
     *
     * // Explicit parse mode.
     * //  No parse mode by default
     * client.setParseMode(undefined);
     * //...but here I want markdown
     * await client.sendMessage('me', {message:'Hello, **world**!', {parseMode:"md"}})
     *
     * // ...and here I need HTML
     * await client.sendMessage('me', {message:'Hello, <i>world</i>!', {parseMode='html'}})
     *
     *
     * // Scheduling a message to be sent after 5 minutes
     *
     * await client.sendMessage(chat, {message:'Hi, future!', schedule:(60 * 5) + (Date.now() / 1000)})
     *
     * ```
     */
    sendMessage(entity, sendMessageParams = {}) {
      return messageMethods.sendMessage(this, entity, sendMessageParams);
    }
    /**
     * Forwards the given messages to the specified entity.<br/>
     *<br/>
     * If you want to "forward" a message without the forward header
     * (the "forwarded from" text), you should use `sendMessage` with
     * the original message instead. This will send a copy of it.
     *<br/>
     * See also {@link Message.forwardTo}`.
     * @param entity - To which entity the message(s) will be forwarded.
     * @param forwardMessagesParams - see {@link ForwardMessagesParams}
     * @return The list of forwarded Message, Note.<br/>
     * if some messages failed to be forwarded the returned list will have them as undefined.
     * @example ```ts
     * // a single one
     * await client.forwardMessages(chat, {messages: message});
     * // or
     * await client.forwardMessages(chat, {messages:messageId,fromPeer:fromChat});
     * // or
     * await message.forwardTo(chat)
     *
     * // multiple
     * await client.forwardMessages(chat, {messages:messages});
     * // or
     * await client.forwardMessages(chat,  {messages:messageIds,fromPeer:fromChat});
     *
     * // Forwarding as a copy
     * await client.sendMessage(chat, {message:message});
     * ```
     */
    forwardMessages(entity, forwardMessagesParams) {
      return messageMethods.forwardMessages(this, entity, forwardMessagesParams);
    }
    /**
     *  Used to edit a message by changing it's text or media
     *  message refers to the message to be edited not what to edit
     *  text refers to the new text
     *  See also Message.edit()<br/>
     *  Notes: It is not possible to edit the media of a message that doesn't contain media.
     *  @param entity - From which chat to edit the message.<br/>
     *  This can also be the message to be edited, and the entity will be inferred from it, so the next parameter will be assumed to be the message text.<br/>
     *  You may also pass a InputBotInlineMessageID, which is the only way to edit messages that were sent after the user selects an inline query result. Not supported yet!
     *  @param editMessageParams - see {@link EditMessageParams}.
     *  @return The edited Message.
     *  @throws
     *  `MESSAGE_AUTHOR_REQUIRED` if you're not the author of the message but tried editing it anyway.
     *  `MESSAGE_NOT_MODIFIED` if the contents of the message were not modified at all.
     *  `MESSAGE_ID_INVALID` if the ID of the message is invalid (the ID itself may be correct, but the message with that ID cannot be edited).<br/>
     *  For example, when trying to edit messages with a reply markup (or clear markup) this error will be raised.
     *  @example
     *  ```ts
     *  const message = await client.sendMessage(chat,{message:"Hi!"});
     *
     *  await client.editMessage(chat,{message:message,text:"Hello!"}
     *  // or
     *  await client.editMessage(chat,{message:message.id,text:"Hello!"}
     *  ```
     */
    editMessage(entity, editMessageParams) {
      return messageMethods.editMessage(this, entity, editMessageParams);
    }
    /**
     * Deletes the given messages, optionally "for everyone".
     *
     * See also {@link Message.delete}`.
     *
     * @remarks This method does **not** validate that the message IDs belong to the chat that you passed! It's possible for the method to delete messages from different private chats and small group chats at once, so make sure to pass the right IDs.
     * @param entity - From who the message will be deleted. This can actually be `undefined` for normal chats, but **must** be present for channels and megagroups.
     * @param messageIds - The IDs (or ID) or messages to be deleted.
     * @param revoke - Whether the message should be deleted for everyone or not.
     * By default it has the opposite behaviour of official clients,
     * and it will delete the message for everyone.
     * Disabling this has no effect on channels or megagroups,
     * since it will unconditionally delete the message for everyone.
     * @return
     * A list of {@link AffectedMessages}, each item being the result for the delete calls of the messages in chunks of 100 each.
     * @example
     *  ```ts
     *  await client.deleteMessages(chat, messages);
     *
     *  await client.deleteMessages(chat, messages, {revoke:false});
     *  ```
     */
    deleteMessages(entity, messageIds, { revoke = true }) {
      return messageMethods.deleteMessages(this, entity, messageIds, {
        revoke
      });
    }
    pinMessage(entity, message2, pinMessageParams) {
      return messageMethods.pinMessage(this, entity, message2, pinMessageParams);
    }
    unpinMessage(entity, message2, unpinMessageParams) {
      return messageMethods.unpinMessage(this, entity, message2, unpinMessageParams);
    }
    /**
     * Marks messages as read and optionally clears mentions. <br/>
     * This effectively marks a message as read (or more than one) in the given conversation. <br />
     * If a message or maximum ID is provided, all the messages up to and
     * including such ID will be marked as read (for all messages whose ID ≤ max_id).
     *
     * See also {@link Message.markRead}`.
     *
     * @remarks If neither message nor maximum ID are provided, all messages will be marked as read by assuming that `max_id = 0`.
     * @param entity - The chat where the message should be pinned.
     * @param message - The message or the message ID to pin. If it's `undefined`, all messages will be unpinned instead.
     * @param markAsReadParams - see {@link MarkAsReadParams}.
     * @return boolean
     * @example
     *  ```ts
     *  // using a Message object
     *  const message = await client.sendMessage(chat, 'GramJS is awesome!');
     *  await client.markAsRead(chat, message)
     *  // ...or using the int ID of a Message
     *  await client.markAsRead(chat, message.id);
     *
     *  // ...or passing a list of messages to mark as read
     *  await client.markAsRead(chat, messages)
     *  ```
     */
    markAsRead(entity, message2, markAsReadParams) {
      return messageMethods.markAsRead(this, entity, message2, markAsReadParams);
    }
    //endregion
    //region dialogs
    /**
     * Iterator over the dialogs (open conversations/subscribed channels) sequentially.<br/>
     * The order is the same as the one seen in official applications. (dialogs that had recent messages come first)
     * @param iterDialogsParams - see {@link IterDialogsParams}
     * @yield instances of custom {@link Dialog}.
     * @example
     * ```ts
     * // logs all dialog IDs and their title.
     * for await (const dialog of client.iterDialogs({})){
     *     console.log(`${dialog.id}: ${dialog.title}`);
     * }
     * ```
     */
    iterDialogs(iterDialogsParams = {}) {
      return dialogMethods.iterDialogs(this, iterDialogsParams);
    }
    /**
     * Same as iterDialogs but returns a TotalList instead of an iterator.
     * @param params - {@link IterDialogsParams}
     * @example
     * ```ts
     * // Get all open conversation, print the title of the first
     * const dialogs = await client.getDialogs({});
     * const first = dialogs[0];
     * console.log(first.title);
     * <br/>
     * // Use the dialog somewhere else
     * await client.sendMessage(first, {message: "hi"});
     * <br/>
     * // Getting only non-archived dialogs (both equivalent)
     * non_archived = await client.get_dialogs({folder:0})
     * non_archived = await client.get_dialogs({archived:false})
     * <br/>
     * // Getting only archived dialogs (both equivalent)
     * archived = await client.get_dialogs({folder:1})
     * archived = await client.get_dialogs({archived:true})
     * ```
     */
    getDialogs(params = {}) {
      return dialogMethods.getDialogs(this, params);
    }
    //endregion
    //region chats
    /**
     * Iterates over the participants belonging to a specified chat , channel or supergroup.<br/>
     * <br/>
     * Channels can return a maximum of 200 users while supergroups can return up to 10 000.<br/>
     * You must be an admin to retrieve users from a channel.<br/>
     * @param entity - The entity from which to retrieve the participants list.
     * @param params - {@link IterParticipantsParams}
     * @remarks
     * The filter ChannelParticipantsBanned will return restricted users. If you want banned users you should use ChannelParticipantsKicked instead.
     * @yield The User objects returned by GetParticipants with an additional .participant attribute<br/>
     *     which is the matched ChannelParticipant type for channels/supergroup or ChatParticipants for normal chats.
     * @example
     * ```ts
     * // logs all user IDs in a chat.
     * for await (const user of client.iterParticipants(chat)){
     *     console.log("User id",user.id);
     * }
     *
     * // Searches by name.
     * for await (const user of client.iterParticipants(chat, {search: "name"})){
     *     console.log("Username is ",user.username); // Some users don't have a username so this can be undefined.
     * }
     *
     * // Filter by admins.
     * import { Api } from "telegram";
     *
     * for await (const user of client.iterParticipants(chat, {filter:  Api.ChannelParticipantsAdmins})){
     *     console.log("admin first name is ",user.firstName);
     * }
     * ```
     */
    iterParticipants(entity, params = {}) {
      return chatMethods.iterParticipants(this, entity, params);
    }
    /**
     * Exact same as iterParticipants but returns a TotalList instead.<br/>
     * This can be used if you want to retrieve a list instead of iterating over the users.
     * @param entity - entity to get users from.
     * @param params - {@link IterParticipantsParams}.
     * @return
     */
    getParticipants(entity, params = {}) {
      return chatMethods.getParticipants(this, entity, params);
    }
    /**
     * Kicks a user from a chat.
     *
     * Kicking yourself (`'me'`) will result in leaving the chat.
     *
     * @note
     * Attempting to kick someone who was banned will remove their
     * restrictions (and thus unbanning them), since kicking is just
     * ban + unban.
     *
     * @example
     * // Kick some user from some chat, and deleting the service message
     * const msg = await client.kickParticipant(chat, user);
     * await msg.delete();
     *
     * // Leaving chat
     * await client.kickParticipant(chat, 'me');
     */
    kickParticipant(entity, participant) {
      return chatMethods.kickParticipant(this, entity, participant);
    }
    //endregion
    //region updates
    /** TODO */
    on(event) {
      return updateMethods.on(this, event);
    }
    addEventHandler(callback, event) {
      return updateMethods.addEventHandler(this, callback, event);
    }
    /**
     * Inverse operation of addEventHandler().<br>
     *
     * @param callback - the callback function to be removed.
     * @param event - the type of the event.
     */
    removeEventHandler(callback, event) {
      return updateMethods.removeEventHandler(this, callback, event);
    }
    /**
     * Lists all registered event handlers.
     * @return pair of [eventBuilder,CallableFunction]
     */
    listEventHandlers() {
      return updateMethods.listEventHandlers(this);
    }
    // region uploads
    /**
     * Uploads a file to Telegram's servers, without sending it.
     * @remarks generally it's better to use {@link sendFile} instead.
     * This method returns a handle (an instance of InputFile or InputFileBig, as required) which can be later used before it expires (they are usable during less than a day).<br/>
     * Uploading a file will simply return a "handle" to the file stored remotely in the Telegram servers,
     * which can be later used on. This will not upload the file to your own chat or any chat at all.
     * This also can be used to update profile pictures
     * @param fileParams see {@link UploadFileParams}
     * @return {@link Api.InputFileBig} if the file size is larger than 10mb otherwise {@link Api.InputFile}
     * @example
     * ```ts
     * import { CustomFile } from "telegram/client/uploads";
     * const toUpload = new CustomFile("photo.jpg", fs.statSync("../photo.jpg").size, "../photo.jpg");
     * const file = await client.uploadFile({
     *  file: toUpload,
     *  workers: 1,
     *  });
     *  await client.invoke(new Api.photos.UploadProfilePhoto({
     *      file: file,
     *  }));
     * ```
     */
    uploadFile(fileParams) {
      return uploadMethods.uploadFile(this, fileParams);
    }
    /**
     * Sends message with the given file to the specified entity.
     * This uses {@link uploadFile} internally so if you want more control over uploads you can use that.
     * @param entity - who will receive the file.
     * @param sendFileParams - see {@link SendFileInterface}
     * @example
     * ```
     * // Normal files like photos
     * await client.sendFile(chat, {file:'/my/photos/me.jpg', caption:"It's me!"})
     * // or
     * await client.sendMessage(chat, {message:"It's me!", file:'/my/photos/me.jpg'})
     *
     * Voice notes or round videos
     * await client.sendFile(chat, {file: '/my/songs/song.mp3', voiceNote:True})
     * await client.sendFile(chat, {file: '/my/videos/video.mp4', videoNote:True})
     *
     * // Custom thumbnails
     * await client.sendFile(chat, {file:'/my/documents/doc.txt', thumb:'photo.jpg'})
     *
     * // Only documents
     * await client.sendFile(chat, {file:'/my/photos/photo.png', forceDocument:True})
     *
     * //logging progress
     * await client.sendFile(chat, {file: file, progressCallback=console.log})
     *
     * // Dices, including dart and other future emoji
     * await client.sendFile(chat, {file:new Api.InputMediaDice("")})
     * await client.sendFile(chat, {file:new Api.InputMediaDice("🎯")})
     *
     * // Contacts
     * await client.sendFile(chat, {file: new Api.InputMediaContact({
     *  phoneNumber:'+1 123 456 789',
     *  firstName:'Example',
     *  lastName:'',
     *  vcard:''
     *  }))
     * ```
     */
    sendFile(entity, sendFileParams) {
      return uploadMethods.sendFile(this, entity, sendFileParams);
    }
    // endregion
    //region user methods
    /**
     * invokes raw Telegram requests.<br/>
     * This is a low level method that can be used to call manually any Telegram API method.<br/>
     * Generally this should only be used when there isn't a friendly method that does what you need.<br/>
     * All available requests and types are found under the `Api.` namespace.
     * @param request - The request to send. this should be of type request.
     * @param dcId - Optional dc id to use when sending.
     * @return The response from Telegram.
     * @example
     * ```ts
     * //
     * const result = await client.invoke(new Api.account.CheckUsername({
     *      username: 'some string here'
     *   }));
     * console.log("does this username exist?",result);
     *
     * ```
     */
    invoke(request, dcId) {
      return userMethods.invoke(this, request, dcId);
    }
    invokeWithSender(request, sender) {
      return userMethods.invoke(this, request, void 0, sender);
    }
    getMe(inputPeer = false) {
      return userMethods.getMe(this, inputPeer);
    }
    /**
     * Return true if the signed-in user is a bot, false otherwise.
     * @example
     * ```ts
     * if (await client.isBot()){
     *     console.log("I am a bot. PI is 3.14159265359);
     * } else {
     *     console.log("I am a human. Pies are delicious);
     * }
     * ```
     */
    isBot() {
      return userMethods.isBot(this);
    }
    /**
     * Returns true if the user is authorized (logged in).
     * @example
     * if (await client.isUserAuthorized()){
     *     console.log("I am authorized. I can call functions and use requests");
     * }else{
     *     console.log("I am not logged in. I need to sign in first before being able to call methods");
     * }
     */
    isUserAuthorized() {
      return userMethods.isUserAuthorized(this);
    }
    getEntity(entity) {
      return userMethods.getEntity(this, entity);
    }
    /**
     * Turns the given entity into its input entity version.<br/>
     * Almost all requests use this kind of InputPeer, so this is the most suitable call to make for those cases.<br/>
     * **Generally you should let the library do its job** and don't worry about getting the input entity first, but if you're going to use an entity often, consider making the call.
     * @param entity - If a username or invite link is given, the library will use the cache.<br/>
     * This means that it's possible to be using a username that changed or an old invite link (this only happens if an invite link for a small group chat is used after it was upgraded to a mega-group).
     *<br/>
     *  - If the username or ID from the invite link is not found in the cache, it will be fetched. The same rules apply to phone numbers ('+34 123456789') from people in your contact list.
     *<br/>
     *  - If an exact name is given, it must be in the cache too. This is not reliable as different people can share the same name and which entity is returned is arbitrary,<br/>
     *  and should be used only for quick tests.
     *<br/>
     *  - If a positive integer ID is given, the entity will be searched in cached users, chats or channels, without making any call.
     *<br/>
     *  - If a negative integer ID is given, the entity will be searched exactly as either a chat (prefixed with -) or as a channel (prefixed with -100).
     *<br/>
     *  - If a Peer is given, it will be searched exactly in the cache as either a user, chat or channel.
     *<br/>
     *  - If the given object can be turned into an input entity directly, said operation will be done.
     *<br/>
     *  -If the entity can't be found, this will throw an error.
     * @return
     * {@link Api.InputPeerUser} , {@link Api.InputPeerChat} , {@link Api.InputPeerChannel} or {@link Api.InputPeerSelf} if the parameter  is "me" or "self"
     * @example
     * ```ts
     * // If you're going to use "username" often in your code
     * // (make a lot of calls), consider getting its input entity
     * // once, and then using the "user" everywhere instead.
     * user = await client.getInputEntity('username')
     *
     * // The same applies to IDs, chats or channels.
     * chat = await client.getInputEntity(-123456789)
     * ```
     */
    getInputEntity(entity) {
      return userMethods.getInputEntity(this, entity);
    }
    /**
     * Gets the ID for the given entity.<br/>
     * This method needs to be async because peer supports usernames, invite-links, phone numbers (from people in your contact list), etc.<br/>
     * <br/>
     * If addMark is false, then a positive ID will be returned instead. By default, bot-API style IDs (signed) are returned.
     * @param peer
     * @param addMark - whether to return a bot api style id.
     * @return the ID of the entity.
     * @example
     * ```ts
     * console.log(await client.getPeerId("me"));
     * ```
     */
    getPeerId(peer, addMark = true) {
      return userMethods.getPeerId(this, peer, addMark);
    }
    /** @hidden */
    _getInputDialog(peer) {
      return userMethods._getInputDialog(this, peer);
    }
    /** @hidden */
    _getInputNotify(notify) {
      return userMethods._getInputNotify(this, notify);
    }
    //endregion
    /** @hidden */
    async _handleReconnect() {
      this._log.info("Handling reconnect!");
      try {
        const res = await this.getMe();
      } catch (e) {
        this._log.error(`Error while trying to reconnect`);
        if (this._errorHandler) {
          await this._errorHandler(e);
        }
        if (this._log.canSend(Logger_1.LogLevel.ERROR)) {
          console.error(e);
        }
      }
    }
    //region base methods
    async connect() {
      await this._initSession();
      if (this._sender === void 0) {
        this._sender = new network_1.MTProtoSender(this.session.getAuthKey(), {
          logger: this._log,
          dcId: this.session.dcId || 4,
          retries: this._connectionRetries,
          delay: this._retryDelay,
          autoReconnect: this._autoReconnect,
          connectTimeout: this._timeout,
          authKeyCallback: this._authKeyCallback.bind(this),
          updateCallback: updates_1._handleUpdate.bind(this),
          isMainSender: true,
          client: this,
          securityChecks: this._securityChecks,
          autoReconnectCallback: this._handleReconnect.bind(this),
          _exportedSenderPromises: this._exportedSenderPromises,
          reconnectRetries: this._reconnectRetries
        });
      }
      const connection2 = new this._connection({
        ip: this.session.serverAddress,
        port: this.useWSS ? 443 : 80,
        dcId: this.session.dcId,
        loggers: this._log,
        proxy: this._proxy,
        socket: this.networkSocket,
        testServers: this.testServers
      });
      if (!await this._sender.connect(connection2, false)) {
        if (!this._loopStarted) {
          (0, updates_1._updateLoop)(this);
          this._loopStarted = true;
        }
        return false;
      }
      this.session.setAuthKey(this._sender.authKey);
      this.session.save();
      this._initRequest.query = new tl_1.Api.help.GetConfig();
      this._log.info(`Using LAYER ${AllTLObjects_1.LAYER} for initial connect`);
      await this._sender.send(new tl_1.Api.InvokeWithLayer({
        layer: AllTLObjects_1.LAYER,
        query: this._initRequest
      }));
      if (!this._loopStarted) {
        (0, updates_1._updateLoop)(this);
        this._loopStarted = true;
      }
      this._connectedDeferred.resolve();
      this._isSwitchingDc = false;
      return true;
    }
    //endregion
    // region Working with different connections/Data Centers
    /** @hidden */
    async _switchDC(newDc) {
      this._log.info(`Reconnecting to new data center ${newDc}`);
      const DC = await this.getDC(newDc);
      this.session.setDC(newDc, DC.ipAddress, DC.port);
      await this._sender.authKey.setKey(void 0);
      this.session.setAuthKey(void 0);
      this.session.save();
      this._isSwitchingDc = true;
      await this._disconnect();
      this._sender = void 0;
      return await this.connect();
    }
    /**
     * Returns the DC ip in case of node or the DC web address in case of browser.<br/>
     * This will do an API request to fill the cache if it's the first time it's called.
     * @param dcId The DC ID.
     * @param downloadDC whether to use -1 DCs or not
     * @param web if true this will get the web DCs.
     * TODO, hardcode IPs.
     * (These only support downloading/uploading and not creating a new AUTH key)
     */
    async getDC(dcId, downloadDC = false, web = false) {
      this._log.debug(`Getting DC ${dcId}`);
      if (!platform_1.isNode || web) {
        switch (dcId) {
          case 1:
            return {
              id: 1,
              ipAddress: `pluto${downloadDC ? "-1" : ""}.web.telegram.org`,
              port: 443
            };
          case 2:
            return {
              id: 2,
              ipAddress: `venus${downloadDC ? "-1" : ""}.web.telegram.org`,
              port: 443
            };
          case 3:
            return {
              id: 3,
              ipAddress: `aurora${downloadDC ? "-1" : ""}.web.telegram.org`,
              port: 443
            };
          case 4:
            return {
              id: 4,
              ipAddress: `vesta${downloadDC ? "-1" : ""}.web.telegram.org`,
              port: 443
            };
          case 5:
            return {
              id: 5,
              ipAddress: `flora${downloadDC ? "-1" : ""}.web.telegram.org`,
              port: 443
            };
          default:
            throw new Error(`Cannot find the DC with the ID of ${dcId}`);
        }
      }
      if (!this._config) {
        this._config = await this.invoke(new tl_1.Api.help.GetConfig());
      }
      for (const DC of this._config.dcOptions) {
        if (DC.id === dcId && !!DC.ipv6 === this._useIPV6) {
          return {
            id: DC.id,
            ipAddress: DC.ipAddress,
            port: 443
          };
        }
      }
      throw new Error(`Cannot find the DC with the ID of ${dcId}`);
    }
    /** @hidden */
    _removeSender(dcId) {
      delete this._borrowedSenderPromises[dcId];
    }
    /** @hidden */
    _getResponseMessage(req, result, inputChat) {
      return parseMethods._getResponseMessage(this, req, result, inputChat);
    }
    /** @hidden */
    [inspect_1.inspect.custom]() {
      return (0, Helpers_1.betterConsoleLog)(this);
    }
    /**
     * Small hack for using it in browsers
     */
    static get events() {
      return requireEvents();
    }
  };
  TelegramClient.TelegramClient = TelegramClient$1;
  return TelegramClient;
}
var Version = {};
var hasRequiredVersion;
function requireVersion() {
  if (hasRequiredVersion) return Version;
  hasRequiredVersion = 1;
  Object.defineProperty(Version, "__esModule", { value: true });
  Version.version = void 0;
  Version.version = "2.26.21";
  return Version;
}
var client = {};
var hasRequiredClient;
function requireClient() {
  if (hasRequiredClient) return client;
  hasRequiredClient = 1;
  var __createBinding = client && client.__createBinding || (Object.create ? (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() {
        return m[k];
      } };
    }
    Object.defineProperty(o, k2, desc);
  }) : (function(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    o[k2] = m[k];
  }));
  var __setModuleDefault = client && client.__setModuleDefault || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
  }) : function(o, v) {
    o["default"] = v;
  });
  var __importStar = client && client.__importStar || function(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    }
    __setModuleDefault(result, mod);
    return result;
  };
  Object.defineProperty(client, "__esModule", { value: true });
  client.users = client.uploads = client.updates = client.tgClient = client.telegramBaseClient = client.message = client.messageParse = client.downloads = client.dialogs = client.chats = client.buttons = client.bots = client.auth = client.twoFA = void 0;
  const twoFA = __importStar(require_2fa());
  client.twoFA = twoFA;
  const auth2 = __importStar(requireAuth());
  client.auth = auth2;
  const bots2 = __importStar(requireBots());
  client.bots = bots2;
  const buttons2 = __importStar(requireButtons());
  client.buttons = buttons2;
  const chats2 = __importStar(requireChats());
  client.chats = chats2;
  const dialogs2 = __importStar(requireDialogs());
  client.dialogs = dialogs2;
  const downloads2 = __importStar(requireDownloads());
  client.downloads = downloads2;
  const messageParse2 = __importStar(requireMessageParse());
  client.messageParse = messageParse2;
  const message2 = __importStar(requireMessages());
  client.message = message2;
  const telegramBaseClient2 = __importStar(requireTelegramBaseClient());
  client.telegramBaseClient = telegramBaseClient2;
  const tgClient = __importStar(requireTelegramClient());
  client.tgClient = tgClient;
  const updates2 = __importStar(requireUpdates());
  client.updates = updates2;
  const uploads2 = __importStar(requireUploads());
  client.uploads = uploads2;
  const users2 = __importStar(requireUsers());
  client.users = users2;
  return client;
}
var hasRequiredTelegram;
function requireTelegram() {
  if (hasRequiredTelegram) return telegram;
  hasRequiredTelegram = 1;
  (function(exports$1) {
    var __createBinding = telegram && telegram.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = telegram && telegram.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = telegram && telegram.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    Object.defineProperty(exports$1, "__esModule", { value: true });
    exports$1.client = exports$1.password = exports$1.tl = exports$1.helpers = exports$1.extensions = exports$1.sessions = exports$1.errors = exports$1.utils = exports$1.Logger = exports$1.version = exports$1.Connection = exports$1.TelegramClient = exports$1.Api = void 0;
    var tl_1 = requireTl();
    Object.defineProperty(exports$1, "Api", { enumerable: true, get: function() {
      return tl_1.Api;
    } });
    const tl2 = __importStar(requireTl());
    exports$1.tl = tl2;
    var TelegramClient_1 = requireTelegramClient();
    Object.defineProperty(exports$1, "TelegramClient", { enumerable: true, get: function() {
      return TelegramClient_1.TelegramClient;
    } });
    var network_1 = requireNetwork();
    Object.defineProperty(exports$1, "Connection", { enumerable: true, get: function() {
      return network_1.Connection;
    } });
    var Version_1 = requireVersion();
    Object.defineProperty(exports$1, "version", { enumerable: true, get: function() {
      return Version_1.version;
    } });
    var Logger_1 = requireLogger();
    Object.defineProperty(exports$1, "Logger", { enumerable: true, get: function() {
      return Logger_1.Logger;
    } });
    const utils = __importStar(requireUtils());
    exports$1.utils = utils;
    const errors2 = __importStar(requireErrors());
    exports$1.errors = errors2;
    const sessions2 = __importStar(requireSessions());
    exports$1.sessions = sessions2;
    const extensions2 = __importStar(requireExtensions());
    exports$1.extensions = extensions2;
    const helpers = __importStar(requireHelpers());
    exports$1.helpers = helpers;
    const client2 = __importStar(requireClient());
    exports$1.client = client2;
    const password = __importStar(requirePassword());
    exports$1.password = password;
  })(telegram);
  return telegram;
}
var telegramExports = requireTelegram();
var sessionsExports = requireSessions();
export {
  sessionsExports as s,
  telegramExports as t
};
