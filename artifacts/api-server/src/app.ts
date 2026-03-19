import express, { type Express, type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import compression from "compression";
import { authMiddleware } from "./middlewares/authMiddleware";
import router from "./routes";

const app: Express = express();

app.use((req: Request, res: Response, next: NextFunction) => {
  const host = req.headers.host ?? "";
  if (host.startsWith("www.")) {
    const proto = (req.headers["x-forwarded-proto"] as string) || "https";
    res.redirect(301, `${proto}://${host.slice(4)}${req.url}`);
    return;
  }
  next();
});

app.use(compression());
app.use(cors({ credentials: true, origin: true }));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(authMiddleware);

app.use("/api", router);

export default app;
