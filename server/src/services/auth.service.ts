
import bcrypt from "bcryptjs";

import prisma from "../config/prisma.js";

import { RegisterInput } from "../validators/auth.validator.js";

export const registerUser = async (data: RegisterInput) => {

    // 1. Check whether email already exists
    const existingUser = await prisma.user.findUnique({
        where: {
            email: data.email
        }
    });

    if (existingUser) {
        throw new Error("Email already registered");
    }

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(data.password, 12);

    // 3. Create user in PostgreSQL
    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            passwordHash: hashedPassword
        },

        // Never return the password hash
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true
        }
    });

    // 4. Return user information
    return user;
};
