import {BrowserRouter, Routes, Route} from "react-router-dom";
import {Menu} from "./components/Menu";
import {UsersJsonPlaceholder} from "./pages/UsersJsonPlaceholder";
import {UsersDummyJson} from "./pages/UsersDummyJson";
import {PostsJsonPlaceholder} from "./pages/PostsJsonPlaceholder";
import {PostsDummyJson} from "./pages/PostsDummyJson";
import {CommentsJsonPlaceholder} from "./pages/CommentsJsonPlaceholder";
import {CommentsDummyJson} from "./pages/CommentsDummyJson";

function App() {
  return (
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/users/jsonplaceholder" element={<UsersJsonPlaceholder/>}/>
          <Route path="/users/dummyjson" element={<UsersDummyJson/>}/>
          <Route path="/posts/jsonplaceholder" element={<PostsJsonPlaceholder/>}/>
          <Route path="/posts/dummyjson" element={<PostsDummyJson/>}/>
          <Route path="/comments/jsonplaceholder" element={<CommentsJsonPlaceholder/>}/>
          <Route path="/comments/dummyjson" element={<CommentsDummyJson/>}/>
        </Routes>
      </BrowserRouter>
  );
}
export default App;
