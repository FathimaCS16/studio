"use client";

import { useState, useRef, useEffect } from "react";
import { Mic, StopCircle, Trash2, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { VoiceNote } from "@/lib/types";

type VoiceRecorderProps = {
  onAddVoiceNote: (voiceNote: Omit<VoiceNote, "id" | "createdAt">) => void;
  voiceNotes: VoiceNote[];
  onDeleteVoiceNote: (id: string) => void;
};

export function VoiceRecorder({ onAddVoiceNote, voiceNotes, onDeleteVoiceNote }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState("");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const { toast } = useToast();
  const [playingNoteId, setPlayingNoteId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);


  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setIsRecording(true);
      setAudioURL("");
      mediaRecorderRef.current = new MediaRecorder(stream);
      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/wav" });
        const audioUrl = URL.createObjectURL(audioBlob);
        onAddVoiceNote({ audioUrl: audioUrl });
        audioChunksRef.current = [];
        // Stop all media tracks
        stream.getTracks().forEach(track => track.stop());
      };
      mediaRecorderRef.current.start();
    } catch (error) {
      console.error("Error accessing microphone:", error);
      toast({
        variant: "destructive",
        title: "Microphone Access Denied",
        description: "Please enable microphone permissions in your browser settings.",
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const togglePlay = (note: VoiceNote) => {
    if (playingNoteId === note.id && audioRef.current) {
        audioRef.current.pause();
        setPlayingNoteId(null);
    } else {
        if (audioRef.current) {
            audioRef.current.pause();
        }
        const newAudio = new Audio(note.audioUrl);
        audioRef.current = newAudio;
        setPlayingNoteId(note.id);
        newAudio.play();
        newAudio.onended = () => {
            setPlayingNoteId(null);
        };
    }
  };

  useEffect(() => {
    // Cleanup audio element on component unmount
    return () => {
        if (audioRef.current) {
            audioRef.current.pause();
        }
    }
  }, []);

  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <Button onClick={isRecording ? stopRecording : startRecording} size="lg">
          {isRecording ? (
            <>
              <StopCircle className="mr-2" /> Stop Recording
            </>
          ) : (
            <>
              <Mic className="mr-2" /> Start Recording
            </>
          )}
        </Button>
        {isRecording && <p className="text-sm text-muted-foreground animate-pulse">Recording...</p>}
      </div>

      <div className="space-y-2">
        <h4 className="font-medium">Voice Notes</h4>
        {voiceNotes.length === 0 ? (
          <p className="text-sm text-muted-foreground">No voice notes yet.</p>
        ) : (
          <ul className="space-y-2">
            {voiceNotes.map((note) => (
              <li key={note.id} className="flex items-center justify-between p-2 rounded-lg bg-secondary">
                <div className="flex items-center gap-2">
                    <Button size="icon" variant="ghost" onClick={() => togglePlay(note)}>
                        {playingNoteId === note.id ? <Pause/> : <Play />}
                    </Button>
                    <span className="text-sm text-muted-foreground">
                        Recorded on {new Date(note.createdAt).toLocaleDateString()}
                    </span>
                </div>
                <Button size="icon" variant="ghost" onClick={() => onDeleteVoiceNote(note.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
