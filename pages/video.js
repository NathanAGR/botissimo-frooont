import { Player } from '@remotion/player';
import { MyComposition } from '../remotion/MyComposition';
import Link from 'next/link';

export default function VideoPage() {
  return (
    <div className="min-h-screen p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Remotion Video Preview</h2>
        <Link href="/dashboard" className="text-blue-600 hover:underline">
          Retour au dashboard
        </Link>
      </div>

      <div className="flex justify-center">
        <Player
          component={MyComposition}
          inputProps={{ title: 'Botissimo' }}
          durationInFrames={150}
          fps={30}
          compositionWidth={1920}
          compositionHeight={1080}
          style={{ width: '100%', maxWidth: 960 }}
          controls
          autoPlay
          loop
        />
      </div>

      <p className="text-center text-gray-500 mt-4">
        Utilise <code className="bg-gray-100 px-2 py-1 rounded">npm run remotion:studio</code> pour ouvrir le Remotion Studio complet.
      </p>
    </div>
  );
}
