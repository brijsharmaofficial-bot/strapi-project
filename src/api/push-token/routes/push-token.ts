export default {
  routes: [
    {
      method: 'POST',
      path: '/push-tokens/register',
      handler: 'push-token.register',
      config: {
        auth: false,
      },
    },
  ],
};
