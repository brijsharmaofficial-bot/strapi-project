export default {
  async register(ctx) {
    try {
      const { userId, token, platform } = ctx.request.body;

      if (!userId || !token) {
        ctx.throw(400, 'Missing required fields');
      }

      const entry = await strapi.db.query('api::push-token.push-token').create({
        data: {
          userId,
          token,
          platform,
        },
      });

      ctx.send({ message: 'Push token registered successfully', data: entry });
    } catch (err) {
      console.error(err);
      ctx.throw(500, 'Failed to register token');
    }
  },
};
