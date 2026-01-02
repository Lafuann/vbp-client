import Footer from '@/components/Footer'
import Header from '@/components/Header'
import DetailContactUs from '@/components/static-page/detail-contact-us'
import React, { useEffect, useState } from 'react'

export async function getServerSideProps(context) {
  const props = {
    lang: (context.params && context.params.lang) || 'en',
  }
  return { props }
}

const ContactUs = props => {
  const [lang, setLang] = useState(props.lang ?? '')
  useEffect(() => {
    setLang(window.localStorage.getItem('lang'))
  }, [lang])
  return (
    <>
      <Header />
      <DetailContactUs lang={lang}></DetailContactUs>
      <Footer />
    </>
  )
}

export default ContactUs
