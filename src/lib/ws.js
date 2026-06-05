const listeners = new Set();
let connected = false;

export const timelineSocket = {
  connect() {
    connected = true;
  },
  disconnect() {
    connected = false;
  },
  isConnected() {
    return connected;
  },
  onEvent(handler) {
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  },
  push(event) {
    if (!connected) return;
    for (const handler of Array.from(listeners)) {
      handler(event);
    }
  },
  reset() {
    listeners.clear();
    connected = false;
  }
};
