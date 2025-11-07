"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Music,
  ListMusic,
  ChevronDown,
  ChevronUp,
  Loader2,
} from "lucide-react";
import { songs, type Song } from "@/lib/songs";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

import { recommendPlaylists, type RecommendPlaylistsOutput } from "@/ai/flows/recommend-playlists";
import { recommendSimilarSongs, type RecommendSimilarSongsOutput } from "@/ai/flows/recommend-similar-songs";

export default function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const [listeningHistory, setListeningHistory] = useState<string[]>([]);
  const [userTaste, setUserTaste] = useState("chill, lo-fi, instrumental");
  
  const [similarSongs, setSimilarSongs] = useState<RecommendSimilarSongsOutput | null>(null);
  const [recommendedPlaylists, setRecommendedPlaylists] = useState<RecommendPlaylistsOutput | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);


  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();

  const currentSong = songs[currentSongIndex];
  const albumArt = useMemo(
    () => PlaceHolderImages.find((img) => img.id === currentSong.image),
    [currentSong.image]
  );

  useEffect(() => {
    setIsMounted(true);
    const savedSongIndex = localStorage.getItem("lastPlayedSongIndex");
    if (savedSongIndex !== null) {
      setCurrentSongIndex(Number(savedSongIndex));
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("lastPlayedSongIndex", String(currentSongIndex));
    }
  }, [currentSongIndex, isMounted]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(error => console.error("Error playing audio:", error));
        if (!listeningHistory.includes(`${currentSong.title} by ${currentSong.artist}`)) {
            setListeningHistory(prev => [...prev, `${currentSong.title} by ${currentSong.artist}`]);
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSongIndex, currentSong.title, currentSong.artist, listeningHistory]);

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}`;
  };
  
  const handlePlayPause = () => {
    if(duration === 0 && audioRef.current) {
        setDuration(audioRef.current.duration);
    }
    setIsPlaying(!isPlaying);
  };

  const handleSkip = (direction: "forward" | "backward") => {
    if (direction === "forward") {
      setCurrentSongIndex((prevIndex) => (prevIndex + 1) % songs.length);
    } else {
      setCurrentSongIndex(
        (prevIndex) => (prevIndex - 1 + songs.length) % songs.length
      );
    }
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };
  
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleProgressChange = (value: number[]) => {
    if (audioRef.current) {
      const newTime = (value[0] / 100) * duration;
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleGetSimilarSongs = async () => {
      setIsAiLoading(true);
      setSimilarSongs(null);
      try {
        const result = await recommendSimilarSongs({
            songTitle: currentSong.title,
            artistName: currentSong.artist,
            userTasteDescription: userTaste
        });
        setSimilarSongs(result);
      } catch (error) {
          console.error("Error getting similar songs:", error);
          toast({
            variant: "destructive",
            title: "AI Error",
            description: "Could not fetch similar song recommendations."
          })
      } finally {
          setIsAiLoading(false);
      }
  }

  const handleGetPlaylists = async () => {
      if (listeningHistory.length === 0) {
          toast({
            variant: "destructive",
            title: "Not enough history",
            description: "Play a song first to generate playlists."
          })
          return;
      }
      setIsAiLoading(true);
      setRecommendedPlaylists(null);
      try {
        const result = await recommendPlaylists({
            listeningHistory: listeningHistory.join(', '),
            numberOfPlaylists: 3,
        });
        setRecommendedPlaylists(result);
      } catch (error) {
          console.error("Error getting playlists:", error);
          toast({
            variant: "destructive",
            title: "AI Error",
            description: "Could not fetch playlist recommendations."
          })
      } finally {
          setIsAiLoading(false);
      }
  }

  return (
    <Card className="w-full max-w-md overflow-hidden shadow-2xl shadow-primary/10 border-primary/20">
      <CardHeader className="p-0">
        <div className="relative w-full aspect-square">
            {albumArt && (
              <Image
                src={albumArt.imageUrl}
                alt={`Album art for ${currentSong.title}`}
                fill
                priority
                className="object-cover"
                data-ai-hint={albumArt.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
        </div>
      </CardHeader>
      <CardContent className="p-6 pt-4 space-y-4 text-center -mt-16 relative z-10">
        <div className="space-y-1">
            <h2 className="text-2xl font-bold text-card-foreground">{currentSong.title}</h2>
            <p className="text-muted-foreground">{currentSong.artist}</p>
        </div>

        <div className="space-y-2">
            <Slider
                value={[progress]}
                max={100}
                step={1}
                onValueChange={handleProgressChange}
                className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
                <span>{formatTime(currentTime)}</span>
                <span>{duration > 0 ? formatTime(duration) : "00:00"}</span>
            </div>
        </div>

        <div className="flex items-center justify-center space-x-4">
            <Button variant="ghost" size="icon" onClick={() => handleSkip("backward")}>
                <SkipBack className="w-6 h-6" />
            </Button>
            <Button size="lg" className="w-16 h-16 rounded-full shadow-lg bg-primary hover:bg-primary/90" onClick={handlePlayPause}>
                {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => handleSkip("forward")}>
                <SkipForward className="w-6 h-6" />
            </Button>
        </div>
        <audio
          ref={audioRef}
          src={currentSong.audioSrc}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => handleSkip('forward')}
          preload="metadata"
        />
      </CardContent>
      <CardFooter className="p-0">
        <Collapsible className="w-full p-4 pt-0">
            <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full justify-center items-center gap-2 text-muted-foreground">
                    <Music className="w-4 h-4" />
                    Audio Intelligence
                    <ChevronDown className="w-4 h-4 transition-transform [&[data-state=open]]:rotate-180" />
                </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-4 pt-4">
                <div className="space-y-2">
                    <Label htmlFor="taste-input" className="text-xs text-muted-foreground">Your musical taste</Label>
                    <Input id="taste-input" value={userTaste} onChange={(e) => setUserTaste(e.target.value)} placeholder="e.g., upbeat, pop, electronic"/>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Sheet onOpenChange={(open) => !open && setSimilarSongs(null)}>
                        <SheetTrigger asChild>
                            <Button variant="outline" onClick={handleGetSimilarSongs} disabled={isAiLoading}>
                                {isAiLoading && !similarSongs ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Music className="mr-2 h-4 w-4" />}
                                Similar Songs
                            </Button>
                        </SheetTrigger>
                        <SheetContent>
                            <SheetHeader>
                                <SheetTitle>Similar Song Recommendations</SheetTitle>
                                <SheetDescription>Based on '{currentSong.title}' and your taste.</SheetDescription>
                            </SheetHeader>
                            <div className="py-4">
                                {isAiLoading && <div className="flex justify-center items-center h-32"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                                {similarSongs && (
                                    <ul className="space-y-2">
                                        {similarSongs.recommendedSongs.map((song, index) => (
                                            <li key={index} className="p-2 rounded-md bg-muted/50">{song}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </SheetContent>
                    </Sheet>
                    <Sheet onOpenChange={(open) => !open && setRecommendedPlaylists(null)}>
                         <SheetTrigger asChild>
                             <Button variant="outline" onClick={handleGetPlaylists} disabled={isAiLoading}>
                                {isAiLoading && !recommendedPlaylists ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ListMusic className="mr-2 h-4 w-4" />}
                                Generate Playlists
                            </Button>
                         </SheetTrigger>
                         <SheetContent className="w-full sm:max-w-lg">
                             <SheetHeader>
                                 <SheetTitle>Recommended Playlists</SheetTitle>
                                 <SheetDescription>Based on your listening history.</SheetDescription>
                             </SheetHeader>
                             <div className="py-4 space-y-4">
                                {isAiLoading && <div className="flex justify-center items-center h-32"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                                {recommendedPlaylists && recommendedPlaylists.map((playlist, index) => (
                                    <div key={index} className="p-4 rounded-lg border">
                                        <h3 className="font-semibold text-primary">{playlist.title}</h3>
                                        <p className="text-sm text-muted-foreground mb-2">{playlist.description}</p>
                                        <ul className="space-y-1 list-disc list-inside text-sm">
                                            {playlist.songs.map((song, songIndex) => (
                                                <li key={songIndex}>{song}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                         </SheetContent>
                    </Sheet>
                </div>
            </CollapsibleContent>
        </Collapsible>
      </CardFooter>
    </Card>
  );
}
