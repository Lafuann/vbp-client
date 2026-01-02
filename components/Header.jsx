import { useEffect, useState } from 'react'
import Navbar from './navbar'
import AOS from 'aos'

export async function getServerSideProps(context) {
  const props = {
    routePath: context,
    params: context.query,
    currency: context.query && context.query.currency ? context.query.currency : 'IDR',
    lang: context.query && context.query.lang ? context.query.lang : 'en',
  }

  return { props }
}

const Header = props => {
  const [isVisible, setIsVisible] = useState(false)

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

  return (
    <>
      <Navbar />
      {isVisible && (
        <div data-aos="fade-down" data-aos-duration="500" className="fixed top-0 w-full z-[999]">
          <Navbar />
        </div>
      )}
    </>
  )
}

export default Header
