import Footer from '@/components/Footer'
import Header from '@/components/Header'
import DetailPrivacy from '@/components/static-page/detail-privacy'
import { useEffect, useState } from 'react'

export async function getServerSideProps(context) {
  const props = {
    lang: (context.params && context.params.lang) || 'en',
  }
  return { props }
}

function PrivacyPage(props) {
  const [lang, setLang] = useState(props.lang ?? '')
  useEffect(() => {
    setLang(window.localStorage.getItem('lang'))
  }, [lang])

  return (
    <>
      <Header />
      <DetailPrivacy lang={lang}></DetailPrivacy>
      <Footer />
    </>
  )
}

export default PrivacyPage
