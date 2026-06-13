import {BrowserRouter, Routes, Route} from "react-router-dom";
import {Menu} from "./components/Menu";
import {UsersPage} from "./pages/UsersPage";
import {PostsPage} from "./pages/PostsPage";

function App() {
  return (
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/users" element={<UsersPage />}/>
          <Route path="/posts" element={<PostsPage />}/>
        </Routes>
      </BrowserRouter>
  );
}

export default App;
