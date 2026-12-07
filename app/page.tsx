import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { PetGrid, Pet } from "@/components/PetGrid";


const petsExemplo: Pet[] = [
  {
    id: 1,
    nome: "Thor",
    especie: "Cachorro",
    idade: "2 anos",
    porte: "Médio",
    imagem: "/hero-pet.jpg",
    descricao:
      "Brincalhão, vacinado e muito carinhoso. Adora passear e se dá bem com crianças.",
  },
  {
    id: 2,
    nome: "Luna",
    especie: "Gato",
    idade: "1 ano",
    porte: "Pequeno",
    imagem: "/hero-pet.jpg",
    descricao:
      "Calma, castrada e muito companheira. Ideal para apartamentos.",
  },
  {
    id: 3,
    nome: "Bob",
    especie: "Cachorro",
    idade: "4 meses",
    porte: "Grande",
    imagem: "/hero-pet.jpg",
    descricao:
      "Filhote cheio de energia procurando uma família com espaço e amor para dar.",
  },
];

export default function HomePage() {
  return (
    <div id="inicio" className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="w-full bg-amber-50 py-16 lg:py-24">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 md:grid-cols-2">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                Um novo laço de amizade espera por você
              </h1>

              <p className="text-lg text-gray-600">
                Conectamos cães e gatos que precisam de um lar seguro a pessoas
                prontas para transformar suas vidas com carinho e companhia.
              </p>

              <div>
                <Link
                  href="#encontrar-pet"
                  className="inline-block rounded-lg bg-gray-900 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-gray-800"
                >
                  Encontre um amigo
                </Link>
              </div>
            </div>

            <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-lg sm:h-96">
              <Image
                src="/imagem-hero.png"
                alt="Pessoa abraçando um cachorro"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </section>
        <section id="encontrar-pet" className="scroll-mt-16 w-full bg-[#FFFDF5] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Encontrar um pet
            </h2>
            <p className="mt-2 text-gray-600">
                Clique em um card para conhecer melhor cada animalzinho.
            </p>
            </div>
            <PetGrid pets={petsExemplo} />
        </div>
        </section>

         
      </main>
    </div>
  );
}