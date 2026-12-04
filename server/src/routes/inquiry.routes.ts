
import { Router } from "express";

import { createInquiryController, getMyInquiriesController } from "../controllers/inquiry.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { inquiryRateLimiter } from "../middleware/rateLimit.middleware.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Inquiries
 *   description: Property inquiry and lead management APIs
 */

/**
 * @swagger
 * /api/inquiries:
 *   post:
 *     summary: Create a property inquiry
 *     description: Submit an inquiry to contact a property owner.
 *     tags: [Inquiries]
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - propertyId
 *             properties:
 *               propertyId:
 *                 type: string
 *                 example: "8ce11832-6372-42f4-a7cc-66d96fd93c3f"
 *               message:
 *                 type: string
 *                 example: "I am interested in this property. Please contact me."
 *
 *     responses:
 *       201:
 *         description: Inquiry created successfully
 *       400:
 *         description: Invalid request or duplicate inquiry
 *       401:
 *         description: Authentication required
 *       404:
 *         description: Property not found
 *       429:
 *         description: Too many inquiry requests
 *       500:
 *         description: Internal server error
 */
router.post(
    "/",
    authenticate,
    inquiryRateLimiter,
    createInquiryController
);

router.get("/mine", authenticate, getMyInquiriesController);

export default router;
