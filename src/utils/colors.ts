export const colors = {
  gradient: {
    pink: "#C13584",
    magenta: "#E1306C",
    orange: "#F56040",
    yellow: "#FCAF45",
    panel:
      "linear-gradient(135deg, #C13584 0%, #E1306C 30%, #F56040 65%, #FCAF45 100%)",
  },
  text: {
    primary: "#FFFFFF",
  },
  button: {
    gradient: "linear-gradient(135deg, #E1306C, #F56040)",
  },
  progress: "rgba(255, 255, 255, 0.9)",
} as const;

export const glassCard = {
  background: "rgba(255,255,255,0.18)",
  border: "1px solid rgba(255,255,255,0.25)",
  backdropFilter: "blur(18px)",
  borderRadius: 24,
  boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
};

export const textShadow = "0 4px 12px rgba(0, 0, 0, 0.25)";
