const app = require("./server");
const { connection } = require("./db/config");
const { seedLoanTypes } = require("./services");
const { startService } = require("./utils/startup");

const port = 3002;

startService({
  connection,
  syncFn: async () => {
    await connection.sync();
    await seedLoanTypes();
  },
  app,
  port,
  label: "Loans service",
}).catch((error) => {
  console.error("Failed to start loans service:", error);
  process.exit(1);
});
