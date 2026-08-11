import { Navigate, useParams } from 'react-router-dom'
import Cards from '../Components/Cards'
import docs from '../Images/docs.png'
import classes from '../Images/classes.png'
import robotics from '../Images/robotics.jpeg'
import winners from '../Images/winners.png'

const fileSections = {
  'artificial-intelligence': {
    title: 'الذكاء الاصطناعي',
    description: 'ملفات ومسابقات الذكاء الاصطناعي.',

  },
  cybersecurity: {
    title: 'الأمن السيبراني',
    description: 'ملفات وموارد الأمن السيبراني.',
  },
  robotics: {
    title: 'الروبوتات',
    description: 'ملفات وموارد الروبوتات.',
  },
  stem: {
    title: 'STEM',
    description: 'ملفات وموارد STEM.',
  },
}

    const myCards = [
    {
      title: ' تقارير ',
      image: docs,
      url: 'reports',
      description: 'ملفات وتقارير مسابقات الذكاء الاصطناعي'
    },
    {
      title: 'الحصص',
      image: classes,
      url: 'classes',
      description: 'ملفات وتقارير الأمن السيبراني'
    },
    {
      title: 'الادله',
      image: robotics,
      url: 'guides',
      description: 'ملفات وتقارير الروبوتات'
    },
    {
      title: 'الفائزين',
      image: winners,
      url: 'winners',
      description: 'ملفات وتقارير STEM'
    }
  ];

function Files() {
    const { category } = useParams()
    const section = fileSections[category]

    if (!section) {
        return <Navigate to="/" replace />
    }

    return(
        <main className="container py-5 text-end" dir="rtl">
          <h1 className="mb-3">{section.title}</h1>
          <p>{section.description}</p>
          
           <Cards cards={myCards} basePath={`/files/${category}`} />

        </main>

    )
}
export default Files;
