import { Link } from "react-router";

export default function Posts() {
  const posts = [
    { id: 1, title: "Introduction à React", content: "React est une bibliothèque JavaScript pour créer des interfaces utilisateur." },
    { id: 2, title: "React Router", content: "React Router permet la navigation entre différentes pages sans recharger le site." },
  ];

  return (
    <div>
      <h2>Liste des articles</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h3>
              <Link to={`/posts/${post.id}`}>{post.title}</Link>
            </h3>
            <p>{post.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
