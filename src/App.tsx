import { ThemeProvider } from "./context/ThemeProvider";
import { Logo } from "./components/Header/Logo";
import { NavBar } from "./components/Header/NavBar";
import { SwitchTheme } from "./components/Header/SwitchTheme";
import { CarsPage } from "./pages/CarsPage";
import { UsersPage } from "./pages//UsersPage";

function App() {
  return (
      <ThemeProvider>
        <Logo />
        <NavBar />
        <SwitchTheme />
        <main>
          <CarsPage />
          <UsersPage />
        </main>
      </ThemeProvider>
  );
}

export default App;
