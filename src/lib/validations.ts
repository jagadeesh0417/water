import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const distributorSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  company: z.string().min(2, "Company name must be at least 2 characters"),
  country: z.string().min(2, "Country is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(6, "Valid phone number is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const productSchema = z.object({
  name: z.string().min(2, "Product name required"),
  slug: z.string().min(2, "Slug required"),
  description: z.string().min(10),
  price: z.number().positive("Price must be positive"),
  compare_price: z.number().optional(),
  stock: z.number().int().nonnegative(),
  ingredients: z.string().optional(),
  benefits: z.string().optional(),
  directions: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const testimonialSchema = z.object({
  name: z.string().min(2),
  role: z.string().min(2),
  content: z.string().min(10),
  rating: z.number().int().min(1).max(5),
});

export const faqSchema = z.object({
  question: z.string().min(5),
  answer: z.string().min(10),
  sort_order: z.number().int().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
export type DistributorFormData = z.infer<typeof distributorSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
