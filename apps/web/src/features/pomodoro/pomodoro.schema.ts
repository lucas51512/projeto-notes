import z from "zod";

export const pomodoroFormSchema = z.object({
  workDuration: z.number().min(1, "Work duration must be at least 1 minute"),
  breakDuration: z.number().min(1, "Break duration must be at least 1 minute"),
  cycles: z.number().min(1, "There must be at least 1 cycle"),
});
