import { useParams } from "react-router-dom";

export default function Comments() {
    
  const { id } = useParams(); 

  const commentsByPostId = {
    1: [
      { id: 101, text: "Super intro !" },
      { id: 102, text: "Très clair pour débuter." },
      { id: 103, text: "Hâte d’essayer React." },
    ],
    2: [
      { id: 201, text: "Router très utile." },
      { id: 202, text: "J’ai compris les routes imbriquées" },
    ],
  };

  const comments = commentsByPostId[id] ?? [];

  return (
    <div>
      <h4>Commentaires</h4>
      {comments.length === 0 ? (
        <p>Aucun commentaire.</p>
      ) : (
        <ul>
          {comments.map((c) => (
            <li key={c.id}>{c.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
