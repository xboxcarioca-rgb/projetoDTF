import { r as requireIsTypedarray } from "./is-typedarray.mjs";
var typedarrayToBuffer;
var hasRequiredTypedarrayToBuffer;
function requireTypedarrayToBuffer() {
  if (hasRequiredTypedarrayToBuffer) return typedarrayToBuffer;
  hasRequiredTypedarrayToBuffer = 1;
  var isTypedArray = requireIsTypedarray().strict;
  typedarrayToBuffer = function typedarrayToBuffer2(arr) {
    if (isTypedArray(arr)) {
      var buf = Buffer.from(arr.buffer);
      if (arr.byteLength !== arr.buffer.byteLength) {
        buf = buf.slice(arr.byteOffset, arr.byteOffset + arr.byteLength);
      }
      return buf;
    } else {
      return Buffer.from(arr);
    }
  };
  return typedarrayToBuffer;
}
export {
  requireTypedarrayToBuffer as r
};
