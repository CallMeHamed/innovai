import Hero from '../Components/Hero'
import Cards from '../Components/Cards'
import ai from '../Images/ai.jpeg'
import cybersecurity from '../Images/cybersecurity.jpg'
import robotics from '../Images/robotics.jpeg'
import stem from '../Images/STEM.jpg'

function Home() {

    const myCards = [
    {
      title: 'مسابقات الذكاء الاصطناعي',
      image: ai,
      url: 'artificial-intelligence',
      description: 'ملفات وتقارير مسابقات الذكاء الاصطناعي'
    },
    {
      title: 'الأمن السيبراني',
      image: cybersecurity,
      url: 'cybersecurity',
      description: 'ملفات وتقارير الأمن السيبراني'
    },
    {
      title: 'الروبوتات',
      image: robotics,
      url: 'robotics',
      description: 'ملفات وتقارير الروبوتات'
    },
    {
      title: 'STEM',
      image: stem,
      url: 'stem',
      description: 'ملفات وتقارير STEM'
    }
  ];

  return (
    <>
      <Hero />
      <section className="cards-section" dir="rtl">
        <h2 className="cards-title">المجالات المتاحة</h2>
        <Cards cards={myCards} />
      </section>
    </>
  )
}
export default Home
