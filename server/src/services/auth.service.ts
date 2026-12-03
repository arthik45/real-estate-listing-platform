
import bcrypt from "bcryptjs";

import prisma from "../config/prisma.js";

import { RegisterInput } from "../validators/auth.validator.js";
import jwt from "jsonwebtoken";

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


export const loginUser = async (data: {
    email: string;
    password: string;
}) => {

    // 1. Find user by email
    const user = await prisma.user.findUnique({
        where: {
            email: data.email
        }
    });

    // 2. Check user exists
    if (!user) {
        throw new Error("Invalid email or password");
    }

    // 3. Compare password
    const isPasswordValid = await bcrypt.compare(
        data.password,
        user.passwordHash
    );

    if (!isPasswordValid) {
        throw new Error("Invalid email or password");
    }

    // 4. Generate JWT
    const token = jwt.sign(
        {
            userId: user.id,
            role: user.role
        },
        process.env.JWT_SECRET!,
        {
            expiresIn: "15m"
        }
    );

    // 5. Return user without password
    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    };
};
