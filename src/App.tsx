// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { Menu } from "./components/Menu";
// import { UsersPage } from "./pages/UsersPage";
// import { PostsPage } from "./pages/PostsPage";
// import { CommentsPage } from "./pages/CommentsPage";
// import { ProductsPage } from "./pages/ProductsPage";
//
// function App() {
//   return (
//       <BrowserRouter>
//         <Menu />
//         <Routes>
//           <Route path="/users" element={<UsersPage />} />
//           <Route path="/posts" element={<PostsPage />} />
//           <Route path="/comments" element={<CommentsPage />} />
//           <Route path="/products" element={<ProductsPage />} />
//         </Routes>
//       </BrowserRouter>
//   );
// }
//
// export default App;

import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { Menu } from "./components/Menu";
import { UsersPage } from "./pages/UsersPage";
import { PostsPage } from "./pages/PostsPage";
import { CommentsPage } from "./pages/CommentsPage";
import { ProductsPage } from "./pages/ProductsPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Menu />,
        children: [
            { path: "users", element: <UsersPage /> },
            { path: "posts", element: <PostsPage /> },
            { path: "comments", element: <CommentsPage /> },
            { path: "products", element: <ProductsPage /> },
        ],
    },
]);

function App() {
    return <RouterProvider router={router} />;
}

export default App;

