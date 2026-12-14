"use client";

import { useState } from "react";
import Image from "next/image";

export interface Pet {
  id: number;
  nome: string;
  especie: string;
  idade: string;
  porte: string;
  imagem: string;
  descricao: string;
  whatsapp?: string;
}

export function PetGrid({ pets }: { pets: Pet[] }) {
  const [petSelecionado, setPetSelecionado] = useState<Pet | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pets.map((pet) => (
          <div
            key={pet.id}
            onClick={() => setPetSelecionado(pet)}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative h-60 w-full overflow-hidden bg-gray-100">
              <Image
                src={pet.imagem}
                alt={pet.nome}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">{pet.nome}</h3>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                  {pet.especie}
                </span>
              </div>

              <p className="mt-2 text-sm text-gray-600">
                {pet.idade} • Porte {pet.porte}
              </p>

              <p className="mt-4 text-sm font-medium text-gray-900 group-hover:underline">
                Ver detalhes →
              </p>
            </div>
          </div>
        ))}
      </div>

      {petSelecionado && (
        <div
          onClick={() => setPetSelecionado(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl"
          >
            <div className="relative h-64 w-full bg-gray-100">
              <Image
                src={petSelecionado.imagem}
                alt={petSelecionado.nome}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900">
                  {petSelecionado.nome}
                </h3>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                  {petSelecionado.especie}
                </span>
              </div>

              <p className="mt-1 text-sm text-gray-500">
                {petSelecionado.idade} • Porte {petSelecionado.porte}
              </p>

              <p className="mt-4 leading-relaxed text-gray-700">
                {petSelecionado.descricao}
              </p>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  onClick={() => setPetSelecionado(null)}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                >
                  Fechar
                </button>

                <a
                  href={`https://wa.me/55${(petSelecionado.whatsapp || "").replace(/\D/g, "")}?text=${encodeURIComponent(
                    `Olá! Vi o(a) ${petSelecionado.nome} no Projeto Laço e tenho interesse em adotar.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
                >
                  Adotar via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}