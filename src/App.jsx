import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@/context";
import { AppRoutes } from "@/routes";

/**
 * App = providers + router, nothing else.
 * Keep UI out of here; it belongs in a page or a component.
 */
export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AppRoutes />
      </ThemeProvider>
    </BrowserRouter>
  );
}
