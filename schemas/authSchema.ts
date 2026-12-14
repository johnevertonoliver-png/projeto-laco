import { z } from "zod";

// RegExp para validar celular/WhatsApp brasileiro: (83) 99999-9999 ou 83999999999
const whatsappRegex = /^(?:\(?\d{2}\)?\s?)?(?:9\d{4})[-.\s]?\d{4}$/;

// RegExp para senha forte: pelo menos 1 letra maiúscula e 1 número
const senhaForteRegex = /^(?=.*[A-Z])(?=.*\d).+$/;

export const cadastroSchema = z.object({
  nome: z
    .string()
    .min(3, "O nome deve ter pelo menos 3 caracteres"),
  email: z
    .email("Digite um e-mail válido"),
  whatsapp: z
    .string()
    .regex(
      whatsappRegex,
      "Digite um WhatsApp válido com DDD (ex: (83) 99999-9999)"
    ),
  senha: z
    .string()
    .min(6, "A senha deve ter no mínimo 6 caracteres")
    .regex(
      senhaForteRegex,
      "A senha precisa ter pelo menos 1 letra maiúscula e 1 número"
    ),
});

export type CadastroFormData = z.infer<typeof cadastroSchema>;

// schema do login
export const loginSchema = z.object({
  email: z.email("Digite um e-mail válido"),
  senha: z.string().min(1, "Digite sua senha"),
});

export type LoginFormData = z.infer<typeof loginSchema>;