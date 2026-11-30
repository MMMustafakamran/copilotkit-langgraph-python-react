// Doc: generative-ui/a2ui/styling, "Create a theme file and import it in your layout" (src/app/layout.tsx).
// CHANGED: imported in this route's layout, not the root layout, so only this route gets the theme.
import "@/a2ui/theme.css";

export default function A2UIStylingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
