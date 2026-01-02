import React from 'react'
import axios from 'axios'
import Formulir from '@/components/booking/formulir'
import FormulirEnhance from '@/components/booking/formulir-enhanced'
import FormulirTour from '@/components/booking/formulir-tour'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useRouter } from 'next/router'

// getserversideprops arrow function
export const getServerSideProps = async context => {
  const props = {
    id: context.query.id,
    data: null,
    lang: context.query && context.query.lang ? context.query.lang : 'en',
    currency: context.query && context.query.currency ? context.query.currency : 'IDR',
    message: '',
  }

  await axios
    .get(`${process.env.base_url}/booking/id/${props.id}`, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    })
    .then(res => {
      if (res.data.status) {
        props.data = res.data
      } else {
        props.message = res.data.message
      }
    })
    .catch(err => {
      console.log('err', err)
      props.message = err.response.data.message
    })

  return { props }
}

const Booking = props => {
  return (
    <>
      <Header />
      {!props.message ? (
        props.data.data.product_info.type === 'villa' ? (
          <Formulir id={props.id} data={props.data} lang={props.lang} currency={props.currency} />
        ) : props.data.data.product_info.type === 'enhance' ? (
          <FormulirEnhance
            id={props.id}
            data={props.data}
            lang={props.lang}
            currency={props.currency}
          />
        ) : (
          <FormulirTour
            id={props.id}
            data={props.data}
            lang={props.lang}
            currency={props.currency}
          />
        )
      ) : (
        <>
          <div className="flex w-full h-screen items-center justify-center flex-col gap-4">
            <h1 className="text-2xl text-black text-center">{props.message}</h1>

            <button
              className="p-4 bg-primary-orange text-white hover:brightness-95 active:brightness-90"
              onClick={() =>
                (window.location.href = `/?lang=${props.lang}&currency=${props.currency}`)
              }
            >
              Return to Homepage
            </button>
          </div>
        </>
      )}
      <Footer />
    </>
  )
}

export default Booking
