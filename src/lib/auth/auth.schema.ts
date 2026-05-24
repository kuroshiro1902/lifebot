import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email({ message: "Email không hợp lệ" }),
  password: z.string().min(8, { message: "Mật khẩu phải ít nhất 8 ký tự" }),
});

export type LoginCredentials = z.infer<typeof loginSchema>;
