// Inline markdown (**bold**, *italic*, `code`, [[wikilinks]]) as jeff-ui-native Text,
// from the same parser the web's InlineMd uses. Players see no entity pages, so a
// wikilink shows its label as plain text.

import { Text } from "jeff-ui-native";
import { parseInline, type Inline } from "../session/markdown-tokens.js";

function Inlines({ c }: { c: readonly Inline[] }) {
  return c.map((n, i) => {
    switch (n.t) {
      case "text":
        return n.s;
      case "code":
        return (
          <Text key={i} family="mono" size="sm">
            {n.s}
          </Text>
        );
      case "strong":
        return (
          <Text key={i} weight="bold">
            <Inlines c={n.c} />
          </Text>
        );
      case "em":
        return (
          <Text key={i} italic>
            <Inlines c={n.c} />
          </Text>
        );
      case "wiki":
        return n.label;
    }
  });
}

/** A line of inline markdown, in a Text of its own or inside the caller's Text. */
export function InlineText({ md }: { md: string }) {
  return <Inlines c={parseInline(md)} />;
}
