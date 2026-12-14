export default function Ardoise({ nom,  stand = 'Camion en vadrouille', poids }) {
  return (
      <p>À la carte : {nom}, servi au {stand} - {poids} g de saveur</p>
  );
}



