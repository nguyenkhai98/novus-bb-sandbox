// Minimal front-end so the Novus instrumentation agent has something to look at.
import pendo from "pendo-io-agent";

export function initAnalytics(visitorId, accountId) {
  pendo.initialize({ visitor: { id: visitorId }, account: { id: accountId } });
}

export function CheckoutButton({ onPay }) {
  return `<button id="checkout-pay" onclick="${onPay}">Pay now</button>`;
}

// Track the outcome of a checkout payment action.
// Call from the onPay callback after the payment succeeds or fails.
export function trackCheckoutPayment(details = {}) {
  pendo.track("checkout_payment_completed", {
    paymentAmount: details.paymentAmount,
    currency: details.currency,
    paymentMethod: details.paymentMethod,
    paymentStatus: details.paymentStatus,
    orderId: details.orderId,
  });
}

export function SettingsPage() {
  return `<div id="settings-root"><h1>Settings</h1></div>`;
}
