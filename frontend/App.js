import { Provider } from "react-redux";
import { ThemeProvider } from "@rneui/themed";

import store from "./src/app/store";
import theme from "./src/constants/theme";
import HomeScreen from "./src/features/screens/HomeScreen";

export default function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <HomeScreen />
      </ThemeProvider>
    </Provider>
  );
}
