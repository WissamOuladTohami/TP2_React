import "./App.css";
import Compteur from './Compteur';
import MessageBouton from './MessageBouton';
import FormulaireNom from './FormulaireNom';
import CompteurEffet from './CompteurEffet';
import TexteDynamique from "./TexteDynamique";
import FormInscription from "./FormInscription";
import CompteurTitre from "./CompteurTitre";

function App() {
  return (
    <div>
      <div className="container">
      <div className="card"><Compteur /></div>
      <div className="card"><MessageBouton /></div>
      <div className="card"><FormulaireNom /></div>
      <div className="card"><CompteurEffet /></div>
      <div className="card"><TexteDynamique /></div>
      <div className="card"><FormInscription /></div>
      <div className="card"><CompteurTitre /></div>
      </div>
      </div>
   
  );
}

export default App;