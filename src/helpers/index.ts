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

export interface ModifyUpdateWeeks {
  updateDays: Array<any>;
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
}: {
  deleteWeeks: Array<number>;
  updateDays: Array<any>;
}): ModifyUpdateWeeks {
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
  newWeekNumber: string;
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
