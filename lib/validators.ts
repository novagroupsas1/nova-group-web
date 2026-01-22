import { z } from "zod";

export const ContactSchema = z.object({
  name: z.string().min(2, "Nombre muy corto"),
  email: z.string().email("Email inválido"),
  service: z.string().optional(),
  message: z.string().min(3, "Mensaje muy corto"),
  company: z.string().optional(), // honeypot anti-spam
});
