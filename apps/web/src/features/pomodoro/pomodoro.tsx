import { FormProvider, useFormContext, useWatch } from "react-hook-form";
import { Pomodoro } from "@repo/ui/Components/pomodoro";
import { MODE_OPTIONS, WEEKDAY_LABELS } from "./pomodoro.model";
import { weeklyActivityLevels } from "./pomodoro.data";
import type { TPomodoroFormSchema } from "./pomodoro.types";
import { usePomodoroViewModel } from "./pomodoro.view-model";

function PomodoroDailyGoalBinding() {
  const { control } = useFormContext<TPomodoroFormSchema>();
  const cycles = useWatch({ control, name: "cycles" }) ?? 4;
  const percent = 50;

  return (
    <Pomodoro.DailyGoalPanel
      focused={`2/${cycles} hours focused`}
      message="You're halfway through your daily target. Keep it up!"
      percent={percent}
    />
  );
}

export default function PomodoroPage() {
  const vm = usePomodoroViewModel();

  return (
    <FormProvider {...vm.form}>
      <Pomodoro.Canvas>
        <Pomodoro.Grid>
          <Pomodoro.MainColumn>
            <Pomodoro.TimerCard
              modes={MODE_OPTIONS}
              activeMode={vm.mode}
              onSelectMode={vm.setMode}
              clockDisplay={vm.clockDisplay}
              subtitle={vm.subtitle}
              startPauseLabel={vm.startPauseLabel}
              onToggleRunning={vm.toggleRunning}
            >
              <Pomodoro.MiniSettings
                timerValue={`${vm.workDuration}m`}
                alarmValue="Digital Chill"
                autoStartEnabled={vm.autoStart}
                onToggleAutoStart={vm.toggleAutoStart}
              />
            </Pomodoro.TimerCard>

            <Pomodoro.SessionHistory
              heading="Session History"
              subheading={vm.sessionHistoryHeading}
              items={vm.sessionHistory}
            />
          </Pomodoro.MainColumn>

          <Pomodoro.SideColumn>
            <PomodoroDailyGoalBinding />
            <Pomodoro.InsightBento streak={5} focusRating="88%" />
            <Pomodoro.WeeklyActivity
              labels={WEEKDAY_LABELS}
              levels={weeklyActivityLevels}
              highlightIndex={4}
            />
          </Pomodoro.SideColumn>
        </Pomodoro.Grid>
      </Pomodoro.Canvas>
    </FormProvider>
  );
}
