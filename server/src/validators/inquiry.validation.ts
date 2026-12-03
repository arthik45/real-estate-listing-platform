
import { z } from "zod";

export const createInquirySchema = z.object({
    propertyId: z.string().uuid("Invalid property ID"),

    message: z
        .string()
        .trim()
        .min(10, "Message must be at least 10 characters")
        .max(1000, "Message cannot exceed 1000 characters"),

    phone: z
        .string()
        .regex(/^[0-9]{10,15}$/, "Invalid phone number")
        .optional(),
});

export type CreateInquiryInput = z.infer<
    typeof createInquirySchema
>;
