import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeProvider";
import { NavBar } from "./components/Header/NavBar";
import { CarsPage } from "./pages/CarsPage";
import { UsersPage } from "./pages/UsersPage";
import "./App.css";


function App() {
    return (
        <ThemeProvider>
            <BrowserRouter>
                <NavBar />
                <Routes>
                    <Route path="/" element={<CarsPage/>}/>
                    <Route path="/users" element={<UsersPage/>}/>
                </Routes>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
