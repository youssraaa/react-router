import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import NavigationBar from "./components/NavigationBar";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";
import Comments from "./pages/Comments";
import NotFound from "./pages/NotFound";

function Layout() {
  return (
    <main>
      <h1>Mon site React Router</h1>
      <NavigationBar />
      <hr />
      <Outlet />
      <hr />
      <footer>© 2025 - Tous droits réservés</footer>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="posts" element={<Posts />} />
        <Route path="posts/:id" element={<PostDetail />}>
          <Route path="comments" element={<Comments />} />
        </Route>
        <Route path="contact" element={<Contact />} />
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
