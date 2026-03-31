import pino from "pino";

const logger = pino({
  browser: {
    serialize: true,
    asObject: true,
    transmit: {
      send: function (level, logEvent) {
        // In a real app, transmit to a log aggregation service
        const msg = logEvent.messages[0];
        const ts = new Date(logEvent.ts).toISOString();
        if (level === "error") {
          console.error(`[${ts}] [${level.toUpperCase()}]`, msg);
        } else if (level === "warn") {
          console.warn(`[${ts}] [${level.toUpperCase()}]`, msg);
        } else {
          console.log(`[${ts}] [${level.toUpperCase()}]`, msg);
        }
      },
    },
  },
});

export default logger;
