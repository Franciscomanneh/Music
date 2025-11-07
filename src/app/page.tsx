import MusicPlayer from '@/components/music-player';

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-background font-body text-foreground">
      <div className="absolute inset-0 z-0 h-full w-full bg-background bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">
        <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl font-headline">
              AudioFlow
            </h1>
            <p className="mt-3 text-base text-muted-foreground sm:mt-5 sm:text-lg md:mt-5 md:text-xl">
              Your intelligent music companion.
            </p>
        </div>
        <MusicPlayer />
      </main>
    </div>
  );
}
