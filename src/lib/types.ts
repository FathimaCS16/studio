export type Pill = {
  id: string;
  name: string;
  dosage: string;
  time: string; // HH:mm format
};

export type CaregiverMessage = {
  id: string;
  pillName: string;
  status: "Taken" | "Missed";
  timestamp: string;
  message: string;
};

export type VoiceNote = {
  id: string;
  audioUrl: string;
  createdAt: string;
};

export type Person = {
  id: string;
  name: string;
  photoUrl: string;
  number: string;
  address: string;
  email: string;
  relationshipType: "partner" | "family member" | "friend";
  voiceNotes: VoiceNote[];
};

export type MedicalReport = {
  id: string;
  title: string;
  category: "lab-results" | "prescriptions" | "imaging" | "other";
  date: string;
  fileCount: number;
};
