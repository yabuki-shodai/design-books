import { Example as BodyTextExample } from "@/components/designs/texts/body-text";
import { Example as CaptionTextExample } from "@/components/designs/texts/caption-text";
import { Example as ChatBubbleTextExample } from "@/components/designs/texts/chat-bubble-text";
import { Example as ChatNameTextExample } from "@/components/designs/texts/chat-name-text";
import { Example as ChatTimeTextExample } from "@/components/designs/texts/chat-time-text";
import { Example as CurvedTextExample } from "@/components/designs/texts/curved-text";
import { Example as DotGothic16CaptionExample } from "@/components/designs/texts/dot-gothic16-caption";
import { Example as DotGothic16HeadingExample } from "@/components/designs/texts/dot-gothic16-heading";
import { Example as EmphasisTextExample } from "@/components/designs/texts/emphasis-text";
import { Example as HeadingTextExample } from "@/components/designs/texts/heading-text";
import { Example as QuoteTextExample } from "@/components/designs/texts/quote-text";
import { Example as VerticalTextExample } from "@/components/designs/texts/vertical-text";
import { Example as SecitonTitleExample } from "@/components/designs/title/seciton-title";
import { Example as DashedDividerExample } from "@/components/designs/dividers/dashed-divider";
import { Example as GradientDividerExample } from "@/components/designs/dividers/gradient-divider";
import { Example as LabeledDividerExample } from "@/components/designs/dividers/labeled-divider";
import { Example as SimpleDividerExample } from "@/components/designs/dividers/simple-divider";
import { Example as GradientTextExample } from "@/components/designs/texts/gradient-text";
import { Example as OutlineTextExample } from "@/components/designs/texts/outline-text";
import { Example as UnderlineTextExample } from "@/components/designs/texts/underline-text";
import { Example as HighlightTextExample } from "@/components/designs/texts/highlight-text";
import { Example as ShadowTextExample } from "@/components/designs/texts/shadow-text";
import { Example as ThreeDTextExample } from "@/components/designs/texts/three-d-text";
import { Example as NeonTextExample } from "@/components/designs/texts/neon-text";
import { Example as SimpleHeadingExample } from "@/components/designs/texts/simple-heading";
import { Example as BilingualHeadingExample } from "@/components/designs/texts/bilingual-heading";
import { Example as AccentHeadingExample } from "@/components/designs/texts/accent-heading";
import { Example as UnderlineHeadingExample } from "@/components/designs/texts/underline-heading";
import { Example as LineHeadingExample } from "@/components/designs/texts/line-heading";
import { Example as NumberedHeadingExample } from "@/components/designs/texts/numbered-heading";
import { Example as BackgroundTextHeadingExample } from "@/components/designs/texts/background-text-heading";
import { Example as LabelHeadingExample } from "@/components/designs/texts/label-heading";
import { Example as BlockquoteTextExample } from "@/components/designs/texts/blockquote-text";
import { Example as QuoteCardExample } from "@/components/designs/texts/quote-card";
import { Example as DropCapTextExample } from "@/components/designs/texts/drop-cap-text";
import { Example as LeadTextExample } from "@/components/designs/texts/lead-text";
import { Example as FootnoteTextExample } from "@/components/designs/texts/footnote-text";
import { Example as RubyTextExample } from "@/components/designs/texts/ruby-text";
import { Example as MultiColumnTextExample } from "@/components/designs/texts/multi-column-text";
import { Example as InlineCodeTextExample } from "@/components/designs/texts/inline-code-text";
import { Example as TypingTextExample } from "@/components/designs/texts/typing-text";
import { Example as FadeInTextExample } from "@/components/designs/texts/fade-in-text";
import { Example as SlideInTextExample } from "@/components/designs/texts/slide-in-text";
import { Example as WaveTextExample } from "@/components/designs/texts/wave-text";
import { Example as AnimatedGradientTextExample } from "@/components/designs/texts/animated-gradient-text";
import { Example as BlurRevealTextExample } from "@/components/designs/texts/blur-reveal-text";
import { Example as GlitchTextExample } from "@/components/designs/texts/glitch-text";
import { Example as CountUpTextExample } from "@/components/designs/texts/count-up-text";
import { Example as MarqueeTextExample } from "@/components/designs/texts/marquee-text";
import { Example as TextClampExample } from "@/components/designs/texts/text-clamp";
import { Example as ExpandableTextExample } from "@/components/designs/texts/expandable-text";
import { Example as CopyableTextExample } from "@/components/designs/texts/copyable-text";
import { Example as SearchHighlightTextExample } from "@/components/designs/texts/search-highlight-text";
import { Example as ResponsiveTextExample } from "@/components/designs/texts/responsive-text";
import { Example as MaskedTextExample } from "@/components/designs/texts/masked-text";
import { Example as SpoilerTextExample } from "@/components/designs/texts/spoiler-text";
import { Example as CircularTextExample } from "@/components/designs/texts/circular-text";
import { Example as ImageFillTextExample } from "@/components/designs/texts/image-fill-text";
import { Example as TextDividerExample } from "@/components/designs/texts/text-divider";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const typographyDesigns: Design[] = [
  {
    id: "body-text",
    category: DesignCategory.typography,
    name: "本文テキスト",
    githubUrl: `${SOURCE_URL}/texts/body-text.tsx`,
    preview: BodyTextExample,
  },
  {
    id: "caption-text",
    category: DesignCategory.typography,
    name: "キャプションテキスト",
    githubUrl: `${SOURCE_URL}/texts/caption-text.tsx`,
    preview: CaptionTextExample,
  },
  {
    id: "chat-bubble-text",
    category: DesignCategory.typography,
    name: "チャット本文テキスト",
    githubUrl: `${SOURCE_URL}/texts/chat-bubble-text.tsx`,
    preview: ChatBubbleTextExample,
  },
  {
    id: "chat-name-text",
    category: DesignCategory.typography,
    name: "チャット名テキスト",
    githubUrl: `${SOURCE_URL}/texts/chat-name-text.tsx`,
    preview: ChatNameTextExample,
  },
  {
    id: "chat-time-text",
    category: DesignCategory.typography,
    name: "チャット時刻テキスト",
    githubUrl: `${SOURCE_URL}/texts/chat-time-text.tsx`,
    preview: ChatTimeTextExample,
  },
  {
    id: "curved-text",
    category: DesignCategory.typography,
    name: "曲線テキスト",
    githubUrl: `${SOURCE_URL}/texts/curved-text.tsx`,
    preview: CurvedTextExample,
  },
  {
    id: "dot-gothic16-caption",
    category: DesignCategory.typography,
    name: "ドットゴシックキャプションテキスト",
    githubUrl: `${SOURCE_URL}/texts/dot-gothic16-caption.tsx`,
    preview: DotGothic16CaptionExample,
  },
  {
    id: "dot-gothic16-heading",
    category: DesignCategory.typography,
    name: "ドットゴシック見出しテキスト",
    githubUrl: `${SOURCE_URL}/texts/dot-gothic16-heading.tsx`,
    preview: DotGothic16HeadingExample,
  },
  {
    id: "emphasis-text",
    category: DesignCategory.typography,
    name: "強調テキスト",
    githubUrl: `${SOURCE_URL}/texts/emphasis-text.tsx`,
    preview: EmphasisTextExample,
  },
  {
    id: "heading-text",
    category: DesignCategory.typography,
    name: "見出しテキスト",
    githubUrl: `${SOURCE_URL}/texts/heading-text.tsx`,
    preview: HeadingTextExample,
  },
  {
    id: "quote-text",
    category: DesignCategory.typography,
    name: "引用テキスト",
    githubUrl: `${SOURCE_URL}/texts/quote-text.tsx`,
    preview: QuoteTextExample,
  },
  {
    id: "vertical-text",
    category: DesignCategory.typography,
    name: "縦書きテキスト",
    githubUrl: `${SOURCE_URL}/texts/vertical-text.tsx`,
    preview: VerticalTextExample,
  },
  {
    id: "seciton-title",
    category: DesignCategory.typography,
    name: "セクションタイトル",
    githubUrl: `${SOURCE_URL}/title/seciton-title.tsx`,
    preview: SecitonTitleExample,
  },
  {
    id: "dashed-divider",
    category: DesignCategory.typography,
    name: "破線区切り線",
    githubUrl: `${SOURCE_URL}/dividers/dashed-divider.tsx`,
    preview: DashedDividerExample,
  },
  {
    id: "gradient-divider",
    category: DesignCategory.typography,
    name: "グラデーション区切り線",
    githubUrl: `${SOURCE_URL}/dividers/gradient-divider.tsx`,
    preview: GradientDividerExample,
  },
  {
    id: "labeled-divider",
    category: DesignCategory.typography,
    name: "ラベル付き区切り線",
    githubUrl: `${SOURCE_URL}/dividers/labeled-divider.tsx`,
    preview: LabeledDividerExample,
  },
  {
    id: "simple-divider",
    category: DesignCategory.typography,
    name: "シンプル区切り線",
    githubUrl: `${SOURCE_URL}/dividers/simple-divider.tsx`,
    preview: SimpleDividerExample,
  },
  {
    id: "gradient-text",
    category: DesignCategory.typography,
    name: "グラデーション文字",
    githubUrl: `${SOURCE_URL}/texts/gradient-text.tsx`,
    preview: GradientTextExample,
  },
  {
    id: "outline-text",
    category: DesignCategory.typography,
    name: "アウトライン文字",
    githubUrl: `${SOURCE_URL}/texts/outline-text.tsx`,
    preview: OutlineTextExample,
  },
  {
    id: "underline-text",
    category: DesignCategory.typography,
    name: "装飾アンダーライン",
    githubUrl: `${SOURCE_URL}/texts/underline-text.tsx`,
    preview: UnderlineTextExample,
  },
  {
    id: "highlight-text",
    category: DesignCategory.typography,
    name: "マーカー文字",
    githubUrl: `${SOURCE_URL}/texts/highlight-text.tsx`,
    preview: HighlightTextExample,
  },
  {
    id: "shadow-text",
    category: DesignCategory.typography,
    name: "シャドウ文字",
    githubUrl: `${SOURCE_URL}/texts/shadow-text.tsx`,
    preview: ShadowTextExample,
  },
  {
    id: "three-d-text",
    category: DesignCategory.typography,
    name: "立体文字",
    githubUrl: `${SOURCE_URL}/texts/three-d-text.tsx`,
    preview: ThreeDTextExample,
  },
  {
    id: "neon-text",
    category: DesignCategory.typography,
    name: "ネオン文字",
    githubUrl: `${SOURCE_URL}/texts/neon-text.tsx`,
    preview: NeonTextExample,
  },
  {
    id: "simple-heading",
    category: DesignCategory.typography,
    name: "シンプルな見出し",
    githubUrl: `${SOURCE_URL}/texts/simple-heading.tsx`,
    preview: SimpleHeadingExample,
  },
  {
    id: "bilingual-heading",
    category: DesignCategory.typography,
    name: "英語付き見出し",
    githubUrl: `${SOURCE_URL}/texts/bilingual-heading.tsx`,
    preview: BilingualHeadingExample,
  },
  {
    id: "accent-heading",
    category: DesignCategory.typography,
    name: "アクセントライン見出し",
    githubUrl: `${SOURCE_URL}/texts/accent-heading.tsx`,
    preview: AccentHeadingExample,
  },
  {
    id: "underline-heading",
    category: DesignCategory.typography,
    name: "下線付き見出し",
    githubUrl: `${SOURCE_URL}/texts/underline-heading.tsx`,
    preview: UnderlineHeadingExample,
  },
  {
    id: "line-heading",
    category: DesignCategory.typography,
    name: "左右罫線の見出し",
    githubUrl: `${SOURCE_URL}/texts/line-heading.tsx`,
    preview: LineHeadingExample,
  },
  {
    id: "numbered-heading",
    category: DesignCategory.typography,
    name: "番号付き見出し",
    githubUrl: `${SOURCE_URL}/texts/numbered-heading.tsx`,
    preview: NumberedHeadingExample,
  },
  {
    id: "background-text-heading",
    category: DesignCategory.typography,
    name: "背景文字の見出し",
    githubUrl: `${SOURCE_URL}/texts/background-text-heading.tsx`,
    preview: BackgroundTextHeadingExample,
  },
  {
    id: "label-heading",
    category: DesignCategory.typography,
    name: "ラベル付き見出し",
    githubUrl: `${SOURCE_URL}/texts/label-heading.tsx`,
    preview: LabelHeadingExample,
  },
  {
    id: "blockquote-text",
    category: DesignCategory.typography,
    name: "罫線付き引用文",
    githubUrl: `${SOURCE_URL}/texts/blockquote-text.tsx`,
    preview: BlockquoteTextExample,
  },
  {
    id: "quote-card",
    category: DesignCategory.typography,
    name: "カード型引用文",
    githubUrl: `${SOURCE_URL}/texts/quote-card.tsx`,
    preview: QuoteCardExample,
  },
  {
    id: "drop-cap-text",
    category: DesignCategory.typography,
    name: "ドロップキャップ文章",
    githubUrl: `${SOURCE_URL}/texts/drop-cap-text.tsx`,
    preview: DropCapTextExample,
  },
  {
    id: "lead-text",
    category: DesignCategory.typography,
    name: "リード文",
    githubUrl: `${SOURCE_URL}/texts/lead-text.tsx`,
    preview: LeadTextExample,
  },
  {
    id: "footnote-text",
    category: DesignCategory.typography,
    name: "注釈付き文章",
    githubUrl: `${SOURCE_URL}/texts/footnote-text.tsx`,
    preview: FootnoteTextExample,
  },
  {
    id: "ruby-text",
    category: DesignCategory.typography,
    name: "ルビ付き文字",
    githubUrl: `${SOURCE_URL}/texts/ruby-text.tsx`,
    preview: RubyTextExample,
  },
  {
    id: "multi-column-text",
    category: DesignCategory.typography,
    name: "複数段組み文章",
    githubUrl: `${SOURCE_URL}/texts/multi-column-text.tsx`,
    preview: MultiColumnTextExample,
    fullWidth: true,
  },
  {
    id: "inline-code-text",
    category: DesignCategory.typography,
    name: "文章内コード",
    githubUrl: `${SOURCE_URL}/texts/inline-code-text.tsx`,
    preview: InlineCodeTextExample,
  },
  {
    id: "typing-text",
    category: DesignCategory.typography,
    name: "タイピング文字",
    githubUrl: `${SOURCE_URL}/texts/typing-text.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/texts/typing-text.css",
    ],
    preview: TypingTextExample,
  },
  {
    id: "fade-in-text",
    category: DesignCategory.typography,
    name: "フェードイン文字",
    githubUrl: `${SOURCE_URL}/texts/fade-in-text.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/texts/fade-in-text.css",
    ],
    preview: FadeInTextExample,
  },
  {
    id: "slide-in-text",
    category: DesignCategory.typography,
    name: "スライドイン文字",
    githubUrl: `${SOURCE_URL}/texts/slide-in-text.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/texts/slide-in-text.css",
    ],
    preview: SlideInTextExample,
  },
  {
    id: "wave-text",
    category: DesignCategory.typography,
    name: "ウェーブ文字",
    githubUrl: `${SOURCE_URL}/texts/wave-text.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/texts/wave-text.css",
    ],
    preview: WaveTextExample,
  },
  {
    id: "animated-gradient-text",
    category: DesignCategory.typography,
    name: "動くグラデーション文字",
    githubUrl: `${SOURCE_URL}/texts/animated-gradient-text.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/texts/animated-gradient-text.css",
    ],
    preview: AnimatedGradientTextExample,
  },
  {
    id: "blur-reveal-text",
    category: DesignCategory.typography,
    name: "ぼかし解除文字",
    githubUrl: `${SOURCE_URL}/texts/blur-reveal-text.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/texts/blur-reveal-text.css",
    ],
    preview: BlurRevealTextExample,
  },
  {
    id: "glitch-text",
    category: DesignCategory.typography,
    name: "グリッチ文字",
    githubUrl: `${SOURCE_URL}/texts/glitch-text.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/texts/glitch-text.css",
    ],
    preview: GlitchTextExample,
  },
  {
    id: "count-up-text",
    category: DesignCategory.typography,
    name: "カウントアップ数値",
    githubUrl: `${SOURCE_URL}/texts/count-up-text.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/texts/count-up-text.css",
    ],
    preview: CountUpTextExample,
  },
  {
    id: "marquee-text",
    category: DesignCategory.typography,
    name: "横に流れる文字",
    githubUrl: `${SOURCE_URL}/texts/marquee-text.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/texts/marquee-text.css",
    ],
    preview: MarqueeTextExample,
  },
  {
    id: "text-clamp",
    category: DesignCategory.typography,
    name: "行数制限テキスト",
    githubUrl: `${SOURCE_URL}/texts/text-clamp.tsx`,
    preview: TextClampExample,
  },
  {
    id: "expandable-text",
    category: DesignCategory.typography,
    name: "続きを読むテキスト",
    githubUrl: `${SOURCE_URL}/texts/expandable-text.tsx`,
    preview: ExpandableTextExample,
  },
  {
    id: "copyable-text",
    category: DesignCategory.typography,
    name: "コピー機能付き文字",
    githubUrl: `${SOURCE_URL}/texts/copyable-text.tsx`,
    preview: CopyableTextExample,
  },
  {
    id: "search-highlight-text",
    category: DesignCategory.typography,
    name: "検索キーワード強調",
    githubUrl: `${SOURCE_URL}/texts/search-highlight-text.tsx`,
    preview: SearchHighlightTextExample,
  },
  {
    id: "responsive-text",
    category: DesignCategory.typography,
    name: "レスポンシブ文字",
    githubUrl: `${SOURCE_URL}/texts/responsive-text.tsx`,
    preview: ResponsiveTextExample,
    fullWidth: true,
  },
  {
    id: "masked-text",
    category: DesignCategory.typography,
    name: "伏せ字テキスト",
    githubUrl: `${SOURCE_URL}/texts/masked-text.tsx`,
    preview: MaskedTextExample,
  },
  {
    id: "spoiler-text",
    category: DesignCategory.typography,
    name: "操作で表示する文字",
    githubUrl: `${SOURCE_URL}/texts/spoiler-text.tsx`,
    preview: SpoilerTextExample,
  },
  {
    id: "circular-text",
    category: DesignCategory.typography,
    name: "円形文字",
    githubUrl: `${SOURCE_URL}/texts/circular-text.tsx`,
    preview: CircularTextExample,
  },
  {
    id: "image-fill-text",
    category: DesignCategory.typography,
    name: "画像入り文字",
    githubUrl: `${SOURCE_URL}/texts/image-fill-text.tsx`,
    preview: ImageFillTextExample,
  },
  {
    id: "text-divider",
    category: DesignCategory.typography,
    name: "文字入り区切り線",
    githubUrl: `${SOURCE_URL}/texts/text-divider.tsx`,
    preview: TextDividerExample,
  },
];
