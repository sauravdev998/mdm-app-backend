import express, { type Application } from "express";
import { env } from "./env";

let app: Application = express();

const PORT = env.PORT;

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
