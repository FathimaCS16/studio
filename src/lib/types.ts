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
