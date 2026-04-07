type DaysOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export interface DescriptionChange {
  program_id: string;
  week_number: number;
  week_day: string;
  exercise_description: string;
}

export interface IntensityChange {
  program_id: string;
  week_day: string;
  week_number: number;
  intensity_id: string | null;
  intensity_title: string | null;
  sprintsRecommended: boolean;
}

export interface ModifyUpdateWeeks {
  updateDays: Array<DescriptionChange | IntensityChange>;
  deleteWeeks: Array<number>;
}

export interface Week {
  week_day: DaysOfWeek;
  week_number: number;
  sprintsRecommended?: boolean;
  audio_ids?: Array<string>;
  program_id?: string;
}

export function modifyUpdateWeeks({
  deleteWeeks,
  updateDays,
}: ModifyUpdateWeeks): ModifyUpdateWeeks {
  return {
    updateDays,
    deleteWeeks,
  };
}
export function modifyDays({
  programId,
  newWeekNumber,
}: {
  programId: string;
  newWeekNumber: number;
}) {
  return daysOfWeek.map((dayName) => ({
    week_day: dayName,
    week_number: newWeekNumber,
    sprintsRecommended: false,
    audioTracks: [],
    program_id: programId,
    exercise_description: "",
  }));
}
