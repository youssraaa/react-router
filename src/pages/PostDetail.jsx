import { useParams, Link, Outlet } from "react-router-dom";

const posts = [
  { id: 1, title: "Introduction à React", content: "React est une bibliothèque JavaScript pour créer des interfaces utilisateur." },
  { id: 2, title: "React Router", content: "React Router permet la navigation entre différentes pages sans recharger le site." },
];

export default function PostDetail() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) {
    return <p>Article non trouvé</p>;
  }

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <Link to="comments">Voir les commentaires</Link>
      <hr />
      <Outlet />
    </div>
  );
}
