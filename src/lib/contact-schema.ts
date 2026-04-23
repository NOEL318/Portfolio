import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Nombre muy corto").max(80),
  email: z.string().email("Email inválido"),
  message: z.string().min(10, "Mensaje muy corto").max(1000),
});

export type ContactInput = z.infer<typeof contactSchema>;
