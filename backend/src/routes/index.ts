import { Router, type IRouter } from "express";
import healthRouter from "./health";
import moviesRouter from "./movies";
import ratingsRouter from "./ratings";
import recommendationsRouter from "./recommendations";

const router: IRouter = Router();

router.use(healthRouter);
router.use(moviesRouter);
router.use(ratingsRouter);
router.use(recommendationsRouter);

export default router;
