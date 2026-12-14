import Pain from "./Pain.jsx";
import FicheBurger from "./FicheBurger.jsx";
import {burgers as burgersParDefaut} from "../data/burgers.js";

export default function Carte({ burgers = burgersParDefaut }) {
  return (
      <section>
        {burgers.map((burger) => (
            <Pain
                key={burger.nom}
                garniture={burger.niveau === 5 ? 'signature' : 'classique'}
            >
              <FicheBurger burger={burger} />
            </Pain>
        ))}
      </section>
  );
}

