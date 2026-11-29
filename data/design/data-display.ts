import { Example as BarGraphExample } from "@/components/designs/graphs/bar-graph";
import { Example as DonutGraphExample } from "@/components/designs/graphs/donut-graph";
import { Example as LineGraphExample } from "@/components/designs/graphs/line-graph";
import { Example as StackedBarGraphExample } from "@/components/designs/graphs/stacked-bar-graph";
import { Example as AnalogClockExample } from "@/components/designs/clocks/analog-clock";
import { Example as CountdownTimerExample } from "@/components/designs/clocks/countdown-timer";
import { Example as DigitalClockExample } from "@/components/designs/clocks/digital-clock";
import { Example as StopwatchExample } from "@/components/designs/clocks/stopwatch";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const dataDisplayDesigns: Design[] = [
  {
    id: "bar-graph",
    category: DesignCategory.dataDisplay,
    name: "棒グラフ",
    githubUrl: `${SOURCE_URL}/graphs/bar-graph.tsx`,
    preview: BarGraphExample,
  },
  {
    id: "donut-graph",
    category: DesignCategory.dataDisplay,
    name: "ドーナツグラフ",
    githubUrl: `${SOURCE_URL}/graphs/donut-graph.tsx`,
    preview: DonutGraphExample,
  },
  {
    id: "line-graph",
    category: DesignCategory.dataDisplay,
    name: "折れ線グラフ",
    githubUrl: `${SOURCE_URL}/graphs/line-graph.tsx`,
    preview: LineGraphExample,
  },
  {
    id: "stacked-bar-graph",
    category: DesignCategory.dataDisplay,
    name: "積み上げ棒グラフ",
    githubUrl: `${SOURCE_URL}/graphs/stacked-bar-graph.tsx`,
    preview: StackedBarGraphExample,
  },
  {
    id: "analog-clock",
    category: DesignCategory.dataDisplay,
    name: "アナログ時計",
    githubUrl: `${SOURCE_URL}/clocks/analog-clock.tsx`,
    preview: AnalogClockExample,
  },
  {
    id: "countdown-timer",
    category: DesignCategory.dataDisplay,
    name: "カウントダウンタイマー",
    githubUrl: `${SOURCE_URL}/clocks/countdown-timer.tsx`,
    preview: CountdownTimerExample,
  },
  {
    id: "digital-clock",
    category: DesignCategory.dataDisplay,
    name: "デジタル時計",
    githubUrl: `${SOURCE_URL}/clocks/digital-clock.tsx`,
    preview: DigitalClockExample,
  },
  {
    id: "stopwatch",
    category: DesignCategory.dataDisplay,
    name: "ストップウォッチ",
    githubUrl: `${SOURCE_URL}/clocks/stopwatch.tsx`,
    preview: StopwatchExample,
  },
];
