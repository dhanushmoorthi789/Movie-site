// import { useTheme } from "../context/ThemeContext";

// export default function ThemeToggle() {
//   const { theme, toggleTheme } = useTheme();

//   return (
//     <button onClick={toggleTheme} className="theme-btn">
//       {theme === "light" ? "🌙 Dark" : "☀️ Light"}
//     </button>
//   );
// }

import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="theme-btn" onClick={toggleTheme}>
      {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}