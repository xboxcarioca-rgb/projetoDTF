var slide = {};
var asyncMap_1;
var hasRequiredAsyncMap;
function requireAsyncMap() {
  if (hasRequiredAsyncMap) return asyncMap_1;
  hasRequiredAsyncMap = 1;
  asyncMap_1 = asyncMap;
  function asyncMap() {
    var steps = Array.prototype.slice.call(arguments), list = steps.shift() || [], cb_ = steps.pop();
    if (typeof cb_ !== "function") throw new Error(
      "No callback provided to asyncMap"
    );
    if (!list) return cb_(null, []);
    if (!Array.isArray(list)) list = [list];
    var n = steps.length, data = [], errState = null, l = list.length, a = l * n;
    if (!a) return cb_(null, []);
    function cb(er) {
      if (er && !errState) errState = er;
      var argLen = arguments.length;
      for (var i = 1; i < argLen; i++) if (arguments[i] !== void 0) {
        data[i - 1] = (data[i - 1] || []).concat(arguments[i]);
      }
      if (list.length > l) {
        var newList = list.slice(l);
        a += (list.length - l) * n;
        l = list.length;
        process.nextTick(function() {
          newList.forEach(function(ar) {
            steps.forEach(function(fn) {
              fn(ar, cb);
            });
          });
        });
      }
      if (--a === 0) cb_.apply(null, [errState].concat(data));
    }
    list.forEach(function(ar) {
      steps.forEach(function(fn) {
        fn(ar, cb);
      });
    });
  }
  return asyncMap_1;
}
var bindActor_1;
var hasRequiredBindActor;
function requireBindActor() {
  if (hasRequiredBindActor) return bindActor_1;
  hasRequiredBindActor = 1;
  bindActor_1 = bindActor;
  function bindActor() {
    var args = Array.prototype.slice.call(arguments), obj = null, fn;
    if (typeof args[0] === "object") {
      obj = args.shift();
      fn = args.shift();
      if (typeof fn === "string")
        fn = obj[fn];
    } else fn = args.shift();
    return function(cb) {
      fn.apply(obj, args.concat(cb));
    };
  }
  return bindActor_1;
}
var chain_1;
var hasRequiredChain;
function requireChain() {
  if (hasRequiredChain) return chain_1;
  hasRequiredChain = 1;
  chain_1 = chain;
  var bindActor = requireBindActor();
  chain.first = {};
  chain.last = {};
  function chain(things, cb) {
    var res = [];
    (function LOOP(i, len) {
      if (i >= len) return cb(null, res);
      if (Array.isArray(things[i]))
        things[i] = bindActor.apply(
          null,
          things[i].map(function(i2) {
            return i2 === chain.first ? res[0] : i2 === chain.last ? res[res.length - 1] : i2;
          })
        );
      if (!things[i]) return LOOP(i + 1, len);
      things[i](function(er, data) {
        if (er) return cb(er, res);
        if (data !== void 0) res = res.concat(data);
        LOOP(i + 1, len);
      });
    })(0, things.length);
  }
  return chain_1;
}
var hasRequiredSlide;
function requireSlide() {
  if (hasRequiredSlide) return slide;
  hasRequiredSlide = 1;
  slide.asyncMap = requireAsyncMap();
  slide.bindActor = requireBindActor();
  slide.chain = requireChain();
  return slide;
}
export {
  requireSlide as r
};
