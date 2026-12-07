// Wyświetlane od razu po kliknięciu w menu, gdy kolejna strona jeszcze się pobiera: aplikacja reaguje natychmiast.
export default function Ladowanie() {
  return (
    <div className="mx-auto max-w-5xl animate-pulse space-y-4" aria-busy="true">
      <div className="h-8 w-56 rounded-lg bg-gray-200" />
      <div className="h-4 w-40 rounded bg-gray-200" />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="h-48 rounded-2xl bg-gray-200 md:col-span-2" />
        <div className="h-48 rounded-2xl bg-gray-200" />
      </div>
      <div className="h-40 rounded-2xl bg-gray-200" />
    </div>
  );
}
