export type Song = {
  id: number;
  title: string;
  artist: string;
  image: string; // image ID from placeholder-images.json
  audioSrc: string;
};

export const songs: Song[] = [
  {
    id: 1,
    title: "Ambient Chill",
    artist: "Lesfm",
    image: "album-art-1",
    audioSrc: "https://cdn.pixabay.com/download/audio/2022/08/03/audio_59392f33f0.mp3",
  },
  {
    id: 2,
    title: "Morning Garden",
    artist: "Olexy",
    image: "album-art-2",
    audioSrc: "https://cdn.pixabay.com/download/audio/2022/03/23/audio_07b2a5b59c.mp3",
  },
  {
    id: 3,
    title: "Urban Traffic",
    artist: "SergeQuadrado",
    image: "album-art-3",
    audioSrc: "https://cdn.pixabay.com/download/audio/2022/11/17/audio_88ea2f43c3.mp3",
  },
  {
    id: 4,
    title: "Cinematic",
    artist: "Aleksey",
    image: "album-art-4",
    audioSrc: "https://cdn.pixabay.com/download/audio/2021/11/23/audio_614a1d2836.mp3",
  },
];
