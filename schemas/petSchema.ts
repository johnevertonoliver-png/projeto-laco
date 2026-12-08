import { z } from "zod";

// RegExp para validar idade escrita de forma clara (ex: "2 anos", "6 meses", "1 ano e meio")
const idadeRegex = /^\d+\s?(ano|anos|mês|mes|meses)(\s.+)?$/i;

export const petSchema = z.object({
  nome: z
    .string()
    .min(2, "O nome do pet deve ter pelo menos 2 caracteres"),
  especie: z.enum(["Cachorro", "Gato"], {
    message: "Selecione Cachorro ou Gato",
  }),
  idade: z
    .string()
    .regex(
      idadeRegex,
      "Informe a idade com unidade (ex: 2 anos ou 6 meses)"
    ),
  porte: z.enum(["Pequeno", "Médio", "Grande"], {
    message: "Selecione o porte do pet",
  }),
  descricao: z
    .string()
    .min(10, "Escreva uma descrição com pelo menos 10 caracteres"),
});

export type PetFormData = z.infer<typeof petSchema>;