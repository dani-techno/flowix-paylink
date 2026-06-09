require("dotenv").config();

const path = require("path");
const express = require("express");
const apiRoutes = require("./routes/api");
const {
  PORT,
  INVOICE_POLL_INTERVAL_MS,
  EXPIRED_SWEEP_INTERVAL_MS,
  DEPOSIT_METHOD_REFRESH_INTERVAL_MS,
  getAppUrl,
  getLocalAppUrl,
  syncPendingInvoices,
  sweepExpiredInvoices,
  refreshDepositMethodsCache,
  registerFlowixWebhookFromEnv
} = require("./services/flowix");

const app = express();
const publicDir = path.join(__dirname, "public");

app.set("trust proxy", true);

app.use((req, res, next) => {
  req.appUrl = getAppUrl(req);
  next();
});

app.use(express.static(publicDir, { index: false }));
app.use("/api", express.json({ limit: "5mb" }));
app.use(["/webhooks/flowix", "/webhook/flowix"], express.raw({ type: "application/json", limit: "1mb" }));
app.use(apiRoutes);

app.get(["/", "/admin", "/pay/:invoiceId"], (req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

app.use((error, req, res, next) => {
  console.error("[App Error]", error.message);

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Unexpected server error.",
    details: process.env.NODE_ENV === "production" ? undefined : error.payload || undefined
  });
});

app.listen(PORT, () => {
  const localUrl = getLocalAppUrl();
  console.log(`Flowix Paylink running at ${localUrl}`);
  console.log(`Admin panel: ${localUrl}/admin`);
  console.log(`Invoice pending sync: ${INVOICE_POLL_INTERVAL_MS}ms`);
  console.log(`Expired invoice sweep: ${EXPIRED_SWEEP_INTERVAL_MS}ms`);
  console.log(`Deposit method cache refresh: ${DEPOSIT_METHOD_REFRESH_INTERVAL_MS}ms`);
});

setInterval(syncPendingInvoices, INVOICE_POLL_INTERVAL_MS).unref();
setInterval(sweepExpiredInvoices, EXPIRED_SWEEP_INTERVAL_MS).unref();
setInterval(() => {
  refreshDepositMethodsCache({ force: true }).catch((error) => console.error("[Deposit Method Cache Refresh Error]", error.message));
}, DEPOSIT_METHOD_REFRESH_INTERVAL_MS).unref();

registerFlowixWebhookFromEnv("startup")
  .then((result) => {
    if (result?.skipped) console.log(`[Startup Flowix Webhook] skipped: ${result.reason}`);
    else console.log(`[Startup Flowix Webhook] registered: ${result.webhook_url}`);
  })
  .catch((error) => console.error("[Startup Flowix Webhook Error]", error.message));
refreshDepositMethodsCache({ force: true }).catch((error) => console.error("[Startup Deposit Method Cache Error]", error.message));
syncPendingInvoices().catch((error) => console.error("[Startup Pending Sync Error]", error.message));
sweepExpiredInvoices().catch((error) => console.error("[Startup Expired Sweep Error]", error.message));
