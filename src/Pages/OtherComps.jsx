import TEXT from '../Texts/Text.jsx'

function OtherComps() {
  return (
    <main className="container py-5 text-start" dir="rtl">
      <h1 className="mb-3">{TEXT.header.otherComps}</h1>
      <p>
        هذه الصفحة مخصصة للمسابقات الأخرى، ويمكننا توسيعها لاحقًا بعرض البطاقات أو الأقسام
        الخاصة بكل مسابقة.
      </p>
    </main>
  )
}

export default OtherComps
