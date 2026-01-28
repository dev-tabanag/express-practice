import { db } from "../db/index.js";
import { users } from "../db/schema.js";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";

export const getUserByEmail = async (email) => {
  const result = await db.select().from(users).where(eq(users.email, email));
  return result[0] || null;
};

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isStrongPassword = (password) => {
  return password.length >= 8; // Changed from 0 to 8
};

export const getAllUsersService = async () => {
  const allUsers = await db
    .select({
      id: users.id,
      firstName: users.firstName,
      lastName: users.lastName,
      email: users.email,
      password: users.password,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    })
    .from(users);

  return allUsers;
};

export const register = async (userData) => {
  const { firstName, lastName, email, password, age } = userData;

  if (!firstName || !lastName || !email || !password) {
    // Removed age from required
    throw new Error(
      "All fields are required: firstName, lastName, email, password",
    );
  }

  if (!isValidEmail(email)) {
    // Fixed: was missing (email)
    throw new Error("Invalid email format");
  }

  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    throw new Error("Email already exists");
  }

  if (!isStrongPassword(password)) {
    throw new Error("Password must be at least 8 characters long.");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await db.insert(users).values({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    age: age || null,
  });

  const newUser = await db
    .select({
      id: users.id,
      firstName: users.firstName,
      lastName: users.lastName,
      email: users.email,
      age: users.age,
      createdAt: users.createdAt,
    })
    .from(users)
    .where(eq(users.id, result[0].insertId));

  return newUser[0];
};

export const loginService = async (email, password) => {
  const user = await getUserByEmail(email);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  const {password: userPassword, ...userWithoutPassword } = user;
  return userWithoutPassword;
}
