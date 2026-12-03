import { PropertyStatus, PropertyType } from "../../generated/prisma/enums.js";

export interface CreatePropertyInput {
    title: string;
    description: string;
    price: number;
    city: string;
    location: string;
    address?: string;
    propertyType: PropertyType;
    bedrooms: number;
    bathrooms: number;
    areaSqft: number;
    images?: string[];
}

export interface UpdatePropertyInput {
    title?: string;
    description?: string;
    price?: number;
    city?: string;
    location?: string;
    address?: string;
    propertyType?: PropertyType;
    bedrooms?: number;
    bathrooms?: number;
    areaSqft?: number;
    status?: PropertyStatus;
    images?: string[];
}

export interface PropertyQuery {
    page?: number;
    limit?: number;
    city?: string;
    propertyType?: PropertyType;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    sortBy?: "createdAt" | "price";
    sortOrder?: "asc" | "desc";
}
