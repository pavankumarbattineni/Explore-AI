"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/** Light or dark. The device decides until the reader does; the choice stays in this browser. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch between light and dark"
      title="Switch between light and dark"
      className="flex size-9 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Both are there and CSS picks one: the server doesn't know the theme. */}
      <Moon className="size-[1.125rem] dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-[1.125rem] dark:block" aria-hidden="true" />
    </button>
  );
}
