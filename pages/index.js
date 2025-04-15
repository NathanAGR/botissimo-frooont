import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center flex-col p-8 text-center">
      <h1 className="text-4xl font-bold mb-4">Bienvenue sur Botissimo</h1>
      <p className="text-gray-600 mb-6">Connecte-toi pour accéder à tes agents IA</p>
      <Link href="/dashboard" className="bg-blue-600 text-white px-6 py-2 rounded">Accéder au dashboard</Link>
    </div>
  );
}