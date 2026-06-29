import { Link } from "react-router-dom";

function VinylCard({ vinyl }) {
  return (
    <Link to={`/vinyl/${vinyl.id}`} className="cardLink">
    <article className="vinylCard">
      <img src={vinyl.image} alt={`${vinyl.artist} - ${vinyl.title}`} />

      <p className="genre">{vinyl.genre}</p>
      <h3>{vinyl.artist}</h3>
      <p>{vinyl.title}</p>
      <p className="label">{vinyl.label}</p>

      <div className="cardFooter">
        <span>${vinyl.price}</span>
        <span>{vinyl.condition}</span>
      </div>

      <button className="buyButton">
            Consultar
        </button>
    </article>
    </Link>
  );
}

export default VinylCard;