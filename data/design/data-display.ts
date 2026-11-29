import { DesignCategory } from "@/data/categories";
import * as Graphs from "@/components/designs/graphs";
import * as Clocks from "@/components/designs/clocks";
import { SOURCE_URL, type Design } from "@/data/design/types";

export const dataDisplayDesigns: Design[] = [
  {
    id: "bar-graph",
    category: DesignCategory.dataDisplay,
    name: "棒グラフ",
    githubUrl: `${SOURCE_URL}/graphs/bar-graph.tsx`,
    preview: Graphs.BarGraph,
  },
  {
    id: "donut-graph",
    category: DesignCategory.dataDisplay,
    name: "ドーナツグラフ",
    githubUrl: `${SOURCE_URL}/graphs/donut-graph.tsx`,
    preview: Graphs.DonutGraph,
  },
  {
    id: "line-graph",
    category: DesignCategory.dataDisplay,
    name: "折れ線グラフ",
    githubUrl: `${SOURCE_URL}/graphs/line-graph.tsx`,
    preview: Graphs.LineGraph,
  },
  {
    id: "stacked-bar-graph",
    category: DesignCategory.dataDisplay,
    name: "積み上げ棒グラフ",
    githubUrl: `${SOURCE_URL}/graphs/stacked-bar-graph.tsx`,
    preview: Graphs.StackedBarGraph,
  },
  {
    id: "analog-clock",
    category: DesignCategory.dataDisplay,
    name: "アナログ時計",
    githubUrl: `${SOURCE_URL}/clocks/analog-clock.tsx`,
    preview: Clocks.AnalogClock,
  },
  {
    id: "countdown-timer",
    category: DesignCategory.dataDisplay,
    name: "カウントダウンタイマー",
    githubUrl: `${SOURCE_URL}/clocks/countdown-timer.tsx`,
    preview: Clocks.CountdownTimer,
  },
  {
    id: "digital-clock",
    category: DesignCategory.dataDisplay,
    name: "デジタル時計",
    githubUrl: `${SOURCE_URL}/clocks/digital-clock.tsx`,
    preview: Clocks.DigitalClock,
  },
  {
    id: "stopwatch",
    category: DesignCategory.dataDisplay,
    name: "ストップウォッチ",
    githubUrl: `${SOURCE_URL}/clocks/stopwatch.tsx`,
    preview: Clocks.Stopwatch,
  },
];
