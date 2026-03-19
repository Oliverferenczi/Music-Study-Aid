import express, { type Express, type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import compression from "compression";
import { authMiddleware } from "./middlewares/authMiddleware";
import router from "./routes";

const app: Express = express();

app.use((req: Request, res: Response, next: NextFunction) => {
  const host = req.headers.host ?? "";
  const proto = req.headers["x-forwarded-proto"] as string | undefined;
  const needsWwwFix = host.startsWith("www.");
  const needsHttpsFix = proto === "http";
  if (needsWwwFix || needsHttpsFix) {
    const canonicalHost = needsWwwFix ? host.slice(4) : host;
    res.redirect(301, `https://${canonicalHost}${req.url}`);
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
