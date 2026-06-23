import {textShadow} from "./colors";

export const headingStyle = {
  fontWeight: 800,
  letterSpacing: 1.5,
  lineHeight: 1.2,
  textShadow,
} as const;

export const bodyStyle = {
  fontWeight: 500,
  lineHeight: 1.35,
  textShadow,
} as const;

export const labelStyle = {
  fontWeight: 700,
  letterSpacing: 4,
  textTransform: "uppercase" as const,
  textShadow,
};
