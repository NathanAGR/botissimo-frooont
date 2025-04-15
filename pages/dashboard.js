import { UserButton } from '@clerk/nextjs'

export default function Dashboard() {
  return (
    <div className="min-h-screen p-8 text-center">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Ton Dashboard IA</h2>
        <UserButton />
      </div>
      <p className="mb-4 text-gray-700">Bienvenue dans ton espace personnel.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        <div className="border rounded p-4 shadow hover:shadow-lg">
          <h3 className="text-xl font-bold mb-2">🤖 CopyBot SEO</h3>
          <p>Génère des articles SEO à partir d’un mot-clé.</p>
        </div>
        <div className="border rounded p-4 shadow hover:shadow-lg">
          <h3 className="text-xl font-bold mb-2">💬 SupportBot</h3>
          <p>Répond automatiquement à tes clients.</p>
        </div>
      </div>
    </div>
  )
}