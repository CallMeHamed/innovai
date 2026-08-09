import TEXT from '../Texts/Text.jsx'

function Olympiad() {
  return (
    <main className="container py-5 text-start" dir="rtl">
      <h1 className="mb-3">{TEXT.header.olympiad}</h1>
      <p>
        هنا نعرض تفاصيل الأولمبياد الوطني، شروط المشاركة، وآخر التحديثات الخاصة بالفعاليات.
      </p>
    </main>
  )
}

export default Olympiad
