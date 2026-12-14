"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { petSchema, PetFormData } from "@/schemas/petSchema";
import { createClient } from "@/lib/supabase/client";
import { Pet } from "@/components/PetGrid";

interface DashboardPetsProps {
  petsIniciais: Pet[];
  userWhatsapp: string;
}

export function DashboardPets({
  petsIniciais,
  userWhatsapp,
}: DashboardPetsProps) {
  const router = useRouter();
  const [pets, setPets] = useState<Pet[]>(petsIniciais);
  const [modalAberto, setModalAberto] = useState(false);
  const [petEditando, setPetEditando] = useState<Pet | null>(null);
  const [arquivoFoto, setArquivoFoto] = useState<File | null>(null);
  const [erroForm, setErroForm] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PetFormData>({
    resolver: zodResolver(petSchema),
  });

  function abrirModalCadastro() {
    setPetEditando(null);
    setArquivoFoto(null);
    setErroForm(null);
    reset({
      nome: "",
      especie: "Cachorro",
      idade: "",
      porte: "Médio",
      descricao: "",
    });
    setModalAberto(true);
  }

  function abrirModalEdicao(pet: Pet) {
    setPetEditando(pet);
    setArquivoFoto(null);
    setErroForm(null);
    reset({
      nome: pet.nome,
      especie: pet.especie as "Cachorro" | "Gato",
      idade: pet.idade,
      porte: pet.porte as "Pequeno" | "Médio" | "Grande",
      descricao: pet.descricao,
    });
    setModalAberto(true);
  }

  async function fazerUploadFoto(arquivo: File): Promise<string> {
    const supabase = createClient();
    const extensao = arquivo.name.split(".").pop();
    const nomeUnico = `${crypto.randomUUID()}.${extensao}`;

    const { error } = await supabase.storage
      .from("pets-fotos")
      .upload(nomeUnico, arquivo);

    if (error) {
      throw new Error("Erro ao enviar a foto: " + error.message);
    }

    const { data } = supabase.storage
      .from("pets-fotos")
      .getPublicUrl(nomeUnico);

    return data.publicUrl;
  }

  async function onSubmit(dados: PetFormData) {
    setErroForm(null);
    const supabase = createClient();

    try {
      let urlImagem = petEditando?.imagem || "";

      if (!petEditando && !arquivoFoto) {
        setErroForm("Selecione uma foto do pet.");
        return;
      }

      if (arquivoFoto) {
        urlImagem = await fazerUploadFoto(arquivoFoto);
      }

      if (petEditando) {
        const { data, error } = await supabase
          .from("pets")
          .update({
            nome: dados.nome,
            especie: dados.especie,
            idade: dados.idade,
            porte: dados.porte,
            descricao: dados.descricao,
            imagem: urlImagem,
          })
          .eq("id", petEditando.id)
          .select()
          .single();

        if (error) throw new Error(error.message);

        setPets((prev) =>
          prev.map((item) => (item.id === petEditando.id ? data : item))
        );
      } else {
        const { data, error } = await supabase
          .from("pets")
          .insert({
            nome: dados.nome,
            especie: dados.especie,
            idade: dados.idade,
            porte: dados.porte,
            descricao: dados.descricao,
            imagem: urlImagem,
            whatsapp: userWhatsapp || "Não informado",
          })
          .select()
          .single();

        if (error) throw new Error(error.message);

        setPets((prev) => [data, ...prev]);
      }

      setModalAberto(false);
      router.refresh();
    } catch (err) {
      setErroForm(
        err instanceof Error ? err.message : "Ocorreu um erro ao salvar o pet."
      );
    }
  }

  async function handleExcluir(id: number) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir este pet?"
    );
    if (!confirmar) return;

    const supabase = createClient();
    const { error } = await supabase.from("pets").delete().eq("id", id);

    if (error) {
      alert("Erro ao excluir pet: " + error.message);
      return;
    }

    setPets((prev) => prev.filter((pet) => pet.id !== id));
    router.refresh();
  }

  return (
    <div>
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Meus Pets</h1>
          <p className="mt-1 text-sm text-gray-600">
            Gerencie os animais que você publicou para adoção.
          </p>
        </div>

        <button
          onClick={abrirModalCadastro}
          className="cursor-pointer rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800"
        >
          + Cadastrar novo pet
        </button>
      </div>

      {pets.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
          <p className="text-base font-medium text-gray-900">
            Você ainda não publicou nenhum pet
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Clique no botão acima para divulgar o primeiro animalzinho.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pets.map((pet) => (
            <div
              key={pet.id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs"
            >
              <div className="relative h-56 w-full bg-gray-100">
                <Image
                  src={pet.imagem}
                  alt={pet.nome}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">
                    {pet.nome}
                  </h3>
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                    {pet.especie}
                  </span>
                </div>

                <p className="mt-1 text-sm text-gray-600">
                  {pet.idade} • Porte {pet.porte}
                </p>

                <p className="mt-3 line-clamp-2 text-sm text-gray-600">
                  {pet.descricao}
                </p>

                <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4">
                  <button
                    onClick={() => abrirModalEdicao(pet)}
                    className="flex-1 cursor-pointer rounded-lg border border-gray-300 px-3 py-2 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50"
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => handleExcluir(pet.id)}
                    className="flex-1 cursor-pointer rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
        {modalAberto && (
        <div
          onClick={() => setModalAberto(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <h2 className="text-xl font-bold text-gray-900">
              {petEditando ? `Editar ${petEditando.nome}` : "Cadastrar novo pet"}
            </h2>

            {erroForm && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {erroForm}
              </div>
            )}

            <form
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              className="mt-5 space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Nome do pet
                </label>
                <input
                  type="text"
                  placeholder="Ex: Thor"
                  {...register("nome")}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 outline-none focus:border-gray-900"
                />
                {errors.nome && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {errors.nome.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Espécie
                  </label>
                  <select
                    {...register("especie")}
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 outline-none focus:border-gray-900"
                  >
                    <option value="Cachorro">Cachorro</option>
                    <option value="Gato">Gato</option>
                  </select>
                  {errors.especie && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.especie.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Porte
                  </label>
                  <select
                    {...register("porte")}
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 outline-none focus:border-gray-900"
                  >
                    <option value="Pequeno">Pequeno</option>
                    <option value="Médio">Médio</option>
                    <option value="Grande">Grande</option>
                  </select>
                  {errors.porte && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.porte.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Idade aproximada
                </label>
                <input
                  type="text"
                  placeholder="Ex: 2 anos ou 5 meses"
                  {...register("idade")}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 outline-none focus:border-gray-900"
                />
                {errors.idade && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {errors.idade.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Foto do pet {petEditando && "(opcional para manter a atual)"}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const files = e.target.files;
                    setArquivoFoto(files && files.length > 0 ? files[0] : null);
                  }}
                  className="mt-1 w-full text-sm text-gray-600 file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-gray-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-gray-900 hover:file:bg-gray-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Descrição e temperamento
                </label>
                <textarea
                  rows={3}
                  placeholder="Conte se é vacinado, castrado, dócil com crianças..."
                  {...register("descricao")}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 outline-none focus:border-gray-900"
                />
                {errors.descricao && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {errors.descricao.message}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalAberto(false)}
                  className="cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cursor-pointer rounded-lg bg-gray-900 px-5 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
                >
                  {isSubmitting
                    ? "Salvando..."
                    : petEditando
                      ? "Salvar alterações"
                      : "Publicar pet"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}