
import '../Style/cards.css'
import ai from '../Images/ai.jpeg'
import cybersecurity from '../Images/cybersecurity.jpg'
import robotics from '../Images/robotics.jpeg'
import stem from '../Images/STEM.jpg'

function Cards() {
  const cards = [
    {
      id: 'مسابقات الذكاء الاصطناعي',
      image: ai,
    },
    {
      id: 'الأمن السيبراني',
      image: cybersecurity,
    },
    {
      id: 'الروبوتات',
      image: robotics,
    },
    {
      id: 'STEM',
      image: stem,
    },
  ]

  return (
    <section className="cards-section">
      <h2 className="cards-title">المجالات المتاحة</h2>
      <div className="content-grid">
        {cards.map((card) => (
          <article key={card.id} className="card-body">
            <img src={card.image} alt={card.id} className="card-image" />
            <div className="card-caption">
              <h3>{card.id}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Cards
