const fetch = globalThis.fetch || require("node-fetch");

async function sendExpoPush(tokens, title, body, data = {}) {
  const messages = (Array.isArray(tokens) ? tokens : [tokens]).map((t) => ({
    to: t,
    sound: "default",
    title,
    body,
    data,
  }));

  try {
    const res = await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(messages),
    });

    const json = await res.json();
    strapi.log.info("Expo push result", JSON.stringify(json));
    return json;
  } catch (err) {
    strapi.log.error("Expo push failed", err);
    return null;
  }
}

module.exports = { sendExpoPush };
