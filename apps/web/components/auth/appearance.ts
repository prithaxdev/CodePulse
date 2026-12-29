/**
 * Dresses Clerk's card as part of the page: no card, one ink button.
 * Clerk's own styles sit outside our CSS layers, so these are style objects.
 */
export const authAppearance = {
  options: { socialButtonsVariant: "blockButton" },
  variables: {
    colorPrimary: "#111111",
    colorPrimaryForeground: "#ffffff",
    colorForeground: "#111111",
    colorMutedForeground: "#5e5c5a",
    colorBackground: "#fbfaf9",
    colorInput: "#ffffff",
    colorDanger: "#aa3100",
    borderRadius: "8px",
    fontFamily: "inherit",
  },
  elements: {
    rootBox: { width: "100%" },
    cardBox: {
      width: "100%",
      maxWidth: "400px",
      border: 0,
      borderRadius: 0,
      boxShadow: "none",
      overflow: "visible",
    },
    card: {
      padding: 0,
      border: 0,
      borderRadius: 0,
      background: "transparent",
      boxShadow: "none",
    },
    header: { alignItems: "flex-start", textAlign: "left" },
    socialButtonsBlockButton: {
      minHeight: "52px",
      border: 0,
      background: "#111111",
      color: "#ffffff",
      boxShadow: "none",
      transition:
        "background-color .25s cubic-bezier(.23,1,.32,1), scale .15s ease-out",
      "&:hover": { background: "#272625" },
      "&:focus-visible": {
        outline: "2px solid #2a6ccb",
        outlineOffset: "2px",
        boxShadow: "none",
      },
      "&:not(:disabled):active": { scale: "0.96" },
    },
    socialButtonsBlockButtonText: {
      color: "#ffffff",
      fontSize: "16px",
      fontWeight: 500,
    },
    formButtonPrimary: { minHeight: "44px", boxShadow: "none" },
    footer: { background: "transparent" },
    // The page has its own link between signing in and signing up.
    footerAction: { display: "none" },
  },
} as const
