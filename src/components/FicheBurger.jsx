import Ardoise from './Ardoise';
import NiveauPiquant from "./NiveauPiquant.jsx";

export default function FicheBurger({ burger }) {
  console.log(burger)

  return (
      <article>
        <Ardoise {...burger} />
        <NiveauPiquant {...burger} />
      </article>
  );
}

