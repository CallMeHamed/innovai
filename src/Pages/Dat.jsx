import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const categories = {
  'artificial-intelligence': 'الذكاء الاصطناعي',
  cybersecurity: 'الأمن السيبراني',
  robotics: 'الروبوتات',
  stem: 'STEM',
}

const dataTypes = {
  reports: 'التقارير',
  classes: 'الحصص',
  guides: 'الأدلة',
  winners: 'الفائزون',
}

function Dat() {
  const { category, data } = useParams()
  const categoryTitle = categories[category]
  const dataTitle = dataTypes[data]
  const [files, setFiles] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    if (!categoryTitle || !dataTitle || data !== 'reports') {
      return
    }

    setStatus('loading')
    setFiles([])

    fetch(`/api/${category}/reports`)
      .then((response) => {
        if (!response.ok) throw new Error('Request failed')
        return response.json()
      })
      .then((items) => {
        setFiles(items)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [category, categoryTitle, data, dataTitle])

  if (!categoryTitle || !dataTitle) {
    return (
      <main className="container py-5 text-end" dir="rtl">
        <h1 className="mb-3">الصفحة غير موجودة</h1>
        <p>الفئة أو نوع البيانات المطلوب غير متاح.</p>
      </main>
    )
  }

  return (
    <main className="container py-5 text-end" dir="rtl">
      <h1 className="mb-3">{dataTitle}</h1>
      <p>{`${dataTitle} الخاصة بمجال ${categoryTitle}.`}</p>
      {data === 'reports' && status === 'loading' && <p className="mt-4">جار تحميل الملفات...</p>}
      {data === 'reports' && status === 'error' && <p className="mt-4">تعذر تحميل ملفات التقارير.</p>}
      {data === 'reports' && status === 'ready' && (
        <div className="list-group mt-4">
          {files.length === 0 ? (
            <p>لا توجد ملفات في مجلد التقارير.</p>
          ) : (
            files.map((file) => (
              <a
                key={file.name}
                className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                href={`/api/${category}/reports/download?name=${encodeURIComponent(file.name)}`}
              >
                <span>{file.name}</span>
                <small>{new Date(file.updatedAt).toLocaleDateString()}</small>
              </a>
            ))
          )}
        </div>
      )}
    </main>
  )
}

export default Dat
