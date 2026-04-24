import { useState } from "react";

function FormInscription() {
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert(`${prenom} - ${email}`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Prénom"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button>Submit</button>
    </form>
  );
}

export default FormInscription;