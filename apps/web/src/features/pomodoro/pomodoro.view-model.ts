import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { sessionHistoryMock } from "./pomodoro.data";
import {
  formatClock,
  formatSessionHistoryHeadingDate,
  modeSeconds,
  modeSubtitle,
  primaryCtaLabel,
} from "./pomodoro.model";
import type { PomodoroMode, TPomodoroFormSchema } from "./pomodoro.types";
import { pomodoroFormSchema } from "./pomodoro.schema";

export function usePomodoroViewModel() {
  const form = useForm<TPomodoroFormSchema>({
    resolver: zodResolver(pomodoroFormSchema),
    mode: "onChange",
    defaultValues: {
      workDuration: 30,
      breakDuration: 5,
      cycles: 4,
    },
  });

  const workDuration = useWatch({ control: form.control, name: "workDuration" }) ?? 30;
  const breakDuration = useWatch({ control: form.control, name: "breakDuration" }) ?? 5;

  const timing = useMemo(
    () => ({ workDuration, breakDuration }),
    [workDuration, breakDuration],
  );

  const [mode, setMode] = useState<PomodoroMode>("focus");
  const [secondsLeft, setSecondsLeft] = useState(() =>
    modeSeconds("focus", timing),
  );
  const [running, setRunning] = useState(false);
  const [autoStart, setAutoStart] = useState(true);

  useEffect(() => {
    setRunning(false);
    setSecondsLeft(modeSeconds(mode, timing));
  }, [mode, timing]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          return modeSeconds(mode, timing);
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode, timing]);

  const toggleRunning = useCallback(() => {
    setRunning((r) => !r);
  }, []);

  const toggleAutoStart = useCallback(() => {
    setAutoStart((v) => !v);
  }, []);

  const clockDisplay = useMemo(() => formatClock(secondsLeft), [secondsLeft]);
  const subtitle = useMemo(() => modeSubtitle(mode), [mode]);
  const startPauseLabel = useMemo(
    () => (running ? "Pause" : primaryCtaLabel(mode)),
    [running, mode],
  );
  const sessionHistoryHeading = useMemo(
    () => formatSessionHistoryHeadingDate(new Date()),
    [],
  );

  return {
    form,
    mode,
    setMode,
    secondsLeft,
    running,
    toggleRunning,
    workDuration,
    autoStart,
    toggleAutoStart,
    clockDisplay,
    subtitle,
    startPauseLabel,
    sessionHistory: sessionHistoryMock,
    sessionHistoryHeading,
  };
}

export type PomodoroViewModel = ReturnType<typeof usePomodoroViewModel>;
