import { Router, type IRouter } from "express";
import healthRouter from "./health";
import evaluateRouter from "./evaluate";
import authRouter from "./auth";
import progressRouter from "./progress";

const router: IRouter = Router();

router.use(healthRouter);
router.use(evaluateRouter);
router.use(authRouter);
router.use(progressRouter);

export default router;
