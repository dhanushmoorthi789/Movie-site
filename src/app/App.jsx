// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import AppRoutes from "./routes";
// import { useTheme } from "../context/ThemeContext";

// export default function App() {
//   const { theme } = useTheme();

//   return (
//     <div className={theme}>
//       <Navbar />
//       <AppRoutes />
//       <Footer />
//     </div>
//   );
// }

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AppRoutes from "./routes";
import "../styles/App.css";


export default function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}
