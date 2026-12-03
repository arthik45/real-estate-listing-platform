
import { z } from "zod";

const propertyTypes = [
    "APARTMENT",
    "VILLA",
    "INDEPENDENT_HOUSE",
    "PLOT",
    "COMMERCIAL",
] as const;

const propertyStatuses = [
    "AVAILABLE",
    "SOLD",
    "RENTED",
] as const;

export const createPropertySchema = z.object({
    title: z.string().min(5).max(150),
    description: z.string().min(20).max(5000),

    price: z.coerce.number().positive(),

    city: z.string().min(2).max(100),
    location: z.string().min(2).max(200),
    address: z.string().max(300).optional(),

    propertyType: z.enum(propertyTypes),

    bedrooms: z.coerce.number().int().min(0).max(50),
    bathrooms: z.coerce.number().int().min(0).max(50),

    areaSqft: z.coerce.number().positive(),

    images: z.array(z.string().url()).max(10).optional(),
});

export const updatePropertySchema = createPropertySchema
    .partial()
    .extend({
        status: z.enum(propertyStatuses).optional(),
    })
    .refine(
        (data) => Object.keys(data).length > 0,
        { message: "At least one field is required" }
    );

export const propertyQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(10),

    city: z.string().optional(),
    propertyType: z.enum(propertyTypes).optional(),

    minPrice: z.coerce.number().min(0).optional(),
    maxPrice: z.coerce.number().min(0).optional(),

    bedrooms: z.coerce.number().int().min(0).optional(),

    sortBy: z.enum(["createdAt", "price"]).default("createdAt"),
    sortOrder: z.enum(["asc", "desc"]).default("desc"),
}).refine(
    (data) =>
        data.minPrice === undefined ||
        data.maxPrice === undefined ||
        data.minPrice <= data.maxPrice,
    { message: "Minimum price cannot exceed maximum price" }
);

export type CreatePropertyDTO = z.infer<
    typeof createPropertySchema
>;

export type UpdatePropertyDTO = z.infer<
    typeof updatePropertySchema
>;
