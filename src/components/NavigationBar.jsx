import { NavLink } from "react-router-dom";

export default function NavigationBar() {
  return (
    <nav>
      <NavLink to="/">Accueil</NavLink> |{" "}
      <NavLink to="/posts">Posts</NavLink> |{" "}
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}
