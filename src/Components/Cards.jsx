import '../Style/cards.css';
import { Link } from 'react-router-dom';

function Cards({ cards, basePath = '/files' }) {
  return (
    <div className="cards-container">
      {cards.map((card) => (
        <Link
          key={card.url}
          className="card-link"
          to={`${basePath}/${card.url}`}
        >
          <img src={card.image} alt={card.title} />

          <h3>{card.title}</h3>

          {card.description && (
            <p>{card.description}</p>
          )}
        </Link>
      ))}
    </div>
  );
}

export default Cards;
