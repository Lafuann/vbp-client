import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { BiChevronUp } from 'react-icons/bi'
import { PiWhatsappLogoLight } from 'react-icons/pi'
import AOS from 'aos'
import Link from 'next/link'
import { currentLang } from '@/language/language'
import { FaFacebookF, FaLinkedinIn, FaTiktok, FaYoutube } from 'react-icons/fa'
import { AiFillInstagram } from 'react-icons/ai'
import { useRouter } from 'next/router'

function Footer() {
  const router = useRouter()
  const [isVisible, setIsVisible] = useState(false)
  const [lang, setLang] = useState('')
  const [curr, setCurr] = useState('')
  useEffect(() => {
    if (window) {
      setLang(window.localStorage.getItem('lang'))
      setCurr(window.localStorage.getItem('currency'))
    }
  }, [])

  useEffect(() => {
    AOS.init()
  })

  useEffect(() => {
    // Tambahkan event listener untuk mengontrol visibilitas tombol
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleScroll = () => {
    // Tentukan kapan tombol harus muncul berdasarkan posisi scroll
    if (window.scrollY > 100) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }

  const scrollToMedia = () => {
    const mediaElement = document.getElementById('media')

    if (router.pathname === '/') {
      if (mediaElement) {
        mediaElement.scrollIntoView({ behavior: 'smooth' })
        setShow(false)
      }
    } else {
      router.push('/#media')
    }
  }

  const scrollToTop = () => {
    // Fungsi untuk menggulir halaman kembali ke atas
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // Animasi scroll
    })
  }

  return (
    <>
      {isVisible && (
        <div className="fixed bottom-0 right-0 w-max h-max z-50">
          <div className="relative">
            <button
              data-aos="fade-left"
              data-aos-duration="1000"
              type="button"
              onClick={scrollToTop}
              className="absolute bottom-28 right-0 bg-[#2D2D2D6B] hover:bg-[#2D2D2D] active:opacity-50 cursor-pointer flex justify-center items-center w-12 h-12 rounded-l-lg z-50"
            >
              <BiChevronUp className="text-white text-4xl" />
            </button>
            <a
              href="https://wa.me/6281957117788?text=Hello%20VBP,%20I'm%20in%20need%20of%20help%20or%20advice"
              target="_blank"
              rel="noreferrer noopener"
              data-aos="fade-up"
              data-aos-duration="1000"
              className="absolute bottom-5 md:right-12 right-0 bg-green-whatsapp hover:brightness-90 active:opacity-70 rounded-full flex justify-center items-center w-16 h-16 z-50"
            >
              <PiWhatsappLogoLight className="text-white text-4xl" />
            </a>
          </div>
        </div>
      )}
      {/* bg-[#5F3C90] */}
      <div className="bg-[#5F3C90] pt-[40px] pb-5 font-poppins relative">
        <div className="flex md:flex-row flex-col gap-x-2 items-center md:items-start md:mr-28">
          <div className="relative md:w-[480px] w-full md:h-[172px] h-48 md:ml-5 flex justify-center items-center">
            <div className="absolute md:top-3 -top-8 md:-left-8 left-[calc(50%-3px)] md:-translate-x-0 -translate-x-1/2 flex justify-center items-center md:w-[472px] w-[350px] h-[250px] overflow-hidden">
              <img className="w-full h-full object-cover" src="/asset/Main Logo.JPG" alt="Logo" />
            </div>
          </div>
          <div className="flex md:grid md:grid-cols-12 flex-col md:gap-4 md:px-0 px-14 md:w-3/4 w-full z-10">
            {/* contact information */}
            <div className="flex md:flex-col flex-col-reverse col-span-5">
              <div className="text-white">
                <p className="font-poppins-medium font-bold text-lg text-2x1 py-4">
                  {lang && currentLang.find(itm => itm.key === lang).data.contact_information}
                </p>
                <div className="flex flex-col gap-y-2">
                  <div>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://www.google.com/maps/place/Jl.+Sunset+Road+No.28,+Seminyak,+Kec.+Kuta,+Kabupaten+Badung,+Bali+80361/@-8.6832268,115.164942,17z/data=!3m1!4b1!4m6!3m5!1s0x2dd2473d2e301fd1:0x5b46ecff1366fbf8!8m2!3d-8.6832321!4d115.1675169!16s%2Fg%2F11fx2tpgb9?entry=ttu"
                      className="items-center text-md font-poppins w-max text-base hover:text-gray-500 cursor-pointer"
                    >
                      Jl. Sunset Road No.28, Seminyak, Bali
                    </a>
                  </div>
                  <div>
                    <a
                      href="https://wa.me/6281957117788?text=Hello%20VBP,%20I'm%20in%20need%20of%20help%20or%20advice"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="items-center text-md font-poppins w-max text-base hover:text-gray-500 cursor-pointer"
                    >
                      +62 819-5711-7788
                    </a>
                  </div>
                  <div className="pb-4">
                    <a
                      href="mailto:reservation@villabaliparadise.com"
                      className="items-center text-md font-poppins w-max text-base hover:text-gray-500 cursor-pointer"
                    >
                      reservation@villabaliparadise.com
                    </a>
                  </div>
                </div>
              </div>
              <div className="text-white ">
                <p className="font-poppins font-medium text-lg text-3x1 py-3 md:flex-wrap">
                  {lang && currentLang.find(itm => itm.key === lang).data.follow_us}
                </p>
                <div className="flex gap-2 pb-6 items-center">
                  {/*section for icons*/}
                  <a
                    href="https://www.instagram.com/villabaliparadise/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-[33px] h-[33px] bg-white rounded-full flex justify-center items-center"
                  >
                    <AiFillInstagram size={'24px'} className="text-primary-purple" />
                  </a>
                  <a
                    href="https://www.facebook.com/villabaliparadise"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-[33px] h-[33px] bg-white rounded-full flex justify-center items-center"
                  >
                    <FaFacebookF size={'20px'} className="text-primary-purple" />
                  </a>
                  <a
                    href="https://www.tiktok.com/@villabaliparadise"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-[33px] h-[33px] bg-white rounded-full flex justify-center items-center"
                  >
                    <FaTiktok size={'19px'} className="text-primary-purple" />
                  </a>
                  <a
                    href="https://www.youtube.com/@villabaliparadise"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-[33px] h-[33px] bg-white rounded-full flex justify-center items-center"
                  >
                    <FaYoutube size={'18px'} className="text-primary-purple" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/villa-bali-paradise"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-[33px] h-[33px] bg-white rounded-full flex justify-center items-center"
                  >
                    <FaLinkedinIn size={'18px'} className="text-primary-purple" />
                  </a>
                </div>
              </div>
            </div>
            {/* company and support */}
            <div className="flex flex-col text-white col-span-5">
              <h1 className="font-poppins-medium font-bold text-lg text-2x1 py-4">
                {lang && currentLang.find(itm => itm.key === lang).data.company_and_support}
              </h1>
              <div className="grid grid-cols-2">
                <div className="col-span-1 flex flex-col gap-y-2">
                  <Link href={`/about-us?lang=${lang}&currency=${curr}`}>
                    <a className="font-poppins w-full text-base hover:text-gray-500 cursor-pointer ">
                      {lang && currentLang.find(itm => itm.key === lang).data.about_us}
                    </a>
                  </Link>
                  <Link href={`/contact-us?lang=${lang}&currency=${curr}`}>
                    <a className="font-poppins w-full text-base hover:text-gray-500 cursor-pointer ">
                      {lang && currentLang.find(itm => itm.key === lang).data.contact_us}
                    </a>
                  </Link>
                  <Link href={`/faq?lang=${lang}&currency=${curr}`}>
                    <a className="font-poppins w-full text-base hover:text-gray-500 cursor-pointer">
                      {lang && currentLang.find(itm => itm.key === lang).data.faq}
                    </a>
                  </Link>
                  <button
                    className="text-start font-poppins w-full text-base hover:text-gray-500 cursor-pointer"
                    onClick={scrollToMedia}
                  >
                    {lang && currentLang.find(itm => itm.key === lang).data.press}
                  </button>
                  <Link href={`/blogs?lang=${lang}&currency=${curr}`}>
                    <a className="font-poppins w-full text-base hover:text-gray-500 cursor-pointer">
                      {lang && currentLang.find(itm => itm.key === lang).data.blogs}
                    </a>
                  </Link>
                </div>
                <div className="col-span-1 flex flex-col gap-y-2">
                  {/* <Link href={`/instant-book?lang=${lang}&currency=${curr}`}>
                    <a className="font-poppins w-full text-base hover:text-gray-500 cursor-pointer ">
                      {lang && currentLang.find(itm => itm.key === lang).data.instant_book}
                    </a>
                  </Link> */}
                  <Link href={`/villas?lang=${lang}&currency=${curr}`}>
                    <a className="font-poppins w-full text-base hover:text-gray-500 cursor-pointer">
                      {lang && currentLang.find(itm => itm.key === lang).data.all_villas}
                    </a>
                  </Link>
                  <Link href={`/tours?lang=${lang}&currency=${curr}`}>
                    <a className="font-poppins w-full text-base hover:text-gray-500 cursor-pointer ">
                      {lang && currentLang.find(itm => itm.key === lang).data.tours}
                    </a>
                  </Link>
                  <Link href={`/service?lang=${lang}&currency=${curr}`}>
                    <a className="font-poppins w-full text-base hover:text-gray-500 cursor-pointer ">
                      {lang && currentLang.find(itm => itm.key === lang).data.enhanced_services}
                    </a>
                  </Link>
                </div>
              </div>
            </div>
            {/* legal */}
            <div className="text-white col-span-2">
              <p className="font-poppins-medium font-bold text-lg text-2x1 py-4">
                {lang && currentLang.find(itm => itm.key === lang).data.legal}
              </p>
              <div className="flex flex-col gap-y-2">
                <div>
                  <Link href={`/terms-of-use?lang=${lang}&currency=${curr}`}>
                    <a className="text-md font-poppins w-full text-base hover:text-gray-500 cursor-pointer">
                      {lang && currentLang.find(itm => itm.key === lang).data.t_o_u}
                    </a>
                  </Link>
                </div>
                <div>
                  <Link href={`/privacy?lang=${lang}&currency=${curr}`}>
                    <a className="text-md font-poppins w-full text-base hover:text-gray-500 cursor-pointer">
                      {lang && currentLang.find(itm => itm.key === lang).data.privacy}
                    </a>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-start items-start text-start mt-6 pb-2 md:ml-14 mx-14">
          <h1
            className="text-white font-poppins w-full"
            style={{ fontSize: '1rem', width: '120%', wordWrap: 'break-word' }}
          >
            © 2024 Villa Bali Paradise by PT Paradise Makmur Abadi {''}
          </h1>
        </div>
      </div>
    </>
  )
}

export default Footer
