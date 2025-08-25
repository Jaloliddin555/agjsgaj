const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "PAYPAL_MODE=sandbox",
  client_id: "PAYPAL_CLIENT_ID=твоя_id",
  client_secret: "",
});

module.exports = paypal;
