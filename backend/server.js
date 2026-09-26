const app = require("./src/app");
const connecttoDB = require("./src/db/db");
const { startEmailQueue } = require("./src/utils/emailQueue");
require("dotenv").config();

const PORT = process.env.PORT || 3000;

connecttoDB().then((connected) => {
  if (connected) startEmailQueue();

  app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
  });
});
