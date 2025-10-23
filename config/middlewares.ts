export default [
  'strapi::errors',
  {
    name: 'strapi::cors',
    config: {
      enabled: true,
      headers: '*',
      origin: [
        'http://localhost',
        'http://localhost:3000',
        'http://localhost:19006',   // Expo local web
        'exp://*',                  // Expo development URL scheme
        'https://strapi-project-1-0wkl.onrender.com', // your API itself
        'https://*.expo.dev',       // Expo production builds
        'https://*.expo.dev',       // EAS build URLs
        'https://expo.dev',         // Expo build service
      ],
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    },
  },
  'strapi::security',
  'strapi::poweredBy',
  'strapi::logger',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
