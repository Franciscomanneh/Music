import MusicPlayer from '@/components/music-player';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-background font-body text-foreground">
      <Image
        src="https://storage.googleapis.com/project-spark-302922.appspot.com/97e51c8a-4467-4251-8777-698a9641d40c"
        alt="Background image"
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 z-0 h-full w-full bg-black/50 backdrop-blur-sm"></div>
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl font-headline">
            AudioFlow
          </h1>
          <p className="mt-3 text-base text-gray-300 sm:mt-5 sm:text-lg md:mt-5 md:text-xl">
            Your intelligent music companion.
          </p>
        </div>
        <MusicPlayer />
      </main>
    </div>
  );
}
