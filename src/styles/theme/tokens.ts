export const colors = {
  primary: {
    base: "#1b3022",
    container: "#819986",
    fixed: "#d0e9d4",
    fixedDim: "#b4cdb8",
    inverse: "#b4cdb8",
  },
  onPrimary: "#ffffff",
  onPrimaryContainer: "#819986",
  onPrimaryFixed: "#0b2013",
  onPrimaryFixedVariant: "#364c3c",

  secondary: {
    base: "#795900",
    container: "#ffc641",
    fixed: "#ffdfa0",
    fixedDim: "#f6be39",
  },
  onSecondary: "#ffffff",
  onSecondaryContainer: "#715300",
  onSecondaryFixed: "#261a00",
  onSecondaryFixedVariant: "#5c4300",

  tertiary: {
    base: "#2e0d00",
    container: "#4e1d02",
    fixed: "#ffdbcc",
    fixedDim: "#ffb693",
  },
  onTertiary: "#ffffff",
  onTertiaryContainer: "#cc815c",
  onTertiaryFixed: "#351000",
  onTertiaryFixedVariant: "#703718",

  surface: {
    base: "#fbf9f6",
    dim: "#dbdad7",
    bright: "#fbf9f6",
    container: {
      lowest: "#ffffff",
      low: "#f5f3f0",
      base: "#efeeeb",
      high: "#eae8e5",
      highest: "#e4e2df",
    },
  },
  onSurface: "#1b1c1a",
  onSurfaceVariant: "#434843",
  inverseSurface: "#30312f",
  inverseOnSurface: "#f2f0ed",

  error: {
    base: "#ba1a1a",
    container: "#ffdad6",
  },
  onError: "#ffffff",
  onErrorContainer: "#93000a",

  outline: {
    base: "#737973",
    variant: "#c3c8c1",
  },

  surfaceTint: "#4d6453",
  surfaceVariant: "#e4e2df",
  background: "#fbf9f6",
  onBackground: "#1b1c1a",
} as const;

export const typography = {
  display: {
    fontSize: "40px",
    fontWeight: 600,
    lineHeight: "48px",
    letterSpacing: "-0.02em",
  },
  headlineLg: {
    fontSize: "28px",
    fontWeight: 600,
    lineHeight: "36px",
    letterSpacing: "-0.01em",
  },
  headlineLgMobile: {
    fontSize: "24px",
    fontWeight: 600,
    lineHeight: "32px",
    letterSpacing: "-0.01em",
  },
  headlineMd: {
    fontSize: "24px",
    fontWeight: 600,
    lineHeight: "32px",
  },
  headlineSm: {
    fontSize: "20px",
    fontWeight: 600,
    lineHeight: "28px",
  },
  bodyLg: {
    fontSize: "18px",
    fontWeight: 400,
    lineHeight: "28px",
    letterSpacing: "0.01em",
  },
  bodyMd: {
    fontSize: "16px",
    fontWeight: 400,
    lineHeight: "24px",
    letterSpacing: "0.01em",
  },
  bodySm: {
    fontSize: "14px",
    fontWeight: 400,
    lineHeight: "20px",
  },
  labelMd: {
    fontSize: "14px",
    fontWeight: 500,
    lineHeight: "20px",
    letterSpacing: "0.05em",
  },
  labelSm: {
    fontSize: "12px",
    fontWeight: 500,
    lineHeight: "16px",
    letterSpacing: "0.03em",
  },
} as const;

export const spacing = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "40px",
  "2xl": "48px",
  container: "24px",
  stack: "16px",
  section: "40px",
  gutter: "16px",
} as const;

export const radius = {
  sm: "4px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  "2xl": "24px",
  full: "9999px",
} as const;

export const shadows = {
  card: "0px 10px 30px rgba(27, 48, 34, 0.04)",
  elevated: "0px 10px 40px rgba(27, 48, 34, 0.08)",
  dialog: "0px 20px 60px rgba(27, 48, 34, 0.12)",
  glass: "0px 4px 20px rgba(27, 48, 34, 0.06)",
} as const;
