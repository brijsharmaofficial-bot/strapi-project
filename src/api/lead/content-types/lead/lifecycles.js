const { sendExpoPush } = require("../../../../lib/expo");

module.exports = {
  async afterCreate(event) {
    try {
      const { result } = event;
      const assignedUser = result.assignedTo?.id || result.assignedTo;

      if (strapi.$io) {
        if (assignedUser) {
          strapi.$io.to(`user_${assignedUser}`).emit("lead:created", result);
        }
      }

      if (assignedUser) {
        const tokens = await strapi.db.query("api::push-token.push-token").findMany({
          where: { user: assignedUser },
          select: ["token"],
        });

        const expoTokens = tokens.map((t) => t.token);
        if (expoTokens.length > 0) {
          await sendExpoPush(
            expoTokens,
            "New Lead Assigned",
            `Lead: ${result.name || "You got a new lead"}`,
            { screen: "LeadList" }
          );
        }
      }
    } catch (err) {
      strapi.log.error("lead.afterCreate error", err);
    }
  },
};
