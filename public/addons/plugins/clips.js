// clips: built from plugins-src/clips of node-haxball-client-fork 2.0.1 (npm run build:plugins). Edit the sources, not this file.
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/fix-webm-duration/fix-webm-duration.js
var require_fix_webm_duration = __commonJS({
  "node_modules/fix-webm-duration/fix-webm-duration.js"(exports, module2) {
    (function(name, definition) {
      if (typeof define === "function" && define.amd) {
        define(definition);
      } else if (typeof module2 !== "undefined" && module2.exports) {
        module2.exports = definition();
      } else {
        window.ysFixWebmDuration = definition();
      }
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
        newClass.prototype = Object.create(baseClass.prototype);
        newClass.prototype.constructor = newClass;
      }
      function WebmBase(name, type) {
        this.name = name || "Unknown";
        this.type = type || "Unknown";
      }
      WebmBase.prototype.updateBySource = function() {
      };
      WebmBase.prototype.setSource = function(source) {
        this.source = source;
        this.updateBySource();
      };
      WebmBase.prototype.updateByData = function() {
      };
      WebmBase.prototype.setData = function(data) {
        this.data = data;
        this.updateByData();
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
      };
      WebmUint.prototype.updateByData = function() {
        var length = this.data.length / 2;
        this.source = new Uint8Array(length);
        for (var i = 0; i < length; i++) {
          var hex = this.data.substr(i * 2, 2);
          this.source[i] = parseInt(hex, 16);
        }
      };
      WebmUint.prototype.getValue = function() {
        return parseInt(this.data, 16);
      };
      WebmUint.prototype.setValue = function(value) {
        this.setData(padHex(value.toString(16)));
      };
      function WebmFloat(name, type) {
        WebmBase.call(this, name, type || "Float");
      }
      doInherit(WebmFloat, WebmBase);
      WebmFloat.prototype.getFloatArrayType = function() {
        return this.source && this.source.length === 4 ? Float32Array : Float64Array;
      };
      WebmFloat.prototype.updateBySource = function() {
        var byteArray = this.source.reverse();
        var floatArrayType = this.getFloatArrayType();
        var floatArray = new floatArrayType(byteArray.buffer);
        this.data = floatArray[0];
      };
      WebmFloat.prototype.updateByData = function() {
        var floatArrayType = this.getFloatArrayType();
        var floatArray = new floatArrayType([this.data]);
        var byteArray = new Uint8Array(floatArray.buffer);
        this.source = byteArray.reverse();
      };
      WebmFloat.prototype.getValue = function() {
        return this.data;
      };
      WebmFloat.prototype.setValue = function(value) {
        this.setData(value);
      };
      function WebmContainer(name, type) {
        WebmBase.call(this, name, type || "Container");
      }
      doInherit(WebmContainer, WebmBase);
      WebmContainer.prototype.readByte = function() {
        return this.source[this.offset++];
      };
      WebmContainer.prototype.readUint = function() {
        var firstByte = this.readByte();
        var bytes = 8 - firstByte.toString(2).length;
        var value = firstByte - (1 << 7 - bytes);
        for (var i = 0; i < bytes; i++) {
          value *= 256;
          value += this.readByte();
        }
        return value;
      };
      WebmContainer.prototype.updateBySource = function() {
        this.data = [];
        for (this.offset = 0; this.offset < this.source.length; this.offset = end) {
          var id = this.readUint();
          var len = this.readUint();
          var end = Math.min(this.offset + len, this.source.length);
          var data = this.source.slice(this.offset, end);
          var info = sections[id] || { name: "Unknown", type: "Unknown" };
          var ctr = WebmBase;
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
          section.setSource(data);
          this.data.push({
            id,
            idHex: id.toString(16),
            data: section
          });
        }
      };
      WebmContainer.prototype.writeUint = function(x, draft) {
        for (var bytes = 1, flag = 128; x >= flag && bytes < 8; bytes++, flag *= 128) {
        }
        if (!draft) {
          var value = flag + x;
          for (var i = bytes - 1; i >= 0; i--) {
            var c = value % 256;
            this.source[this.offset + i] = c;
            value = (value - c) / 256;
          }
        }
        this.offset += bytes;
      };
      WebmContainer.prototype.writeSections = function(draft) {
        this.offset = 0;
        for (var i = 0; i < this.data.length; i++) {
          var section = this.data[i], content = section.data.source, contentLength = content.length;
          this.writeUint(section.id, draft);
          this.writeUint(contentLength, draft);
          if (!draft) {
            this.source.set(content, this.offset);
          }
          this.offset += contentLength;
        }
        return this.offset;
      };
      WebmContainer.prototype.updateByData = function() {
        var length = this.writeSections("draft");
        this.source = new Uint8Array(length);
        this.writeSections();
      };
      WebmContainer.prototype.getSectionById = function(id) {
        for (var i = 0; i < this.data.length; i++) {
          var section = this.data[i];
          if (section.id === id) {
            return section.data;
          }
        }
        return null;
      };
      function WebmFile(source) {
        WebmContainer.call(this, "File", "File");
        this.setSource(source);
      }
      doInherit(WebmFile, WebmContainer);
      WebmFile.prototype.fixDuration = function(duration, options) {
        var logger = options && options.logger;
        if (logger === void 0) {
          logger = function(message) {
            console.log(message);
          };
        } else if (!logger) {
          logger = function() {
          };
        }
        var segmentSection = this.getSectionById(139690087);
        if (!segmentSection) {
          logger("[fix-webm-duration] Segment section is missing");
          return false;
        }
        var infoSection = segmentSection.getSectionById(88713574);
        if (!infoSection) {
          logger("[fix-webm-duration] Info section is missing");
          return false;
        }
        var timeScaleSection = infoSection.getSectionById(710577);
        if (!timeScaleSection) {
          logger("[fix-webm-duration] TimecodeScale section is missing");
          return false;
        }
        var durationSection = infoSection.getSectionById(1161);
        if (durationSection) {
          if (durationSection.getValue() <= 0) {
            logger(`[fix-webm-duration] Duration section is present, but the value is ${durationSection.getValue()}`);
            durationSection.setValue(duration);
          } else {
            logger(`[fix-webm-duration] Duration section is present, and the value is ${durationSection.getValue()}`);
            return false;
          }
        } else {
          logger("[fix-webm-duration] Duration section is missing");
          durationSection = new WebmFloat("Duration", "Float");
          durationSection.setValue(duration);
          infoSection.data.push({
            id: 1161,
            data: durationSection
          });
        }
        timeScaleSection.setValue(1e6);
        infoSection.updateByData();
        segmentSection.updateByData();
        this.updateByData();
        return true;
      };
      WebmFile.prototype.toBlob = function(mimeType) {
        return new Blob([this.source.buffer], { type: mimeType || "video/webm" });
      };
      function fixWebmDuration2(blob, duration, callback, options) {
        if (typeof callback === "object") {
          options = callback;
          callback = void 0;
        }
        if (!callback) {
          return new Promise(function(resolve) {
            fixWebmDuration2(blob, duration, resolve, options);
          });
        }
        try {
          var reader = new FileReader();
          reader.onloadend = function() {
            try {
              var file = new WebmFile(new Uint8Array(reader.result));
              if (file.fixDuration(duration, options)) {
                blob = file.toBlob(blob.type);
              }
            } catch (ex) {
            }
            callback(blob);
          };
          reader.readAsArrayBuffer(blob);
        } catch (ex) {
          callback(blob);
        }
      }
      fixWebmDuration2.default = fixWebmDuration2;
      return fixWebmDuration2;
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
var import_fix_webm_duration = __toESM(require_fix_webm_duration(), 1);
var CLUSTER_ID = [31, 67, 182, 117];
var SEGMENT_ID = [24, 83, 128, 103];
var SEEK_HEAD_ID = [17, 77, 155, 116];
var SEEK_ID = [77, 187];
var SEEK_TARGET_ID = [83, 171];
var SEEK_POSITION_ID = [83, 172];
var CUES_ID = [28, 83, 187, 107];
var CUE_POINT_ID = [187];
var CUE_TIME_ID = [179];
var CUE_TRACK_POSITIONS_ID = [183];
var CUE_TRACK_ID = [247];
var CUE_CLUSTER_POSITION_ID = [241];
var TRACKS_ID = [22, 84, 174, 107];
var TRACK_ENTRY_ID = [174];
var TRACK_NUMBER_ID = [215];
var TRACK_TYPE_ID = [131];
function vintLength(byte) {
  for (let length = 1; length <= 8; length += 1) {
    if (byte & 128 >> length - 1) return length;
  }
  return 0;
}
function readUnsigned(bytes, offset, length) {
  let value = 0;
  for (let index = 0; index < length; index += 1) value = value * 256 + bytes[offset + index];
  return value;
}
function writeUnsigned(bytes, offset, length, value) {
  let remaining = Math.max(0, Math.round(value));
  for (let index = length - 1; index >= 0; index -= 1) {
    bytes[offset + index] = remaining & 255;
    remaining = Math.floor(remaining / 256);
  }
}
function isClusterAt(bytes, offset) {
  return CLUSTER_ID.every((byte, index) => bytes[offset + index] === byte);
}
function concatBytes(parts) {
  const length = parts.reduce((total, part) => total + part.length, 0);
  const result = new Uint8Array(length);
  let offset = 0;
  parts.forEach((part) => {
    result.set(part, offset);
    offset += part.length;
  });
  return result;
}
function encodeVint(value) {
  let length = 1;
  while (length < 8 && value >= 2 ** (7 * length) - 1) length += 1;
  const result = new Uint8Array(length);
  let remaining = value;
  for (let index = length - 1; index >= 0; index -= 1) {
    result[index] = remaining & 255;
    remaining = Math.floor(remaining / 256);
  }
  result[0] |= 128 >> length - 1;
  return result;
}
function encodeUnsigned(value, fixedLength = null) {
  let length = fixedLength || 1;
  if (!fixedLength) while (length < 8 && value >= 2 ** (8 * length)) length += 1;
  const result = new Uint8Array(length);
  writeUnsigned(result, 0, length, value);
  return result;
}
function element(id, payload) {
  return concatBytes([Uint8Array.from(id), encodeVint(payload.length), payload]);
}
function findSequence(bytes, sequence, start = 0) {
  for (let offset = start; offset <= bytes.length - sequence.length; offset += 1) {
    if (sequence.every((byte, index) => bytes[offset + index] === byte)) return offset;
  }
  return -1;
}
function segmentInfo(bytes) {
  const offset = findSequence(bytes, SEGMENT_ID);
  if (offset < 0) return null;
  const sizeOffset = offset + SEGMENT_ID.length;
  const sizeLength = vintLength(bytes[sizeOffset]);
  if (!sizeLength) return null;
  return { sizeOffset, sizeLength, dataStart: sizeOffset + sizeLength };
}
function setEbmlSize(bytes, offset, length, value) {
  if (value > 2 ** (7 * length) - 2) throw new RangeError("WebM element size overflow");
  writeUnsigned(bytes, offset, length, value);
  bytes[offset] |= 128 >> length - 1;
}
function buildSeekHead(cuesPosition) {
  const seek = element(SEEK_ID, concatBytes([
    element(SEEK_TARGET_ID, Uint8Array.from(CUES_ID)),
    element(SEEK_POSITION_ID, encodeUnsigned(cuesPosition, 8))
  ]));
  return element(SEEK_HEAD_ID, seek);
}
function buildCues(clusters, videoTrack, clusterFileOffset, segmentDataStart) {
  const cuePoints = clusters.map((cluster) => {
    const positions = element(CUE_TRACK_POSITIONS_ID, concatBytes([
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
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const info = segmentInfo(bytes);
  const firstClusterOffset = findSequence(bytes, CLUSTER_ID, info?.dataStart || 0);
  if (!info || firstClusterOffset < 0) return blob;
  const header = bytes.slice(0, firstClusterOffset);
  const body = bytes.slice(firstClusterOffset);
  const clusters = findClusters(body);
  if (!clusters.length) return blob;
  const videoTrack = findVideoTrack(header);
  if (!videoTrack) return blob;
  clusters.forEach((cluster, index) => {
    const sizeOffset = cluster.offset + CLUSTER_ID.length;
    const sizeLength = vintLength(body[sizeOffset]);
    const nextOffset = clusters[index + 1]?.offset || body.length;
    setEbmlSize(body, sizeOffset, sizeLength, nextOffset - sizeOffset - sizeLength);
  });
  const cueClusters = clusters.filter((cluster, index) => clusterStartsWithVideoKeyframe(
    body,
    cluster.offset,
    clusters[index + 1]?.offset || body.length,
    videoTrack
  ));
  if (!cueClusters.length) return blob;
  const placeholderSeekHead = buildSeekHead(0);
  const clusterFileOffset = header.length + placeholderSeekHead.length;
  const cues = buildCues(cueClusters, videoTrack, clusterFileOffset, info.dataStart);
  const cuesPosition = clusterFileOffset + body.length - info.dataStart;
  const seekHead = buildSeekHead(cuesPosition);
  const result = concatBytes([header, seekHead, body, cues]);
  setEbmlSize(result, info.sizeOffset, info.sizeLength, result.length - info.dataStart);
  return new Blob([result], { type: mimeType });
}
function readVintValue(bytes, offset) {
  const length = vintLength(bytes[offset]);
  if (!length || offset + length > bytes.length) return null;
  let value = bytes[offset] & 255 >> length;
  for (let index = 1; index < length; index += 1) value = value * 256 + bytes[offset + index];
  return { length, value };
}
function readElement(bytes, offset, end) {
  const idLength = vintLength(bytes[offset]);
  if (!idLength || offset + idLength >= end) return null;
  const size = readVintValue(bytes, offset + idLength);
  if (!size) return null;
  const dataStart = offset + idLength + size.length;
  const dataEnd = dataStart + size.value;
  if (dataEnd > end) return null;
  return { id: bytes.subarray(offset, offset + idLength), dataStart, dataEnd };
}
function hasId(item, id) {
  return item?.id.length === id.length && id.every((byte, index) => item.id[index] === byte);
}
function findVideoTrack(bytes) {
  const tracksOffset = findSequence(bytes, TRACKS_ID);
  const tracks = tracksOffset < 0 ? null : readElement(bytes, tracksOffset, bytes.length);
  if (!tracks) return null;
  for (let offset = tracks.dataStart; offset < tracks.dataEnd; ) {
    const entry = readElement(bytes, offset, tracks.dataEnd);
    if (!entry) return null;
    if (hasId(entry, TRACK_ENTRY_ID)) {
      let number = null;
      let type = null;
      for (let childOffset = entry.dataStart; childOffset < entry.dataEnd; ) {
        const child = readElement(bytes, childOffset, entry.dataEnd);
        if (!child) return null;
        if (hasId(child, TRACK_NUMBER_ID)) number = readUnsigned(bytes, child.dataStart, child.dataEnd - child.dataStart);
        if (hasId(child, TRACK_TYPE_ID)) type = readUnsigned(bytes, child.dataStart, child.dataEnd - child.dataStart);
        childOffset = child.dataEnd;
      }
      if (type === 1 && number) return number;
    }
    offset = entry.dataEnd;
  }
  return null;
}
function clusterStartsWithVideoKeyframe(bytes, start, end, videoTrack) {
  const clusterSizeLength = vintLength(bytes[start + CLUSTER_ID.length]);
  let cursor = start + CLUSTER_ID.length + clusterSizeLength;
  while (cursor < end) {
    const item = readElement(bytes, cursor, end);
    if (!item) return false;
    if (hasId(item, [163])) {
      const track = readVintValue(bytes, item.dataStart);
      if (!track || item.dataStart + track.length + 2 >= item.dataEnd) return false;
      if (track.value === videoTrack) return Boolean(bytes[item.dataStart + track.length + 2] & 128);
    }
    cursor = item.dataEnd;
  }
  return false;
}
function trimToVideoKeyframe(bytes, videoTrack) {
  const clusters = findClusters(bytes);
  const index = clusters.findIndex((cluster, position) => clusterStartsWithVideoKeyframe(
    bytes,
    cluster.offset,
    clusters[position + 1]?.offset || bytes.length,
    videoTrack
  ));
  if (index < 0) return null;
  return index > 0 ? bytes.slice(clusters[index].offset) : bytes;
}
function findClusters(bytes) {
  const clusters = [];
  for (let offset = 0; offset <= bytes.length - CLUSTER_ID.length; offset += 1) {
    if (!isClusterAt(bytes, offset)) continue;
    const sizeLength = vintLength(bytes[offset + CLUSTER_ID.length]);
    if (!sizeLength) continue;
    const dataStart = offset + CLUSTER_ID.length + sizeLength;
    const searchEnd = Math.min(bytes.length - 2, dataStart + 64);
    for (let cursor = dataStart; cursor < searchEnd; cursor += 1) {
      if (bytes[cursor] !== 231) continue;
      const valueLength = vintLength(bytes[cursor + 1]);
      if (!valueLength) break;
      const encodedSize = bytes[cursor + 1] & 255 >> valueLength;
      if (encodedSize < 1 || encodedSize > 6 || cursor + 2 + encodedSize > bytes.length) break;
      const valueOffset = cursor + 1 + valueLength;
      clusters.push({ offset, valueOffset, valueLength: encodedSize, timecode: readUnsigned(bytes, valueOffset, encodedSize) });
      break;
    }
    offset += CLUSTER_ID.length - 1;
  }
  return clusters;
}
async function createBoundedWebmClip(headerBlob, chunks, mimeType = "video/webm", durationMs = null) {
  if (!headerBlob || !chunks.length) return null;
  const [headerBuffer, ...selectedBuffers] = await Promise.all([
    headerBlob.arrayBuffer(),
    ...chunks.map((chunk) => chunk.blob.arrayBuffer())
  ]);
  const headerBytes = new Uint8Array(headerBuffer);
  const headerClusterOffset = findSequence(headerBytes, CLUSTER_ID);
  if (headerClusterOffset < 0) return null;
  const cleanHeader = headerBytes.slice(0, headerClusterOffset);
  const videoTrack = findVideoTrack(cleanHeader);
  if (!videoTrack) return null;
  const bodyParts = selectedBuffers.map((buffer, index) => {
    const bytes = new Uint8Array(buffer);
    return chunks[index].blob === headerBlob ? bytes.slice(headerClusterOffset) : bytes;
  });
  const body = concatBytes(bodyParts);
  const bodyClusters = findClusters(body);
  if (!bodyClusters.length) return null;
  const trimmedBody = trimToVideoKeyframe(body.slice(bodyClusters[0].offset), videoTrack);
  if (!trimmedBody) return null;
  const clusters = findClusters(trimmedBody);
  if (!clusters.length) return null;
  const baseTimecode = clusters[0].timecode;
  const discardedDuration = Math.max(0, baseTimecode - bodyClusters[0].timecode);
  const leadInMs = 80;
  clusters.forEach((cluster) => {
    writeUnsigned(trimmedBody, cluster.valueOffset, cluster.valueLength, cluster.timecode - baseTimecode + leadInMs);
  });
  const blob = new Blob([cleanHeader, trimmedBody], { type: mimeType });
  const adjustedDurationMs = durationMs ? Math.max(leadInMs, durationMs - discardedDuration + leadInMs) : null;
  const durationFixed = adjustedDurationMs ? await (0, import_fix_webm_duration.default)(blob, adjustedDurationMs, { logger: false }) : blob;
  return addWebmIndex(durationFixed, mimeType);
}

// plugins-src/clips/webmClip.worker.js
var webmClip_worker_default = '(()=>{var q=Object.create;var M=Object.defineProperty;var J=Object.getOwnPropertyDescriptor;var Y=Object.getOwnPropertyNames;var $=Object.getPrototypeOf,Q=Object.prototype.hasOwnProperty;var X=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Z=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Y(t))!Q.call(e,r)&&r!==n&&M(e,r,{get:()=>t[r],enumerable:!(a=J(t,r))||a.enumerable});return e};var ee=(e,t,n)=>(n=e!=null?q($(e)):{},Z(t||!e||!e.__esModule?M(n,"default",{value:e,enumerable:!0}):n,e));var _=X((Se,b)=>{(function(e,t){typeof define=="function"&&define.amd?define(t):typeof b<"u"&&b.exports?b.exports=t():window.ysFixWebmDuration=t()})("fix-webm-duration",function(){var e={172351395:{name:"EBML",type:"Container"},646:{name:"EBMLVersion",type:"Uint"},759:{name:"EBMLReadVersion",type:"Uint"},754:{name:"EBMLMaxIDLength",type:"Uint"},755:{name:"EBMLMaxSizeLength",type:"Uint"},642:{name:"DocType",type:"String"},647:{name:"DocTypeVersion",type:"Uint"},645:{name:"DocTypeReadVersion",type:"Uint"},108:{name:"Void",type:"Binary"},63:{name:"CRC-32",type:"Binary"},190023271:{name:"SignatureSlot",type:"Container"},16010:{name:"SignatureAlgo",type:"Uint"},16026:{name:"SignatureHash",type:"Uint"},16037:{name:"SignaturePublicKey",type:"Binary"},16053:{name:"Signature",type:"Binary"},15963:{name:"SignatureElements",type:"Container"},15995:{name:"SignatureElementList",type:"Container"},9522:{name:"SignedElement",type:"Binary"},139690087:{name:"Segment",type:"Container"},21863284:{name:"SeekHead",type:"Container"},3515:{name:"Seek",type:"Container"},5035:{name:"SeekID",type:"Binary"},5036:{name:"SeekPosition",type:"Uint"},88713574:{name:"Info",type:"Container"},13220:{name:"SegmentUID",type:"Binary"},13188:{name:"SegmentFilename",type:"String"},1882403:{name:"PrevUID",type:"Binary"},1868715:{name:"PrevFilename",type:"String"},2013475:{name:"NextUID",type:"Binary"},1999803:{name:"NextFilename",type:"String"},1092:{name:"SegmentFamily",type:"Binary"},10532:{name:"ChapterTranslate",type:"Container"},10748:{name:"ChapterTranslateEditionUID",type:"Uint"},10687:{name:"ChapterTranslateCodec",type:"Uint"},10661:{name:"ChapterTranslateID",type:"Binary"},710577:{name:"TimecodeScale",type:"Uint"},1161:{name:"Duration",type:"Float"},1121:{name:"DateUTC",type:"Date"},15273:{name:"Title",type:"String"},3456:{name:"MuxingApp",type:"String"},5953:{name:"WritingApp",type:"String"},103:{name:"Timecode",type:"Uint"},6228:{name:"SilentTracks",type:"Container"},6359:{name:"SilentTrackNumber",type:"Uint"},39:{name:"Position",type:"Uint"},43:{name:"PrevSize",type:"Uint"},35:{name:"SimpleBlock",type:"Binary"},32:{name:"BlockGroup",type:"Container"},33:{name:"Block",type:"Binary"},34:{name:"BlockVirtual",type:"Binary"},13729:{name:"BlockAdditions",type:"Container"},38:{name:"BlockMore",type:"Container"},110:{name:"BlockAddID",type:"Uint"},37:{name:"BlockAdditional",type:"Binary"},27:{name:"BlockDuration",type:"Uint"},122:{name:"ReferencePriority",type:"Uint"},123:{name:"ReferenceBlock",type:"Int"},125:{name:"ReferenceVirtual",type:"Int"},36:{name:"CodecState",type:"Binary"},13730:{name:"DiscardPadding",type:"Int"},14:{name:"Slices",type:"Container"},104:{name:"TimeSlice",type:"Container"},76:{name:"LaceNumber",type:"Uint"},77:{name:"FrameNumber",type:"Uint"},75:{name:"BlockAdditionID",type:"Uint"},78:{name:"Delay",type:"Uint"},79:{name:"SliceDuration",type:"Uint"},72:{name:"ReferenceFrame",type:"Container"},73:{name:"ReferenceOffset",type:"Uint"},74:{name:"ReferenceTimeCode",type:"Uint"},47:{name:"EncryptedBlock",type:"Binary"},106212971:{name:"Tracks",type:"Container"},46:{name:"TrackEntry",type:"Container"},87:{name:"TrackNumber",type:"Uint"},13253:{name:"TrackUID",type:"Uint"},3:{name:"TrackType",type:"Uint"},57:{name:"FlagEnabled",type:"Uint"},8:{name:"FlagDefault",type:"Uint"},5546:{name:"FlagForced",type:"Uint"},28:{name:"FlagLacing",type:"Uint"},11751:{name:"MinCache",type:"Uint"},11768:{name:"MaxCache",type:"Uint"},254851:{name:"DefaultDuration",type:"Uint"},216698:{name:"DefaultDecodedFieldDuration",type:"Uint"},209231:{name:"TrackTimecodeScale",type:"Float"},4991:{name:"TrackOffset",type:"Int"},5614:{name:"MaxBlockAdditionID",type:"Uint"},4974:{name:"Name",type:"String"},177564:{name:"Language",type:"String"},6:{name:"CodecID",type:"String"},9122:{name:"CodecPrivate",type:"Binary"},362120:{name:"CodecName",type:"String"},13382:{name:"AttachmentLink",type:"Uint"},1742487:{name:"CodecSettings",type:"String"},1785920:{name:"CodecInfoURL",type:"String"},438848:{name:"CodecDownloadURL",type:"String"},42:{name:"CodecDecodeAll",type:"Uint"},12203:{name:"TrackOverlay",type:"Uint"},5802:{name:"CodecDelay",type:"Uint"},5819:{name:"SeekPreRoll",type:"Uint"},9764:{name:"TrackTranslate",type:"Container"},9980:{name:"TrackTranslateEditionUID",type:"Uint"},9919:{name:"TrackTranslateCodec",type:"Uint"},9893:{name:"TrackTranslateTrackID",type:"Binary"},96:{name:"Video",type:"Container"},26:{name:"FlagInterlaced",type:"Uint"},5048:{name:"StereoMode",type:"Uint"},5056:{name:"AlphaMode",type:"Uint"},5049:{name:"OldStereoMode",type:"Uint"},48:{name:"PixelWidth",type:"Uint"},58:{name:"PixelHeight",type:"Uint"},5290:{name:"PixelCropBottom",type:"Uint"},5307:{name:"PixelCropTop",type:"Uint"},5324:{name:"PixelCropLeft",type:"Uint"},5341:{name:"PixelCropRight",type:"Uint"},5296:{name:"DisplayWidth",type:"Uint"},5306:{name:"DisplayHeight",type:"Uint"},5298:{name:"DisplayUnit",type:"Uint"},5299:{name:"AspectRatioType",type:"Uint"},963876:{name:"ColourSpace",type:"Binary"},1029411:{name:"GammaValue",type:"Float"},230371:{name:"FrameRate",type:"Float"},97:{name:"Audio",type:"Container"},53:{name:"SamplingFrequency",type:"Float"},14517:{name:"OutputSamplingFrequency",type:"Float"},31:{name:"Channels",type:"Uint"},15739:{name:"ChannelPositions",type:"Binary"},8804:{name:"BitDepth",type:"Uint"},98:{name:"TrackOperation",type:"Container"},99:{name:"TrackCombinePlanes",type:"Container"},100:{name:"TrackPlane",type:"Container"},101:{name:"TrackPlaneUID",type:"Uint"},102:{name:"TrackPlaneType",type:"Uint"},105:{name:"TrackJoinBlocks",type:"Container"},109:{name:"TrackJoinUID",type:"Uint"},64:{name:"TrickTrackUID",type:"Uint"},65:{name:"TrickTrackSegmentUID",type:"Binary"},70:{name:"TrickTrackFlag",type:"Uint"},71:{name:"TrickMasterTrackUID",type:"Uint"},68:{name:"TrickMasterTrackSegmentUID",type:"Binary"},11648:{name:"ContentEncodings",type:"Container"},8768:{name:"ContentEncoding",type:"Container"},4145:{name:"ContentEncodingOrder",type:"Uint"},4146:{name:"ContentEncodingScope",type:"Uint"},4147:{name:"ContentEncodingType",type:"Uint"},4148:{name:"ContentCompression",type:"Container"},596:{name:"ContentCompAlgo",type:"Uint"},597:{name:"ContentCompSettings",type:"Binary"},4149:{name:"ContentEncryption",type:"Container"},2017:{name:"ContentEncAlgo",type:"Uint"},2018:{name:"ContentEncKeyID",type:"Binary"},2019:{name:"ContentSignature",type:"Binary"},2020:{name:"ContentSigKeyID",type:"Binary"},2021:{name:"ContentSigAlgo",type:"Uint"},2022:{name:"ContentSigHashAlgo",type:"Uint"},206814059:{name:"Cues",type:"Container"},59:{name:"CuePoint",type:"Container"},51:{name:"CueTime",type:"Uint"},55:{name:"CueTrackPositions",type:"Container"},119:{name:"CueTrack",type:"Uint"},113:{name:"CueClusterPosition",type:"Uint"},112:{name:"CueRelativePosition",type:"Uint"},50:{name:"CueDuration",type:"Uint"},4984:{name:"CueBlockNumber",type:"Uint"},106:{name:"CueCodecState",type:"Uint"},91:{name:"CueReference",type:"Container"},22:{name:"CueRefTime",type:"Uint"},23:{name:"CueRefCluster",type:"Uint"},4959:{name:"CueRefNumber",type:"Uint"},107:{name:"CueRefCodecState",type:"Uint"},155296873:{name:"Attachments",type:"Container"},8615:{name:"AttachedFile",type:"Container"},1662:{name:"FileDescription",type:"String"},1646:{name:"FileName",type:"String"},1632:{name:"FileMimeType",type:"String"},1628:{name:"FileData",type:"Binary"},1710:{name:"FileUID",type:"Uint"},1653:{name:"FileReferral",type:"Binary"},1633:{name:"FileUsedStartTime",type:"Uint"},1634:{name:"FileUsedEndTime",type:"Uint"},4433776:{name:"Chapters",type:"Container"},1465:{name:"EditionEntry",type:"Container"},1468:{name:"EditionUID",type:"Uint"},1469:{name:"EditionFlagHidden",type:"Uint"},1499:{name:"EditionFlagDefault",type:"Uint"},1501:{name:"EditionFlagOrdered",type:"Uint"},54:{name:"ChapterAtom",type:"Container"},13252:{name:"ChapterUID",type:"Uint"},5716:{name:"ChapterStringUID",type:"String"},17:{name:"ChapterTimeStart",type:"Uint"},18:{name:"ChapterTimeEnd",type:"Uint"},24:{name:"ChapterFlagHidden",type:"Uint"},1432:{name:"ChapterFlagEnabled",type:"Uint"},11879:{name:"ChapterSegmentUID",type:"Binary"},11964:{name:"ChapterSegmentEditionUID",type:"Uint"},9155:{name:"ChapterPhysicalEquiv",type:"Uint"},15:{name:"ChapterTrack",type:"Container"},9:{name:"ChapterTrackNumber",type:"Uint"},0:{name:"ChapterDisplay",type:"Container"},5:{name:"ChapString",type:"String"},892:{name:"ChapLanguage",type:"String"},894:{name:"ChapCountry",type:"String"},10564:{name:"ChapProcess",type:"Container"},10581:{name:"ChapProcessCodecID",type:"Uint"},1293:{name:"ChapProcessPrivate",type:"Binary"},10513:{name:"ChapProcessCommand",type:"Container"},10530:{name:"ChapProcessTime",type:"Uint"},10547:{name:"ChapProcessData",type:"Binary"},39109479:{name:"Tags",type:"Container"},13171:{name:"Tag",type:"Container"},9152:{name:"Targets",type:"Container"},10442:{name:"TargetTypeValue",type:"Uint"},9162:{name:"TargetType",type:"String"},9157:{name:"TagTrackUID",type:"Uint"},9161:{name:"TagEditionUID",type:"Uint"},9156:{name:"TagChapterUID",type:"Uint"},9158:{name:"TagAttachmentUID",type:"Uint"},10184:{name:"SimpleTag",type:"Container"},1443:{name:"TagName",type:"String"},1146:{name:"TagLanguage",type:"String"},1156:{name:"TagDefault",type:"Uint"},1159:{name:"TagString",type:"String"},1157:{name:"TagBinary",type:"Binary"}};function t(i,s){i.prototype=Object.create(s.prototype),i.prototype.constructor=i}function n(i,s){this.name=i||"Unknown",this.type=s||"Unknown"}n.prototype.updateBySource=function(){},n.prototype.setSource=function(i){this.source=i,this.updateBySource()},n.prototype.updateByData=function(){},n.prototype.setData=function(i){this.data=i,this.updateByData()};function a(i,s){n.call(this,i,s||"Uint")}t(a,n);function r(i){return i.length%2===1?"0"+i:i}a.prototype.updateBySource=function(){this.data="";for(var i=0;i<this.source.length;i++){var s=this.source[i].toString(16);this.data+=r(s)}},a.prototype.updateByData=function(){var i=this.data.length/2;this.source=new Uint8Array(i);for(var s=0;s<i;s++){var c=this.data.substr(s*2,2);this.source[s]=parseInt(c,16)}},a.prototype.getValue=function(){return parseInt(this.data,16)},a.prototype.setValue=function(i){this.setData(r(i.toString(16)))};function p(i,s){n.call(this,i,s||"Float")}t(p,n),p.prototype.getFloatArrayType=function(){return this.source&&this.source.length===4?Float32Array:Float64Array},p.prototype.updateBySource=function(){var i=this.source.reverse(),s=this.getFloatArrayType(),c=new s(i.buffer);this.data=c[0]},p.prototype.updateByData=function(){var i=this.getFloatArrayType(),s=new i([this.data]),c=new Uint8Array(s.buffer);this.source=c.reverse()},p.prototype.getValue=function(){return this.data},p.prototype.setValue=function(i){this.setData(i)};function o(i,s){n.call(this,i,s||"Container")}t(o,n),o.prototype.readByte=function(){return this.source[this.offset++]},o.prototype.readUint=function(){for(var i=this.readByte(),s=8-i.toString(2).length,c=i-(1<<7-s),u=0;u<s;u++)c*=256,c+=this.readByte();return c},o.prototype.updateBySource=function(){for(this.data=[],this.offset=0;this.offset<this.source.length;this.offset=c){var i=this.readUint(),s=this.readUint(),c=Math.min(this.offset+s,this.source.length),u=this.source.slice(this.offset,c),l=e[i]||{name:"Unknown",type:"Unknown"},x=n;switch(l.type){case"Container":x=o;break;case"Uint":x=a;break;case"Float":x=p;break}var f=new x(l.name,l.type);f.setSource(u),this.data.push({id:i,idHex:i.toString(16),data:f})}},o.prototype.writeUint=function(i,s){for(var c=1,u=128;i>=u&&c<8;c++,u*=128);if(!s)for(var l=u+i,x=c-1;x>=0;x--){var f=l%256;this.source[this.offset+x]=f,l=(l-f)/256}this.offset+=c},o.prototype.writeSections=function(i){this.offset=0;for(var s=0;s<this.data.length;s++){var c=this.data[s],u=c.data.source,l=u.length;this.writeUint(c.id,i),this.writeUint(l,i),i||this.source.set(u,this.offset),this.offset+=l}return this.offset},o.prototype.updateByData=function(){var i=this.writeSections("draft");this.source=new Uint8Array(i),this.writeSections()},o.prototype.getSectionById=function(i){for(var s=0;s<this.data.length;s++){var c=this.data[s];if(c.id===i)return c.data}return null};function m(i){o.call(this,"File","File"),this.setSource(i)}t(m,o),m.prototype.fixDuration=function(i,s){var c=s&&s.logger;c===void 0?c=function(g){console.log(g)}:c||(c=function(){});var u=this.getSectionById(139690087);if(!u)return c("[fix-webm-duration] Segment section is missing"),!1;var l=u.getSectionById(88713574);if(!l)return c("[fix-webm-duration] Info section is missing"),!1;var x=l.getSectionById(710577);if(!x)return c("[fix-webm-duration] TimecodeScale section is missing"),!1;var f=l.getSectionById(1161);if(f)if(f.getValue()<=0)c(`[fix-webm-duration] Duration section is present, but the value is ${f.getValue()}`),f.setValue(i);else return c(`[fix-webm-duration] Duration section is present, and the value is ${f.getValue()}`),!1;else c("[fix-webm-duration] Duration section is missing"),f=new p("Duration","Float"),f.setValue(i),l.data.push({id:1161,data:f});return x.setValue(1e6),l.updateByData(),u.updateByData(),this.updateByData(),!0},m.prototype.toBlob=function(i){return new Blob([this.source.buffer],{type:i||"video/webm"})};function y(i,s,c,u){if(typeof c=="object"&&(u=c,c=void 0),!c)return new Promise(function(x){y(i,s,x,u)});try{var l=new FileReader;l.onloadend=function(){try{var x=new m(new Uint8Array(l.result));x.fixDuration(s,u)&&(i=x.toBlob(i.type))}catch{}c(i)},l.readAsArrayBuffer(i)}catch{c(i)}}return y.default=y,y})});var N=ee(_(),1),h=[31,67,182,117],L=[24,83,128,103],te=[17,77,155,116],ne=[77,187],ae=[83,171],ie=[83,172],W=[28,83,187,107],re=[187],oe=[179],ce=[183],se=[247],pe=[241],ye=[22,84,174,107],me=[174],le=[215],ue=[131];function T(e){for(let t=1;t<=8;t+=1)if(e&128>>t-1)return t;return 0}function F(e,t,n){let a=0;for(let r=0;r<n;r+=1)a=a*256+e[t+r];return a}function P(e,t,n,a){let r=Math.max(0,Math.round(a));for(let p=n-1;p>=0;p-=1)e[t+p]=r&255,r=Math.floor(r/256)}function xe(e,t){return h.every((n,a)=>e[t+a]===n)}function S(e){let t=e.reduce((r,p)=>r+p.length,0),n=new Uint8Array(t),a=0;return e.forEach(r=>{n.set(r,a),a+=r.length}),n}function fe(e){let t=1;for(;t<8&&e>=2**(7*t)-1;)t+=1;let n=new Uint8Array(t),a=e;for(let r=t-1;r>=0;r-=1)n[r]=a&255,a=Math.floor(a/256);return n[0]|=128>>t-1,n}function I(e,t=null){let n=t||1;if(!t)for(;n<8&&e>=2**(8*n);)n+=1;let a=new Uint8Array(n);return P(a,0,n,e),a}function d(e,t){return S([Uint8Array.from(e),fe(t.length),t])}function A(e,t,n=0){for(let a=n;a<=e.length-t.length;a+=1)if(t.every((r,p)=>e[a+p]===r))return a;return-1}function de(e){let t=A(e,L);if(t<0)return null;let n=t+L.length,a=T(e[n]);return a?{sizeOffset:n,sizeLength:a,dataStart:n+a}:null}function O(e,t,n,a){if(a>2**(7*n)-2)throw new RangeError("WebM element size overflow");P(e,t,n,a),e[t]|=128>>n-1}function V(e){let t=d(ne,S([d(ae,Uint8Array.from(W)),d(ie,I(e,8))]));return d(te,t)}function he(e,t,n,a){let r=e.map(p=>{let o=d(ce,S([d(se,I(t)),d(pe,I(n+p.offset-a))]));return d(re,S([d(oe,I(p.timecode)),o]))});return d(W,S(r))}async function ge(e,t="video/webm"){let n=new Uint8Array(await e.arrayBuffer()),a=de(n),r=A(n,h,a?.dataStart||0);if(!a||r<0)return e;let p=n.slice(0,r),o=n.slice(r),m=v(o);if(!m.length)return e;let y=z(p);if(!y)return e;m.forEach((g,U)=>{let D=g.offset+h.length,B=T(o[D]),w=m[U+1]?.offset||o.length;O(o,D,B,w-D-B)});let i=m.filter((g,U)=>H(o,g.offset,m[U+1]?.offset||o.length,y));if(!i.length)return e;let s=V(0),c=p.length+s.length,u=he(i,y,c,a.dataStart),l=c+o.length-a.dataStart,x=V(l),f=S([p,x,o,u]);return O(f,a.sizeOffset,a.sizeLength,f.length-a.dataStart),new Blob([f],{type:t})}function K(e,t){let n=T(e[t]);if(!n||t+n>e.length)return null;let a=e[t]&255>>n;for(let r=1;r<n;r+=1)a=a*256+e[t+r];return{length:n,value:a}}function E(e,t,n){let a=T(e[t]);if(!a||t+a>=n)return null;let r=K(e,t+a);if(!r)return null;let p=t+a+r.length,o=p+r.value;return o>n?null:{id:e.subarray(t,t+a),dataStart:p,dataEnd:o}}function k(e,t){return e?.id.length===t.length&&t.every((n,a)=>e.id[a]===n)}function z(e){let t=A(e,ye),n=t<0?null:E(e,t,e.length);if(!n)return null;for(let a=n.dataStart;a<n.dataEnd;){let r=E(e,a,n.dataEnd);if(!r)return null;if(k(r,me)){let p=null,o=null;for(let m=r.dataStart;m<r.dataEnd;){let y=E(e,m,r.dataEnd);if(!y)return null;k(y,le)&&(p=F(e,y.dataStart,y.dataEnd-y.dataStart)),k(y,ue)&&(o=F(e,y.dataStart,y.dataEnd-y.dataStart)),m=y.dataEnd}if(o===1&&p)return p}a=r.dataEnd}return null}function H(e,t,n,a){let r=T(e[t+h.length]),p=t+h.length+r;for(;p<n;){let o=E(e,p,n);if(!o)return!1;if(k(o,[163])){let m=K(e,o.dataStart);if(!m||o.dataStart+m.length+2>=o.dataEnd)return!1;if(m.value===a)return!!(e[o.dataStart+m.length+2]&128)}p=o.dataEnd}return!1}function Ue(e,t){let n=v(e),a=n.findIndex((r,p)=>H(e,r.offset,n[p+1]?.offset||e.length,t));return a<0?null:a>0?e.slice(n[a].offset):e}function v(e){let t=[];for(let n=0;n<=e.length-h.length;n+=1){if(!xe(e,n))continue;let a=T(e[n+h.length]);if(!a)continue;let r=n+h.length+a,p=Math.min(e.length-2,r+64);for(let o=r;o<p;o+=1){if(e[o]!==231)continue;let m=T(e[o+1]);if(!m)break;let y=e[o+1]&255>>m;if(y<1||y>6||o+2+y>e.length)break;let i=o+1+m;t.push({offset:n,valueOffset:i,valueLength:y,timecode:F(e,i,y)});break}n+=h.length-1}return t}async function G(e,t,n="video/webm",a=null){if(!e||!t.length)return null;let[r,...p]=await Promise.all([e.arrayBuffer(),...t.map(C=>C.blob.arrayBuffer())]),o=new Uint8Array(r),m=A(o,h);if(m<0)return null;let y=o.slice(0,m),i=z(y);if(!i)return null;let s=p.map((C,j)=>{let R=new Uint8Array(C);return t[j].blob===e?R.slice(m):R}),c=S(s),u=v(c);if(!u.length)return null;let l=Ue(c.slice(u[0].offset),i);if(!l)return null;let x=v(l);if(!x.length)return null;let f=x[0].timecode,g=Math.max(0,f-u[0].timecode),U=80;x.forEach(C=>{P(l,C.valueOffset,C.valueLength,C.timecode-f+U)});let D=new Blob([y,l],{type:n}),B=a?Math.max(U,a-g+U):null,w=B?await(0,N.default)(D,B,{logger:!1}):D;return ge(w,n)}self.onmessage=async({data:e})=>{let{id:t,headerBlob:n,chunks:a,mimeType:r,durationMs:p}=e;try{let o=await G(n,a,r,p);self.postMessage({id:t,blob:o})}catch(o){self.postMessage({id:t,error:o instanceof Error?o.message:String(o)})}};})();\n';

// plugins-src/clips/webmClipClient.js
var worker = null;
var nextRequestId = 1;
var pendingRequests = /* @__PURE__ */ new Map();
function rejectPending(error) {
  pendingRequests.forEach(({ reject }) => reject(error));
  pendingRequests.clear();
}
function getWorker() {
  if (worker) return worker;
  worker = new Worker(URL.createObjectURL(new Blob([webmClip_worker_default], { type: "text/javascript" })));
  worker.onmessage = ({ data }) => {
    const request = pendingRequests.get(data.id);
    if (!request) return;
    pendingRequests.delete(data.id);
    if (data.error) request.reject(new Error(data.error));
    else request.resolve(data.blob);
  };
  worker.onerror = (event) => {
    const error = new Error(event.message || "Replay worker failed");
    rejectPending(error);
    worker?.terminate();
    worker = null;
  };
  return worker;
}
function createBoundedWebmClipOffThread(headerBlob, chunks, mimeType, durationMs) {
  if (typeof Worker === "undefined") return createBoundedWebmClip(headerBlob, chunks, mimeType, durationMs);
  const id = nextRequestId;
  nextRequestId += 1;
  return new Promise((resolve, reject) => {
    pendingRequests.set(id, { resolve, reject });
    getWorker().postMessage({ id, headerBlob, chunks, mimeType, durationMs });
  });
}

// plugins-src/clips/videoBuffer.js
var CLUSTER_ID2 = [31, 67, 182, 117];
function hasCluster(bytes) {
  for (let i = 0; i + CLUSTER_ID2.length <= bytes.length; i++) {
    if (CLUSTER_ID2.every((value, j) => bytes[i + j] === value)) return true;
  }
  return false;
}
function selectMimeType() {
  const candidates = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || "";
}
var isVideoSupported = () => typeof MediaRecorder !== "undefined" && typeof HTMLCanvasElement !== "undefined" && Boolean(HTMLCanvasElement.prototype.captureStream);
function startVideoBuffer(canvas, audio, seconds) {
  const canvasStream = canvas.captureStream(30);
  let chunks = [];
  let header = null;
  let recorder = null;
  let type = "video/webm";
  let watchdog = null;
  let headerTimer = null;
  const record = (withAudio2) => {
    const tracks = [...canvasStream.getVideoTracks(), ...withAudio2 ? audio?.getAudioTracks?.() ?? [] : []];
    const mimeType = selectMimeType();
    const next = new MediaRecorder(new MediaStream(tracks), {
      ...mimeType ? { mimeType } : {},
      videoBitsPerSecond: 25e5,
      videoKeyFrameIntervalDuration: 2e3
    });
    type = next.mimeType || mimeType || "video/webm";
    chunks = [];
    header = null;
    const headParts = [];
    const readHeader = async () => {
      const blob = new Blob(headParts, { type });
      if (!header && recorder === next && hasCluster(new Uint8Array(await blob.arrayBuffer()))) header = { blob, time: Date.now() };
    };
    next.ondataavailable = (event) => {
      if (!event.data?.size || recorder !== next) return;
      const now = Date.now();
      const chunk = { blob: event.data, time: now };
      if (!header) {
        headParts.push(event.data);
        readHeader();
      }
      chunks.push(chunk);
      const cutoff = now - (Math.max(5, Number(seconds()) || 15) + 3) * 1e3;
      chunks = chunks.filter((item) => item.time >= cutoff);
    };
    recorder = next;
    next.start(1e3);
    clearTimeout(headerTimer);
    headerTimer = setTimeout(() => {
      if (next.state === "recording") next.requestData();
    }, 60);
  };
  const stopRecorder = () => {
    if (!recorder) return;
    recorder.ondataavailable = null;
    if (recorder.state !== "inactive") recorder.stop();
    recorder = null;
  };
  const withAudio = Boolean(audio?.getAudioTracks?.().length);
  record(withAudio);
  if (withAudio) {
    watchdog = setTimeout(() => {
      if (chunks.length > 1) return;
      console.warn("clips: the video with sound is not recording; recording it without sound");
      stopRecorder();
      record(false);
    }, 3e3);
  }
  return {
    async save(wantedSeconds = seconds()) {
      const durationMs = Math.max(1, Number(wantedSeconds) || 15) * 1e3;
      const cutoff = Date.now() - durationMs;
      const selected = chunks.filter((chunk) => chunk.time >= cutoff);
      if (!selected.length || !header) return null;
      const availableMs = selected.length > 1 ? selected[selected.length - 1].time - selected[0].time + 1e3 : 1e3;
      const blob = await createBoundedWebmClipOffThread(header.blob, selected, type, Math.min(durationMs, availableMs));
      return blob?.size ? { blob, mimeType: type } : null;
    },
    stop() {
      clearTimeout(headerTimer);
      clearTimeout(watchdog);
      stopRecorder();
      canvasStream.getTracks().forEach((track) => track.stop());
      chunks = [];
      header = null;
    }
  };
}

// plugins-src/clips/plugin.js
var video = null;
function Clips(API) {
  const { AllowFlags, Plugin, VariableType, Replay } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "clips", true, {
    version: "0.2",
    author: "node-haxball-client, EduMejorado",
    description: `Keeps the last seconds of the game and saves them as a replay (.hbr2), a video (.webm) or both.
Press a hotkey (F8 by default) or use "saveClip" to save one. Clips are saved in the clips folder (Documents/Haxball Clips (fork) by default).
The Rec button keeps working while this plugin is active.`,
    allowFlags: AllowFlags.CreateRoom | AllowFlags.JoinRoom
  });
  this.defineVariable({
    name: "clipSeconds",
    description: "Length of each clip, in seconds.",
    type: VariableType.Integer,
    value: 15,
    range: { min: 5, max: 120, step: 5 }
  });
  this.defineVariable({
    name: "hotkey",
    description: "Keys that save a clip. Leave it empty to disable.",
    type: VariableType.Keys,
    value: ["F8"]
  });
  this.defineVariable({
    name: "saveReplay",
    description: "Save clips as replays (.hbr2), which open in Replays and can be watched from any angle.",
    type: VariableType.Boolean,
    value: true
  });
  this.defineVariable({
    name: "saveVideo",
    description: "Save clips as videos (.webm) of what was on screen, with the game's sounds. Keeps recording in memory while you play.",
    type: VariableType.Boolean,
    value: false
  });
  this.defineVariable({
    name: "autoClipGoals",
    description: "Save a clip automatically after every goal.",
    type: VariableType.Boolean,
    value: false
  });
  this.defineVariable({
    name: "goalDelaySeconds",
    description: "How long after a goal the automatic clip is saved, to include the celebration.",
    type: VariableType.Integer,
    value: 2,
    range: { min: 0, max: 10, step: 1 }
  });
  this.defineVariable({
    name: "folder",
    description: "Folder for clips. Empty: Documents/Haxball Clips (fork).",
    type: VariableType.String,
    value: "",
    range: { max: 300 }
  });
  this.defineVariable({
    name: "saveClip",
    description: "Save the last seconds now.",
    type: VariableType.Void,
    value: () => that.saveClip()
  });
  this.defineVariable({
    name: "openFolder",
    description: "Open the clips folder.",
    type: VariableType.Void,
    value: () => openFolder()
  });
  var that = this;
  const FPS = 60;
  const RECORDING_METHODS = ["startRecording", "stopRecording", "isRecording"];
  var recorder = null;
  var segments = [];
  var current = null;
  var manualFrom = null;
  var pendingGoalFrame = null;
  var keyListener = null;
  const now = () => that.room.currentFrameNo;
  const clipFrames = () => Math.max(1, that.clipSeconds | 0) * FPS;
  function startBuffer() {
    if (recorder) return;
    var room = that.room;
    recorder = {
      start: room.startRecording,
      stop: room.stopRecording,
      isRecording: room.isRecording,
      // own property descriptors to restore later (undefined: it came from the prototype)
      saved: Object.fromEntries(RECORDING_METHODS.map((k) => [k, Object.getOwnPropertyDescriptor(room, k)]))
    };
    segments = [];
    manualFrom = null;
    if (recorder.isRecording.call(room)) {
      var bytes = recorder.stop.call(room);
      if (bytes) {
        var frames = Replay.readAll(bytes).totalFrames;
        segments.push({ bytes, startFrame: now() - frames, endFrame: now() });
        manualFrom = now() - frames;
      }
    }
    recorder.start.call(room);
    current = { startFrame: now() };
    const define2 = (k, value) => Object.defineProperty(room, k, { value, configurable: true, writable: true });
    define2("startRecording", () => {
      if (manualFrom != null) return false;
      manualFrom = now();
      return true;
    });
    define2("stopRecording", () => {
      if (manualFrom == null) return null;
      var bytes2 = buildReplay(manualFrom);
      manualFrom = null;
      prune();
      return bytes2;
    });
    define2("isRecording", () => manualFrom != null);
  }
  function stopBuffer() {
    if (!recorder) return;
    var room = that.room;
    if (manualFrom != null) {
      try {
        save(buildReplay(manualFrom), "Recording");
      } catch (e) {
        console.error("clips: could not save the recording in progress", e);
      }
    }
    RECORDING_METHODS.forEach((k) => {
      if (recorder.saved[k]) Object.defineProperty(room, k, recorder.saved[k]);
      else delete room[k];
    });
    try {
      recorder.stop.call(room);
    } catch (e) {
    }
    recorder = null;
    segments = [];
    current = null;
    manualFrom = null;
    pendingGoalFrame = null;
  }
  function rotate() {
    var room = that.room;
    var bytes = recorder.stop.call(room);
    recorder.start.call(room);
    var frame = now();
    if (bytes) segments.push({ bytes, startFrame: current.startFrame, endFrame: frame });
    current = { startFrame: frame };
    prune();
  }
  function prune() {
    var keepFrom = now() - clipFrames();
    if (manualFrom != null) keepFrom = Math.min(keepFrom, manualFrom);
    segments = segments.filter((s) => s.endFrame > keepFrom);
  }
  function mergeReplays(list) {
    var merged = Replay.readAll(list[0]);
    for (var i = 1; i < list.length; i++) {
      var next = Replay.readAll(list[i]);
      var offset = merged.totalFrames;
      next.events.forEach((e) => {
        e.frameNo += offset;
        merged.events.push(e);
      });
      next.goalMarkers.forEach((g) => merged.goalMarkers.push({ teamId: g.teamId, frameNo: g.frameNo + offset }));
      merged.totalFrames += next.totalFrames;
    }
    return merged;
  }
  function buildReplay(fromFrame) {
    rotate();
    var list = segments.filter((s) => s.endFrame > fromFrame);
    if (!list.length) return null;
    var merged = mergeReplays(list.map((s) => s.bytes));
    var wanted = now() - fromFrame;
    var begin = wanted > 0 ? Math.min(Math.max(0, merged.totalFrames - wanted), merged.totalFrames - 1) : 0;
    if (begin > 0) Replay.trim(merged, { beginFrameNo: begin });
    return Replay.writeAll(merged);
  }
  this.buildClip = function(seconds) {
    if (!recorder) return null;
    var frames = seconds ? Math.round(seconds * FPS) : clipFrames();
    return buildReplay(now() - frames);
  };
  this.saveClip = function(prefix = "Clip") {
    var wantVideo = that.saveVideo && video;
    if (that.saveReplay !== false || !wantVideo) {
      try {
        var bytes = that.buildClip();
        if (!bytes) notify("Nothing to clip yet.");
        else save(bytes, prefix);
      } catch (e) {
        console.error("clips: could not save clip", e);
        notify("Could not save the clip: " + (e?.message ?? e));
      }
    }
    if (that.saveVideo && !video) notify("The video is not being recorded (this screen or computer cannot record it).");
    if (wantVideo) {
      var name = fileName(prefix, "webm");
      video.save(Math.max(1, that.clipSeconds | 0), (data) => writeFile(name, data, prefix + " video")).catch((e) => notify("Could not save the video: " + (e?.message ?? e)));
    }
  };
  const two = (n) => String(n).padStart(2, "0");
  function fileName(prefix, extension = "hbr2") {
    var d = /* @__PURE__ */ new Date();
    return `${prefix}-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}-${two(d.getHours())}h${two(d.getMinutes())}m${two(d.getSeconds())}s.${extension}`;
  }
  function nodeModules() {
    try {
      return { fs: require("fs"), path: require("path"), os: require("os") };
    } catch (e) {
      return null;
    }
  }
  function clipsFolder() {
    var m = nodeModules();
    if (!m) return null;
    return that.folder?.trim() || m.path.join(m.os.homedir(), "Documents", "Haxball Clips (fork)");
  }
  function save(bytes, prefix) {
    writeFile(fileName(prefix), bytes, prefix);
  }
  function writeFile(name, bytes, label) {
    var m = nodeModules();
    if (m) {
      var dir = clipsFolder();
      m.fs.mkdirSync(dir, { recursive: true });
      m.fs.writeFileSync(m.path.join(dir, name), Buffer.from(bytes));
      notify(`${label} saved: ${name}`);
      return;
    }
    if (typeof document !== "undefined") {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([bytes], { type: "application/octet-stream" }));
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1e3);
      notify(`${label} downloaded: ${name}`);
    }
  }
  function openFolder() {
    var m = nodeModules();
    var dir = clipsFolder();
    if (!m || !dir) return;
    m.fs.mkdirSync(dir, { recursive: true });
    if (typeof nw !== "undefined") nw.Shell.openItem(dir);
  }
  function notify(text) {
    if (typeof window !== "undefined" && typeof CustomEvent !== "undefined") {
      window.dispatchEvent(new CustomEvent("hbclient:notice", { detail: { text } }));
    } else {
      console.log("[clips]", text);
    }
  }
  function hotkeys() {
    var keys = that.hotkey;
    if (typeof keys === "string") return keys ? [keys] : [];
    return Array.isArray(keys) ? keys : [];
  }
  this.initialize = function() {
    if (that.active) startBuffer();
    if (typeof window !== "undefined") {
      keyListener = (e) => {
        if (!that.active || e.repeat || !hotkeys().includes(e.code)) return;
        var el = document.activeElement;
        if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
        e.preventDefault();
        that.saveClip();
      };
      window.addEventListener("keydown", keyListener);
    }
  };
  this.finalize = function() {
    if (keyListener) window.removeEventListener("keydown", keyListener);
    keyListener = null;
    stopBuffer();
  };
  this.onPluginActiveChange = function(plugin) {
    if (plugin !== that) return;
    if (that.active) startBuffer();
    else stopBuffer();
  };
  this.onGameTick = function() {
    if (!recorder) return;
    if (now() - current.startFrame >= clipFrames()) rotate();
    if (pendingGoalFrame != null && now() >= pendingGoalFrame) {
      pendingGoalFrame = null;
      that.saveClip("Goal");
    }
  };
  this.onTeamGoal = function() {
    if (recorder && that.autoClipGoals) pendingGoalFrame = now() + Math.max(0, that.goalDelaySeconds | 0) * FPS;
  };
}
Clips.client = function(app) {
  var buffer = null;
  const seconds = () => Math.max(1, app.variables.clipSeconds | 0);
  const start = () => {
    if (buffer || !app.variables.saveVideo || !app.gameCanvas || !isVideoSupported()) return;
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
  };
  const stop = () => {
    buffer?.stop();
    buffer = null;
    video = null;
  };
  const sync = () => app.room && app.variables.saveVideo ? start() : stop();
  app.on("roomJoined", () => setTimeout(sync, 0));
  app.on("roomLeft", stop);
  var timer = setInterval(sync, 2e3);
  sync();
  return () => {
    clearInterval(timer);
    stop();
  };
};
var plugin_default = Clips;
module.exports = module.exports.default;
