export interface CodePart {
  text: string
  /** One of Fleck's code inks: keyword, string, number, function, comment. */
  kind?: "k" | "s" | "n" | "f" | "c"
}

const KEYWORDS = new Set(
  "def return if elif else for in not and or import from while break lambda is None True False self".split(
    " "
  )
)
const TOKENS =
  /(#.*$)|(r?"(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)(?=(\()?)|(\s+|.)/g

/** Colours one line of Python. Enough for the excerpts, not a parser. */
export function highlightLine(line: string): CodePart[] {
  return Array.from(line.matchAll(TOKENS), (match): CodePart => {
    const [text, comment, string, number, word, call] = match
    if (comment) return { text, kind: "c" }
    if (string) return { text, kind: "s" }
    if (number) return { text, kind: "n" }
    if (word && KEYWORDS.has(word)) return { text, kind: "k" }
    if (word && call) return { text, kind: "f" }
    return { text }
  })
}
