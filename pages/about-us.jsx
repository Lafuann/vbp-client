import Footer from '@/components/Footer'
import Header from '@/components/Header'
import DetailAboutUs from '@/components/static-page/detail-about-us'
import React, { useEffect, useState } from 'react'

export async function getServerSideProps(context) {
  const props = {
    lang: (context.params && context.params.lang) || 'en',
  }
  return { props }
}

const AboutUs = props => {
  const [lang, setLang] = useState(props.lang ?? '')
  useEffect(() => {
    setLang(window.localStorage.getItem('lang'))
  }, [lang])

  return (
    <>
      <Header />
      <DetailAboutUs lang={lang}></DetailAboutUs>
      <Footer />
    </>
  )
}

export default AboutUs
