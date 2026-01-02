import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useEffect, useState } from 'react'
import DetailFAQ from '@/components/static-page/detail-faq'

export async function getServerSideProps(context) {
  const props = {
    lang: (context.params && context.params.lang) || 'en',
  }
  return { props }
}

const FAQ = props => {
  const [lang, setLang] = useState(props.lang ?? '')
  useEffect(() => {
    setLang(window.localStorage.getItem('lang'))
  }, [lang])

  return (
    <>
      <Header />
      <DetailFAQ lang={lang}></DetailFAQ>
      <Footer />
    </>
  )
}

export default FAQ
