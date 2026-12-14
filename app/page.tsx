import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { PetGrid } from "@/components/PetGrid";
import { Footer } from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";



export default async function HomePage() {
  const supabase = await createClient();

  const { data: pets } = await supabase
    .from("pets")
    .select("*")
    .order("created_at", { ascending: false });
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
            <PetGrid pets={pets || []} />
        </div>
        </section>

        <section
  id="como-funciona"
className="scroll-mt-16 w-full bg-amber-50 py-16 sm:py-24"
>
  <div className="mx-auto max-w-6xl px-4 sm:px-6">
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-3xl font-bold tracking-tight text-gray-900">
        Como funciona
      </h2>
      <p className="mt-3 text-gray-600">
        Adotar ou ajudar um pet a encontrar um novo lar pelo Laço é simples e
        seguro.
      </p>
    </div>

    <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
      <div className="rounded-2xl border border-amber-100 bg-white p-6 shadow-xs">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-white">
          1
        </span>
        <h3 className="mt-4 text-xl font-bold text-gray-900">
          Explore os pets
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          Navegue pelos perfis disponíveis, conheça a história, o porte e a
          personalidade de cada cão ou gato.
        </p>
      </div>

      <div className="rounded-2xl border border-amber-100 bg-white p-6 shadow-xs">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-white">
          2
        </span>
        <h3 className="mt-4 text-xl font-bold text-gray-900">
          Crie sua conta
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          Faça seu cadastro gratuito no Laço para demonstrar interesse em
          adotar ou cadastrar um pet que precisa de um lar.
        </p>
      </div>

      <div className="rounded-2xl border border-amber-100 bg-white p-6 shadow-xs">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-white">
          3
        </span>
        <h3 className="mt-4 text-xl font-bold text-gray-900">
          Crie um novo laço
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          Combine a adoção responsável diretamente com o responsável pelo pet e
          dê início a essa nova companhia.
        </p>
      </div>
    </div>
  </div>
</section>

<Footer/>
         
      </main>
    </div>
  );
}