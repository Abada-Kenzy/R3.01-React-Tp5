export default function FiltrePiquant({ burgers, seuil }) {
  const retenus = burgers.filter((burger) => burger.niveau >= seuil)
  if (retenus.length === 0)
    return <p>Aucun burger ne correspond</p>

  return (
    <ul>
      {retenus.map((burger) => {
        return <li key={burger.nom}>{burger.nom}</li>
      })}
    </ul>
  );
}
