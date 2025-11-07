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
    title: "Gambiam Dream",
    artist: "ST",
    image: "album-art-1",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "Sunrise",
    artist: "Olexy",
    image: "album-art-2",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "City Lights",
    artist: "SergeQuadrado",
    image: "album-art-3",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    id: 4,
    title: "Adventure",
    artist: "Aleksey",
    image: "album-art-4",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  },
];
