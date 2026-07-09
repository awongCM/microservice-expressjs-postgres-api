const app = require("./server");
const { connection } = require("./db/config");

const port = 3001;

async function start() {
  await connection.authenticate();
  await connection.sync();
  app.listen(port, () => {
    console.log(`Auth service listening on port: ${port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start auth service:", error);
  process.exit(1);
});
