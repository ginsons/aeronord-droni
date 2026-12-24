// Netlify Serverless funkcija — droša Stripe Checkout sesijas izveide.
// Cenas tiek pārrēķinātas SERVERĪ no js/config.js un js/products.js,
// tāpēc pircējs nevar viltot cenu pārlūkā.
const Stripe = require("stripe");
const { CONFIG, calcOrder } = require("../../js/config.js");
const { PRODUCTS } = require("../../js/products.js");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  }
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    return { statusCode: 500, body: JSON.stringify({ error: "STRIPE_SECRET_KEY nav iestatīts Netlify iestatījumos" }) };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const order = calcOrder(body.items, body.ship, body.code, PRODUCTS, CONFIG);
    if (!order.lines.length) {
      return { statusCode: 400, body: JSON.stringify({ error: "Grozs ir tukšs" }) };
    }

    const stripe = new Stripe(secret);
    const origin = event.headers.origin || `https://${event.headers.host}`;
    const factor = order.subtotal > 0 ? (order.subtotal - order.discount) / order.subtotal : 1;

    const line_items = order.lines.map((l) => ({
      quantity: l.q,
      price_data: {
        currency: "eur",
        unit_amount: Math.round(l.unit * factor * 100),
        product_data: { name: l.name }
      }
    }));

    if (order.shipping > 0) {
      line_items.push({
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: Math.round(order.shipping * 100),
          product_data: { name: `Piegāde: ${order.shipMethod.lv}` }
        }
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      customer_email: body.customer && body.customer.email ? body.customer.email : undefined,
      locale: body.lang === "en" ? "en" : "lv",
      metadata: {
        orderId: String(body.orderId || ""),
        customerName: String((body.customer && body.customer.name) || ""),
        phone: String((body.customer && body.customer.phone) || ""),
        address: String((body.customer && body.customer.address) || ""),
        city: String((body.customer && body.customer.city) || ""),
        shipMethod: order.shipMethod.id
      },
      success_url: `${origin}/success.html?order=${encodeURIComponent(body.orderId || "")}&m=card&t=${order.total}`,
      cancel_url: `${origin}/checkout.html`
    });

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: session.url })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: err.message || "Stripe kļūda" })
    };
  }
};
