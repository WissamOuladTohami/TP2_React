import { useState } from "react";

function TexteDynamique() {
  const messages = [
    "Premier clic",
    "Deuxième clic",
    "Troisième clic",
    "Quatrième clic"
  ];

  const [index, setIndex] = useState(0);

  function changerTexte() {
    setIndex((prev) => (prev + 1) % messages.length);
  }

  return (
    <div>
      <h2>{messages[index]}</h2>
      <button onClick={changerTexte}>Cliquer</button>
    </div>
  );
}

export default TexteDynamique;