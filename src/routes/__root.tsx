import { Outlet } from "@tanstack/react-router";
import { ThemeProvider } from "../contexts/theme-context";
import "../global.scss";

export function RootLayout() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen items-center justify-center bg-white dark:bg-gray-900">
        <div className="w-full max-w-[430px] bg-white dark:bg-gray-900">
          <Outlet />
        </div>
      </div>
    </ThemeProvider>
  );
}
