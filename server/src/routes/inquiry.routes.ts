
import { Router } from "express";

// import { createInquiryController } from "./inquiry.controller.js";
// import { authenticate } from "../../middleware/auth.middleware.js";
// import { inquiryRateLimiter } from "../../middleware/rateLimit.middleware.js";
import { createInquiryController } from "../controllers/inquiry.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { inquiryRateLimiter } from "../middleware/rateLimit.middleware.js";

const router = Router();

router.post(
    "/",
    authenticate,
    inquiryRateLimiter,
    createInquiryController
);

export default router;
