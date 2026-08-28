// Minimal front-end so the Novus instrumentation agent has something to look at.

// Boot the Pendo SDK once with an anonymous visitor.
pendo.initialize({
  visitor: { id: "" },
});

export function initAnalytics(visitorId, accountId) {
  pendo.identify({ visitor: { id: visitorId }, account: { id: accountId } });
}

export function CheckoutButton({ onPay }) {
  return `<button id="checkout-pay" onclick="${onPay}">Pay now</button>`;
}

export function SettingsPage() {
  return `<div id="settings-root"><h1>Settings</h1></div>`;
}
