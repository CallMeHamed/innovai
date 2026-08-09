import TEXT from '../Texts/Text.jsx'

function StemWeek() {
  return (
    <main className="container py-5 text-start" dir="rtl">
      <h1 className="mb-3">{TEXT.header.stemWeek}</h1>
      <p>
        هذه الصفحة مخصصة لأسبوع STEM ويمكن تطويرها لاحقًا لعرض الفعاليات والأنشطة اليومية.
      </p>
    </main>
  )
}

export default StemWeek
