import Footer from '@/components/Footer'
import Header from '@/components/Header'
import DetailTermOfUse from '@/components/static-page/detail-term-of-use'
import React, { useEffect, useState } from 'react'

export async function getServerSideProps(context) {
  const props = {
    lang: (context.params && context.params.lang) || 'en',
  }
  return { props }
}

function TermsOfUse(props) {
  const [lang, setLang] = useState(props.lang ?? '')
  useEffect(() => {
    setLang(window.localStorage.getItem('lang'))
  }, [lang])

  return (
    <>
      <Header />
      <DetailTermOfUse lang={lang}></DetailTermOfUse>
      <Footer />
    </>
  )
}

export default TermsOfUse
