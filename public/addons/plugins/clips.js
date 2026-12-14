// clips: built from plugins-src/clips of haxballcito 2.0.2 (npm run build:plugins). Edit the sources, not this file.
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf, __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
}, __copyProps = (to, from, except, desc) => {
  if (from && typeof from == "object" || typeof from == "function")
    for (let key of __getOwnPropNames(from))
      !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: !0 }) : target,
  mod
)), __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: !0 }), mod);

// node_modules/fix-webm-duration/fix-webm-duration.js
var require_fix_webm_duration = __commonJS({
  "node_modules/fix-webm-duration/fix-webm-duration.js"(exports, module2) {
    (function(name, definition) {
      typeof define == "function" && define.amd ? define(definition) : typeof module2 < "u" && module2.exports ? module2.exports = definition() : window.ysFixWebmDuration = definition();
    })("fix-webm-duration", function() {
      var sections = {
        172351395: { name: "EBML", type: "Container" },
        646: { name: "EBMLVersion", type: "Uint" },
        759: { name: "EBMLReadVersion", type: "Uint" },
        754: { name: "EBMLMaxIDLength", type: "Uint" },
        755: { name: "EBMLMaxSizeLength", type: "Uint" },
        642: { name: "DocType", type: "String" },
        647: { name: "DocTypeVersion", type: "Uint" },
        645: { name: "DocTypeReadVersion", type: "Uint" },
        108: { name: "Void", type: "Binary" },
        63: { name: "CRC-32", type: "Binary" },
        190023271: { name: "SignatureSlot", type: "Container" },
        16010: { name: "SignatureAlgo", type: "Uint" },
        16026: { name: "SignatureHash", type: "Uint" },
        16037: { name: "SignaturePublicKey", type: "Binary" },
        16053: { name: "Signature", type: "Binary" },
        15963: { name: "SignatureElements", type: "Container" },
        15995: { name: "SignatureElementList", type: "Container" },
        9522: { name: "SignedElement", type: "Binary" },
        139690087: { name: "Segment", type: "Container" },
        21863284: { name: "SeekHead", type: "Container" },
        3515: { name: "Seek", type: "Container" },
        5035: { name: "SeekID", type: "Binary" },
        5036: { name: "SeekPosition", type: "Uint" },
        88713574: { name: "Info", type: "Container" },
        13220: { name: "SegmentUID", type: "Binary" },
        13188: { name: "SegmentFilename", type: "String" },
        1882403: { name: "PrevUID", type: "Binary" },
        1868715: { name: "PrevFilename", type: "String" },
        2013475: { name: "NextUID", type: "Binary" },
        1999803: { name: "NextFilename", type: "String" },
        1092: { name: "SegmentFamily", type: "Binary" },
        10532: { name: "ChapterTranslate", type: "Container" },
        10748: { name: "ChapterTranslateEditionUID", type: "Uint" },
        10687: { name: "ChapterTranslateCodec", type: "Uint" },
        10661: { name: "ChapterTranslateID", type: "Binary" },
        710577: { name: "TimecodeScale", type: "Uint" },
        1161: { name: "Duration", type: "Float" },
        1121: { name: "DateUTC", type: "Date" },
        15273: { name: "Title", type: "String" },
        3456: { name: "MuxingApp", type: "String" },
        5953: { name: "WritingApp", type: "String" },
        // 0xf43b675: { name: 'Cluster', type: 'Container' },
        103: { name: "Timecode", type: "Uint" },
        6228: { name: "SilentTracks", type: "Container" },
        6359: { name: "SilentTrackNumber", type: "Uint" },
        39: { name: "Position", type: "Uint" },
        43: { name: "PrevSize", type: "Uint" },
        35: { name: "SimpleBlock", type: "Binary" },
        32: { name: "BlockGroup", type: "Container" },
        33: { name: "Block", type: "Binary" },
        34: { name: "BlockVirtual", type: "Binary" },
        13729: { name: "BlockAdditions", type: "Container" },
        38: { name: "BlockMore", type: "Container" },
        110: { name: "BlockAddID", type: "Uint" },
        37: { name: "BlockAdditional", type: "Binary" },
        27: { name: "BlockDuration", type: "Uint" },
        122: { name: "ReferencePriority", type: "Uint" },
        123: { name: "ReferenceBlock", type: "Int" },
        125: { name: "ReferenceVirtual", type: "Int" },
        36: { name: "CodecState", type: "Binary" },
        13730: { name: "DiscardPadding", type: "Int" },
        14: { name: "Slices", type: "Container" },
        104: { name: "TimeSlice", type: "Container" },
        76: { name: "LaceNumber", type: "Uint" },
        77: { name: "FrameNumber", type: "Uint" },
        75: { name: "BlockAdditionID", type: "Uint" },
        78: { name: "Delay", type: "Uint" },
        79: { name: "SliceDuration", type: "Uint" },
        72: { name: "ReferenceFrame", type: "Container" },
        73: { name: "ReferenceOffset", type: "Uint" },
        74: { name: "ReferenceTimeCode", type: "Uint" },
        47: { name: "EncryptedBlock", type: "Binary" },
        106212971: { name: "Tracks", type: "Container" },
        46: { name: "TrackEntry", type: "Container" },
        87: { name: "TrackNumber", type: "Uint" },
        13253: { name: "TrackUID", type: "Uint" },
        3: { name: "TrackType", type: "Uint" },
        57: { name: "FlagEnabled", type: "Uint" },
        8: { name: "FlagDefault", type: "Uint" },
        5546: { name: "FlagForced", type: "Uint" },
        28: { name: "FlagLacing", type: "Uint" },
        11751: { name: "MinCache", type: "Uint" },
        11768: { name: "MaxCache", type: "Uint" },
        254851: { name: "DefaultDuration", type: "Uint" },
        216698: { name: "DefaultDecodedFieldDuration", type: "Uint" },
        209231: { name: "TrackTimecodeScale", type: "Float" },
        4991: { name: "TrackOffset", type: "Int" },
        5614: { name: "MaxBlockAdditionID", type: "Uint" },
        4974: { name: "Name", type: "String" },
        177564: { name: "Language", type: "String" },
        6: { name: "CodecID", type: "String" },
        9122: { name: "CodecPrivate", type: "Binary" },
        362120: { name: "CodecName", type: "String" },
        13382: { name: "AttachmentLink", type: "Uint" },
        1742487: { name: "CodecSettings", type: "String" },
        1785920: { name: "CodecInfoURL", type: "String" },
        438848: { name: "CodecDownloadURL", type: "String" },
        42: { name: "CodecDecodeAll", type: "Uint" },
        12203: { name: "TrackOverlay", type: "Uint" },
        5802: { name: "CodecDelay", type: "Uint" },
        5819: { name: "SeekPreRoll", type: "Uint" },
        9764: { name: "TrackTranslate", type: "Container" },
        9980: { name: "TrackTranslateEditionUID", type: "Uint" },
        9919: { name: "TrackTranslateCodec", type: "Uint" },
        9893: { name: "TrackTranslateTrackID", type: "Binary" },
        96: { name: "Video", type: "Container" },
        26: { name: "FlagInterlaced", type: "Uint" },
        5048: { name: "StereoMode", type: "Uint" },
        5056: { name: "AlphaMode", type: "Uint" },
        5049: { name: "OldStereoMode", type: "Uint" },
        48: { name: "PixelWidth", type: "Uint" },
        58: { name: "PixelHeight", type: "Uint" },
        5290: { name: "PixelCropBottom", type: "Uint" },
        5307: { name: "PixelCropTop", type: "Uint" },
        5324: { name: "PixelCropLeft", type: "Uint" },
        5341: { name: "PixelCropRight", type: "Uint" },
        5296: { name: "DisplayWidth", type: "Uint" },
        5306: { name: "DisplayHeight", type: "Uint" },
        5298: { name: "DisplayUnit", type: "Uint" },
        5299: { name: "AspectRatioType", type: "Uint" },
        963876: { name: "ColourSpace", type: "Binary" },
        1029411: { name: "GammaValue", type: "Float" },
        230371: { name: "FrameRate", type: "Float" },
        97: { name: "Audio", type: "Container" },
        53: { name: "SamplingFrequency", type: "Float" },
        14517: { name: "OutputSamplingFrequency", type: "Float" },
        31: { name: "Channels", type: "Uint" },
        15739: { name: "ChannelPositions", type: "Binary" },
        8804: { name: "BitDepth", type: "Uint" },
        98: { name: "TrackOperation", type: "Container" },
        99: { name: "TrackCombinePlanes", type: "Container" },
        100: { name: "TrackPlane", type: "Container" },
        101: { name: "TrackPlaneUID", type: "Uint" },
        102: { name: "TrackPlaneType", type: "Uint" },
        105: { name: "TrackJoinBlocks", type: "Container" },
        109: { name: "TrackJoinUID", type: "Uint" },
        64: { name: "TrickTrackUID", type: "Uint" },
        65: { name: "TrickTrackSegmentUID", type: "Binary" },
        70: { name: "TrickTrackFlag", type: "Uint" },
        71: { name: "TrickMasterTrackUID", type: "Uint" },
        68: { name: "TrickMasterTrackSegmentUID", type: "Binary" },
        11648: { name: "ContentEncodings", type: "Container" },
        8768: { name: "ContentEncoding", type: "Container" },
        4145: { name: "ContentEncodingOrder", type: "Uint" },
        4146: { name: "ContentEncodingScope", type: "Uint" },
        4147: { name: "ContentEncodingType", type: "Uint" },
        4148: { name: "ContentCompression", type: "Container" },
        596: { name: "ContentCompAlgo", type: "Uint" },
        597: { name: "ContentCompSettings", type: "Binary" },
        4149: { name: "ContentEncryption", type: "Container" },
        2017: { name: "ContentEncAlgo", type: "Uint" },
        2018: { name: "ContentEncKeyID", type: "Binary" },
        2019: { name: "ContentSignature", type: "Binary" },
        2020: { name: "ContentSigKeyID", type: "Binary" },
        2021: { name: "ContentSigAlgo", type: "Uint" },
        2022: { name: "ContentSigHashAlgo", type: "Uint" },
        206814059: { name: "Cues", type: "Container" },
        59: { name: "CuePoint", type: "Container" },
        51: { name: "CueTime", type: "Uint" },
        55: { name: "CueTrackPositions", type: "Container" },
        119: { name: "CueTrack", type: "Uint" },
        113: { name: "CueClusterPosition", type: "Uint" },
        112: { name: "CueRelativePosition", type: "Uint" },
        50: { name: "CueDuration", type: "Uint" },
        4984: { name: "CueBlockNumber", type: "Uint" },
        106: { name: "CueCodecState", type: "Uint" },
        91: { name: "CueReference", type: "Container" },
        22: { name: "CueRefTime", type: "Uint" },
        23: { name: "CueRefCluster", type: "Uint" },
        4959: { name: "CueRefNumber", type: "Uint" },
        107: { name: "CueRefCodecState", type: "Uint" },
        155296873: { name: "Attachments", type: "Container" },
        8615: { name: "AttachedFile", type: "Container" },
        1662: { name: "FileDescription", type: "String" },
        1646: { name: "FileName", type: "String" },
        1632: { name: "FileMimeType", type: "String" },
        1628: { name: "FileData", type: "Binary" },
        1710: { name: "FileUID", type: "Uint" },
        1653: { name: "FileReferral", type: "Binary" },
        1633: { name: "FileUsedStartTime", type: "Uint" },
        1634: { name: "FileUsedEndTime", type: "Uint" },
        4433776: { name: "Chapters", type: "Container" },
        1465: { name: "EditionEntry", type: "Container" },
        1468: { name: "EditionUID", type: "Uint" },
        1469: { name: "EditionFlagHidden", type: "Uint" },
        1499: { name: "EditionFlagDefault", type: "Uint" },
        1501: { name: "EditionFlagOrdered", type: "Uint" },
        54: { name: "ChapterAtom", type: "Container" },
        13252: { name: "ChapterUID", type: "Uint" },
        5716: { name: "ChapterStringUID", type: "String" },
        17: { name: "ChapterTimeStart", type: "Uint" },
        18: { name: "ChapterTimeEnd", type: "Uint" },
        24: { name: "ChapterFlagHidden", type: "Uint" },
        1432: { name: "ChapterFlagEnabled", type: "Uint" },
        11879: { name: "ChapterSegmentUID", type: "Binary" },
        11964: { name: "ChapterSegmentEditionUID", type: "Uint" },
        9155: { name: "ChapterPhysicalEquiv", type: "Uint" },
        15: { name: "ChapterTrack", type: "Container" },
        9: { name: "ChapterTrackNumber", type: "Uint" },
        0: { name: "ChapterDisplay", type: "Container" },
        5: { name: "ChapString", type: "String" },
        892: { name: "ChapLanguage", type: "String" },
        894: { name: "ChapCountry", type: "String" },
        10564: { name: "ChapProcess", type: "Container" },
        10581: { name: "ChapProcessCodecID", type: "Uint" },
        1293: { name: "ChapProcessPrivate", type: "Binary" },
        10513: { name: "ChapProcessCommand", type: "Container" },
        10530: { name: "ChapProcessTime", type: "Uint" },
        10547: { name: "ChapProcessData", type: "Binary" },
        39109479: { name: "Tags", type: "Container" },
        13171: { name: "Tag", type: "Container" },
        9152: { name: "Targets", type: "Container" },
        10442: { name: "TargetTypeValue", type: "Uint" },
        9162: { name: "TargetType", type: "String" },
        9157: { name: "TagTrackUID", type: "Uint" },
        9161: { name: "TagEditionUID", type: "Uint" },
        9156: { name: "TagChapterUID", type: "Uint" },
        9158: { name: "TagAttachmentUID", type: "Uint" },
        10184: { name: "SimpleTag", type: "Container" },
        1443: { name: "TagName", type: "String" },
        1146: { name: "TagLanguage", type: "String" },
        1156: { name: "TagDefault", type: "Uint" },
        1159: { name: "TagString", type: "String" },
        1157: { name: "TagBinary", type: "Binary" }
      };
      function doInherit(newClass, baseClass) {
        newClass.prototype = Object.create(baseClass.prototype), newClass.prototype.constructor = newClass;
      }
      function WebmBase(name, type) {
        this.name = name || "Unknown", this.type = type || "Unknown";
      }
      WebmBase.prototype.updateBySource = function() {
      }, WebmBase.prototype.setSource = function(source) {
        this.source = source, this.updateBySource();
      }, WebmBase.prototype.updateByData = function() {
      }, WebmBase.prototype.setData = function(data) {
        this.data = data, this.updateByData();
      };
      function WebmUint(name, type) {
        WebmBase.call(this, name, type || "Uint");
      }
      doInherit(WebmUint, WebmBase);
      function padHex(hex) {
        return hex.length % 2 === 1 ? "0" + hex : hex;
      }
      WebmUint.prototype.updateBySource = function() {
        this.data = "";
        for (var i = 0; i < this.source.length; i++) {
          var hex = this.source[i].toString(16);
          this.data += padHex(hex);
        }
      }, WebmUint.prototype.updateByData = function() {
        var length = this.data.length / 2;
        this.source = new Uint8Array(length);
        for (var i = 0; i < length; i++) {
          var hex = this.data.substr(i * 2, 2);
          this.source[i] = parseInt(hex, 16);
        }
      }, WebmUint.prototype.getValue = function() {
        return parseInt(this.data, 16);
      }, WebmUint.prototype.setValue = function(value) {
        this.setData(padHex(value.toString(16)));
      };
      function WebmFloat(name, type) {
        WebmBase.call(this, name, type || "Float");
      }
      doInherit(WebmFloat, WebmBase), WebmFloat.prototype.getFloatArrayType = function() {
        return this.source && this.source.length === 4 ? Float32Array : Float64Array;
      }, WebmFloat.prototype.updateBySource = function() {
        var byteArray = this.source.reverse(), floatArrayType = this.getFloatArrayType(), floatArray = new floatArrayType(byteArray.buffer);
        this.data = floatArray[0];
      }, WebmFloat.prototype.updateByData = function() {
        var floatArrayType = this.getFloatArrayType(), floatArray = new floatArrayType([this.data]), byteArray = new Uint8Array(floatArray.buffer);
        this.source = byteArray.reverse();
      }, WebmFloat.prototype.getValue = function() {
        return this.data;
      }, WebmFloat.prototype.setValue = function(value) {
        this.setData(value);
      };
      function WebmContainer(name, type) {
        WebmBase.call(this, name, type || "Container");
      }
      doInherit(WebmContainer, WebmBase), WebmContainer.prototype.readByte = function() {
        return this.source[this.offset++];
      }, WebmContainer.prototype.readUint = function() {
        for (var firstByte = this.readByte(), bytes = 8 - firstByte.toString(2).length, value = firstByte - (1 << 7 - bytes), i = 0; i < bytes; i++)
          value *= 256, value += this.readByte();
        return value;
      }, WebmContainer.prototype.updateBySource = function() {
        for (this.data = [], this.offset = 0; this.offset < this.source.length; this.offset = end) {
          var id = this.readUint(), len = this.readUint(), end = Math.min(this.offset + len, this.source.length), data = this.source.slice(this.offset, end), info = sections[id] || { name: "Unknown", type: "Unknown" }, ctr = WebmBase;
          switch (info.type) {
            case "Container":
              ctr = WebmContainer;
              break;
            case "Uint":
              ctr = WebmUint;
              break;
            case "Float":
              ctr = WebmFloat;
              break;
          }
          var section = new ctr(info.name, info.type);
          section.setSource(data), this.data.push({
            id,
            idHex: id.toString(16),
            data: section
          });
        }
      }, WebmContainer.prototype.writeUint = function(x, draft) {
        for (var bytes = 1, flag = 128; x >= flag && bytes < 8; bytes++, flag *= 128)
          ;
        if (!draft)
          for (var value = flag + x, i = bytes - 1; i >= 0; i--) {
            var c = value % 256;
            this.source[this.offset + i] = c, value = (value - c) / 256;
          }
        this.offset += bytes;
      }, WebmContainer.prototype.writeSections = function(draft) {
        this.offset = 0;
        for (var i = 0; i < this.data.length; i++) {
          var section = this.data[i], content = section.data.source, contentLength = content.length;
          this.writeUint(section.id, draft), this.writeUint(contentLength, draft), draft || this.source.set(content, this.offset), this.offset += contentLength;
        }
        return this.offset;
      }, WebmContainer.prototype.updateByData = function() {
        var length = this.writeSections("draft");
        this.source = new Uint8Array(length), this.writeSections();
      }, WebmContainer.prototype.getSectionById = function(id) {
        for (var i = 0; i < this.data.length; i++) {
          var section = this.data[i];
          if (section.id === id)
            return section.data;
        }
        return null;
      };
      function WebmFile(source) {
        WebmContainer.call(this, "File", "File"), this.setSource(source);
      }
      doInherit(WebmFile, WebmContainer), WebmFile.prototype.fixDuration = function(duration, options) {
        var logger = options && options.logger;
        logger === void 0 ? logger = function(message) {
          console.log(message);
        } : logger || (logger = function() {
        });
        var segmentSection = this.getSectionById(139690087);
        if (!segmentSection)
          return logger("[fix-webm-duration] Segment section is missing"), !1;
        var infoSection = segmentSection.getSectionById(88713574);
        if (!infoSection)
          return logger("[fix-webm-duration] Info section is missing"), !1;
        var timeScaleSection = infoSection.getSectionById(710577);
        if (!timeScaleSection)
          return logger("[fix-webm-duration] TimecodeScale section is missing"), !1;
        var durationSection = infoSection.getSectionById(1161);
        if (durationSection)
          if (durationSection.getValue() <= 0)
            logger(`[fix-webm-duration] Duration section is present, but the value is ${durationSection.getValue()}`), durationSection.setValue(duration);
          else
            return logger(`[fix-webm-duration] Duration section is present, and the value is ${durationSection.getValue()}`), !1;
        else
          logger("[fix-webm-duration] Duration section is missing"), durationSection = new WebmFloat("Duration", "Float"), durationSection.setValue(duration), infoSection.data.push({
            id: 1161,
            data: durationSection
          });
        return timeScaleSection.setValue(1e6), infoSection.updateByData(), segmentSection.updateByData(), this.updateByData(), !0;
      }, WebmFile.prototype.toBlob = function(mimeType) {
        return new Blob([this.source.buffer], { type: mimeType || "video/webm" });
      };
      function fixWebmDuration2(blob, duration, callback, options) {
        if (typeof callback == "object" && (options = callback, callback = void 0), !callback)
          return new Promise(function(resolve) {
            fixWebmDuration2(blob, duration, resolve, options);
          });
        try {
          var reader = new FileReader();
          reader.onloadend = function() {
            try {
              var file = new WebmFile(new Uint8Array(reader.result));
              file.fixDuration(duration, options) && (blob = file.toBlob(blob.type));
            } catch {
            }
            callback(blob);
          }, reader.readAsArrayBuffer(blob);
        } catch {
          callback(blob);
        }
      }
      return fixWebmDuration2.default = fixWebmDuration2, fixWebmDuration2;
    });
  }
});

// plugins-src/clips/plugin.js
var plugin_exports = {};
__export(plugin_exports, {
  default: () => plugin_default
});
module.exports = __toCommonJS(plugin_exports);

// plugins-src/clips/webmClip.js
var import_fix_webm_duration = __toESM(require_fix_webm_duration(), 1), CLUSTER_ID = [31, 67, 182, 117], SEGMENT_ID = [24, 83, 128, 103], SEEK_HEAD_ID = [17, 77, 155, 116], SEEK_ID = [77, 187], SEEK_TARGET_ID = [83, 171], SEEK_POSITION_ID = [83, 172], CUES_ID = [28, 83, 187, 107], CUE_POINT_ID = [187], CUE_TIME_ID = [179], CUE_TRACK_POSITIONS_ID = [183], CUE_TRACK_ID = [247], CUE_CLUSTER_POSITION_ID = [241], TRACKS_ID = [22, 84, 174, 107], TRACK_ENTRY_ID = [174], TRACK_NUMBER_ID = [215], TRACK_TYPE_ID = [131];
function vintLength(byte) {
  for (let length = 1; length <= 8; length += 1)
    if (byte & 128 >> length - 1) return length;
  return 0;
}
function readUnsigned(bytes, offset, length) {
  let value = 0;
  for (let index = 0; index < length; index += 1) value = value * 256 + bytes[offset + index];
  return value;
}
function writeUnsigned(bytes, offset, length, value) {
  let remaining = Math.max(0, Math.round(value));
  for (let index = length - 1; index >= 0; index -= 1)
    bytes[offset + index] = remaining & 255, remaining = Math.floor(remaining / 256);
}
function isClusterAt(bytes, offset) {
  return CLUSTER_ID.every((byte, index) => bytes[offset + index] === byte);
}
function concatBytes(parts) {
  let length = parts.reduce((total, part) => total + part.length, 0), result = new Uint8Array(length), offset = 0;
  return parts.forEach((part) => {
    result.set(part, offset), offset += part.length;
  }), result;
}
function encodeVint(value) {
  let length = 1;
  for (; length < 8 && value >= 2 ** (7 * length) - 1; ) length += 1;
  let result = new Uint8Array(length), remaining = value;
  for (let index = length - 1; index >= 0; index -= 1)
    result[index] = remaining & 255, remaining = Math.floor(remaining / 256);
  return result[0] |= 128 >> length - 1, result;
}
function encodeUnsigned(value, fixedLength = null) {
  let length = fixedLength || 1;
  if (!fixedLength) for (; length < 8 && value >= 2 ** (8 * length); ) length += 1;
  let result = new Uint8Array(length);
  return writeUnsigned(result, 0, length, value), result;
}
function element(id, payload) {
  return concatBytes([Uint8Array.from(id), encodeVint(payload.length), payload]);
}
function findSequence(bytes, sequence, start = 0) {
  for (let offset = start; offset <= bytes.length - sequence.length; offset += 1)
    if (sequence.every((byte, index) => bytes[offset + index] === byte)) return offset;
  return -1;
}
function segmentInfo(bytes) {
  let offset = findSequence(bytes, SEGMENT_ID);
  if (offset < 0) return null;
  let sizeOffset = offset + SEGMENT_ID.length, sizeLength = vintLength(bytes[sizeOffset]);
  return sizeLength ? { sizeOffset, sizeLength, dataStart: sizeOffset + sizeLength } : null;
}
function setEbmlSize(bytes, offset, length, value) {
  if (value > 2 ** (7 * length) - 2) throw new RangeError("WebM element size overflow");
  writeUnsigned(bytes, offset, length, value), bytes[offset] |= 128 >> length - 1;
}
function buildSeekHead(cuesPosition) {
  let seek = element(SEEK_ID, concatBytes([
    element(SEEK_TARGET_ID, Uint8Array.from(CUES_ID)),
    element(SEEK_POSITION_ID, encodeUnsigned(cuesPosition, 8))
  ]));
  return element(SEEK_HEAD_ID, seek);
}
function buildCues(clusters, videoTrack, clusterFileOffset, segmentDataStart) {
  let cuePoints = clusters.map((cluster) => {
    let positions = element(CUE_TRACK_POSITIONS_ID, concatBytes([
      element(CUE_TRACK_ID, encodeUnsigned(videoTrack)),
      element(CUE_CLUSTER_POSITION_ID, encodeUnsigned(clusterFileOffset + cluster.offset - segmentDataStart))
    ]));
    return element(CUE_POINT_ID, concatBytes([
      element(CUE_TIME_ID, encodeUnsigned(cluster.timecode)),
      positions
    ]));
  });
  return element(CUES_ID, concatBytes(cuePoints));
}
async function addWebmIndex(blob, mimeType = "video/webm") {
  let bytes = new Uint8Array(await blob.arrayBuffer()), info = segmentInfo(bytes), firstClusterOffset = findSequence(bytes, CLUSTER_ID, info?.dataStart || 0);
  if (!info || firstClusterOffset < 0) return blob;
  let header = bytes.slice(0, firstClusterOffset), body = bytes.slice(firstClusterOffset), clusters = findClusters(body);
  if (!clusters.length) return blob;
  let videoTrack = findVideoTrack(header);
  if (!videoTrack) return blob;
  clusters.forEach((cluster, index) => {
    let sizeOffset = cluster.offset + CLUSTER_ID.length, sizeLength = vintLength(body[sizeOffset]), nextOffset = clusters[index + 1]?.offset || body.length;
    setEbmlSize(body, sizeOffset, sizeLength, nextOffset - sizeOffset - sizeLength);
  });
  let cueClusters = clusters.filter((cluster, index) => clusterStartsWithVideoKeyframe(
    body,
    cluster.offset,
    clusters[index + 1]?.offset || body.length,
    videoTrack
  ));
  if (!cueClusters.length) return blob;
  let placeholderSeekHead = buildSeekHead(0), clusterFileOffset = header.length + placeholderSeekHead.length, cues = buildCues(cueClusters, videoTrack, clusterFileOffset, info.dataStart), cuesPosition = clusterFileOffset + body.length - info.dataStart, seekHead = buildSeekHead(cuesPosition), result = concatBytes([header, seekHead, body, cues]);
  return setEbmlSize(result, info.sizeOffset, info.sizeLength, result.length - info.dataStart), new Blob([result], { type: mimeType });
}
function readVintValue(bytes, offset) {
  let length = vintLength(bytes[offset]);
  if (!length || offset + length > bytes.length) return null;
  let value = bytes[offset] & 255 >> length;
  for (let index = 1; index < length; index += 1) value = value * 256 + bytes[offset + index];
  return { length, value };
}
function readElement(bytes, offset, end) {
  let idLength = vintLength(bytes[offset]);
  if (!idLength || offset + idLength >= end) return null;
  let size = readVintValue(bytes, offset + idLength);
  if (!size) return null;
  let dataStart = offset + idLength + size.length, dataEnd = dataStart + size.value;
  return dataEnd > end ? null : { id: bytes.subarray(offset, offset + idLength), dataStart, dataEnd };
}
function hasId(item, id) {
  return item?.id.length === id.length && id.every((byte, index) => item.id[index] === byte);
}
function findVideoTrack(bytes) {
  let tracksOffset = findSequence(bytes, TRACKS_ID), tracks = tracksOffset < 0 ? null : readElement(bytes, tracksOffset, bytes.length);
  if (!tracks) return null;
  for (let offset = tracks.dataStart; offset < tracks.dataEnd; ) {
    let entry = readElement(bytes, offset, tracks.dataEnd);
    if (!entry) return null;
    if (hasId(entry, TRACK_ENTRY_ID)) {
      let number = null, type = null;
      for (let childOffset = entry.dataStart; childOffset < entry.dataEnd; ) {
        let child = readElement(bytes, childOffset, entry.dataEnd);
        if (!child) return null;
        hasId(child, TRACK_NUMBER_ID) && (number = readUnsigned(bytes, child.dataStart, child.dataEnd - child.dataStart)), hasId(child, TRACK_TYPE_ID) && (type = readUnsigned(bytes, child.dataStart, child.dataEnd - child.dataStart)), childOffset = child.dataEnd;
      }
      if (type === 1 && number) return number;
    }
    offset = entry.dataEnd;
  }
  return null;
}
function clusterStartsWithVideoKeyframe(bytes, start, end, videoTrack) {
  let clusterSizeLength = vintLength(bytes[start + CLUSTER_ID.length]), cursor = start + CLUSTER_ID.length + clusterSizeLength;
  for (; cursor < end; ) {
    let item = readElement(bytes, cursor, end);
    if (!item) return !1;
    if (hasId(item, [163])) {
      let track = readVintValue(bytes, item.dataStart);
      if (!track || item.dataStart + track.length + 2 >= item.dataEnd) return !1;
      if (track.value === videoTrack) return !!(bytes[item.dataStart + track.length + 2] & 128);
    }
    cursor = item.dataEnd;
  }
  return !1;
}
function trimToVideoKeyframe(bytes, videoTrack) {
  let clusters = findClusters(bytes), index = clusters.findIndex((cluster, position) => clusterStartsWithVideoKeyframe(
    bytes,
    cluster.offset,
    clusters[position + 1]?.offset || bytes.length,
    videoTrack
  ));
  return index < 0 ? null : index > 0 ? bytes.slice(clusters[index].offset) : bytes;
}
function findClusters(bytes) {
  let clusters = [];
  for (let offset = 0; offset <= bytes.length - CLUSTER_ID.length; offset += 1) {
    if (!isClusterAt(bytes, offset)) continue;
    let sizeLength = vintLength(bytes[offset + CLUSTER_ID.length]);
    if (!sizeLength) continue;
    let dataStart = offset + CLUSTER_ID.length + sizeLength, searchEnd = Math.min(bytes.length - 2, dataStart + 64);
    for (let cursor = dataStart; cursor < searchEnd; cursor += 1) {
      if (bytes[cursor] !== 231) continue;
      let valueLength = vintLength(bytes[cursor + 1]);
      if (!valueLength) break;
      let encodedSize = bytes[cursor + 1] & 255 >> valueLength;
      if (encodedSize < 1 || encodedSize > 6 || cursor + 2 + encodedSize > bytes.length) break;
      let valueOffset = cursor + 1 + valueLength;
      clusters.push({ offset, valueOffset, valueLength: encodedSize, timecode: readUnsigned(bytes, valueOffset, encodedSize) });
      break;
    }
    offset += CLUSTER_ID.length - 1;
  }
  return clusters;
}
async function createBoundedWebmClip(headerBlob, chunks, mimeType = "video/webm", durationMs = null) {
  if (!headerBlob || !chunks.length) return null;
  let [headerBuffer, ...selectedBuffers] = await Promise.all([
    headerBlob.arrayBuffer(),
    ...chunks.map((chunk) => chunk.blob.arrayBuffer())
  ]), headerBytes = new Uint8Array(headerBuffer), headerClusterOffset = findSequence(headerBytes, CLUSTER_ID);
  if (headerClusterOffset < 0) return null;
  let cleanHeader = headerBytes.slice(0, headerClusterOffset), videoTrack = findVideoTrack(cleanHeader);
  if (!videoTrack) return null;
  let bodyParts = selectedBuffers.map((buffer, index) => {
    let bytes = new Uint8Array(buffer);
    return chunks[index].blob === headerBlob ? bytes.slice(headerClusterOffset) : bytes;
  }), body = concatBytes(bodyParts), bodyClusters = findClusters(body);
  if (!bodyClusters.length) return null;
  let trimmedBody = trimToVideoKeyframe(body.slice(bodyClusters[0].offset), videoTrack);
  if (!trimmedBody) return null;
  let clusters = findClusters(trimmedBody);
  if (!clusters.length) return null;
  let baseTimecode = clusters[0].timecode, discardedDuration = Math.max(0, baseTimecode - bodyClusters[0].timecode), leadInMs = 80;
  clusters.forEach((cluster) => {
    writeUnsigned(trimmedBody, cluster.valueOffset, cluster.valueLength, cluster.timecode - baseTimecode + leadInMs);
  });
  let blob = new Blob([cleanHeader, trimmedBody], { type: mimeType }), adjustedDurationMs = durationMs ? Math.max(leadInMs, durationMs - discardedDuration + leadInMs) : null, durationFixed = adjustedDurationMs ? await (0, import_fix_webm_duration.default)(blob, adjustedDurationMs, { logger: !1 }) : blob;
  return addWebmIndex(durationFixed, mimeType);
}

// plugins-src/clips/webmClip.worker.js
var webmClip_worker_default = '(()=>{var q=Object.create;var M=Object.defineProperty;var J=Object.getOwnPropertyDescriptor;var Y=Object.getOwnPropertyNames;var $=Object.getPrototypeOf,Q=Object.prototype.hasOwnProperty;var X=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Z=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Y(t))!Q.call(e,r)&&r!==n&&M(e,r,{get:()=>t[r],enumerable:!(a=J(t,r))||a.enumerable});return e};var ee=(e,t,n)=>(n=e!=null?q($(e)):{},Z(t||!e||!e.__esModule?M(n,"default",{value:e,enumerable:!0}):n,e));var _=X((Se,b)=>{(function(e,t){typeof define=="function"&&define.amd?define(t):typeof b<"u"&&b.exports?b.exports=t():window.ysFixWebmDuration=t()})("fix-webm-duration",function(){var e={172351395:{name:"EBML",type:"Container"},646:{name:"EBMLVersion",type:"Uint"},759:{name:"EBMLReadVersion",type:"Uint"},754:{name:"EBMLMaxIDLength",type:"Uint"},755:{name:"EBMLMaxSizeLength",type:"Uint"},642:{name:"DocType",type:"String"},647:{name:"DocTypeVersion",type:"Uint"},645:{name:"DocTypeReadVersion",type:"Uint"},108:{name:"Void",type:"Binary"},63:{name:"CRC-32",type:"Binary"},190023271:{name:"SignatureSlot",type:"Container"},16010:{name:"SignatureAlgo",type:"Uint"},16026:{name:"SignatureHash",type:"Uint"},16037:{name:"SignaturePublicKey",type:"Binary"},16053:{name:"Signature",type:"Binary"},15963:{name:"SignatureElements",type:"Container"},15995:{name:"SignatureElementList",type:"Container"},9522:{name:"SignedElement",type:"Binary"},139690087:{name:"Segment",type:"Container"},21863284:{name:"SeekHead",type:"Container"},3515:{name:"Seek",type:"Container"},5035:{name:"SeekID",type:"Binary"},5036:{name:"SeekPosition",type:"Uint"},88713574:{name:"Info",type:"Container"},13220:{name:"SegmentUID",type:"Binary"},13188:{name:"SegmentFilename",type:"String"},1882403:{name:"PrevUID",type:"Binary"},1868715:{name:"PrevFilename",type:"String"},2013475:{name:"NextUID",type:"Binary"},1999803:{name:"NextFilename",type:"String"},1092:{name:"SegmentFamily",type:"Binary"},10532:{name:"ChapterTranslate",type:"Container"},10748:{name:"ChapterTranslateEditionUID",type:"Uint"},10687:{name:"ChapterTranslateCodec",type:"Uint"},10661:{name:"ChapterTranslateID",type:"Binary"},710577:{name:"TimecodeScale",type:"Uint"},1161:{name:"Duration",type:"Float"},1121:{name:"DateUTC",type:"Date"},15273:{name:"Title",type:"String"},3456:{name:"MuxingApp",type:"String"},5953:{name:"WritingApp",type:"String"},103:{name:"Timecode",type:"Uint"},6228:{name:"SilentTracks",type:"Container"},6359:{name:"SilentTrackNumber",type:"Uint"},39:{name:"Position",type:"Uint"},43:{name:"PrevSize",type:"Uint"},35:{name:"SimpleBlock",type:"Binary"},32:{name:"BlockGroup",type:"Container"},33:{name:"Block",type:"Binary"},34:{name:"BlockVirtual",type:"Binary"},13729:{name:"BlockAdditions",type:"Container"},38:{name:"BlockMore",type:"Container"},110:{name:"BlockAddID",type:"Uint"},37:{name:"BlockAdditional",type:"Binary"},27:{name:"BlockDuration",type:"Uint"},122:{name:"ReferencePriority",type:"Uint"},123:{name:"ReferenceBlock",type:"Int"},125:{name:"ReferenceVirtual",type:"Int"},36:{name:"CodecState",type:"Binary"},13730:{name:"DiscardPadding",type:"Int"},14:{name:"Slices",type:"Container"},104:{name:"TimeSlice",type:"Container"},76:{name:"LaceNumber",type:"Uint"},77:{name:"FrameNumber",type:"Uint"},75:{name:"BlockAdditionID",type:"Uint"},78:{name:"Delay",type:"Uint"},79:{name:"SliceDuration",type:"Uint"},72:{name:"ReferenceFrame",type:"Container"},73:{name:"ReferenceOffset",type:"Uint"},74:{name:"ReferenceTimeCode",type:"Uint"},47:{name:"EncryptedBlock",type:"Binary"},106212971:{name:"Tracks",type:"Container"},46:{name:"TrackEntry",type:"Container"},87:{name:"TrackNumber",type:"Uint"},13253:{name:"TrackUID",type:"Uint"},3:{name:"TrackType",type:"Uint"},57:{name:"FlagEnabled",type:"Uint"},8:{name:"FlagDefault",type:"Uint"},5546:{name:"FlagForced",type:"Uint"},28:{name:"FlagLacing",type:"Uint"},11751:{name:"MinCache",type:"Uint"},11768:{name:"MaxCache",type:"Uint"},254851:{name:"DefaultDuration",type:"Uint"},216698:{name:"DefaultDecodedFieldDuration",type:"Uint"},209231:{name:"TrackTimecodeScale",type:"Float"},4991:{name:"TrackOffset",type:"Int"},5614:{name:"MaxBlockAdditionID",type:"Uint"},4974:{name:"Name",type:"String"},177564:{name:"Language",type:"String"},6:{name:"CodecID",type:"String"},9122:{name:"CodecPrivate",type:"Binary"},362120:{name:"CodecName",type:"String"},13382:{name:"AttachmentLink",type:"Uint"},1742487:{name:"CodecSettings",type:"String"},1785920:{name:"CodecInfoURL",type:"String"},438848:{name:"CodecDownloadURL",type:"String"},42:{name:"CodecDecodeAll",type:"Uint"},12203:{name:"TrackOverlay",type:"Uint"},5802:{name:"CodecDelay",type:"Uint"},5819:{name:"SeekPreRoll",type:"Uint"},9764:{name:"TrackTranslate",type:"Container"},9980:{name:"TrackTranslateEditionUID",type:"Uint"},9919:{name:"TrackTranslateCodec",type:"Uint"},9893:{name:"TrackTranslateTrackID",type:"Binary"},96:{name:"Video",type:"Container"},26:{name:"FlagInterlaced",type:"Uint"},5048:{name:"StereoMode",type:"Uint"},5056:{name:"AlphaMode",type:"Uint"},5049:{name:"OldStereoMode",type:"Uint"},48:{name:"PixelWidth",type:"Uint"},58:{name:"PixelHeight",type:"Uint"},5290:{name:"PixelCropBottom",type:"Uint"},5307:{name:"PixelCropTop",type:"Uint"},5324:{name:"PixelCropLeft",type:"Uint"},5341:{name:"PixelCropRight",type:"Uint"},5296:{name:"DisplayWidth",type:"Uint"},5306:{name:"DisplayHeight",type:"Uint"},5298:{name:"DisplayUnit",type:"Uint"},5299:{name:"AspectRatioType",type:"Uint"},963876:{name:"ColourSpace",type:"Binary"},1029411:{name:"GammaValue",type:"Float"},230371:{name:"FrameRate",type:"Float"},97:{name:"Audio",type:"Container"},53:{name:"SamplingFrequency",type:"Float"},14517:{name:"OutputSamplingFrequency",type:"Float"},31:{name:"Channels",type:"Uint"},15739:{name:"ChannelPositions",type:"Binary"},8804:{name:"BitDepth",type:"Uint"},98:{name:"TrackOperation",type:"Container"},99:{name:"TrackCombinePlanes",type:"Container"},100:{name:"TrackPlane",type:"Container"},101:{name:"TrackPlaneUID",type:"Uint"},102:{name:"TrackPlaneType",type:"Uint"},105:{name:"TrackJoinBlocks",type:"Container"},109:{name:"TrackJoinUID",type:"Uint"},64:{name:"TrickTrackUID",type:"Uint"},65:{name:"TrickTrackSegmentUID",type:"Binary"},70:{name:"TrickTrackFlag",type:"Uint"},71:{name:"TrickMasterTrackUID",type:"Uint"},68:{name:"TrickMasterTrackSegmentUID",type:"Binary"},11648:{name:"ContentEncodings",type:"Container"},8768:{name:"ContentEncoding",type:"Container"},4145:{name:"ContentEncodingOrder",type:"Uint"},4146:{name:"ContentEncodingScope",type:"Uint"},4147:{name:"ContentEncodingType",type:"Uint"},4148:{name:"ContentCompression",type:"Container"},596:{name:"ContentCompAlgo",type:"Uint"},597:{name:"ContentCompSettings",type:"Binary"},4149:{name:"ContentEncryption",type:"Container"},2017:{name:"ContentEncAlgo",type:"Uint"},2018:{name:"ContentEncKeyID",type:"Binary"},2019:{name:"ContentSignature",type:"Binary"},2020:{name:"ContentSigKeyID",type:"Binary"},2021:{name:"ContentSigAlgo",type:"Uint"},2022:{name:"ContentSigHashAlgo",type:"Uint"},206814059:{name:"Cues",type:"Container"},59:{name:"CuePoint",type:"Container"},51:{name:"CueTime",type:"Uint"},55:{name:"CueTrackPositions",type:"Container"},119:{name:"CueTrack",type:"Uint"},113:{name:"CueClusterPosition",type:"Uint"},112:{name:"CueRelativePosition",type:"Uint"},50:{name:"CueDuration",type:"Uint"},4984:{name:"CueBlockNumber",type:"Uint"},106:{name:"CueCodecState",type:"Uint"},91:{name:"CueReference",type:"Container"},22:{name:"CueRefTime",type:"Uint"},23:{name:"CueRefCluster",type:"Uint"},4959:{name:"CueRefNumber",type:"Uint"},107:{name:"CueRefCodecState",type:"Uint"},155296873:{name:"Attachments",type:"Container"},8615:{name:"AttachedFile",type:"Container"},1662:{name:"FileDescription",type:"String"},1646:{name:"FileName",type:"String"},1632:{name:"FileMimeType",type:"String"},1628:{name:"FileData",type:"Binary"},1710:{name:"FileUID",type:"Uint"},1653:{name:"FileReferral",type:"Binary"},1633:{name:"FileUsedStartTime",type:"Uint"},1634:{name:"FileUsedEndTime",type:"Uint"},4433776:{name:"Chapters",type:"Container"},1465:{name:"EditionEntry",type:"Container"},1468:{name:"EditionUID",type:"Uint"},1469:{name:"EditionFlagHidden",type:"Uint"},1499:{name:"EditionFlagDefault",type:"Uint"},1501:{name:"EditionFlagOrdered",type:"Uint"},54:{name:"ChapterAtom",type:"Container"},13252:{name:"ChapterUID",type:"Uint"},5716:{name:"ChapterStringUID",type:"String"},17:{name:"ChapterTimeStart",type:"Uint"},18:{name:"ChapterTimeEnd",type:"Uint"},24:{name:"ChapterFlagHidden",type:"Uint"},1432:{name:"ChapterFlagEnabled",type:"Uint"},11879:{name:"ChapterSegmentUID",type:"Binary"},11964:{name:"ChapterSegmentEditionUID",type:"Uint"},9155:{name:"ChapterPhysicalEquiv",type:"Uint"},15:{name:"ChapterTrack",type:"Container"},9:{name:"ChapterTrackNumber",type:"Uint"},0:{name:"ChapterDisplay",type:"Container"},5:{name:"ChapString",type:"String"},892:{name:"ChapLanguage",type:"String"},894:{name:"ChapCountry",type:"String"},10564:{name:"ChapProcess",type:"Container"},10581:{name:"ChapProcessCodecID",type:"Uint"},1293:{name:"ChapProcessPrivate",type:"Binary"},10513:{name:"ChapProcessCommand",type:"Container"},10530:{name:"ChapProcessTime",type:"Uint"},10547:{name:"ChapProcessData",type:"Binary"},39109479:{name:"Tags",type:"Container"},13171:{name:"Tag",type:"Container"},9152:{name:"Targets",type:"Container"},10442:{name:"TargetTypeValue",type:"Uint"},9162:{name:"TargetType",type:"String"},9157:{name:"TagTrackUID",type:"Uint"},9161:{name:"TagEditionUID",type:"Uint"},9156:{name:"TagChapterUID",type:"Uint"},9158:{name:"TagAttachmentUID",type:"Uint"},10184:{name:"SimpleTag",type:"Container"},1443:{name:"TagName",type:"String"},1146:{name:"TagLanguage",type:"String"},1156:{name:"TagDefault",type:"Uint"},1159:{name:"TagString",type:"String"},1157:{name:"TagBinary",type:"Binary"}};function t(i,s){i.prototype=Object.create(s.prototype),i.prototype.constructor=i}function n(i,s){this.name=i||"Unknown",this.type=s||"Unknown"}n.prototype.updateBySource=function(){},n.prototype.setSource=function(i){this.source=i,this.updateBySource()},n.prototype.updateByData=function(){},n.prototype.setData=function(i){this.data=i,this.updateByData()};function a(i,s){n.call(this,i,s||"Uint")}t(a,n);function r(i){return i.length%2===1?"0"+i:i}a.prototype.updateBySource=function(){this.data="";for(var i=0;i<this.source.length;i++){var s=this.source[i].toString(16);this.data+=r(s)}},a.prototype.updateByData=function(){var i=this.data.length/2;this.source=new Uint8Array(i);for(var s=0;s<i;s++){var c=this.data.substr(s*2,2);this.source[s]=parseInt(c,16)}},a.prototype.getValue=function(){return parseInt(this.data,16)},a.prototype.setValue=function(i){this.setData(r(i.toString(16)))};function p(i,s){n.call(this,i,s||"Float")}t(p,n),p.prototype.getFloatArrayType=function(){return this.source&&this.source.length===4?Float32Array:Float64Array},p.prototype.updateBySource=function(){var i=this.source.reverse(),s=this.getFloatArrayType(),c=new s(i.buffer);this.data=c[0]},p.prototype.updateByData=function(){var i=this.getFloatArrayType(),s=new i([this.data]),c=new Uint8Array(s.buffer);this.source=c.reverse()},p.prototype.getValue=function(){return this.data},p.prototype.setValue=function(i){this.setData(i)};function o(i,s){n.call(this,i,s||"Container")}t(o,n),o.prototype.readByte=function(){return this.source[this.offset++]},o.prototype.readUint=function(){for(var i=this.readByte(),s=8-i.toString(2).length,c=i-(1<<7-s),u=0;u<s;u++)c*=256,c+=this.readByte();return c},o.prototype.updateBySource=function(){for(this.data=[],this.offset=0;this.offset<this.source.length;this.offset=c){var i=this.readUint(),s=this.readUint(),c=Math.min(this.offset+s,this.source.length),u=this.source.slice(this.offset,c),l=e[i]||{name:"Unknown",type:"Unknown"},x=n;switch(l.type){case"Container":x=o;break;case"Uint":x=a;break;case"Float":x=p;break}var f=new x(l.name,l.type);f.setSource(u),this.data.push({id:i,idHex:i.toString(16),data:f})}},o.prototype.writeUint=function(i,s){for(var c=1,u=128;i>=u&&c<8;c++,u*=128);if(!s)for(var l=u+i,x=c-1;x>=0;x--){var f=l%256;this.source[this.offset+x]=f,l=(l-f)/256}this.offset+=c},o.prototype.writeSections=function(i){this.offset=0;for(var s=0;s<this.data.length;s++){var c=this.data[s],u=c.data.source,l=u.length;this.writeUint(c.id,i),this.writeUint(l,i),i||this.source.set(u,this.offset),this.offset+=l}return this.offset},o.prototype.updateByData=function(){var i=this.writeSections("draft");this.source=new Uint8Array(i),this.writeSections()},o.prototype.getSectionById=function(i){for(var s=0;s<this.data.length;s++){var c=this.data[s];if(c.id===i)return c.data}return null};function m(i){o.call(this,"File","File"),this.setSource(i)}t(m,o),m.prototype.fixDuration=function(i,s){var c=s&&s.logger;c===void 0?c=function(g){console.log(g)}:c||(c=function(){});var u=this.getSectionById(139690087);if(!u)return c("[fix-webm-duration] Segment section is missing"),!1;var l=u.getSectionById(88713574);if(!l)return c("[fix-webm-duration] Info section is missing"),!1;var x=l.getSectionById(710577);if(!x)return c("[fix-webm-duration] TimecodeScale section is missing"),!1;var f=l.getSectionById(1161);if(f)if(f.getValue()<=0)c(`[fix-webm-duration] Duration section is present, but the value is ${f.getValue()}`),f.setValue(i);else return c(`[fix-webm-duration] Duration section is present, and the value is ${f.getValue()}`),!1;else c("[fix-webm-duration] Duration section is missing"),f=new p("Duration","Float"),f.setValue(i),l.data.push({id:1161,data:f});return x.setValue(1e6),l.updateByData(),u.updateByData(),this.updateByData(),!0},m.prototype.toBlob=function(i){return new Blob([this.source.buffer],{type:i||"video/webm"})};function y(i,s,c,u){if(typeof c=="object"&&(u=c,c=void 0),!c)return new Promise(function(x){y(i,s,x,u)});try{var l=new FileReader;l.onloadend=function(){try{var x=new m(new Uint8Array(l.result));x.fixDuration(s,u)&&(i=x.toBlob(i.type))}catch{}c(i)},l.readAsArrayBuffer(i)}catch{c(i)}}return y.default=y,y})});var N=ee(_(),1),h=[31,67,182,117],L=[24,83,128,103],te=[17,77,155,116],ne=[77,187],ae=[83,171],ie=[83,172],W=[28,83,187,107],re=[187],oe=[179],ce=[183],se=[247],pe=[241],ye=[22,84,174,107],me=[174],le=[215],ue=[131];function T(e){for(let t=1;t<=8;t+=1)if(e&128>>t-1)return t;return 0}function F(e,t,n){let a=0;for(let r=0;r<n;r+=1)a=a*256+e[t+r];return a}function P(e,t,n,a){let r=Math.max(0,Math.round(a));for(let p=n-1;p>=0;p-=1)e[t+p]=r&255,r=Math.floor(r/256)}function xe(e,t){return h.every((n,a)=>e[t+a]===n)}function S(e){let t=e.reduce((r,p)=>r+p.length,0),n=new Uint8Array(t),a=0;return e.forEach(r=>{n.set(r,a),a+=r.length}),n}function fe(e){let t=1;for(;t<8&&e>=2**(7*t)-1;)t+=1;let n=new Uint8Array(t),a=e;for(let r=t-1;r>=0;r-=1)n[r]=a&255,a=Math.floor(a/256);return n[0]|=128>>t-1,n}function I(e,t=null){let n=t||1;if(!t)for(;n<8&&e>=2**(8*n);)n+=1;let a=new Uint8Array(n);return P(a,0,n,e),a}function d(e,t){return S([Uint8Array.from(e),fe(t.length),t])}function A(e,t,n=0){for(let a=n;a<=e.length-t.length;a+=1)if(t.every((r,p)=>e[a+p]===r))return a;return-1}function de(e){let t=A(e,L);if(t<0)return null;let n=t+L.length,a=T(e[n]);return a?{sizeOffset:n,sizeLength:a,dataStart:n+a}:null}function O(e,t,n,a){if(a>2**(7*n)-2)throw new RangeError("WebM element size overflow");P(e,t,n,a),e[t]|=128>>n-1}function V(e){let t=d(ne,S([d(ae,Uint8Array.from(W)),d(ie,I(e,8))]));return d(te,t)}function he(e,t,n,a){let r=e.map(p=>{let o=d(ce,S([d(se,I(t)),d(pe,I(n+p.offset-a))]));return d(re,S([d(oe,I(p.timecode)),o]))});return d(W,S(r))}async function ge(e,t="video/webm"){let n=new Uint8Array(await e.arrayBuffer()),a=de(n),r=A(n,h,a?.dataStart||0);if(!a||r<0)return e;let p=n.slice(0,r),o=n.slice(r),m=v(o);if(!m.length)return e;let y=z(p);if(!y)return e;m.forEach((g,U)=>{let D=g.offset+h.length,B=T(o[D]),w=m[U+1]?.offset||o.length;O(o,D,B,w-D-B)});let i=m.filter((g,U)=>H(o,g.offset,m[U+1]?.offset||o.length,y));if(!i.length)return e;let s=V(0),c=p.length+s.length,u=he(i,y,c,a.dataStart),l=c+o.length-a.dataStart,x=V(l),f=S([p,x,o,u]);return O(f,a.sizeOffset,a.sizeLength,f.length-a.dataStart),new Blob([f],{type:t})}function K(e,t){let n=T(e[t]);if(!n||t+n>e.length)return null;let a=e[t]&255>>n;for(let r=1;r<n;r+=1)a=a*256+e[t+r];return{length:n,value:a}}function E(e,t,n){let a=T(e[t]);if(!a||t+a>=n)return null;let r=K(e,t+a);if(!r)return null;let p=t+a+r.length,o=p+r.value;return o>n?null:{id:e.subarray(t,t+a),dataStart:p,dataEnd:o}}function k(e,t){return e?.id.length===t.length&&t.every((n,a)=>e.id[a]===n)}function z(e){let t=A(e,ye),n=t<0?null:E(e,t,e.length);if(!n)return null;for(let a=n.dataStart;a<n.dataEnd;){let r=E(e,a,n.dataEnd);if(!r)return null;if(k(r,me)){let p=null,o=null;for(let m=r.dataStart;m<r.dataEnd;){let y=E(e,m,r.dataEnd);if(!y)return null;k(y,le)&&(p=F(e,y.dataStart,y.dataEnd-y.dataStart)),k(y,ue)&&(o=F(e,y.dataStart,y.dataEnd-y.dataStart)),m=y.dataEnd}if(o===1&&p)return p}a=r.dataEnd}return null}function H(e,t,n,a){let r=T(e[t+h.length]),p=t+h.length+r;for(;p<n;){let o=E(e,p,n);if(!o)return!1;if(k(o,[163])){let m=K(e,o.dataStart);if(!m||o.dataStart+m.length+2>=o.dataEnd)return!1;if(m.value===a)return!!(e[o.dataStart+m.length+2]&128)}p=o.dataEnd}return!1}function Ue(e,t){let n=v(e),a=n.findIndex((r,p)=>H(e,r.offset,n[p+1]?.offset||e.length,t));return a<0?null:a>0?e.slice(n[a].offset):e}function v(e){let t=[];for(let n=0;n<=e.length-h.length;n+=1){if(!xe(e,n))continue;let a=T(e[n+h.length]);if(!a)continue;let r=n+h.length+a,p=Math.min(e.length-2,r+64);for(let o=r;o<p;o+=1){if(e[o]!==231)continue;let m=T(e[o+1]);if(!m)break;let y=e[o+1]&255>>m;if(y<1||y>6||o+2+y>e.length)break;let i=o+1+m;t.push({offset:n,valueOffset:i,valueLength:y,timecode:F(e,i,y)});break}n+=h.length-1}return t}async function G(e,t,n="video/webm",a=null){if(!e||!t.length)return null;let[r,...p]=await Promise.all([e.arrayBuffer(),...t.map(C=>C.blob.arrayBuffer())]),o=new Uint8Array(r),m=A(o,h);if(m<0)return null;let y=o.slice(0,m),i=z(y);if(!i)return null;let s=p.map((C,j)=>{let R=new Uint8Array(C);return t[j].blob===e?R.slice(m):R}),c=S(s),u=v(c);if(!u.length)return null;let l=Ue(c.slice(u[0].offset),i);if(!l)return null;let x=v(l);if(!x.length)return null;let f=x[0].timecode,g=Math.max(0,f-u[0].timecode),U=80;x.forEach(C=>{P(l,C.valueOffset,C.valueLength,C.timecode-f+U)});let D=new Blob([y,l],{type:n}),B=a?Math.max(U,a-g+U):null,w=B?await(0,N.default)(D,B,{logger:!1}):D;return ge(w,n)}self.onmessage=async({data:e})=>{let{id:t,headerBlob:n,chunks:a,mimeType:r,durationMs:p}=e;try{let o=await G(n,a,r,p);self.postMessage({id:t,blob:o})}catch(o){self.postMessage({id:t,error:o instanceof Error?o.message:String(o)})}};})();\n';

// plugins-src/clips/webmClipClient.js
var worker = null, nextRequestId = 1, pendingRequests = /* @__PURE__ */ new Map();
function rejectPending(error) {
  pendingRequests.forEach(({ reject }) => reject(error)), pendingRequests.clear();
}
function getWorker() {
  return worker || (worker = new Worker(URL.createObjectURL(new Blob([webmClip_worker_default], { type: "text/javascript" }))), worker.onmessage = ({ data }) => {
    let request = pendingRequests.get(data.id);
    request && (pendingRequests.delete(data.id), data.error ? request.reject(new Error(data.error)) : request.resolve(data.blob));
  }, worker.onerror = (event) => {
    let error = new Error(event.message || "Replay worker failed");
    rejectPending(error), worker?.terminate(), worker = null;
  }, worker);
}
function createBoundedWebmClipOffThread(headerBlob, chunks, mimeType, durationMs) {
  if (typeof Worker > "u") return createBoundedWebmClip(headerBlob, chunks, mimeType, durationMs);
  let id = nextRequestId;
  return nextRequestId += 1, new Promise((resolve, reject) => {
    pendingRequests.set(id, { resolve, reject }), getWorker().postMessage({ id, headerBlob, chunks, mimeType, durationMs });
  });
}

// plugins-src/clips/videoBuffer.js
var CLUSTER_ID2 = [31, 67, 182, 117];
function hasCluster(bytes) {
  for (let i = 0; i + CLUSTER_ID2.length <= bytes.length; i++)
    if (CLUSTER_ID2.every((value, j) => bytes[i + j] === value)) return !0;
  return !1;
}
function selectMimeType() {
  return ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"].find((type) => MediaRecorder.isTypeSupported(type)) || "";
}
var isVideoSupported = () => typeof MediaRecorder < "u" && typeof HTMLCanvasElement < "u" && !!HTMLCanvasElement.prototype.captureStream;
function startVideoBuffer(canvas, audio, seconds) {
  let canvasStream = canvas.captureStream(30), chunks = [], header = null, recorder = null, type = "video/webm", watchdog = null, headerTimer = null, record = (withAudio2) => {
    let tracks = [...canvasStream.getVideoTracks(), ...withAudio2 ? audio?.getAudioTracks?.() ?? [] : []], mimeType = selectMimeType(), next = new MediaRecorder(new MediaStream(tracks), {
      ...mimeType ? { mimeType } : {},
      videoBitsPerSecond: 25e5,
      videoKeyFrameIntervalDuration: 2e3
    });
    type = next.mimeType || mimeType || "video/webm", chunks = [], header = null;
    let headParts = [], readHeader = async () => {
      let blob = new Blob(headParts, { type });
      !header && recorder === next && hasCluster(new Uint8Array(await blob.arrayBuffer())) && (header = { blob, time: Date.now() });
    };
    next.ondataavailable = (event) => {
      if (!event.data?.size || recorder !== next) return;
      let now = Date.now(), chunk = { blob: event.data, time: now };
      header || (headParts.push(event.data), readHeader()), chunks.push(chunk);
      let cutoff = now - (Math.max(5, Number(seconds()) || 15) + 3) * 1e3;
      chunks = chunks.filter((item) => item.time >= cutoff);
    }, recorder = next, next.start(1e3), clearTimeout(headerTimer), headerTimer = setTimeout(() => {
      next.state === "recording" && next.requestData();
    }, 60);
  }, stopRecorder = () => {
    recorder && (recorder.ondataavailable = null, recorder.state !== "inactive" && recorder.stop(), recorder = null);
  }, withAudio = !!audio?.getAudioTracks?.().length;
  return record(withAudio), withAudio && (watchdog = setTimeout(() => {
    chunks.length > 1 || (console.warn("clips: the video with sound is not recording; recording it without sound"), stopRecorder(), record(!1));
  }, 3e3)), {
    async save(wantedSeconds = seconds()) {
      let durationMs = Math.max(1, Number(wantedSeconds) || 15) * 1e3, cutoff = Date.now() - durationMs, selected = chunks.filter((chunk) => chunk.time >= cutoff);
      if (!selected.length || !header) return null;
      let availableMs = selected.length > 1 ? selected[selected.length - 1].time - selected[0].time + 1e3 : 1e3, blob = await createBoundedWebmClipOffThread(header.blob, selected, type, Math.min(durationMs, availableMs));
      return blob?.size ? { blob, mimeType: type } : null;
    },
    stop() {
      clearTimeout(headerTimer), clearTimeout(watchdog), stopRecorder(), canvasStream.getTracks().forEach((track) => track.stop()), chunks = [], header = null;
    }
  };
}

// plugins-src/clips/gifWorkers.js
function outSize(width, sw, sh) {
  let w = Math.max(2, Math.min(width, sw) & -2);
  return [w, Math.max(2, Math.round(sh * w / sw) & -2)];
}
function stepCrop(cur, tgt, dt) {
  if (!cur) return { cx: tgt.cx, cy: tgt.cy, w: tgt.w, h: tgt.h };
  let k = tgt.smooth ? 1 - Math.exp(-dt / 150) : 1;
  return { cx: cur.cx + (tgt.cx - cur.cx) * k, cy: cur.cy + (tgt.cy - cur.cy) * k, w: tgt.w, h: tgt.h };
}
function cropRect(c, sw, sh) {
  let cw = Math.min(sw, Math.max(2, Math.round(c.w * sw))), ch = Math.min(sh, Math.max(2, Math.round(c.h * sh))), sx = Math.min(Math.max(Math.round(c.cx * sw - cw / 2), 0), sw - cw), sy = Math.min(Math.max(Math.round(c.cy * sh - ch / 2), 0), sh - ch);
  return [sx, sy, cw, ch];
}
function captureWorker() {
  let cfg = { fps: 25, seconds: 8, width: 640, resize: "medium", maxBytes: 419430400 }, frames = [], active = !1, score = null, chat = [], target = { cx: 0.5, cy: 0.5, w: 1, h: 1, smooth: !1 }, cur = null, lastMt = 0, useTs = null, sentFirst = !1, bytes = 1, rec = 0, effFps = 25, drop = () => {
    for (let f of frames) f.bmp.close();
    frames = [], lastMt = 0;
  }, trim = () => {
    let max = Math.max(2, Math.floor(cfg.maxBytes / bytes));
    for (; frames.length > max; ) frames.shift().bmp.close();
    for (; frames.length > 2 && rec - frames[0].rec > cfg.seconds * 1e3; ) frames.shift().bmp.close();
  };
  function push(bmp, mt, w, h, dt) {
    frames.length && (frames[0].w !== w || frames[0].h !== h) && drop(), bytes = w * h * 4, rec += dt, frames.push({ bmp, t: Date.now(), mt, w, h, score, rec }), trim();
  }
  async function fromVideo(frame) {
    if (sentFirst || (sentFirst = !0, self.postMessage({ type: "first" })), !active) return;
    useTs === null && (useTs = frame.timestamp > 0);
    let mt = useTs ? frame.timestamp / 1e3 : performance.now(), sw = frame.displayWidth, sh = frame.displayHeight;
    if (!sw || !sh) return;
    let [ow, oh] = outSize(cfg.width, sw, sh), maxFrames = Math.floor(cfg.maxBytes / (ow * oh * 4) * 0.9);
    effFps = Math.max(2, Math.min(cfg.fps, maxFrames / cfg.seconds));
    let iv = 1e3 / effFps;
    if (lastMt && mt - lastMt < iv * 0.75) return;
    let dt = lastMt ? Math.min(mt - lastMt, iv * 3) : iv;
    lastMt = mt, cur = stepCrop(cur, target, dt);
    let [sx, sy, cw, ch] = cropRect(cur, sw, sh), bmp = await createImageBitmap(frame, sx, sy, cw, ch, { resizeWidth: ow, resizeHeight: oh, resizeQuality: cfg.resize });
    push(bmp, mt, ow, oh, dt);
  }
  async function pump(readable) {
    let reader = readable.getReader();
    try {
      for (; ; ) {
        let r = await reader.read();
        if (r.done) break;
        let frame = r.value;
        try {
          await fromVideo(frame);
        } catch {
        } finally {
          frame.close();
        }
      }
    } catch (e) {
      self.postMessage({ type: "error", message: String(e && e.message || e) });
    }
  }
  self.onmessage = ({ data: m }) => {
    switch (m.cmd) {
      case "cfg":
        cfg = Object.assign({}, cfg, m.cfg), trim();
        break;
      case "stream":
        pump(m.readable);
        break;
      case "frame":
        active ? push(m.bmp, m.mt, m.w, m.h, m.dt) : m.bmp.close();
        break;
      case "active":
        active = m.on, m.on || (lastMt = 0);
        break;
      case "crop":
        target = m.crop;
        break;
      case "score":
        score = m.score;
        break;
      case "chat":
        chat.push({ t: m.t, text: m.text }), chat.length > 100 && chat.shift();
        break;
      case "clear":
        drop();
        break;
      case "take": {
        let list = frames.map((f) => ({ bmp: f.bmp, t: f.t, mt: f.mt, score: f.score })), span = frames.length ? (rec - frames[0].rec) / 1e3 + 1 / effFps : 0;
        frames = [], lastMt = 0, self.postMessage({ type: "clip", frames: list, chat: chat.slice(), fps: effFps, span }, list.map((f) => f.bmp));
        break;
      }
    }
  };
}
function makeEncoder() {
  let QUALITY = [
    { bits: 5, tol: 28, km: 0, samples: 8 },
    { bits: 5, tol: 20, km: 0, samples: 10 },
    { bits: 6, tol: 14, km: 1, samples: 14 },
    { bits: 6, tol: 9, km: 2, samples: 18 },
    { bits: 6, tol: 4, km: 2, samples: 24 }
  ], WR = 2, WG = 4, WB = 3;
  return function({ w, h, n, read, delays, quality, onProgress }) {
    let Q = QUALITY[Math.min(5, Math.max(1, quality | 0)) - 1], qb = Q.bits, SH = 8 - qb, S2 = 2 * qb, NB = 1 << 3 * qb, MASK = (1 << qb) - 1, total = w * h, cnt = new Uint32Array(NB), sr = new Float64Array(NB), sg = new Float64Array(NB), sb = new Float64Array(NB), want = Math.min(n, Q.samples);
    for (let s = 0; s < want; s++) {
      let d = read(want === 1 ? 0 : Math.round(s * (n - 1) / (want - 1)));
      for (let p = 0; p < total; p++) {
        let c = d[p], r = c & 255, g = c >> 8 & 255, b = c >> 16 & 255, k = r >> SH << S2 | g >> SH << qb | b >> SH;
        cnt[k]++, sr[k] += r, sg[k] += g, sb[k] += b;
      }
    }
    let keys = [];
    for (let k = 0; k < NB; k++) cnt[k] && keys.push(k);
    function mkBox(list) {
      let r0 = MASK, r1 = 0, g0 = MASK, g1 = 0, b0 = MASK, b1 = 0, tot = 0;
      for (let i = 0; i < list.length; i++) {
        let k = list[i], r = k >> S2, g = k >> qb & MASK, b = k & MASK;
        r < r0 && (r0 = r), r > r1 && (r1 = r), g < g0 && (g0 = g), g > g1 && (g1 = g), b < b0 && (b0 = b), b > b1 && (b1 = b), tot += cnt[k];
      }
      let rr = r1 - r0, gr = g1 - g0, br = b1 - b0, axis = rr >= gr && rr >= br ? 0 : gr >= br ? 1 : 2, range = axis === 0 ? rr : axis === 1 ? gr : br;
      return { list, axis, tot, score: list.length > 1 && range > 0 ? range * Math.sqrt(tot) : 0 };
    }
    let boxes = [mkBox(keys)];
    for (; boxes.length < 255; ) {
      let bi = -1, bs = 0;
      for (let i = 0; i < boxes.length; i++)
        boxes[i].score > bs && (bs = boxes[i].score, bi = i);
      if (bi < 0) break;
      let b = boxes[bi], sh = b.axis === 0 ? S2 : b.axis === 1 ? qb : 0, list = b.list.sort((x, y) => (x >> sh & MASK) - (y >> sh & MASK)), half = b.tot / 2, cut = 0;
      for (; cut < list.length - 1 && half > 0; ) half -= cnt[list[cut++]];
      cut = Math.max(1, cut), boxes[bi] = mkBox(list.slice(0, cut)), boxes.push(mkBox(list.slice(cut)));
    }
    let pc = boxes.length, pr = new Float64Array(pc), pg = new Float64Array(pc), pb = new Float64Array(pc);
    if (boxes.forEach((box, i) => {
      let R = 0, G = 0, B = 0, N = 0;
      for (let k of box.list)
        R += sr[k], G += sg[k], B += sb[k], N += cnt[k];
      pr[i] = R / N, pg[i] = G / N, pb[i] = B / N;
    }), Q.km) {
      let nk = keys.length, kr = new Float32Array(nk), kg = new Float32Array(nk), kb = new Float32Array(nk), kw = new Float32Array(nk);
      for (let j = 0; j < nk; j++) {
        let k = keys[j];
        kw[j] = cnt[k], kr[j] = sr[k] / cnt[k], kg[j] = sg[k] / cnt[k], kb[j] = sb[k] / cnt[k];
      }
      for (let it = 0; it < Q.km; it++) {
        let ar = new Float64Array(pc), ag = new Float64Array(pc), ab = new Float64Array(pc), an = new Float64Array(pc);
        for (let j = 0; j < nk; j++) {
          let best = 0, bd = 1 / 0;
          for (let i = 0; i < pc; i++) {
            let dr = kr[j] - pr[i], dg = kg[j] - pg[i], db = kb[j] - pb[i], d = WR * dr * dr + WG * dg * dg + WB * db * db;
            d < bd && (bd = d, best = i);
          }
          ar[best] += kr[j] * kw[j], ag[best] += kg[j] * kw[j], ab[best] += kb[j] * kw[j], an[best] += kw[j];
        }
        for (let i = 0; i < pc; i++)
          an[i] && (pr[i] = ar[i] / an[i], pg[i] = ag[i] / an[i], pb[i] = ab[i] / an[i]);
      }
    }
    let palette = new Uint8Array(768), palR = new Int16Array(256), palG = new Int16Array(256), palB = new Int16Array(256);
    for (let i = 0; i < pc; i++)
      palR[i] = Math.round(pr[i]), palG[i] = Math.round(pg[i]), palB[i] = Math.round(pb[i]), palette[i * 3] = palR[i], palette[i * 3 + 1] = palG[i], palette[i * 3 + 2] = palB[i];
    let lut = new Int16Array(NB).fill(-1), halfBin = SH ? 1 << SH - 1 : 0;
    function near(k) {
      let r, g, b;
      cnt[k] ? (r = sr[k] / cnt[k], g = sg[k] / cnt[k], b = sb[k] / cnt[k]) : (r = (k >> S2 << SH) + halfBin, g = ((k >> qb & MASK) << SH) + halfBin, b = ((k & MASK) << SH) + halfBin);
      let best = 0, bd = 1 / 0;
      for (let i = 0; i < pc; i++) {
        let dr = r - palR[i], dg = g - palG[i], db = b - palB[i], d = WR * dr * dr + WG * dg * dg + WB * db * db;
        d < bd && (bd = d, best = i);
      }
      return lut[k] = best;
    }
    let out = new Uint8Array(1 << 20), len = 0, ensure = (m) => {
      if (len + m <= out.length) return;
      let size = out.length * 2;
      for (; size < len + m; ) size *= 2;
      let bigger = new Uint8Array(size);
      bigger.set(out.subarray(0, len)), out = bigger;
    }, byte = (v) => {
      ensure(1), out[len++] = v;
    }, word = (v) => {
      byte(v & 255), byte(v >> 8 & 255);
    }, bytes = (a) => {
      for (let i = 0; i < a.length; i++) byte(a[i]);
    }, HB = 14, HS = 1 << HB, hk = new Int32Array(HS), hv = new Uint16Array(HS), blk = new Uint8Array(255);
    function lzw(px, count) {
      byte(8);
      let bl = 0, acc = 0, nb = 0, size = 9, next = 258, flush = () => {
        ensure(256), out[len++] = bl;
        for (let i = 0; i < bl; i++) out[len++] = blk[i];
        bl = 0;
      }, emit = (code) => {
        for (acc |= code << nb, nb += size; nb >= 8; )
          blk[bl++] = acc & 255, acc >>>= 8, nb -= 8, bl === 255 && flush();
      };
      hk.fill(0), emit(256);
      let prefix = px[0];
      for (let i = 1; i < count; i++) {
        let k = px[i], key = prefix << 8 | k, h2 = Math.imul(key, 2654435761) >>> 32 - HB, code = -1;
        for (; ; ) {
          let e = hk[h2];
          if (e === 0) break;
          if (e === key + 1) {
            code = hv[h2];
            break;
          }
          h2 = h2 + 1 & HS - 1;
        }
        if (code >= 0) {
          prefix = code;
          continue;
        }
        emit(prefix), next === 4096 ? (emit(256), hk.fill(0), next = 258, size = 9) : (next >= 1 << size && size++, hk[h2] = key + 1, hv[h2] = next++), prefix = k;
      }
      emit(prefix), emit(257), nb > 0 && (blk[bl++] = acc & 255), bl && flush(), byte(0);
    }
    bytes([71, 73, 70, 56, 57, 97]), word(w), word(h), bytes([247, 0, 0]), bytes(palette), bytes([33, 255, 11, 78, 69, 84, 83, 67, 65, 80, 69, 50, 46, 48, 3, 1, 0, 0, 0]);
    let praw = new Uint32Array(total), pidx = new Uint8Array(total), outIdx = new Uint8Array(total), sub = new Uint8Array(total), tol2 = Q.tol * Q.tol * (WR + WG + WB);
    for (let f = 0; f < n; f++) {
      let d = read(f), x0 = w, x1 = -1, y0 = h, y1 = -1;
      if (f === 0) {
        for (let p = 0; p < total; p++) {
          let c = d[p], k = (c & 255) >> SH << S2 | (c >> 8 & 255) >> SH << qb | (c >> 16 & 255) >> SH, idx = lut[k];
          idx < 0 && (idx = near(k)), outIdx[p] = idx, pidx[p] = idx, praw[p] = c;
        }
        x0 = 0, y0 = 0, x1 = w - 1, y1 = h - 1;
      } else
        for (let y = 0, p = 0; y < h; y++)
          for (let x = 0; x < w; x++, p++) {
            let c = d[p];
            if (c === praw[p]) {
              outIdx[p] = 255;
              continue;
            }
            praw[p] = c;
            let r = c & 255, g = c >> 8 & 255, b = c >> 16 & 255, k = r >> SH << S2 | g >> SH << qb | b >> SH, idx = lut[k];
            idx < 0 && (idx = near(k));
            let pi = pidx[p];
            if (idx === pi) {
              outIdx[p] = 255;
              continue;
            }
            if (tol2) {
              let dr = r - palR[pi], dg = g - palG[pi], db = b - palB[pi];
              if (WR * dr * dr + WG * dg * dg + WB * db * db <= tol2) {
                outIdx[p] = 255;
                continue;
              }
            }
            outIdx[p] = idx, pidx[p] = idx, x < x0 && (x0 = x), x > x1 && (x1 = x), y < y0 && (y0 = y), y > y1 && (y1 = y);
          }
      let bx = 0, by = 0, bw = 1, bh = 1;
      if (x1 < 0)
        sub[0] = 255;
      else {
        bx = x0, by = y0, bw = x1 - x0 + 1, bh = y1 - y0 + 1;
        let o = 0;
        for (let y = y0; y <= y1; y++)
          sub.set(outIdx.subarray(y * w + x0, y * w + x1 + 1), o), o += bw;
      }
      bytes([33, 249, 4, 5]), word(delays[f]), bytes([255, 0]), byte(44), word(bx), word(by), word(bw), word(bh), byte(0), lzw(sub, bw * bh), onProgress && f % 8 === 0 && onProgress(f / n);
    }
    return byte(59), out.slice(0, len);
  };
}
function encoderWorker() {
  let encodeGif = makeEncoder(), FONT = "'Arial Black','Arial Bold',Gadget,sans-serif";
  function delaysOf(frames, fps) {
    let nominal = 1e3 / fps, res = [], real = 0, shown = 0;
    for (let i = 0; i < frames.length; i++) {
      let dt = i < frames.length - 1 ? frames[i + 1].mt - frames[i].mt : nominal;
      dt > 0 || (dt = nominal), real += Math.min(dt, nominal * 3) / 10;
      let d = Math.max(2, Math.round(real) - shown);
      shown += d, res.push(d);
    }
    return res;
  }
  function rounded(ctx, x, y, s, r, color) {
    ctx.fillStyle = color, ctx.beginPath(), ctx.moveTo(x + r, y), ctx.arcTo(x + s, y, x + s, y + s, r), ctx.arcTo(x + s, y + s, x, y + s, r), ctx.arcTo(x, y + s, x, y, r), ctx.arcTo(x, y, x + s, y, r), ctx.closePath(), ctx.fill();
  }
  function drawBar(ctx, w, s, tMs, k) {
    ctx.save(), ctx.font = "900 20px " + FONT, ctx.textBaseline = "middle";
    let dash = ctx.measureText("-").width, colon = ctx.measureText(":").width, ot = ctx.measureText("OVERTIME!").width, board = 58 + dash + 35 + 23, bw = 5 + board + 100 + ot + 20 + 60 + colon + 5;
    ctx.translate(Math.round((w - bw * k) / 2), 0), ctx.scale(k, k), ctx.fillStyle = "#1b2328", ctx.beginPath(), ctx.moveTo(0, 0), ctx.lineTo(bw, 0), ctx.lineTo(bw, 30), ctx.arcTo(bw, 35, bw - 5, 35, 5), ctx.lineTo(5, 35), ctx.arcTo(0, 35, 0, 30, 5), ctx.closePath(), ctx.fill();
    let cy = 18.5;
    rounded(ctx, 5, 6, 23, 5, "#e56e56"), rounded(ctx, 5 + board - 23, 6, 23, 5, "#5689e5"), ctx.fillStyle = "#fff", ctx.textAlign = "center", ctx.fillText(s.red, 28 + 17.5, cy, 35), ctx.fillText(s.blue, 63 + dash + 17.5, cy, 35), ctx.textAlign = "left", ctx.fillText("-", 63, cy);
    let tx = 5 + board + 100;
    s.ot && ctx.fillText("OVERTIME!", tx, cy);
    let dx = tx + ot + 20, mm = String(s.min % 100).padStart(2, "0"), ss = String(s.sec % 60).padStart(2, "0"), cells = [
      [mm[0], dx + 7.5],
      [mm[1], dx + 22.5],
      [ss[0], dx + 30 + colon + 7.5],
      [ss[1], dx + 30 + colon + 22.5]
    ], warn = s.warn ? (() => {
      let ph = tMs % 600 / 300;
      return ph < 1 ? ph : 2 - ph;
    })() : 0;
    ctx.textAlign = "center";
    for (let [ch, x] of cells) ctx.fillText(ch, x, cy);
    if (ctx.textAlign = "left", ctx.fillText(":", dx + 30, cy), warn > 0) {
      ctx.globalAlpha = warn, ctx.fillStyle = "#ff8080", ctx.textAlign = "center";
      for (let [ch, x] of cells) ctx.fillText(ch, x, cy);
      ctx.textAlign = "left", ctx.fillText(":", dx + 30, cy);
    }
    ctx.restore();
  }
  function drawChat(ctx, w, h, lines) {
    let u = w / 640;
    ctx.save(), ctx.font = "bold " + Math.round(12 * u) + "px Arial, sans-serif", ctx.textBaseline = "middle", ctx.textAlign = "left", lines.forEach((line, i) => {
      let y = h - (lines.length - i) * 17 * u - 4 * u;
      ctx.fillStyle = "rgba(0,0,0,0.55)", ctx.fillRect(4 * u, y, 300 * u, 16 * u), ctx.fillStyle = "#fff", ctx.fillText(line, 8 * u, y + 8.5 * u, 292 * u);
    }), ctx.restore();
  }
  self.onmessage = ({ data: { frames, chat, opts } }) => {
    try {
      let w = frames[0].bmp.width, h = frames[0].bmp.height, ctx = new OffscreenCanvas(w, h).getContext("2d", { willReadFrequently: !0 }), k = w / 1020 * opts.scoreScale, read = (i) => {
        let f = frames[i];
        if (ctx.fillStyle = "#000", ctx.fillRect(0, 0, w, h), ctx.drawImage(f.bmp, 0, 0, w, h), opts.score && f.score && drawBar(ctx, w, f.score, f.mt, k), opts.chat) {
          let lines = chat.filter((m) => m.t <= f.t && f.t - m.t < 1e4).slice(-5).map((m) => m.text);
          lines.length && drawChat(ctx, w, h, lines);
        }
        return new Uint32Array(ctx.getImageData(0, 0, w, h).data.buffer);
      }, gif2 = encodeGif({
        w,
        h,
        n: frames.length,
        read,
        delays: delaysOf(frames, Math.min(50, opts.fps)),
        quality: opts.quality,
        onProgress: (p) => self.postMessage({ progress: p })
      });
      frames.forEach((f) => f.bmp.close()), self.postMessage({ gif: gif2 }, [gif2.buffer]);
    } catch (e) {
      self.postMessage({ error: String(e && e.message || e) });
    }
  };
}
var WORKER_SHARED = "const outSize=" + outSize + ";const stepCrop=" + stepCrop + ";const cropRect=" + cropRect + ";", CAPTURE_SRC = WORKER_SHARED + "(" + captureWorker + ")()", ENCODER_SRC = "const makeEncoder=" + makeEncoder + ";(" + encoderWorker + ")()";

// plugins-src/clips/gifRecorder.js
var FULL = { cx: 0.5, cy: 0.5, w: 1, h: 1, smooth: !1 }, ZOOM_LEVELS = [1, 1.25, 1.5, 1.75, 2, 2.25, 2.5], clamp = (v, a, b) => v < a ? a : v > b ? b : v;
function spawn(src) {
  let url = URL.createObjectURL(new Blob([src], { type: "text/javascript" })), worker2 = new Worker(url);
  return URL.revokeObjectURL(url), worker2;
}
function isGifSupported() {
  return typeof Worker < "u" && typeof OffscreenCanvas < "u" && typeof createImageBitmap == "function";
}
function createGifRecorder(app) {
  let cap = null, capMode = null, source = null, track = null, offOverlay = null, enc = null, pending = null, gotFrame = !1, activeSince = 0, active = !1, sentScore = "", sentCrop = null, sentCfg = "", sentFps = 0, lastTarget = FULL, tickTimer = 0, tickMs = 0, vars = () => app.variables, seconds = () => clamp(vars().gifSeconds | 0 || 8, 2, 30), gameCanvas = () => {
    let c = app.gameCanvas ?? document.querySelector(".game-state-view canvas:not(.plugin-overlay)");
    return c && c.width && c.height && c.clientWidth ? c : null;
  };
  function cfgOf() {
    let v = vars();
    return {
      fps: clamp(v.gifFps | 0 || 25, 5, 50),
      seconds: seconds(),
      width: clamp(v.gifWidth | 0 || 640, 320, 1280),
      resize: v.gifQuality >= 5 ? "high" : "medium",
      maxBytes: clamp(v.gifMaxMemory | 0 || 384, 64, 2048) * 1048576
    };
  }
  function cropTarget() {
    let room = app.room, gs = room?.gameState, r = room?.renderer, src = source;
    if (!gs || !r || typeof r.mapToCanvas != "function" || !src || !src.clientWidth) return FULL;
    let a = r.mapToCanvas(0, 0), b = r.mapToCanvas(100, 0);
    if (!a || !b) return FULL;
    let v = vars(), current = Math.abs(b.x - a.x) / 100 * (src.width / src.clientWidth), target = ZOOM_LEVELS[clamp(v.gifZoom | 0 || 2, 1, 7) - 1], st = gs.stadium || room.stadium, widest = st && st.width ? src.width / (2 * st.width + 100) : 0, zoom = current > 0 ? Math.max(1, Math.max(target, widest) / current) : 1, w = 1 / zoom, cx = 0.5, cy = 0.5, smooth = !1, ball = gs.physicsState?.discs?.[0];
    if (zoom > 1 && v.gifBallCamera && ball) {
      let p = r.mapToCanvas(ball.pos.x, ball.pos.y);
      p && (cx = p.x / src.clientWidth, cy = p.y / src.clientHeight, smooth = !0);
    }
    return { cx, cy, w, h: w, smooth };
  }
  function scoreOf(gs) {
    let E = gs.timeElapsed | 0, limit = 60 * (gs.timeLimit || 0);
    return {
      red: String(gs.redScore | 0),
      blue: String(gs.blueScore | 0),
      min: Math.floor(E / 60),
      sec: E % 60,
      ot: limit > 0 && E > limit,
      warn: limit > 0 && E < limit && E > limit - 30
    };
  }
  function tick() {
    let room = app.room;
    if (!cap || !room) return;
    let gs = room.gameState, paused = typeof room.isGamePaused == "function" ? room.isGamePaused() : !!gs && gs.pauseGameTickCounter === 120, on = !!gs && !paused;
    if (on !== active && (active = on, activeSince = on ? performance.now() : 0, cap.postMessage({ cmd: "active", on })), !gs) return;
    if (vars().gifScore !== !1) {
      let s = scoreOf(gs), key = `${s.red}|${s.blue}|${s.min}|${s.sec}|${s.ot}|${s.warn}`;
      key !== sentScore && (sentScore = key, cap.postMessage({ cmd: "score", score: s }));
    }
    let t = cropTarget();
    lastTarget = t;
    let o = sentCrop;
    (!o || Math.abs(o.cx - t.cx) > 5e-4 || Math.abs(o.cy - t.cy) > 5e-4 || Math.abs(o.w - t.w) > 5e-4 || o.smooth !== t.smooth) && (sentCrop = t, cap.postMessage({ cmd: "crop", crop: t }));
  }
  function setTickRate(ms) {
    ms !== tickMs && (tickMs = ms, clearInterval(tickTimer), tickTimer = ms ? setInterval(tick, ms) : 0);
  }
  function startOverlayMode() {
    capMode = "overlay";
    let last = 0, cur = null;
    offOverlay = app.addOverlay(() => {
      if (!cap || !active || !source) return;
      let cfg = cfgOf(), iv = 1e3 / cfg.fps, now = performance.now();
      if (now - last < iv - 2) return;
      let dt = last ? Math.min(now - last, iv * 3) : iv;
      last = now;
      let src = source;
      if (!src.isConnected || !src.width) return;
      let [ow, oh] = outSize(cfg.width, src.width, src.height);
      cur = stepCrop(cur, lastTarget, dt);
      let [sx, sy, cw, ch] = cropRect(cur, src.width, src.height);
      createImageBitmap(src, sx, sy, cw, ch, { resizeWidth: ow, resizeHeight: oh, resizeQuality: cfg.resize }).then(
        (bmp) => {
          if (!cap || capMode !== "overlay") return bmp.close();
          cap.postMessage({ cmd: "frame", bmp, mt: now, w: ow, h: oh, dt }, [bmp]);
        },
        () => {
        }
      );
    });
  }
  function startStreamMode() {
    if (typeof source.captureStream != "function" || typeof MediaStreamTrackProcessor > "u") throw new Error("no captureStream");
    if (track = source.captureStream(sentFps).getVideoTracks()[0], !track) throw new Error("no video track");
    let proc = new MediaStreamTrackProcessor({ track });
    cap.postMessage({ cmd: "stream", readable: proc.readable }, [proc.readable]), capMode = "stream";
  }
  function startCapture(src) {
    source = src, gotFrame = !1, activeSince = 0, active = !1, sentScore = "", sentCrop = null, sentFps = cfgOf().fps, cap = spawn(CAPTURE_SRC), cap.onmessage = ({ data }) => {
      data.type === "first" ? gotFrame = !0 : data.type === "error" ? console.warn("clips (GIF):", data.message) : data.type === "clip" && onClip(data);
    }, cap.onerror = (e) => console.error("clips (GIF):", e.message), sentCfg = JSON.stringify(cfgOf()), cap.postMessage({ cmd: "cfg", cfg: cfgOf() });
    try {
      startStreamMode();
    } catch {
      startOverlayMode();
    }
    setTickRate(vars().gifBallCamera ? 50 : 250), tick();
  }
  function stopTrack() {
    if (track) {
      try {
        track.stop();
      } catch {
      }
      track = null;
    }
  }
  function stopCapture() {
    offOverlay?.(), offOverlay = null, stopTrack(), cap?.terminate(), cap = null, capMode = null, source = null, active = !1, setTickRate(0), pending && (pending.resolve(null), pending = null);
  }
  function sync() {
    if (!app.room || !vars().saveGif || !isGifSupported()) {
      cap && stopCapture();
      return;
    }
    let src = gameCanvas();
    if (cap && (!source || !source.isConnected || src !== source) && stopCapture(), !cap) {
      src && startCapture(src);
      return;
    }
    let cfg = cfgOf();
    if (cfg.fps !== sentFps) {
      stopCapture();
      return;
    }
    let key = JSON.stringify(cfg);
    key !== sentCfg && (sentCfg = key, cap.postMessage({ cmd: "cfg", cfg })), setTickRate(vars().gifBallCamera ? 50 : 250), capMode === "stream" && !gotFrame && activeSince && performance.now() - activeSince > 3e3 && (stopTrack(), startOverlayMode());
  }
  function onClip({ frames, chat: chat2, fps, span }) {
    let waiting = pending;
    if (pending = null, !waiting) {
      (frames || []).forEach((f) => f.bmp.close());
      return;
    }
    if (!frames || frames.length < 2) {
      (frames || []).forEach((f) => f.bmp.close()), waiting.reject(new Error("nothing recorded yet (a game has to be running)"));
      return;
    }
    let want = seconds();
    span < want * 0.85 ? app.notice(`GIF: only ${span.toFixed(1)} s were recorded (of ${want} s): the game just started, was paused, or a clip was saved a moment ago.`) : app.notice("GIF: making the clip...");
    let v = vars(), worker2 = spawn(ENCODER_SRC);
    enc = worker2;
    let done = () => {
      worker2.terminate(), enc === worker2 && (enc = null);
    };
    worker2.onerror = (e) => {
      done(), waiting.reject(new Error(e.message || "the GIF could not be made"));
    }, worker2.onmessage = ({ data }) => {
      data.error ? (done(), waiting.reject(new Error(data.error))) : data.gif && (done(), waiting.resolve(data.gif));
    }, worker2.postMessage(
      {
        frames,
        chat: chat2,
        opts: { quality: clamp(v.gifQuality | 0 || 4, 1, 5), score: v.gifScore !== !1, scoreScale: Number(v.gifScoreScale) || 1, chat: !!v.gifChat, fps }
      },
      frames.map((f) => f.bmp)
    );
  }
  function save() {
    return cap ? enc || pending ? Promise.reject(new Error("still making the previous GIF")) : new Promise((resolve, reject) => {
      pending = { resolve, reject }, cap.postMessage({ cmd: "take" });
    }) : Promise.resolve(null);
  }
  let chat = (text) => {
    cap && vars().gifChat && cap.postMessage({ cmd: "chat", t: Date.now(), text: String(text) });
  }, offLeft = app.on("roomLeft", () => {
    stopCapture(), enc?.terminate(), enc = null;
  }), timer = setInterval(sync, 1e3);
  return sync(), {
    save,
    chat,
    get recording() {
      return !!cap;
    },
    dispose() {
      clearInterval(timer), offLeft?.(), stopCapture(), enc?.terminate(), enc = null;
    }
  };
}

// plugins-src/clips/clipFiles.js
var PICK_KEY = "clips.folder";
function nodeModules() {
  try {
    return { fs: require("fs"), path: require("path"), os: require("os"), cp: require("child_process") };
  } catch {
    return null;
  }
}
var platform = () => typeof process < "u" && process.platform || "win32";
function readPick() {
  try {
    return JSON.parse(localStorage.getItem(PICK_KEY) || "null");
  } catch {
    return null;
  }
}
function writePick(pick) {
  try {
    pick ? localStorage.setItem(PICK_KEY, JSON.stringify(pick)) : localStorage.removeItem(PICK_KEY);
  } catch {
  }
}
function defaultFolder(m = nodeModules()) {
  return m ? m.path.join(m.os.homedir(), "Documents", "Haxballcito Clips") : null;
}
function clipsFolder(setting) {
  let m = nodeModules();
  if (!m) return null;
  let v = String(setting || "").trim(), pick = readPick(), chosen = pick && pick.path && (v === pick.base || v === pick.path) ? pick.path : v, expanded = chosen === "~" || /^~[\\/]/.test(chosen) ? m.path.join(m.os.homedir(), chosen.slice(1)) : chosen;
  return m.path.resolve(expanded || defaultFolder(m));
}
function nearestExisting(m, p) {
  let d = p;
  for (let i = 0; i < 10 && d; i++) {
    try {
      if (m.fs.statSync(d).isDirectory()) return d;
    } catch {
    }
    let up = m.path.dirname(d);
    if (up === d) break;
    d = up;
  }
  return m.os.homedir();
}
var PS_PICK = String.raw`
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false
Add-Type -AssemblyName System.Windows.Forms
$owner = New-Object System.Windows.Forms.Form
$owner.TopMost = $true
$f = New-Object System.Windows.Forms.FolderBrowserDialog
$f.Description = 'Folder for clips'
$f.ShowNewFolderButton = $true
if ($env:CLIPS_START) { $f.SelectedPath = $env:CLIPS_START }
if ($f.ShowDialog($owner) -eq [System.Windows.Forms.DialogResult]::OK) { [Console]::Out.Write($f.SelectedPath) }
`;
function pickFolder(start) {
  let m = nodeModules();
  return m ? (start = nearestExisting(m, start || defaultFolder(m)), new Promise((resolve) => {
    let done = (err, out) => {
      let p = String(out || "").trim();
      resolve(!err && p ? m.path.resolve(p) : null);
    }, opts = { timeout: 6e5, windowsHide: !0, env: { ...process.env, CLIPS_START: start } }, os = platform();
    if (os === "win32") {
      let b64 = Buffer.from(PS_PICK, "utf16le").toString("base64");
      m.cp.execFile("powershell.exe", ["-NoProfile", "-STA", "-ExecutionPolicy", "Bypass", "-EncodedCommand", b64], opts, done);
    } else os === "darwin" ? m.cp.execFile("osascript", ["-e", 'POSIX path of (choose folder with prompt "Folder for clips")'], opts, done) : m.cp.execFile("zenity", ["--file-selection", "--directory", "--title=Folder for clips", `--filename=${start}/`], opts, (err, out) => {
      err && err.code === "ENOENT" ? m.cp.execFile("kdialog", ["--getexistingdirectory", start], opts, done) : done(err, out);
    });
  })) : Promise.reject(new Error('this client cannot pick folders: write the path in the "folder" setting'));
}
function openPath(file) {
  if (typeof nw < "u" && nw.Shell?.openItem) {
    nw.Shell.openItem(file);
    return;
  }
  let m = nodeModules();
  if (!m) return;
  let os = platform(), cmd = os === "win32" ? "explorer.exe" : os === "darwin" ? "open" : "xdg-open", child = m.cp.spawn(cmd, [file], { detached: !0, stdio: "ignore", windowsHide: !0 });
  child.on("error", () => {
  }), child.unref();
}
var LINK_CSS = "text-decoration:underline;cursor:pointer;pointer-events:auto;";
function linkInChat(name, file) {
  try {
    let walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), found = null;
    for (let n = walker.nextNode(); n; n = walker.nextNode())
      n.nodeValue.includes(name) && n.parentElement && !n.parentElement.closest("style,script,[data-clip-link]") && (found = n);
    if (!found) return !1;
    let mid = found.splitText(found.nodeValue.indexOf(name));
    mid.splitText(name.length);
    let a = document.createElement("span");
    return a.textContent = name, a.title = "Open", a.dataset.clipLink = "", a.style.cssText = LINK_CSS, a.addEventListener("click", (e) => {
      e.preventDefault(), e.stopPropagation(), openPath(file);
    }), mid.parentNode.replaceChild(a, mid), !0;
  } catch {
    return !1;
  }
}
function linkSavedFile(name, file) {
  if (typeof document > "u") return;
  let tries = 0, attempt = () => {
    !linkInChat(name, file) && ++tries < 5 && setTimeout(attempt, 150);
  };
  setTimeout(attempt, 60);
}

// plugins-src/_shared/compat.js
var LOCAL_EVENTS = ["dataChanged", "instanceChanged"], SCREEN_OF_PLACE = { game: (screen) => screen === "game", roomList: (screen) => screen === "roomList", app: () => !0 };
function readJson(key, fallback) {
  try {
    let value = localStorage.getItem(key);
    return value == null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}
function promptDialog({ title = "", message = "", placeholder = "", inputType = "text", submitText = "OK", cancelText = "Cancel" } = {}) {
  return new Promise((resolve) => {
    let back = document.createElement("div");
    back.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);font:14px 'Segoe UI',system-ui,sans-serif";
    let box = document.createElement("form");
    box.style.cssText = "min-width:300px;max-width:90vw;padding:14px 16px;border-radius:6px;background:#1a2125;color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.5)";
    let heading = document.createElement("h3");
    heading.textContent = title, heading.style.cssText = "margin:0 0 6px;font-size:16px";
    let text = document.createElement("p");
    text.textContent = message, text.style.cssText = "margin:0 0 10px;opacity:.85";
    let input = document.createElement("input");
    input.type = inputType === "password" ? "password" : "text", input.placeholder = placeholder, input.style.cssText = "width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #3a4a55;border-radius:4px;background:#11171a;color:#fff";
    let row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;justify-content:flex-end;margin-top:12px";
    let cancel = document.createElement("button");
    cancel.type = "button", cancel.textContent = cancelText;
    let ok = document.createElement("button");
    ok.type = "submit", ok.textContent = submitText;
    for (let button of [cancel, ok]) button.style.cssText = "padding:5px 12px;border:0;border-radius:4px;background:#244967;color:#fff;cursor:pointer";
    row.append(cancel, ok), box.append(...title ? [heading] : [], ...message ? [text] : [], input, row), back.append(box);
    let finish = (value) => {
      back.remove(), resolve(value);
    };
    box.addEventListener("submit", (event) => {
      event.preventDefault(), finish(input.value);
    }), cancel.addEventListener("click", () => finish(null)), input.addEventListener("keydown", (event) => {
      event.stopPropagation(), event.key === "Escape" && finish(null);
    }), document.body.append(back), input.focus();
  });
}
async function selectedRoomFromList() {
  let row = document.querySelector("tr.selected");
  if (!row) return null;
  let name = row.querySelector('[data-hook="name"]')?.textContent ?? "", players = row.querySelector('[data-hook="players"]')?.textContent ?? "", flag = (row.querySelector('[data-hook="flag"]')?.className.match(/\bf-(\S+)/) ?? [])[1], rooms = [];
  try {
    rooms = await globalThis.API?.Utils?.getRoomList?.() ?? [];
  } catch {
    return null;
  }
  let same = rooms.filter((room) => room.data?.name === name);
  return same.find((room) => `${room.data.players}/${room.data.maxPlayers}` === players && (!flag || room.data.flag === flag)) ?? same[0] ?? null;
}
var holdNote = null;
function showHold(lines) {
  holdNote || (holdNote = document.createElement("div"), holdNote.style.cssText = "position:fixed;left:50%;bottom:18%;transform:translateX(-50%);z-index:2147482000;padding:8px 14px;border-radius:6px;background:rgba(0,0,0,.7);color:#fff;font:14px 'Segoe UI',system-ui,sans-serif;text-align:center;pointer-events:none;white-space:pre-line", document.body.append(holdNote)), holdNote.textContent = [].concat(lines ?? []).join(`
`);
}
function hideHold() {
  holdNote?.remove(), holdNote = null;
}
function withCompat(app, name) {
  if (!app || (app.version ?? 1) >= 3) return app;
  let listeners = new Map(LOCAL_EVENTS.map((event) => [event, /* @__PURE__ */ new Set()])), cleanups = /* @__PURE__ */ new Set(), dataKey = `haxballcito-plugin:${name}`, panels = /* @__PURE__ */ new Set(), showPanels = () => {
    let screen = app.screen;
    for (let panel of panels) {
      let visible = SCREEN_OF_PLACE[panel.place]?.(screen) ?? !1;
      if (visible && !panel.container) {
        panel.container = document.createElement("div"), panel.container.className = `plugin-panel plugin-panel--${name}`, panel.container.style.cssText = `position:fixed;inset:0;pointer-events:none;z-index:${1e3 + (panel.order ?? 0)}`, document.body.append(panel.container);
        try {
          panel.cleanup = panel.render(panel.container);
        } catch (error) {
          console.error(`[plugin ${name}] panel failed`, error);
        }
      } else if (!visible && panel.container) {
        try {
          panel.cleanup?.();
        } catch (error) {
          console.error(`[plugin ${name}] panel cleanup failed`, error);
        }
        panel.container.remove(), panel.container = panel.cleanup = null;
      }
    }
  }, offScreen = null, poly = {
    get instance() {
      return { id: "main", active: !0 };
    },
    get data() {
      return readJson(dataKey, null);
    },
    setData(value) {
      localStorage.setItem(dataKey, JSON.stringify(value ?? null)), listeners.get("dataChanged").forEach((fn) => fn({}));
    },
    get player() {
      return readJson("playerData", {});
    },
    get selectedRoom() {
      return null;
    },
    get gameAudio() {
      return null;
    },
    get plugins() {
      return null;
    },
    get ui() {
      return globalThis.__nodeHaxballClientUi ?? null;
    },
    getNetworkStats: async () => null,
    prompt: promptDialog,
    addSettingsTab: () => () => {
    },
    hideScoreboard() {
      let style = document.createElement("style");
      style.textContent = ".game-state-view .bar-container{visibility:hidden!important}", document.head.append(style);
      let remove = () => {
        style.remove(), cleanups.delete(remove);
      };
      return cleanups.add(remove), remove;
    },
    addPanel({ place, render, order = 0 }) {
      if (typeof render != "function") throw new Error("addPanel: render must be a function");
      let panel = { place, render, order, container: null, cleanup: null };
      panels.add(panel), offScreen ??= app.on("screenChanged", showPanels), showPanels();
      let remove = () => {
        if (panels.delete(panel), panel.container) {
          try {
            panel.cleanup?.();
          } catch {
          }
          panel.container.remove();
        }
        cleanups.delete(remove);
      };
      return cleanups.add(remove), remove;
    },
    addButton(options) {
      let onClick = options?.onClick;
      return typeof onClick != "function" || options.place !== "roomList" ? app.addButton(options) : app.addButton({ ...options, onClick: async () => onClick({ selectedRoom: await selectedRoomFromList() }) });
    },
    on(event, fn) {
      return listeners.has(event) ? (listeners.get(event).add(fn), () => listeners.get(event).delete(fn)) : event === "joinFailed" ? app.on(event, (e) => fn(e.hold ? e : { ...e, hold: showHold })) : event === "screenChanged" || event === "roomJoined" ? app.on(event, (e) => {
        (event === "roomJoined" || e?.screen !== "joining") && hideHold(), fn(e);
      }) : app.on(event, fn);
    },
    // Everything the stand-ins added, removed when the plugin stops (its client part returns this too).
    disposeCompat() {
      [...cleanups].forEach((remove) => remove()), hideHold(), offScreen?.(), offScreen = null;
    }
  };
  return new Proxy(app, {
    get(target, prop) {
      return prop === "on" || prop === "addButton" || prop === "disposeCompat" ? poly[prop] : prop in target ? Reflect.get(target, prop) : prop in poly ? poly[prop] : void 0;
    }
  });
}

// plugins-src/clips/plugin.js
var video = null, gif = null, chooseFolder = null;
function Clips(API) {
  let { AllowFlags, Plugin, VariableType, Replay } = API;
  Object.setPrototypeOf(this, Plugin.prototype), Plugin.call(this, "clips", !0, {
    version: "0.3",
    author: "node-haxball-client, EduMejorado, PAPURRI y Claudio (GIF)",
    description: `Keeps the last seconds of the game and saves them as a replay (.hbr2), a video (.webm), a GIF, or several.
Press a hotkey (F8 by default) or use "saveClip" to save one. Clips are saved in the clips folder (Documents/Haxballcito Clips by default).
The Rec button keeps working while this plugin is active.`,
    allowFlags: AllowFlags.CreateRoom | AllowFlags.JoinRoom
  }), this.defineVariable({
    name: "clipSeconds",
    description: "Length of each clip, in seconds.",
    type: VariableType.Integer,
    value: 15,
    range: { min: 5, max: 120, step: 5 }
  }), this.defineVariable({
    name: "hotkey",
    description: "Keys that save a clip. Leave it empty to disable.",
    type: VariableType.Keys,
    value: ["F8"]
  }), this.defineVariable({
    name: "saveReplay",
    description: "Save clips as replays (.hbr2), which open in Replays and can be watched from any angle.",
    type: VariableType.Boolean,
    value: !0
  }), this.defineVariable({
    name: "saveVideo",
    description: "Save clips as videos (.webm) of what was on screen, with the game's sounds. Keeps recording in memory while you play.",
    type: VariableType.Boolean,
    value: !1
  }), this.defineVariable({
    name: "saveGif",
    description: "Save clips as GIFs too, with Haxball's scoreboard. Keeps the last seconds in memory while you play.",
    type: VariableType.Boolean,
    value: !1
  }), this.defineVariable({
    name: "gifSeconds",
    description: "Length of the GIF, in seconds (GIFs grow fast: keep it short).",
    type: VariableType.Integer,
    value: 8,
    range: { min: 2, max: 30, step: 1 }
  }), this.defineVariable({
    name: "gifFps",
    description: "Frames per second of the GIF. 25 and 20 move the smoothest; a GIF cannot go over 50.",
    type: VariableType.Integer,
    value: 25,
    range: { min: 5, max: 50, step: 1 }
  }), this.defineVariable({
    name: "gifQuality",
    description: "Quality of the GIF, 1 (light) to 5 (best). More quality takes longer and makes bigger files.",
    type: VariableType.Integer,
    value: 4,
    range: { min: 1, max: 5, step: 1 }
  }), this.defineVariable({
    name: "gifWidth",
    description: "Width of the GIF in pixels (the height follows).",
    type: VariableType.Integer,
    value: 640,
    range: { min: 320, max: 1280, step: 20 }
  }), this.defineVariable({
    name: "gifZoom",
    description: "Zoom of the GIF, as the game's keys 1 to 7.",
    type: VariableType.Integer,
    value: 2,
    range: { min: 1, max: 7, step: 1 }
  }), this.defineVariable({
    name: "gifBallCamera",
    description: "The GIF's camera follows the ball (else it stays on the center).",
    type: VariableType.Boolean,
    value: !1
  }), this.defineVariable({
    name: "gifScore",
    description: "Draw Haxball's scoreboard on the GIF.",
    type: VariableType.Boolean,
    value: !0
  }), this.defineVariable({
    name: "gifScoreScale",
    description: "Size of the scoreboard on the GIF.",
    type: VariableType.Number,
    value: 1,
    range: { min: 0.5, max: 2, step: 0.1 }
  }), this.defineVariable({
    name: "gifChat",
    description: "Draw the chat on the GIF.",
    type: VariableType.Boolean,
    value: !1
  }), this.defineVariable({
    name: "gifMaxMemory",
    description: "Most memory (MB) for the GIF's frames. When it is not enough, the GIF keeps its length with fewer frames.",
    type: VariableType.Integer,
    value: 384,
    range: { min: 64, max: 2048, step: 32 }
  }), this.defineVariable({
    name: "clipButton",
    description: `Show a "Clip" button in the game's top bar.`,
    type: VariableType.Boolean,
    value: !0
  }), this.defineVariable({
    name: "clipButtonPinned",
    description: 'Keep the "Clip" button always visible; off: it is inside the \xBB button.',
    type: VariableType.Boolean,
    value: !1
  }), this.defineVariable({
    name: "folderButton",
    description: `Show a "Clips folder" button in the game's top bar.`,
    type: VariableType.Boolean,
    value: !0
  }), this.defineVariable({
    name: "folderButtonPinned",
    description: 'Keep the "Clips folder" button always visible; off: it is inside the \xBB button.',
    type: VariableType.Boolean,
    value: !1
  }), this.defineVariable({
    name: "collapseAfterUse",
    description: "Close the \xBB buttons after using one of them.",
    type: VariableType.Boolean,
    value: !0
  }), this.defineVariable({
    name: "autoClipGoals",
    description: "Save a clip automatically after every goal.",
    type: VariableType.Boolean,
    value: !1
  }), this.defineVariable({
    name: "goalDelaySeconds",
    description: "How long after a goal the automatic clip is saved, to include the celebration.",
    type: VariableType.Integer,
    value: 2,
    range: { min: 0, max: 10, step: 1 }
  }), this.defineVariable({
    name: "folder",
    description: 'Folder for clips. Empty: Documents/Haxballcito Clips. "Choose folder" picks it.',
    type: VariableType.String,
    value: "",
    range: { max: 300 }
  }), this.defineVariable({
    name: "saveClip",
    description: "Save the last seconds now.",
    type: VariableType.Void,
    value: () => that.saveClip()
  }), this.defineVariable({
    name: "chooseFolder",
    description: "Choose the folder for clips.",
    type: VariableType.Void,
    value: () => chooseFolder?.()
  }), this.defineVariable({
    name: "openFolder",
    description: "Open the clips folder.",
    type: VariableType.Void,
    value: () => openFolder()
  });
  var that = this;
  let FPS = 60, RECORDING_METHODS = ["startRecording", "stopRecording", "isRecording"];
  var recorder = null, segments = [], current = null, manualFrom = null, pendingGoalFrame = null, keyListener = null;
  let now = () => that.room.currentFrameNo, clipFrames = () => Math.max(1, that.clipSeconds | 0) * FPS;
  function startBuffer() {
    if (recorder) return;
    var room = that.room;
    if (recorder = {
      start: room.startRecording,
      stop: room.stopRecording,
      isRecording: room.isRecording,
      // own property descriptors to restore later (undefined: it came from the prototype)
      saved: Object.fromEntries(RECORDING_METHODS.map((k) => [k, Object.getOwnPropertyDescriptor(room, k)]))
    }, segments = [], manualFrom = null, recorder.isRecording.call(room)) {
      var bytes = recorder.stop.call(room);
      if (bytes) {
        var frames = Replay.readAll(bytes).totalFrames;
        segments.push({ bytes, startFrame: now() - frames, endFrame: now() }), manualFrom = now() - frames;
      }
    }
    recorder.start.call(room), current = { startFrame: now() };
    let define2 = (k, value) => Object.defineProperty(room, k, { value, configurable: !0, writable: !0 });
    define2("startRecording", () => manualFrom != null ? !1 : (manualFrom = now(), !0)), define2("stopRecording", () => {
      if (manualFrom == null) return null;
      var bytes2 = buildReplay(manualFrom);
      return manualFrom = null, prune(), bytes2;
    }), define2("isRecording", () => manualFrom != null);
  }
  function stopBuffer() {
    if (recorder) {
      var room = that.room;
      if (manualFrom != null)
        try {
          save(buildReplay(manualFrom), "Recording");
        } catch (e) {
          console.error("clips: could not save the recording in progress", e);
        }
      RECORDING_METHODS.forEach((k) => {
        recorder.saved[k] ? Object.defineProperty(room, k, recorder.saved[k]) : delete room[k];
      });
      try {
        recorder.stop.call(room);
      } catch {
      }
      recorder = null, segments = [], current = null, manualFrom = null, pendingGoalFrame = null;
    }
  }
  function rotate() {
    var room = that.room, bytes = recorder.stop.call(room);
    recorder.start.call(room);
    var frame = now();
    bytes && segments.push({ bytes, startFrame: current.startFrame, endFrame: frame }), current = { startFrame: frame }, prune();
  }
  function prune() {
    var keepFrom = now() - clipFrames();
    manualFrom != null && (keepFrom = Math.min(keepFrom, manualFrom)), segments = segments.filter((s) => s.endFrame > keepFrom);
  }
  function mergeReplays(list) {
    for (var merged = Replay.readAll(list[0]), i = 1; i < list.length; i++) {
      var next = Replay.readAll(list[i]), offset = merged.totalFrames;
      next.events.forEach((e) => {
        e.frameNo += offset, merged.events.push(e);
      }), next.goalMarkers.forEach((g) => merged.goalMarkers.push({ teamId: g.teamId, frameNo: g.frameNo + offset })), merged.totalFrames += next.totalFrames;
    }
    return merged;
  }
  function buildReplay(fromFrame) {
    rotate();
    var list = segments.filter((s) => s.endFrame > fromFrame);
    if (!list.length) return null;
    var merged = mergeReplays(list.map((s) => s.bytes)), wanted = now() - fromFrame, begin = wanted > 0 ? Math.min(Math.max(0, merged.totalFrames - wanted), merged.totalFrames - 1) : 0;
    return begin > 0 && Replay.trim(merged, { beginFrameNo: begin }), Replay.writeAll(merged);
  }
  this.buildClip = function(seconds) {
    if (!recorder) return null;
    var frames = seconds ? Math.round(seconds * FPS) : clipFrames();
    return buildReplay(now() - frames);
  }, this.saveClip = function(prefix = "Clip") {
    var wantVideo = that.saveVideo && video, wantGif = that.saveGif && gif;
    if (that.saveReplay !== !1 || !(wantVideo || wantGif))
      try {
        var bytes = that.buildClip();
        bytes ? save(bytes, prefix) : notify("Nothing to clip yet.");
      } catch (e) {
        console.error("clips: could not save clip", e), notify("Could not save the clip: " + (e?.message ?? e));
      }
    if (that.saveVideo && !video && notify("The video is not being recorded (this screen or computer cannot record it)."), wantVideo) {
      var name = fileName(prefix, "webm");
      video.save(Math.max(1, that.clipSeconds | 0), (data) => writeFile(name, data, prefix + " video")).catch((e) => notify("Could not save the video: " + (e?.message ?? e)));
    }
    if (that.saveGif && !gif && notify("The GIF is not being recorded (this screen or computer cannot record it)."), wantGif) {
      var gifName = fileName(prefix, "gif");
      gif.save().then((data) => data ? writeFile(gifName, data, prefix + " GIF") : notify("GIF: nothing recorded yet (a game has to be running).")).catch((e) => notify("Could not save the GIF: " + (e?.message ?? e)));
    }
  };
  let two = (n) => String(n).padStart(2, "0");
  function fileName(prefix, extension = "hbr2") {
    var d = /* @__PURE__ */ new Date();
    return `${prefix}-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}-${two(d.getHours())}h${two(d.getMinutes())}m${two(d.getSeconds())}s.${extension}`;
  }
  let folder = () => clipsFolder(that.folder);
  function save(bytes, prefix) {
    writeFile(fileName(prefix), bytes, prefix);
  }
  function writeFile(name, bytes, label) {
    var m = nodeModules();
    if (m) {
      var dir = folder(), full = m.path.join(dir, name);
      m.fs.mkdirSync(dir, { recursive: !0 }), m.fs.writeFileSync(full, Buffer.from(bytes.buffer ?? bytes, bytes.byteOffset ?? 0, bytes.byteLength)), notify(`${label} saved: ${name}`), linkSavedFile(name, full);
      return;
    }
    if (typeof document < "u") {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([bytes], { type: "application/octet-stream" })), a.download = name, a.click(), setTimeout(() => URL.revokeObjectURL(a.href), 1e3), notify(`${label} downloaded: ${name}`);
    }
  }
  function openFolder() {
    var m = nodeModules(), dir = folder();
    !m || !dir || (m.fs.mkdirSync(dir, { recursive: !0 }), openPath(dir));
  }
  function notify(text) {
    typeof window < "u" && typeof CustomEvent < "u" ? window.dispatchEvent(new CustomEvent("hbclient:notice", { detail: { text } })) : console.log("[clips]", text);
  }
  function hotkeys() {
    var keys = that.hotkey;
    return typeof keys == "string" ? keys ? [keys] : [] : Array.isArray(keys) ? keys : [];
  }
  this.initialize = function() {
    that.active && startBuffer(), typeof window < "u" && (keyListener = (e) => {
      if (!(!that.active || e.repeat || !hotkeys().includes(e.code))) {
        var el = document.activeElement;
        el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable) || (e.preventDefault(), that.saveClip());
      }
    }, window.addEventListener("keydown", keyListener));
  }, this.finalize = function() {
    keyListener && window.removeEventListener("keydown", keyListener), keyListener = null, stopBuffer();
  }, this.onPluginActiveChange = function(plugin) {
    plugin === that && (that.active ? startBuffer() : stopBuffer());
  }, this.onGameTick = function() {
    recorder && (now() - current.startFrame >= clipFrames() && rotate(), pendingGoalFrame != null && now() >= pendingGoalFrame && (pendingGoalFrame = null, that.saveClip("Goal")));
  };
  let nameOf = (id) => {
    try {
      return that.room.getPlayer(id)?.name ?? "?";
    } catch {
      return "?";
    }
  };
  this.onPlayerChat = function(id, message) {
    gif?.chat(nameOf(id) + ": " + message);
  }, this.onAnnouncement = function(message) {
    gif?.chat(String(message));
  }, this.onTeamGoal = function() {
    recorder && that.autoClipGoals && (pendingGoalFrame = now() + Math.max(0, that.goalDelaySeconds | 0) * FPS);
  };
}
Clips.client = function(app) {
  app = withCompat(app, "clips");
  var buffer = null;
  let seconds = () => Math.max(1, app.variables.clipSeconds | 0), start = () => {
    if (!(buffer || !app.variables.saveVideo || !app.gameCanvas || !isVideoSupported())) {
      try {
        buffer = startVideoBuffer(app.gameCanvas, app.gameAudio, seconds);
      } catch (e) {
        console.warn("clips: video recording unavailable", e);
        return;
      }
      video = {
        async save(wanted, write) {
          var clip = await buffer?.save(wanted);
          if (!clip) throw new Error("the video buffer is not ready yet");
          write(await clip.blob.arrayBuffer());
        }
      };
    }
  }, stop = () => {
    buffer?.stop(), buffer = null, video = null;
  }, sync = () => app.room && app.variables.saveVideo ? start() : stop();
  app.on("roomJoined", () => setTimeout(sync, 0)), app.on("roomLeft", stop);
  var timer = setInterval(sync, 2e3);
  sync();
  var gifRecorder = isGifSupported() ? createGifRecorder(app) : null;
  gif = gifRecorder;
  let clipsRoomPlugin = () => app.room?.pluginsMap?.clips ?? app.room?.plugins?.find?.((p) => p.name === "clips") ?? null;
  var picking = !1;
  chooseFolder = async () => {
    if (picking) return app.notice("Clips: the folder picker is already open.");
    picking = !0, app.notice("Clips: choose the folder in the window that opened...");
    try {
      var current = clipsFolder(app.variables.folder), picked = await pickFolder(current);
      if (!picked) return app.notice("Clips: the folder did not change.");
      if (app.plugins?.setVariable)
        writePick(null), app.plugins.setVariable("clips", "folder", picked);
      else {
        writePick({ path: picked, base: String(app.variables.folder || "").trim() });
        var roomPlugin = clipsRoomPlugin();
        roomPlugin && (roomPlugin.folder = picked);
      }
      app.notice("Clips: folder \u2192 " + picked);
    } catch (e) {
      app.notice("Clips: " + (e?.message ?? e));
    } finally {
      picking = !1;
    }
  };
  let saveNow = () => {
    var roomPlugin = clipsRoomPlugin();
    if (!roomPlugin?.saveClip) return app.notice("Clips: turn the plugin on and join a room first.");
    roomPlugin.saveClip();
  }, GAME_BUTTONS = {
    clip: { label: "Clip", title: "Save the last seconds [/clip]", run: saveNow },
    folder: { label: "Clips folder", title: "Choose the folder for clips [/clipfolder]", run: () => chooseFolder() }
  };
  var barRemovers = [], barSig = "", expanded = !1;
  let clearBar = () => {
    barRemovers.forEach((off) => {
      try {
        off();
      } catch {
      }
    }), barRemovers = [];
  }, syncButtons = () => {
    var v = app.variables, pinned = [], folded = [];
    v.clipButton !== !1 && (v.clipButtonPinned ? pinned : folded).push("clip"), v.folderButton !== !1 && (v.folderButtonPinned ? pinned : folded).push("folder"), folded.length || (expanded = !1);
    var sig = pinned.join(",") + "|" + folded.join(",") + "|" + expanded;
    if (sig === barSig) return;
    barSig = sig, clearBar();
    let add = (id, inFold) => {
      var b = GAME_BUTTONS[id];
      barRemovers.push(app.addButton({
        place: "game",
        label: b.label,
        title: b.title,
        onClick: () => {
          b.run(), inFold && app.variables.collapseAfterUse !== !1 && (expanded = !1, syncButtons());
        }
      }));
    };
    pinned.forEach((id) => add(id, !1)), folded.length && (barRemovers.push(app.addButton({
      place: "game",
      label: expanded ? "\xAB" : "\xBB",
      title: expanded ? "Hide buttons" : "More buttons",
      onClick: () => {
        expanded = !expanded, syncButtons();
      }
    })), expanded && folded.forEach((id) => add(id, !0)));
  };
  syncButtons();
  var buttonsTimer = setInterval(syncButtons, 1e3);
  app.addButton({ place: "roomList", label: "Clips folder", title: "Choose the folder for clips", onClick: () => chooseFolder() });
  let addCommand = (...args) => {
    try {
      app.addChatCommand(...args);
    } catch (e) {
      console.warn("clips:", e?.message ?? e);
    }
  };
  return addCommand("clip", saveNow, { description: "Save the last seconds as a clip." }), addCommand("clipfolder", (args) => {
    var a = String((Array.isArray(args) ? args[0] : args) || "").toLowerCase();
    if (a === "show") return app.notice("Clips: folder \u2192 " + (nodeModules() ? clipsFolder(app.variables.folder) : "(no folders here)"));
    if (a === "open") {
      var dir = clipsFolder(app.variables.folder);
      dir && (nodeModules()?.fs.mkdirSync(dir, { recursive: !0 }), openPath(dir));
      return;
    }
    if (a === "reset")
      return writePick(null), app.plugins?.setVariable && app.plugins.setVariable("clips", "folder", ""), app.notice("Clips: back to the default folder \u2192 " + clipsFolder(""));
    chooseFolder();
  }, { description: 'Choose the clips folder ("show": the current one, "open": open it, "reset": the default one).' }), () => {
    clearInterval(timer), clearInterval(buttonsTimer), clearBar(), stop(), gifRecorder?.dispose(), gif === gifRecorder && (gif = null), chooseFolder = null, app.disposeCompat?.();
  };
};
var plugin_default = Clips;
module.exports = module.exports.default;
