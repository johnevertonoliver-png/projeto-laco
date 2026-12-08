"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cadastroSchema, CadastroFormData } from "@/schemas/authSchema";

export default function CadastroPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CadastroFormData>({
    resolver: zodResolver(cadastroSchema),
  });

  async function onSubmit(dados: CadastroFormData) {
    // Por enquanto apenas exibe no console para testarmos a validação.
    // No próximo passo conectaremos aqui com o Supabase!
    console.log("Dados validados do cadastro:", dados);
    alert(`Cadastro validado com sucesso para ${dados.nome}!`);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFFDF5] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="text-3xl font-bold tracking-tight text-gray-900"
          >
            Laço
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Criar sua conta
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Cadastre-se para divulgar pets ou encontrar um novo amigo.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label
              htmlFor="nome"
              className="block text-sm font-medium text-gray-700"
            >
              Nome completo
            </label>
            <input
              id="nome"
              type="text"
              placeholder="Ex: Maria Silva"
              {...register("nome")}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-gray-900"
            />
            {errors.nome && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.nome.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              E-mail
            </label>
            <input
              id="email"
              type="email"
              placeholder="seuemail@exemplo.com"
              {...register("email")}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-gray-900"
            />
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="whatsapp"
              className="block text-sm font-medium text-gray-700"
            >
              WhatsApp (com DDD)
            </label>
            <input
              id="whatsapp"
              type="tel"
              placeholder="(83) 99999-9999"
              {...register("whatsapp")}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-gray-900"
            />
            <p className="mt-1 text-xs text-gray-500">
              Será usado para interessados entrarem em contato sobre seus pets.
            </p>
            {errors.whatsapp && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.whatsapp.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="senha"
              className="block text-sm font-medium text-gray-700"
            >
              Senha
            </label>
            <input
              id="senha"
              type="password"
              placeholder="Mínimo 6 caracteres, 1 maiúscula e 1 número"
              {...register("senha")}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-gray-900"
            />
            {errors.senha && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.senha.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full cursor-pointer rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800 disabled:opacity-50"
          >
            {isSubmitting ? "Cadastrando..." : "Criar conta"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Já tem uma conta?{" "}
          <Link
            href="/login"
            className="font-semibold text-gray-900 hover:underline"
          >
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}