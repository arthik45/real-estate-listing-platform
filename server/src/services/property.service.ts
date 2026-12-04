
import prisma from "../config/prisma.js";
import {
    CreatePropertyDTO,
    UpdatePropertyDTO,
} from "../validators/property.validation.js";

import { Prisma } from "../../generated/prisma/client.js";

// CREATE PROPERTY
export const createProperty = async (
    userId: string,
    data: CreatePropertyDTO
) => {
    const { images, ...propertyData } = data;

    return prisma.property.create({
        data: {
            ...propertyData,
            price: new Prisma.Decimal(propertyData.price),
            areaSqft: new Prisma.Decimal(propertyData.areaSqft),

            ownerId: userId,

            images: {
                create: (images ?? []).map((imageUrl, index) => ({
                    imageUrl,
                    position: index,
                })),
            },
        },
        include: {
            images: true,
        },
    });
};

// GET ALL PROPERTIES
export const getAllProperties = async (query: any) => {
    const {
        page,
        limit,
        city,
        propertyType,
        minPrice,
        maxPrice,
        bedrooms,
        sortBy,
        sortOrder,
    } = query;

    const where: Prisma.PropertyWhereInput = {
        status: "AVAILABLE",

        ...(city && {
            city: {
                contains: city,
                mode: "insensitive",
            },
        }),

        ...(propertyType && { propertyType }),

        ...(bedrooms !== undefined && { bedrooms }),

        ...(minPrice !== undefined || maxPrice !== undefined
            ? {
                price: {
                    ...(minPrice !== undefined && {
                        gte: new Prisma.Decimal(minPrice),
                    }),
                    ...(maxPrice !== undefined && {
                        lte: new Prisma.Decimal(maxPrice),
                    }),
                },
            }
            : {}),
    };

    const skip = (page - 1) * limit;

    const [properties, total] = await prisma.$transaction([
        prisma.property.findMany({
            where,
            skip,
            take: limit,
            orderBy: {
                [sortBy]: sortOrder,
            },
            include: {
                images: {
                    orderBy: { position: "asc" },
                },
                owner: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        }),

        prisma.property.count({ where }),
    ]);

    return {
        properties,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

// GET PROPERTY BY ID
export const getPropertyById = async (id: string) => {
    return prisma.property.findFirst({
        where: {
            id,
            status: "AVAILABLE",
        },
        include: {
            images: {
                orderBy: { position: "asc" },
            },
            owner: {
                select: {
                    id: true,
                    name: true,
                },
            },
        },
    });
};

export const getPropertiesByOwner = async (ownerId: string) =>
    prisma.property.findMany({
        where: { ownerId },
        orderBy: { createdAt: "desc" },
        include: { images: { orderBy: { position: "asc" } } },
    });

// UPDATE OWN PROPERTY
export const updateProperty = async (
    id: string,
    userId: string,
    data: UpdatePropertyDTO
) => {
    const { images, ...propertyData } = data;

    const existingProperty = await prisma.property.findFirst({
        where: {
            id,
            ownerId: userId,
        },
    });

    if (!existingProperty) {
        throw new Error("PROPERTY_NOT_FOUND");
    }

    return prisma.$transaction(async (tx) => {
        if (images !== undefined) {
            await tx.propertyImage.deleteMany({
                where: { propertyId: id },
            });
        }

        return tx.property.update({
            where: { id },
            data: {
                ...propertyData,

                ...(propertyData.price !== undefined && {
                    price: new Prisma.Decimal(propertyData.price),
                }),

                ...(propertyData.areaSqft !== undefined && {
                    areaSqft: new Prisma.Decimal(propertyData.areaSqft),
                }),

                ...(images !== undefined && {
                    images: {
                        create: images.map((imageUrl, index) => ({
                            imageUrl,
                            position: index,
                        })),
                    },
                }),
            },
            include: {
                images: true,
            },
        });
    });
};

// DELETE OWN PROPERTY
export const deleteProperty = async (
    id: string,
    userId: string
) => {
    const result = await prisma.property.deleteMany({
        where: {
            id,
            ownerId: userId,
        },
    });

    if (result.count === 0) {
        throw new Error("PROPERTY_NOT_FOUND");
    }

    return { message: "Property deleted successfully" };
};
