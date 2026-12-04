
import { Request, Response, NextFunction } from "express";

import * as propertyService from "../services/property.service.js";

import {
    createPropertySchema,
    updatePropertySchema,
    propertyQuerySchema,
} from "../validators/property.validation.js";


// CREATE PROPERTY
export const createProperty = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const validatedData = createPropertySchema.parse(req.body);
        console.log(validatedData, "validatedData")

        const property = await propertyService.createProperty(
            req.user!.id,
            validatedData
        );
        console.log(req.user)

        res.status(201).json({
            success: true,
            message: "Property created successfully",
            data: property,
        });
    } catch (error) {
        next(error);
    }
};

// GET ALL PROPERTIES
export const getAllProperties = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const query = propertyQuerySchema.parse(req.query);

        const result = await propertyService.getAllProperties(query);

        res.status(200).json({
            success: true,
            ...result,
        });
    } catch (error) {
        next(error);
    }
};

// GET PROPERTY DETAILS
export const getPropertyById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const property = await propertyService.getPropertyById(
            req.params.id as string
        );

        if (!property) {
            res.status(404).json({
                success: false,
                message: "Property not found",
            });
            return;
        }

        res.status(200).json({
            success: true,
            data: property,
        });
    } catch (error) {
        next(error);
    }
};

export const getMyProperties = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const properties = await propertyService.getPropertiesByOwner(req.user!.id);
        res.status(200).json({ success: true, data: properties });
    } catch (error) {
        next(error);
    }
};

// UPDATE PROPERTY
export const updateProperty = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const validatedData = updatePropertySchema.parse(req.body);

        const property = await propertyService.updateProperty(
            req.params.id as string,
            req.user!.id,
            validatedData
        );

        res.status(200).json({
            success: true,
            message: "Property updated successfully",
            data: property,
        });
    } catch (error) {
        next(error);
    }
};

// DELETE PROPERTY
export const deleteProperty = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const result = await propertyService.deleteProperty(
            req.params.id as string,
            req.user!.id
        );

        res.status(200).json({
            success: true,
            ...result,
        });
    } catch (error) {
        next(error);
    }
};

