
export function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 bg-white">
  <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 sm:flex-row sm:px-6">
    <div className="flex items-center gap-3">
      <p className="hidden text-xs text-gray-600 sm:block">
        Conectando cães e gatos a novos lares.
      </p>
    </div>

    <p className="text-xs text-gray-500">
      © Projeto Laço. Todos os direitos reservados.
    </p>
  </div>
</footer>
  );
}
