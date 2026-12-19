var EventTarget;
var hasRequiredEventTarget;
function requireEventTarget() {
  if (hasRequiredEventTarget) return EventTarget;
  hasRequiredEventTarget = 1;
  EventTarget = _EventTarget;
  function _EventTarget() {
    if (typeof this.addEventListener === "function") {
      return;
    }
    this._listeners = {};
    this.addEventListener = _addEventListener;
    this.removeEventListener = _removeEventListener;
    this.dispatchEvent = _dispatchEvent;
  }
  Object.defineProperties(_EventTarget.prototype, {
    listeners: {
      get: function() {
        return this._listeners;
      }
    }
  });
  function _addEventListener(type, newListener) {
    var listenersType, i, listener;
    if (!type || !newListener) {
      return;
    }
    listenersType = this._listeners[type];
    if (listenersType === void 0) {
      this._listeners[type] = listenersType = [];
    }
    for (i = 0; !!(listener = listenersType[i]); i++) {
      if (listener === newListener) {
        return;
      }
    }
    listenersType.push(newListener);
  }
  function _removeEventListener(type, oldListener) {
    var listenersType, i, listener;
    if (!type || !oldListener) {
      return;
    }
    listenersType = this._listeners[type];
    if (listenersType === void 0) {
      return;
    }
    for (i = 0; !!(listener = listenersType[i]); i++) {
      if (listener === oldListener) {
        listenersType.splice(i, 1);
        break;
      }
    }
    if (listenersType.length === 0) {
      delete this._listeners[type];
    }
  }
  function _dispatchEvent(event) {
    var type, listenersType, dummyListener, stopImmediatePropagation = false, i, listener;
    if (!event || typeof event.type !== "string") {
      throw new Error("`event` must have a valid `type` property");
    }
    if (event._yaeti) {
      event.target = this;
      event.cancelable = true;
    }
    try {
      event.stopImmediatePropagation = function() {
        stopImmediatePropagation = true;
      };
    } catch (error) {
    }
    type = event.type;
    listenersType = this._listeners[type] || [];
    dummyListener = this["on" + type];
    if (typeof dummyListener === "function") {
      dummyListener.call(this, event);
    }
    for (i = 0; !!(listener = listenersType[i]); i++) {
      if (stopImmediatePropagation) {
        break;
      }
      listener.call(this, event);
    }
    return !event.defaultPrevented;
  }
  return EventTarget;
}
var Event;
var hasRequiredEvent;
function requireEvent() {
  if (hasRequiredEvent) return Event;
  hasRequiredEvent = 1;
  Event = _Event;
  function _Event(type) {
    this.type = type;
    this.isTrusted = false;
    this._yaeti = true;
  }
  return Event;
}
var yaeti;
var hasRequiredYaeti;
function requireYaeti() {
  if (hasRequiredYaeti) return yaeti;
  hasRequiredYaeti = 1;
  yaeti = {
    EventTarget: requireEventTarget(),
    Event: requireEvent()
  };
  return yaeti;
}
export {
  requireYaeti as r
};
