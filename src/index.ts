import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import { env } from "./env";
import morgan from "morgan";

let app: Application = express();

const PORT = env.PORT;

// log http requests to console
if (env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// cross-origin resource sharing (CORS) middleware
// credentials: true allows cookies to be sent with requests
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  }),
);

// health check route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ status: "OK", message: "Server is healthy" });
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
