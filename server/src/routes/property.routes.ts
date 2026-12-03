
import { Router } from "express";

import * as propertyController from "../controllers/property.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";

const router = Router();

// PUBLIC ROUTES
router.get("/", propertyController.getAllProperties);

router.get("/:id", propertyController.getPropertyById);

// PROTECTED ROUTES
router.post(
    "/",
    authenticate,
    propertyController.createProperty
);

router.put(
    "/:id",
    // authenticate,
    propertyController.updateProperty
);

router.delete(
    "/:id",
    // authenticate,
    propertyController.deleteProperty
);

export default router;
