import { createServer } from "http";
import app from "./app";
import { initSocket } from "./server";
import dotenv from "dotenv";

dotenv.config();
const PORT = process.env.PORT || 4000;

const httpServer = createServer(app);
initSocket(httpServer);

httpServer.listen(PORT, () => {
  console.log(Server running on http://localhost:${PORT});
});
