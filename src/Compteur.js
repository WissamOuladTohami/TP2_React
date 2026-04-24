import React, { useState } from "react";

function Compteur() {
  const [count, setCount] = useState(0);

  const incrementer = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={incrementer}>Incrémenter</button>
    </div>
  );
}

export default Compteur;