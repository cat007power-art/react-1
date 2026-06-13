// import {BrowserRouter, Routes, Route} from "react-router-dom";
// import {Menu} from "./components/Menu";
// import {UsersJsonPlaceholder} from "./pages/UsersJsonPlaceholder";
// import {UsersDummyJson} from "./pages/UsersDummyJson";
// import {PostsJsonPlaceholder} from "./pages/PostsJsonPlaceholder";
// import {PostsDummyJson} from "./pages/PostsDummyJson";
// import {CommentsJsonPlaceholder} from "./pages/CommentsJsonPlaceholder";
//
// function App() {
//   return (
//       <BrowserRouter>
//         <Menu/>
//         <Routes>
//           <Route path="/users/jsonplaceholder" element={<UsersJsonPlaceholder/>} />
//           <Route path="/users/dummyjson" element={<UsersDummyJson/>} />
//           <Route path="/posts/jsonplaceholder" element={<PostsJsonPlaceholder/>} />
//           <Route path="/posts/dummyjson" element={<PostsDummyJson/>} />
//           <Route path="/comments/jsonplaceholder" element={<CommentsJsonPlaceholder/>}/>
//         </Routes>
//       </BrowserRouter>
//   );
// }
//
// export default App;


import {RouterProvider, createBrowserRouter} from "react-router-dom";
import {Menu} from "./components/Menu";
import {UsersJsonPlaceholder} from "./pages/UsersJsonPlaceholder";
import {UsersDummyJson} from "./pages/UsersDummyJson";
import {PostsJsonPlaceholder} from "./pages/PostsJsonPlaceholder";
import {PostsDummyJson} from "./pages/PostsDummyJson";
import {CommentsJsonPlaceholder} from "./pages/CommentsJsonPlaceholder";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Menu/>,
    children: [
      {path: "users/jsonplaceholder", element: <UsersJsonPlaceholder/>},
      {path: "users/dummyjson", element: <UsersDummyJson/>},
      {path: "posts/jsonplaceholder", element: <PostsJsonPlaceholder/>},
      {path: "posts/dummyjson", element: <PostsDummyJson/>},
      {path: "comments/jsonplaceholder", element: <CommentsJsonPlaceholder/>},
    ],
  },
]);

function App() {
  return <RouterProvider router={router}/>;
}

export default App;
