"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export function Navbar() {
  const user = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-amber-50">

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Esquerda: Nome / Logo */}
        <Link
          href="#inicio"
          className="text-2xl font-bold tracking-tight text-gray-900"
        >
          Laço
        </Link>

        {/* Direita: Links de seção + Botão Entrar */}
        <nav className="flex items-center gap-6 sm:gap-8">
          <Link
            href="#encontrar-pet"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
          >
            Encontrar um pet
          </Link>

          <Link
            href="#como-funciona"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
          >
            Como funciona
          </Link>

          <Link
            href={user ? "/dashboard" : "/login"}
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800"
          >
            {user ? "Meus Pets" : "Entrar"}
          </Link>
        </nav>
      </div>
    </header>
  );
}