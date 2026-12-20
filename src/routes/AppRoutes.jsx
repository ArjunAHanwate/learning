import { Routes, Route } from "react-router-dom";
import { Layout } from "@/components/layout";
import { ROUTES } from "@/constants";
import HomePage from "@/pages/Home";
import TodosPage from "@/pages/Todos";
import AboutPage from "@/pages/About";

import NotFoundPage from "@/pages/NotFound";

/**
 * All routing lives here. Pages stay dumb — they don't know their own URL.
 * Nested inside <Layout /> so header/footer render once, not per page.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.TODOS} element={<TodosPage />} />
        <Route path={ROUTES.ABOUT} element={<AboutPage />} />

        <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
