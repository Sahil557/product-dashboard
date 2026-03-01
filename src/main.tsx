import "./globals.css";
import App from "./App";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { SystemAppearanceProvider } from "./providers/SystemAppearanceProvider";
import { ThemePreferenceProvider } from "./providers/ThemePreferenceProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <SystemAppearanceProvider>
        <ThemePreferenceProvider>
          <App />
        </ThemePreferenceProvider>
      </SystemAppearanceProvider>
    </Provider>
  </StrictMode>,
);
