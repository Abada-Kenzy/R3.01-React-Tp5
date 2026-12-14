function NiveauPiquant({ nom, niveau = 0  }) {
  return (
      <p>
        {nom} {'🌶️'.repeat(niveau)}
        {niveau === 5 && <span className="diable">Signé par le diable</span>}
      </p>
  );
}

export default NiveauPiquant;
