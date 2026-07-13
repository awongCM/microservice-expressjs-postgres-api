const app = require("./server");
const { connection } = require("./db/config");
const { startService } = require("./utils/startup");

const port = 3001;

startService({
  connection,
  syncFn: () => connection.sync(),
  app,
  port,
  label: "Auth service",
}).catch((error) => {
  console.error("Failed to start auth service:", error);
  process.exit(1);
});
