import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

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
      </main>
    </div>
  );
}