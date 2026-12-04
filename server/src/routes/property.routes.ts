
import { Router } from "express";

import * as propertyController from "../controllers/property.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Properties
 *   description: Real Estate Property APIs
 */

/**
 * @swagger
 * /api/properties:
 *   get:
 *     summary: Get all properties
 *     tags: [Properties]
 *     responses:
 *       200:
 *         description: Properties fetched successfully
 *       500:
 *         description: Internal server error
 */
router.get("/", propertyController.getAllProperties);

router.get("/mine", authenticate, propertyController.getMyProperties);

/**
 * @swagger
 * /api/properties/{id}:
 *   get:
 *     summary: Get property by ID
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Property ID
 *     responses:
 *       200:
 *         description: Property details fetched successfully
 *       404:
 *         description: Property not found
 */
router.get("/:id", propertyController.getPropertyById);

/**
 * @swagger
 * /api/properties:
 *   post:
 *     summary: Create a new property
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Luxury 3 BHK Apartment
 *               description:
 *                 type: string
 *                 example: Beautiful apartment with modern interiors
 *               price:
 *                 type: number
 *                 example: 8500000
 *               city:
 *                 type: string
 *                 example: Chennai
 *               location:
 *                 type: string
 *                 example: Anna Nagar
 *               propertyType:
 *                 type: string
 *                 example: APARTMENT
 *               bedrooms:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       201:
 *         description: Property created successfully
 *       401:
 *         description: Unauthorized
 */
router.post("/", authenticate, propertyController.createProperty);

/**
 * @swagger
 * /api/properties/{id}:
 *   put:
 *     summary: Update property
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Updated 3 BHK Apartment
 *               price:
 *                 type: number
 *                 example: 9000000
 *               city:
 *                 type: string
 *                 example: Chennai
 *     responses:
 *       200:
 *         description: Property updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Property not found
 */
router.put("/:id", authenticate, propertyController.updateProperty);

/**
 * @swagger
 * /api/properties/{id}:
 *   delete:
 *     summary: Delete property
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Property deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Property not found
 */
router.delete("/:id", authenticate, propertyController.deleteProperty);

export default router;
