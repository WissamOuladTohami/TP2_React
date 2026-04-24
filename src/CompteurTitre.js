import { useState, useEffect } from "react";

function CompteurTitre() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Clics: ${count}`;
  }, [count]);

  return (
    <div>
      <h2>Compteur: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Incrémenter
      </button>
    </div>
  );
}

export default CompteurTitre;