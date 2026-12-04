
import { Request, Response, NextFunction } from "express";
// import { createInquiry } from "./inquiry.service.js";
// import { createInquirySchema } from "./inquiry.validation.js";
import { createInquiry, getInquiriesForOwner } from "../services/inquiry.service.js";
import { createInquirySchema } from "../validators/inquiry.validation.js";

export const createInquiryController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        // Validate request body
        const validation = createInquirySchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validation.error.flatten(),
            });
        }

        // Get logged-in user ID from JWT middleware
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        // Call service
        const inquiry = await createInquiry(
            userId,
            validation.data
        );

        return res.status(201).json({
            success: true,
            message: "Inquiry submitted successfully",
            data: inquiry,
        });
    } catch (error) {
        next(error);
    }
};

export const getMyInquiriesController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const inquiries = await getInquiriesForOwner(req.user!.id);
        return res.status(200).json({ success: true, data: inquiries });
    } catch (error) {
        next(error);
    }
};
