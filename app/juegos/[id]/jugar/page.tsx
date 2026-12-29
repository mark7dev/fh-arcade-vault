import { notFound } from "next/navigation";
import { Suspense } from "react";
import GamePlayer from "@/components/GamePlayer";
import { GAMES } from "@/lib/games";

export function generateStaticParams() {
  return GAMES.map(({ id }) => ({ id }));
}

export default function PlayPage({
  params,
}: PageProps<"/juegos/[id]/jugar">) {
  // params is URL data: read it inside Suspense so the App Shell stays shared.
  return (
    <Suspense fallback={<PlayFallback />}>
      {params.then(({ id }) => (
        <Play id={id} />
      ))}
    </Suspense>
  );
}

function PlayFallback() {
  return (
    <div className="av-player">
      <div className="crt">
        <div className="crt-screen" />
      </div>
    </div>
  );
}

function Play({ id }: { id: string }) {
  const game = GAMES.find((g) => g.id === id);
  if (!game) notFound();

  return <GamePlayer game={game} />;
}
