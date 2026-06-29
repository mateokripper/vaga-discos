import { useParams, Link } from "react-router-dom";
import { mockVinyls } from "../data/mockVinyls";

function VinylDetail() {
  const { id } = useParams();

  const vinyl = mockVinyls.find(
    (item) => item.id === Number(id)
  );

  if (!vinyl) {
    return <h2>Vinilo no encontrado.</h2>;
  }

  return (
    <main className="detailPage">
      <Link to="/" className="backButton">
        ← Volver al catálogo
      </Link>

      <div className="detailContainer">
        <img
          src={vinyl.image}
          alt={vinyl.title}
          className="detailImage"
        />

        <div className="detailInfo">
          <p className="genre">{vinyl.genre}</p>

          <h1>{vinyl.artist}</h1>
          <h2>{vinyl.title}</h2>

          <p>
            <strong>Sello:</strong> {vinyl.label}
          </p>

          <p>
            <strong>Estado:</strong> {vinyl.condition}
          </p>

          <p className="detailPrice">
            ${vinyl.price}
          </p>

          <button className="buyButton">
            Consultar disponibilidad
          </button>
        </div>
      </div>
    </main>
  );
}

export default VinylDetail;