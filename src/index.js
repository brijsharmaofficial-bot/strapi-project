export default ({ strapi }) => ({
  async bootstrap() {
    try {
      const httpServer = strapi.server?.listener || strapi.server;
      if (!httpServer) return;

      const { Server } = require("socket.io");
      const io = new Server(httpServer, { cors: { origin: "*" } });

      strapi.$io = io;

      io.on("connection", (socket) => {
        strapi.log.info(`Socket connected: ${socket.id}`);

        socket.on("register", (payload) => {
          const userId = payload?.userId;
          if (userId) {
            socket.join(`user_${userId}`);
            strapi.log.info(`Socket ${socket.id} joined room user_${userId}`);
          }
        });

        socket.on("disconnect", () => {
          strapi.log.info(`Socket disconnected: ${socket.id}`);
        });
      });

      strapi.log.info("✅ Socket.IO initialized successfully");
    } catch (err) {
      strapi.log.error("Socket.IO bootstrap error", err);
    }
  },
});
