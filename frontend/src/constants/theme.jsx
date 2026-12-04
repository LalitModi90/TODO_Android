import { createTheme } from "@rneui/themed";

const theme = createTheme({
  mode: "light",

  lightColors: {
    primary: "#4F46E5",
    secondary: "#64748B",
    background: "#F8FAFC",
    white: "#FFFFFF",
    black: "#0F172A",
    success: "#16A34A",
    error: "#DC2626",
  },

  components: {
    Button: {
      raised: true,
    },
  },
});

export default theme;
