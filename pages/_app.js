import '../styles/globals.css'
import 'tailwindcss/tailwind.css'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import 'flatpickr/dist/themes/material_orange.css'
import 'keen-slider/keen-slider.min.css'
import 'aos/dist/aos.css'
import Head from 'next/head'
import Script from 'next/script'
import OfflinePage from '../components/offline'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

function VillaBaliParadise({ Component, pageProps }) {
  const router = useRouter()
  const [isOnline, setIsOnline] = useState(true)

  const handleOnlineStatus = () => {
    setIsOnline(navigator.onLine)
  }

  useEffect(() => {
    handleOnlineStatus()
    return () => {
      window.removeEventListener('online', handleOnlineStatus)
      window.removeEventListener('offline', handleOnlineStatus)
    }
  }, [])

  useEffect(() => {
    if (router && router.query) {
      const { lang, currency } = router.query
      let urlLang = lang
      let urlCurrency = currency
      const storedLang = localStorage.getItem('lang')
      const storedCurr = localStorage.getItem('currency')

      if (!storedCurr || !storedLang) {
        window.localStorage.setItem('lang', 'en')
        window.localStorage.setItem('currency', 'IDR')
      } else if (storedLang === 'undefined' || storedCurr === 'undefined') {
        window.localStorage.setItem('lang', 'en')
        window.localStorage.setItem('currency', 'IDR')
        const currentUrl = window.location.href
        const updatedUrl = new URL(currentUrl)
        updatedUrl.searchParams.set('lang', 'en')
        updatedUrl.searchParams.set('currency', 'IDR')
        window.location.href = updatedUrl.toString()
      }
      if (!urlLang || !urlCurrency) {
        const currentUrl = window.location.href
        const updatedUrl = new URL(currentUrl)
        updatedUrl.searchParams.set('lang', storedLang)
        updatedUrl.searchParams.set('currency', storedCurr)
        window.location.href = updatedUrl.toString()
      }
      if (urlLang !== storedLang || urlCurrency !== storedCurr) {
        const currentUrl = window.location.href
        const updatedUrl = new URL(currentUrl)
        updatedUrl.searchParams.set('lang', storedLang)
        updatedUrl.searchParams.set('currency', storedCurr)
        window.location.href = updatedUrl.toString()
      }
    }
  }, [router])

  return (
    <>
      <Head>
        <title>Villa Bali Paradise</title>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <Script src="https://widgets.sociablekit.com/google-reviews/widget.js" async defer />
      <Script
        type="text/javascript"
        src={
          process.env.midtrans_is_prod == 'false'
            ? 'https://app.sandbox.midtrans.com/snap/snap.js'
            : 'https://app.midtrans.com/snap/snap.js'
        }
        data-client-key={process.env.midtrans_client_key}
        async
      ></Script>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-DEFFRWN5GG"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-DEFFRWN5GG');
        `}
      </Script>
      {isOnline ? <Component {...pageProps} /> : <OfflinePage />}
    </>
  )
}

export default VillaBaliParadise
