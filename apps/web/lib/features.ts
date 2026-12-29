/** Copy shared by the home page's feature list and the Features page. */
export const FEATURES = {
  review: {
    name: "Spaced repetition",
    text: "SM-2, the scheduler Anki was built on, decides when each snippet comes back: soon after a miss, further out each time you remember it.",
    file: "sm2.py",
    art: "meadow",
  },
  search: {
    name: "Search by relevance",
    text: "Results are ranked by how much they share with your query, not by whether one keyword matches.",
    file: "tfidf.py",
    art: "dusk",
  },
  duplicate: {
    name: "No duplicate clutter",
    text: "Edit distance flags code that’s at least 85% the same as a snippet you already saved, so a renamed variable doesn’t hide a copy.",
    file: "duplicate.py",
    art: "apricot",
  },
  topics: {
    name: "Topics sort themselves",
    text: "k-means groups related snippets into clusters. No manual tagging.",
    file: "clustering.py",
    art: "dusk",
  },
  thread: {
    name: "Clusters into threads",
    text: "Draft a thread from any topic cluster, edit each point, then copy it out.",
    file: "summarizer.py",
    art: "plum",
  },
} as const

export type FeatureId = keyof typeof FEATURES
