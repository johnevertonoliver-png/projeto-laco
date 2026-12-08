import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "@/components/LogoutButton";
import { DashboardPets } from "@/components/DashboardPets";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: meusPets } = await supabase
    .from("pets")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const nomeUsuario = user.user_metadata?.nome || user.email;
  const whatsappUsuario = user.user_metadata?.whatsapp || "";

  return (
    <div className="min-h-screen bg-[#FFFDF5]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-gray-900"
          >
            Laço
          </Link>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Olá, {nomeUsuario}</span>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <DashboardPets
          petsIniciais={meusPets || []}
          userWhatsapp={whatsappUsuario}
        />
      </main>
    </div>
  );
}