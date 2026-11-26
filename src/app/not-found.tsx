import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div className="flex flex-col items-center gap-6">
        <Image src="/emotes/e1.webp" alt="Facepalm emote" width={112} height={112} />
        <h1 className="display-tight text-6xl">404</h1>
        <p className="text-lg text-plum">This page wandered off chat.</p>
        <Link href="/" className="rounded-full bg-ink px-7 py-4 font-bold text-cream">
          Back home
        </Link>
      </div>
    </main>
  );
}
