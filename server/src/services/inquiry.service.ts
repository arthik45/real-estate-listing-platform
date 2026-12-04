
import prisma from "../config/prisma.js";
import { CreateInquiryInput } from "../validators/inquiry.validation.js";

export const createInquiry = async (
    userId: string,
    data: CreateInquiryInput
) => {

    const dbCheck = await prisma.$queryRaw`
    SELECT
        current_database() AS database,
        current_schema() AS schema,
        to_regclass('public."Inquiry"')::text AS inquiry_table
`;

    console.log("DATABASE CHECK:", dbCheck);
    // 1. Find property
    const property = await prisma.property.findUnique({
        where: {
            id: data.propertyId,
        },
    });

    if (!property) {
        throw new Error("Property not found");
    }

    // 2. Prevent owner contacting own property
    if (property.ownerId === userId) {
        throw new Error("You cannot inquire about your own property");
    }

    // 3. Check duplicate inquiry
    const existingInquiry = await prisma.inquiry.findUnique({
        where: {
            userId_propertyId: {
                userId,
                propertyId: data.propertyId,
            },
        },
    });

    if (existingInquiry) {
        throw new Error("You have already submitted an inquiry for this property");
    }

    // 4. Create inquiry
    const inquiry = await prisma.inquiry.create({
        data: {
            userId,
            propertyId: data.propertyId,
            ownerId: property.ownerId,
            message: data.message,
            phone: data.phone,
        },
    });

    return inquiry;
};

export const getInquiriesForOwner = async (ownerId: string) =>
    prisma.inquiry.findMany({
        where: { ownerId },
        orderBy: { createdAt: "desc" },
        include: {
            user: { select: { id: true, name: true, email: true } },
            property: { select: { id: true, title: true, city: true, location: true } },
        },
    });
