import React, { useCallback, useEffect, useRef, useState } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Image from 'next/image'
import { GuestDropdown, UniversalDropdown } from '@/components/utils/dropdown'
import { BiCalendar, BiChevronDown, BiChevronLeft, BiChevronRight, BiSearch } from 'react-icons/bi'
import { BsArrowLeft, BsArrowRight, BsChevronRight } from 'react-icons/bs'
import { FcGoogle } from 'react-icons/fc'
import { FaChevronRight, FaFacebook } from 'react-icons/fa'
import Slider from 'react-slick'
import Masonry from 'react-masonry-css'
import { faqHome, images, review } from '@/lib/fakeData'
import moment from 'moment'
import { MdClose } from 'react-icons/md'
import AOS from 'aos'
import Link from 'next/link'
import Flatpickr from 'react-flatpickr'
import axios from 'axios'
import { format, addDays } from 'date-fns'
import parse from 'html-react-parser'
import { useRouter } from 'next/router'
import { LuCalendarDays } from 'react-icons/lu'
import { currentLang } from '@/language/language'
import SkeletonLoading from '@/components/SkeletonLoading'
import Popup from '@/components/utils/PopupAdvanced'
import PopupWrapper from '@/components/modal/PopupWrapper'

export async function getServerSideProps(context) {
  const props = {
    lang: context.query && context.query.lang ? context.query.lang : 'en',
    currency: context.query && context.query.currency ? context.query.currency : 'IDR',
    location: [],
    collection: [],
    preblogs: [],
    features: [],
  }

  await axios
    .get(`${process.env.base_url}/locations?lang=${props.lang}`, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    })
    .then(res => (props.location = res.data))
    .catch(err => (props.location = JSON.parse(JSON.stringify(err))))

  await axios
    .get(
      `${process.env.base_url}/blogs?limit=3&lang=${
        props.lang === 'id' ? 'id' : props.lang === 'en' ? 'en' : 'en'
      }`,
    )
    .then(res => {
      if (res.data.status) {
        props.preblogs = res.data.data
      }
    })
    .catch(err => console.log('err', err))

  await axios
    .get(`${process.env.base_url}/collections?type=villa&lang=${props.lang}`, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    })
    .then(res => (props.collection = res.data))
    .catch(err => (props.collection = JSON.parse(JSON.stringify(err))))

  await axios
    .get(`${process.env.base_url}/advance-features?lang=${props.lang}&limit=20`)
    .then(res => {
      const datas = res.data.data
      props.features = datas
    })
    .catch(err => {
      props.data = undefined
    })

  return { props }
}

function HomePage(props) {
  const router = useRouter()
  const medias = [1, 2, 3, 4, 5, 6, 7]
  const [locations, setLocations] = useState(
    props.location?.response?.status === 'success' ? props.location.data : [],
  )
  const [collections, setCollections] = useState(
    props.collection?.response?.status === 'success' ? props.collection.data.data : [],
  )
  const [activeSlide, setActiveSlide] = useState(0)
  const [activeCollect, setActiveCollect] = useState(0)
  const [activeFaq, setActiveFaq] = useState(0)
  const [hovered, setHovered] = useState(2)
  const [tab, setTab] = useState('all')
  const [show, setShow] = useState({ isShow: false, count: 0 })
  const [isPopupVisible, setIsPopupVisible] = useState(false)
  // state show/hidden button prev/next slider collection
  const [state, setState] = useState({
    location: '',
    // ci: '',
    // co: '',
    guest: {
      adults: 0,
      childrens: 0,
      infants: 0,
    },
  })
  const [filter, setFilter] = useState({
    location: {
      slug: props.params?.location ? props.params.location : '',
      name: props.params?.location
        ? props.location.data.find(itm => itm.location_slug === props.params.location).location_name
        : '',
    },
    guest: {
      adults: 0,
      childrens: 0,
      infants: 0,
    },
    collection: {
      id: props.params?.collections ? props.params.collections : '',
      name: props.params?.collections
        ? props.collection.data.find(itm => parseInt(itm.id) === parseInt(props.params.collections))
            .name
        : '',
    },
    requiredRoom: null,
    name: props.name ?? '',
    sortPrice: '',
    sortBedroom: '',
    sortGuest: '',
    features: props.advance ? [parseInt(props.advance)] : [],
  })
  const scrollRef = useRef(null)
  const newsSliderRef = useRef(null)
  // const minCheckoutDate = state.ci && addDays(state.ci, 1)
  const [isImageReady, setIsImageReady] = useState(false)

  function handleImageLoad() {
    setIsImageReady(true)
  }

  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1
  };

  const getSlidesToShowNews = () => {
    if (typeof window === undefined) return 3
    const width = window.innerWidth

    if (width < 700) return 1
    return 3
  }

  const getSlidesToShowCollection = () => {
    if (typeof window === undefined) return 5
    if (typeof window !== undefined) {
      const width = window.innerWidth

      if (width < 1100) return 2
      if (width < 1300) return 3
      return 5
    }
  }

  const [slidesToShowCollection, setSlidesToShowCollection] = useState(5)
  const [slidesToShowNews, setSlidesToShowNews] = useState(3)

  // fungsi untuk hidden button prev/next slider collection
  useEffect(() => {
    if (typeof window !== undefined) {
      setSlidesToShowCollection(getSlidesToShowCollection)
      setSlidesToShowNews(getSlidesToShowNews)
    }
  }, [])
  useEffect(() => {
    const handleResize = () => {
      setSlidesToShowCollection(getSlidesToShowCollection())
    }
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])
  // END fungsi untuk hidden button prev/next slider collection

  // fungsi untuk hidden button prev/next slider news
  useEffect(() => {
    const handleResize = () => {
      setSlidesToShowNews(getSlidesToShowNews())
    }
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])
  // END fungsi untuk hidden button prev/next slider news

  const slickSettings = {
    infinite: false,
    speed: 500,
    slidesToShow: slidesToShowCollection,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: false,
    arrows: false,
    beforeChange: (current, next) => {
      setActiveCollect(next)
    },
  }

  const newsSettings = {
    infinite: false,
    speed: 500,
    slidesToShow: slidesToShowNews,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: false,
    arrows: false,
    beforeChange: (current, next) => setActiveSlide(next),
  }
  // fungsi untuk hidden button prev/next slider collection
  const numItemsCollection = collections.length
  const numSlidesToShowCollection = slickSettings.slidesToShow

  const showPrevButtonCollection = activeCollect > 0
  const showNextButtonCollection = activeCollect + numSlidesToShowCollection < numItemsCollection
  // END fungsi untuk hidden button prev/next slider collection

  // fungsi untuk hidden button prev/next slider news
  const numItemsNews = medias.length
  const numSlidesToShowNews = newsSettings.slidesToShow

  const showPrevButtonNews = activeSlide > 0
  const showNextButtonNews = activeSlide + numSlidesToShowNews < numItemsNews
  // END fungsi untuk hidden button prev/next slider news

  const movePrev = () => {
    scrollRef.current.slickPrev()
  }

  const moveNext = () => {
    scrollRef.current.slickNext()
  }

  const movePrevNews = () => {
    newsSliderRef.current.slickPrev()
  }

  const moveNextNews = () => {
    newsSliderRef.current.slickNext()
  }

  const makeSlug = url => {
    return url.toLowerCase().replace(/ /g, '-')
  }

  const handleChecked = id => {
    if (id !== activeFaq) {
      setActiveFaq(id)
    } else {
      setActiveFaq(0)
    }
  }

  const handleButtonClick = () => {
    setIsPopupVisible(!isPopupVisible)
  }

  const handleChangeFeatures = id => {
    if (filter.features.includes(id)) {
      // Jika checkbox sudah dipilih, hilangkan dari array
      setFilter({ ...filter, features: filter.features.filter(item => item !== id) })
    } else {
      // Jika checkbox belum dipilih, tambahkan ke array
      setFilter({ ...filter, features: [...filter.features, id] })
    }
  }

  const filterBedroom = total => {
    return Math.ceil(total / 2)
  }

  const handleChangeLocation = (e, slug, name) => {
    setFilter({ ...filter, location: { slug: slug, name: name } })
  }

  const handleChangeCollection = (e, id, name) => {
    setFilter({ ...filter, collection: { id: id, name: name } })
  }

  // buatkan arrow function dengan nama handleChangeBedrooms
  const handleChangeBedrooms = (e, val) => {
    setFilter({ ...filter, requiredRoom: val })
  }

  const handleChangeGuest = val => {
    const total = val.adults + val.childrens
    const kamarDibutuhkan = filterBedroom(total)
    if (kamarDibutuhkan === 0) {
      return
    } else {
      setFilter({ ...filter, guest: val, requiredRoom: kamarDibutuhkan })
    }
  }

  const handleSearch = e => {
    e.preventDefault()
    window.localStorage.removeItem("villa_filter")
    let queryParams = `${filter.location.slug ? `&location=${filter.location.slug}` : ''}${
      filter.guest.adults ? `&adults=${filter.guest.adults}` : ''
    }${filter.guest.childrens ? `&childrens=${filter.guest.childrens}` : ''}${
      filter.guest.infants ? `&infants=${filter.guest.infants}` : ''
    }${filter.collection.id ? `&collections=${filter.collection.id}` : ''}${
      filter.requiredRoom && filter.requiredRoom !== 'All Bedrooms'
        ? `&bedrooms=${filter.requiredRoom}`
        : filter.requiredRoom > 0
          ? `&bedrooms=${filter.requiredRoom}`
          : ''
    }${filter.features && filter.features.length ? `&advance=` + filter.features : ''}`
    window.location.href =
      '/villas?' + queryParams + `&lang=${props.lang}&currency=${props.currency}`
  }

  useEffect(() => {
    if (locations.length === 0) {
      axios
        .get(`${process.env.base_url}/locations?lang=${props.lang}`, {
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Content-Type': 'application/json',
          },
        })
        .then(res => setLocations(res.data.data))
        .catch(err => console.error('err', err))
    }

    if (collections.length === 0) {
      axios
        .get(`${process.env.base_url}/collections?type=villa&lang=${props.lang}`, {
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Content-Type': 'application/json',
          },
        })
        .then(res => setCollections(res.data.data))
        .catch(err => console.error('err', err))
    }
  }, [locations, collections])

  useEffect(() => {
    // Ambil nilai 'lang' dari localStorage
    const storedLang = localStorage.getItem('lang')
    const storedCurr = localStorage.getItem('currency')
    if (router) {
      if (!router.query.lang || !router.query.currency) {
        // Tambahkan parameter 'lang' ke URL saat ini
        if (storedLang && storedCurr) {
          const newUrl = `${window.location.pathname}?lang=${storedLang}&currency=${storedCurr}`
          window.location.href = newUrl
        } else {
          const newUrl = `${window.location.pathname}?lang=en&currency=IDR`
          window.location.href = newUrl
        }
      }
    }
  }, [router])
  useEffect(() => {
    AOS.init()
  })

  useEffect(() => {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 800) {
        if (show.count === 0) {
          setShow({ ...show, isShow: true, count: show.count + 1 })
        } else {
          setShow({ ...show })
        }
      }
    })
  }, [show])

  return (
    <div>
      <div
        data-aos="fade"
        data-aos-duration="1000"
        className={`fixed z-[1000] flex h-full w-full items-center justify-center bg-[#00000088] ${
          !show.isShow ? 'hidden' : ''
        }`}
      >
        <button onClick={() => setShow({ ...show, isShow: false })}>
          <MdClose className="absolute right-5 top-5 text-3xl text-white" />
        </button>
        <div className="grid h-64 w-[500px] grid-cols-5 overflow-hidden rounded-[20px] md:h-[400px] md:w-[700px]">
          <div className="col-span-2 flex h-full justify-center bg-[#5F3C90] px-0 pt-12 sm:pt-8 md:px-0 md:pt-12">
            <div className="relative h-max">
              <div className="h-max w-full object-contain md:w-full">
                <img src="/asset/main-logo-large.webp" alt="logo" className="h-full w-full" />
              </div>
              <button
                onClick={() =>
                  window.open(
                    `/contact-us?lang=${props.lang}&currency=${props.currency}`,
                    '_blank',
                    'noopener,noreferrer',
                  )
                }
                className="absolute -bottom-10 left-1/2 h-8 w-[125px] -translate-x-1/2 rounded-md bg-white font-poppins text-lg capitalize text-[#5F3C90] hover:opacity-80 active:scale-95 sm:-bottom-8 md:-bottom-7 md:h-10 md:w-[230px]"
              >
                {props.lang && currentLang.find(itm => itm.key === props.lang).data.contact_us}
              </button>
            </div>
          </div>
          <div className="col-span-3 h-full w-full bg-cover">
            <img
              alt="image"
              src="/images/hero-airport.webp"
              className="col-span-3 h-full w-max bg-cover md:w-[545px]"
            />
          </div>
        </div>
      </div>
      <Header />
      <div className="overflow-x-hidden">
        {/* banner */}
        <div className="relative h-[57rem] w-full lg:h-[850px]">
          <div
            className="absolute -top-28 left-0 flex h-full w-full flex-col justify-start gap-y-6 bg-cover bg-no-repeat pt-[11rem] lg:pt-[24rem]"
            style={{ backgroundImage: "url('/images/home-hero.webp')" }}
          >
            <div
              data-aos="fade-up"
              data-aos-duration="1000"
              className="relative flex h-max w-full flex-col flex-wrap items-center justify-center gap-y-1 px-5 lg:px-0"
            >
              <h1
                className="absolute top-0 flex flex-wrap whitespace-nowrap text-center font-poppins text-4xl font-medium uppercase text-white lg:hidden lg:text-[85px] lg:leading-[100px]"
                style={{ textShadow: '4px 4px 5px rgba(0,0,0,0.7)' }}
              >
                Villa Bali Paradise
              </h1>
              <h1
                className="hidden flex-wrap whitespace-nowrap text-center font-poppins text-4xl font-medium uppercase text-white lg:flex lg:text-[85px] lg:leading-[100px]"
                style={{ textShadow: '4px 4px 5px rgba(0,0,0,0.7)' }}
              >
                Villa Bali Paradise
              </h1>
              <h2
                className="mt-16 flex flex-wrap text-center font-poppins text-xl font-medium text-white lg:mt-0 lg:text-[32px] lg:leading-[40px]"
                style={{ textShadow: '4px 4px 5px rgba(0,0,0,0.7)' }}
              >
                {props.lang &&
                  currentLang.find(itm => itm.key === props.lang).data.homepage_subheading}
              </h2>
            </div>
            <div
              data-aos="fade-up"
              data-aos-duration="1000"
              className="container mx-auto flex w-full justify-center px-12"
            >
              <div className="flex w-full flex-col items-center justify-center gap-5 rounded-xl bg-white px-10 py-6 text-gray-400 lg:flex-row lg:gap-[0.5vw] lg:px-12">
                <div className="w-full">
                  <div className="flex w-full flex-col gap-2 lg:flex-row lg:items-center lg:gap-[0.5vw]">
                    {/* location */}
                    <div className="flex w-full flex-col gap-y-1 lg:w-[27%]">
                      <label
                        htmlFor="location"
                        className="font-poppins text-base font-medium text-primary-orange"
                      >
                        {props.lang &&
                          currentLang.find(itm => itm.key === props.lang).data.location}
                      </label>
                      <UniversalDropdown
                        lang={props.lang}
                        data={locations}
                        name={'location'}
                        value={filter.location.name}
                        onClick={(e, slug, name) => handleChangeLocation(e, slug, name)}
                        buttonStyle={
                          'border border-primary-light-gray-2 outline-none w-full h-10 font-poppins text-sm font-light text-start pl-2'
                        }
                        placeholder={
                          props.lang &&
                          currentLang.find(itm => itm.key === props.lang).data.location
                        }
                        className={'bg-white'}
                      />
                    </div>
                    {/* bedroom */}
                    <div className="flex w-full flex-col gap-y-1 lg:w-[26%]">
                      <label
                        htmlFor="bedroom"
                        className="font-poppins text-base font-medium text-primary-orange"
                      >
                        {props.lang &&
                          currentLang.find(itm => itm.key === props.lang).data.bedrooms}
                      </label>
                      <UniversalDropdown
                        lang={props.lang}
                        data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]}
                        name={'bedroom'}
                        value={filter.requiredRoom}
                        onClick={(e, val) => handleChangeBedrooms(e, val)}
                        buttonStyle={
                          'text-start border border-primary-light-gray-2 outline-none w-full h-10 font-poppins text-sm font-light text-start pl-2'
                        }
                        placeholder={
                          props.lang &&
                          currentLang.find(itm => itm.key === props.lang).data.bedrooms
                        }
                        className={'bg-white'}
                      />
                    </div>
                    {/* guest */}
                    <div className="flex w-full flex-col gap-y-1 lg:w-[19%]">
                      <label
                        htmlFor="guest"
                        className="font-poppins text-base font-medium text-primary-orange"
                      >
                        {props.lang && currentLang.find(itm => itm.key === props.lang).data.guests}
                      </label>

                      <GuestDropdown
                        adult={filter.guest.adults}
                        child={filter.guest.childrens}
                        infant={filter.guest.infants}
                        onChange={val => handleChangeGuest(val)}
                        buttonStyle={
                          'text-start border border-primary-light-gray-2 outline-none h-10 w-full font-poppins text-sm font-light pl-2'
                        }
                        placeholderStyle={'text-primary-light-gray-3'}
                        placeholder={
                          props.lang && currentLang.find(itm => itm.key === props.lang).data.guests
                        }
                        className={'bg-white'}
                      />
                    </div>
                    {/* collection */}
                    <div className="flex w-full flex-col gap-y-1 lg:w-[28%]">
                      <label
                        htmlFor="collection"
                        className="font-poppins text-base font-medium text-primary-orange"
                      >
                        {props.lang &&
                          currentLang.find(itm => itm.key === props.lang).data.collections}
                      </label>
                      <UniversalDropdown
                        lang={props.lang}
                        data={collections}
                        name={'collection'}
                        value={filter.collection.name}
                        onClick={(e, id, name) => handleChangeCollection(e, id, name)}
                        buttonStyle={
                          'text-start border border-primary-light-gray-2 outline-none w-full h-10 font-poppins text-sm font-light pl-2'
                        }
                        placeholder={
                          props.lang &&
                          currentLang.find(itm => itm.key === props.lang).data.collections
                        }
                        className={'bg-white'}
                      />
                    </div>
                  </div>
                </div>
                {/* button */}
                <div className="w-full font-poppins lg:w-[30%]">
                  <div className="flex w-full flex-col items-center gap-2 lg:mt-[26px] lg:flex-row lg:items-center lg:gap-[0.5vw]">
                    <div className="relative w-full">
                      <PopupWrapper setOpen={setIsPopupVisible} name={'advanced'}>
                        <button
                          className="flex h-[36px] w-full items-center justify-center gap-1 rounded-md bg-[#D37643] font-poppins text-sm text-white hover:bg-gray-400 lg:w-[145px]"
                          onClick={handleButtonClick}
                        >
                          <Image
                            loading="lazy"
                            width={17}
                            height={17}
                            src="/icons/advance.webp"
                            alt="icons-advance"
                          />
                          {props.lang &&
                            currentLang.find(itm => itm.key === props.lang).data.advanced}
                        </button>
                        {isPopupVisible && (
                          <Popup
                            data={props.features}
                            checkboxes={filter.features}
                            onCheckboxChange={handleChangeFeatures}
                            onClose={() => setIsPopupVisible(false)}
                          />
                        )}
                      </PopupWrapper>
                    </div>
                    <button
                      onClick={handleSearch}
                      className="my-auto flex h-[36px] w-full items-center justify-center whitespace-nowrap rounded-md bg-[#D37643] font-poppins text-sm font-medium text-white hover:bg-gray-400"
                    >
                      {props.lang &&
                        currentLang.find(itm => itm.key === props.lang).data.search_villa}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* end banner */}
        <div className="px-8 md:px-[105px]">
          {/* services */}
          <div className="mt-28 flex flex-col items-center justify-center">
            <div className="flex flex-col gap-6 text-center font-poppins lg:flex-row">
              <div
                data-aos="fade-right"
                data-aos-duration="1000"
                className="padding1rem flex h-[285px] w-[386px] flex-col items-center justify-center gap-y-3 rounded-xl bg-white"
              >
                {!isImageReady && <SkeletonLoading />}
                <Image
                  onLoadingComplete={handleImageLoad}
                  loading="lazy"
                  width={110}
                  height={110}
                  src="/icons/bestprice.webp"
                  alt="icon1"
                />
                <h2 className="text-2xl font-bold text-primary-orange">
                  {props.lang && currentLang.find(itm => itm.key === props.lang).data.service_1}
                </h2>
                <p className="text-sm text-gray-500">
                  {props.lang &&
                    currentLang.find(itm => itm.key === props.lang).data.desc_service_1}
                </p>
              </div>
              <div
                data-aos="fade-down"
                data-aos-duration="1000"
                className="padding1rem flex h-[285px] w-[386px] flex-col items-center justify-center gap-y-3 rounded-xl bg-white"
              >
                {!isImageReady && <SkeletonLoading />}
                <Image
                  onLoadingComplete={handleImageLoad}
                  loading="lazy"
                  width={110}
                  height={110}
                  src="/icons/extensiveselectionofvillas.webp"
                  alt="icon2"
                />
                <h2 className="text-2xl font-bold text-primary-orange">
                  {props.lang && currentLang.find(itm => itm.key === props.lang).data.service_2}
                </h2>
                <p className="text-sm text-gray-500">
                  {props.lang &&
                    currentLang.find(itm => itm.key === props.lang).data.desc_service_2}
                </p>
              </div>
              <div
                data-aos="fade-left"
                data-aos-duration="1000"
                className="padding1rem flex h-[285px] w-[386px] flex-col items-center justify-center gap-y-3 rounded-xl bg-white"
              >
                {!isImageReady && <SkeletonLoading />}
                <Image
                  onLoadingComplete={handleImageLoad}
                  loading="lazy"
                  width={110}
                  height={110}
                  src="/icons/conciergeservice.webp"
                  alt="icon3"
                />
                <h2 className="text-2xl font-bold text-primary-orange">
                  {props.lang && currentLang.find(itm => itm.key === props.lang).data.service_3}
                </h2>
                <p className="text-sm text-gray-500">
                  {props.lang &&
                    currentLang.find(itm => itm.key === props.lang).data.desc_service_3}
                </p>
              </div>
            </div>
          </div>
          {/* end services */}
        </div>
        {/* about us */}
        <div className="px-8 md:px-[90px]">
          <div className="md mt-32 flex flex-col items-center justify-center bg-white pb-10 pt-11">
            <h1
              className="pb-6 font-poppins text-2xl font-bold capitalize text-primary-orange md:text-[43px]"
              style={{ fontStyle: 'normal' }}
            >
              {props.lang && currentLang.find(itm => itm.key === props.lang).data.about_us}
            </h1>
            <div
              data-aos="fade-up"
              data-aos-duration="1000"
              className="container px-11 text-center font-poppins text-sm font-normal leading-[35px] text-[#422925] md:text-justify md:text-[23px] md:tracking-wider"
            >
              <p>{props.lang && currentLang.find(itm => itm.key === props.lang).data.about_1}</p>
              <br className="pb-10" />
              <p>{props.lang && currentLang.find(itm => itm.key === props.lang).data.about_2}</p>
              <br className="pb-10" />
              <p>{props.lang && currentLang.find(itm => itm.key === props.lang).data.about_3}</p>
            </div>
            <Link href={`/about-us?lang=${props.lang}&currency=${props.currency}`}>
              <a
                data-aos="fade-up"
                data-aos-duration="1000"
                className="mt-10 flex h-14 w-max items-center justify-center rounded-md bg-[#D37643] px-4 text-center font-poppins text-2xl text-white hover:brightness-105"
              >
                {props.lang && currentLang.find(itm => itm.key === props.lang).data.read_more}
              </a>
            </Link>
          </div>
        </div>
        {/* end about us */}
        <div className="px-8 md:px-[105px]">
          {/* collection */}
          <div className="mt-32 flex flex-col items-center justify-center">
            <h1 className="mb-2 text-center font-poppins text-2xl font-bold text-primary-orange md:text-5xl">
              {props.lang &&
                currentLang.find(itm => itm.key === props.lang).data.collection_heading}
            </h1>
            <h2 className="mb-12 text-center font-poppins text-sm text-[#422925] md:text-2xl">
              {props.lang &&
                currentLang.find(itm => itm.key === props.lang).data.collection_subheading}
            </h2>
            {collections.length ? (
              <div className="container relative flex w-full justify-center px-0 lg:px-12">
                <button
                  data-aos="fade-right"
                  data-aos-duration="1000"
                  onClick={movePrev}
                  disabled={showPrevButtonCollection ? false : true}
                  className={`absolute -left-8 top-1/2 flex h-16 w-8 -translate-y-1/2 items-center bg-orange-600 hover:brightness-105 lg:left-3 ${showPrevButtonCollection ? 'visible' : 'invisible'}`}
                >
                  <BiChevronLeft className="text-4xl text-white" />
                </button>
                <button
                  data-aos="fade-left"
                  data-aos-duration="1000"
                  onClick={moveNext}
                  disabled={showNextButtonCollection ? false : true}
                  className={`absolute -right-8 top-1/2 flex h-16 w-8 -translate-y-1/2 items-center bg-orange-600 hover:brightness-105 lg:right-3 ${showNextButtonCollection ? 'visible' : 'invisible'} `}
                >
                  <BiChevronRight className="text-4xl text-white" />
                </button>
                <Slider ref={scrollRef} {...slickSettings} className="!flex h-full w-full flex-row">
                  {collections.slice(0, 9).map((item, index) => (
                    <Link
                      href={`/villas?collections=${item.id}&lang=${props.lang}&currency=${props.currency}`}
                      key={index}
                    >
                      <a className="mx-1 flex justify-center md:mx-0">
                        <div
                          data-aos="fade-up"
                          data-aos-duration="1000"
                          className={`relative flex h-[410px] w-48 cursor-pointer flex-wrap items-center justify-center overflow-hidden rounded-2xl bg-transparent lg:h-[562px]`}
                        >
                          {!isImageReady && <SkeletonLoading />}
                          <Image
                            onLoadingComplete={handleImageLoad}
                            alt="collection"
                            loading="lazy"
                            layout="fill"
                            src={item.image ?? ''}
                            className="h-full w-full object-cover"
                          />
                          <div
                            className={`absolute left-1/2 top-12 flex h-max min-w-[80%] max-w-full -translate-x-1/2 flex-wrap justify-center rounded-lg bg-[#D376439E] px-2 py-1 md:px-1 md:py-1`}
                          >
                            <h2
                              className={`text-center font-poppins text-white ${
                                props.lang !== 'en' ||
                                props.lang !== 'zh' ||
                                props.lang !== 'ko' ||
                                props.lang !== 'ja'
                                  ? 'text-[4vw] md:text-[22px]'
                                  : 'text-[5vw] md:text-[27px]'
                              } `}
                            >
                              {item.name}
                            </h2>
                          </div>
                        </div>
                      </a>
                    </Link>
                  ))}
                </Slider>
              </div>
            ) : (
              <p className="w-full text-center text-base text-primary-light-gray">No data found.</p>
            )}
          </div>
          {/* end collection */}
          {/* location */}
          <div className="mt-32 flex h-max flex-col items-center justify-start">
            <h1 className="mb-2 text-center font-poppins text-2xl font-bold text-primary-orange md:text-5xl">
              {props.lang && currentLang.find(itm => itm.key === props.lang).data.location_heading}
            </h1>
            <h2 className="mb-12 text-center font-poppins text-sm text-[#422925] md:text-2xl">
              {props.lang &&
                currentLang.find(itm => itm.key === props.lang).data.location_subheading}
            </h2>
            <div className="container hidden h-max w-full flex-col gap-3 md:flex">
              <div
                data-aos="fade-up"
                data-aos-duration="1000"
                className="grid h-max w-full grid-cols-2 flex-wrap gap-3 md:grid-cols-4"
              >
                {locations?.slice(0, 1).map((item, index) => (
                  <Link
                    href={`/villas?location=${item.location_slug}&lang=${props.lang}&currency=${props.currency}`}
                    key={index}
                  >
                    <a className="relative col-span-2 h-full overflow-hidden md:col-span-2">
                      <div>
                        <img
                          src="/images/seminyak.webp"
                          alt="banner"
                          className="h-full w-full object-cover"
                        />
                        <p className="absolute bottom-4 left-9 font-poppins text-2xl text-white">
                          {item.location_name}
                        </p>
                      </div>
                    </a>
                  </Link>
                ))}
                {locations?.slice(1, 3).map((item, index) => (
                  <Link
                    href={`/villas?location=${item.location_slug}&lang=${props.lang}&currency=${props.currency}`}
                    key={index}
                  >
                    <a className="relative col-span-2 h-36 md:h-full lg:col-span-1">
                      <div className="h-full">
                        <img
                          src={`/images/${index === 0 ? 'umalas' : 'canggu'}.webp`}
                          alt="banner"
                          className="h-full w-full object-cover md:h-full"
                        />
                        <p className="absolute bottom-4 left-9 font-poppins text-2xl text-white">
                          {item.location_name}
                        </p>
                      </div>
                    </a>
                  </Link>
                ))}
              </div>

              <div
                data-aos="fade-up"
                data-aos-duration="1000"
                className="grid h-max w-full grid-cols-2 gap-3 md:grid-cols-4"
              >
                {locations?.slice(3, 5).map((item, index) => (
                  <Link
                    href={`/villas?location=${item.location_slug}&lang=${props.lang}&currency=${props.currency}`}
                    key={index}
                  >
                    <a className="relative col-span-2 h-36 md:h-full lg:col-span-1" key={index}>
                      <div className="h-full">
                        <img
                          src={`/images/${index === 0 ? 'ubud' : 'tanah-lot'}.webp`}
                          alt="banner"
                          className="h-full w-full object-cover md:h-full"
                        />
                        <p className="absolute bottom-4 left-9 font-poppins text-2xl text-white">
                          {item.location_name}
                        </p>
                      </div>
                    </a>
                  </Link>
                ))}
                {locations?.slice(5, 6).map((item, index) => (
                  <Link
                    href={`/villas?location=${item.location_slug}&lang=${props.lang}&currency=${props.currency}`}
                    key={index}
                  >
                    <a className="relative col-span-2 h-full overflow-hidden md:col-span-2">
                      <img
                        src="/images/uluwatu.webp"
                        alt="banner"
                        className="h-full w-full object-cover"
                      />
                      <p className="absolute bottom-4 left-9 font-poppins text-2xl text-white">
                        {item.location_name}
                      </p>
                    </a>
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex h-max w-full flex-col gap-3 md:hidden">
              <div
                data-aos="fade-up"
                data-aos-duration="1000"
                className="flex h-full w-full flex-col gap-3"
              >
                {locations.slice(0, 6).map((item, index) => (
                  <Link
                    href={`/villas?location=${item.location_slug}&lang=${props.lang}&currency=${props.currency}`}
                    key={index}
                  >
                    <a className="relative h-full w-full overflow-hidden">
                      <div>
                        <img
                          src={`/images/${item.location_slug}.webp`}
                          alt="banner"
                          className="h-[14rem] w-full object-cover"
                        />
                        <p className="absolute bottom-4 left-9 font-poppins text-2xl text-white">
                          {item.location_name}
                        </p>
                      </div>
                    </a>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {/* end location */}
        </div>
        {/* COMING SOON FEATURE - fitur untuk menampilkan media yang meliput Villa Bali Paradise */}
        {/* media */}
        <div className="bg-white">
          <div className="container relative mx-auto mt-28 flex h-full flex-col items-center justify-start gap-5 px-8 pb-12 pt-12 md:flex-row md:gap-0 md:px-[105px]">
            <div className="sr-only absolute -top-32" id="media" />
            <div data-aos="fade-right" data-aos-duration="1000" className="w-full md:w-2/5">
              <h4 className="font-poppins text-2xl font-bold text-primary-orange">
                {props.lang && currentLang.find(itm => itm.key === props.lang).data.media}
              </h4>
              <p className="font-poppins text-2xl text-[#212121] md:text-[32px]">
                {props.lang && currentLang.find(itm => itm.key === props.lang).data.media_heading_1}
              </p>
              <p className="font-poppins text-2xl text-[#212121] md:text-[32px]">
                {props.lang && currentLang.find(itm => itm.key === props.lang).data.media_heading_2}
              </p>
              <p className="font-poppins text-2xl text-[#212121] md:text-[32px]">
                {props.lang && currentLang.find(itm => itm.key === props.lang).data.media_heading_3}
              </p>
            </div>
            <div
              data-aos="fade-left"
              data-aos-duration="1000"
              className="relative mt-0.5 flex w-full items-center justify-center px-12 md:w-3/5"
            >
              <button
                disabled={showPrevButtonNews ? false : true}
                onClick={movePrevNews}
                className={`absolute -left-1 top-1/2 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#D37643] hover:brightness-105 md:h-12 md:w-12 ${
                  showPrevButtonNews ? 'flex' : 'flex opacity-50 md:hidden'
                }`}
              >
                <BsArrowLeft className="text-xl text-white md:text-3xl" />
              </button>
              <button
                disabled={showNextButtonNews ? false : true}
                onClick={moveNextNews}
                className={`absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#D37643] hover:brightness-105 md:h-12 md:w-12 ${showNextButtonNews ? 'flex' : 'flex opacity-50 md:hidden'}`}
              >
                <BsArrowRight className="text-xl text-white md:text-3xl" />
              </button>
              <Slider
                ref={newsSliderRef}
                {...newsSettings}
                className="news-slider !-ml-2 !flex h-full w-full flex-row gap-4 md:!-ml-0"
              >
                {medias.map((item, index) => (
                  <div key={index}>
                    <div className="block md:hidden">
                      {!isImageReady && <SkeletonLoading />}
                      <Image
                        onLoadingComplete={handleImageLoad}
                        alt="media"
                        loading="lazy"
                        src="/images/log.webp"
                        width={300}
                        height={150}
                        key={index}
                      />
                    </div>
                    <div className="hidden md:block">
                      {!isImageReady && <SkeletonLoading />}
                      <Image
                        onLoadingComplete={handleImageLoad}
                        alt="media"
                        loading="lazy"
                        src="/images/log.webp"
                        width={200}
                        height={100}
                        key={index}
                      />
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
        {/* end media */}
        <div className="px-8 md:px-[105px]">
          {/* google & facebook review */}
          <div className="mt-24 flex h-max w-full flex-col justify-center">
            <h1 className="mb-[72px] flex-wrap text-center font-poppins text-2xl font-bold text-primary-orange md:text-5xl">
              {props.lang && currentLang.find(itm => itm.key === props.lang).data.review_heading}
            </h1>
            <div className="container mx-auto flex flex-col">
              <div className="flex h-max w-full flex-row gap-4 border-b border-gray-500">
                <button
                  className={`flex gap-1 bg-transparent px-2 py-1 font-poppins text-base ${
                    tab === 'all' ? 'border-b border-black text-black' : 'text-[#7C7C7C]'
                  }`}
                  onClick={() => setTab('all')}
                >
                  All <sup className="flex items-start text-xs">({review.length})</sup>
                </button>
                {/* <button
                className={`flex gap-1  bg-transparent px-2 py-1 text-base font-poppins ${
                  tab === 'google' ? 'border-b border-black text-black' : 'text-[#7C7C7C]'
                }`}
                onClick={() => setTab('google')}
              >
                <FcGoogle className="text-xl mt-px" />
                Google{' '}
                <sup className="flex items-start text-xs">
                  ({review.filter(itm => itm.status === 'google').length})
                </sup>
              </button> */}
                {/* <button
                className={`flex gap-1 bg-transparent px-2 py-1 text-base font-poppins ${
                  tab === 'facebook' ? 'border-b border-black text-black' : 'text-[#7C7C7C]'
                }`}
                onClick={() => setTab('facebook')}
              >
                <FaFacebook className="text-[#1877F2] text-xl" /> Facebook{' '}
                <sup className="flex items-start text-xs">
                  ({review.filter(itm => itm.status === 'facebook').length})
                </sup>
              </button> */}
              </div>
              <div data-aos="fade-up" data-aos-duration="1000" className="mt-11 h-max w-full">
                {/* <div className="sk-ww-google-reviews" data-embed-id="245192"></div> */}
                {/* <Masonry
                  breakpointCols={breakpointColumnsObj}
                  className="my-masonry-grid"
                  columnClassName="my-masonry-grid_column"
                > */}
                  <iframe
                    src="https://widgets.sociablekit.com/google-reviews/iframe/245185"
                    frameborder="0"
                    className='custom-scrollbar'
                    width="100%"
                    height="1000"
                  ></iframe>
                  {/* <div className="sk-ww-google-reviews" data-embed-id="245185"></div> */}

                  {/* {review
                    .filter(itm => {
                      // if (tab === 'all') {
                      //   return true
                      // } else {
                      return itm.status === 'google'
                      // }
                    })
                    .map((item, index) => (
                      <div
                        key={item.id}
                        className={`flex flex-col justify-center gap-2 items-center rounded-xl p-6 bg-white shadow-[0px_10px_4px_0px_rgba(0,0,0,0.25)] mb-[30px] ${
                          index === 0 || index === 2 || index === 5 || index === 7
                            ? 'h-[335px]'
                            : 'h-[234px]'
                        }`}
                      >
                        <div className="flex flex-row gap-6 w-full h-max items-center bg-red-200">
                          <div className="flex rounded-full w-[69px] h-[69px] bg-gray-600">
                            <img
                              src={item.profilePhoto}
                              className="rounded-full w-full h-full"
                              alt="avatar"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <p className="text-[#422925] text-sm font-poppins font-medium">
                              {item.username}
                            </p>
                            <p className="text-[#422925] text-[10px] font-poppins">
                              {moment(item.date).format('MMM DD, YYYY')}
                            </p>
                          </div>
                        </div>
                        <div className="pb-[5%] bg-blue-200 w-full h-full overflow-auto custom-scrollbar flex flex-wrap text-[#422925] text-sm font-poppins">
                          {parse(item.comment)}
                        </div>
                        <div className="flex flex-row w-full justify-start gap-2">
                          {item.status === 'google' ? (
                            <FcGoogle className="text-xl mt-px" />
                          ) : (
                            <FaFacebook className="text-[#1877F2] text-xl" />
                          )}
                          <div className="text-[#422925] text-sm font-poppins">
                            posted on <span className="text-[#1EAEB7]">{item.status}</span>
                          </div>
                        </div>
                      </div>
                    ))} */}
                {/* </Masonry> */}
              </div>
            </div>
          </div>
          {/* end google & facebook review */}
        </div>
        {/* blog */}
        <div className="mt-28 flex flex-col items-center justify-center bg-white px-8 pb-20 pt-10 md:px-[95px]">
          <h1 className="mb-2 text-center font-poppins text-2xl font-bold text-primary-orange md:text-5xl">
            {props.lang &&
              currentLang.find(itm => itm.key === props.lang).data.blog_heading_homepage}
          </h1>
          <h2
            data-aos="fade-up"
            data-aos-duration="1000"
            className="mb-12 text-center font-poppins text-sm text-[#422925] md:text-2xl"
          >
            {props.lang && currentLang.find(itm => itm.key === props.lang).data.blog_subHeading}
          </h2>
          <div className="container mx-auto flex h-max w-full flex-col items-center gap-2 md:flex-row">
            {props.preblogs.map((item, index) => (
              <div
                data-aos={'fade-right'}
                data-aos-duration="1000"
                onMouseOver={() => setHovered(index)}
                className="flex h-max w-full flex-col overflow-hidden rounded-xl md:h-[220px] md:w-max md:flex-row"
                key={index}
              >
                <img
                  src={item.cover ?? '/images/not-found.webp'}
                  alt="image"
                  className="h-max w-full object-cover md:h-full md:w-[300px]"
                />
                <div
                  className={`flex flex-col justify-between bg-[#FFF5EF] transition-all duration-500 md:py-4 ${
                    hovered === index ? 'max-h-72 px-5 py-4 md:w-[273px]' : 'max-h-0 md:max-w-0'
                  }`}
                >
                  <p className="line-clamp-2 font-poppins text-[20px] font-medium text-[#4E4E4E]">
                    {item.title}
                  </p>
                  <p className="line-clamp-4 font-poppins text-base font-light text-[#4E4E4E]">
                    {item.summary}
                  </p>
                  <Link href={`/blogs/${item.slug}?lang=${props.lang}&currency=${props.currency}`}>
                    <a className="flex font-poppins text-sm font-light text-[#D37643] hover:underline">
                      {props.lang && currentLang.find(itm => itm.key === props.lang).data.read_more}
                      ...
                    </a>
                  </Link>
                </div>
              </div>
            ))}
            {props.preblogs.length >= 3 ? (
              <Link href={`/blogs?lang=${props.lang}&currency=${props.currency}`}>
                <a
                  data-aos={'fade'}
                  data-aos-duration="1000"
                  className="group flex w-max items-center justify-center rounded-full border border-primary-orange p-2 hover:bg-primary-orange"
                >
                  <p className="text-center text-primary-orange group-hover:text-white">
                    {props.lang && currentLang.find(itm => itm.key === props.lang).data.visit_blog}
                  </p>
                </a>
              </Link>
            ) : (
              ''
            )}
          </div>
        </div>
        {/* end blog */}
        {/* faq */}
        <div className="mb-20 mt-20 flex flex-col items-center justify-center px-0 md:px-[105px]">
          <h1 className="mb-14 text-center font-poppins text-2xl font-bold text-primary-orange md:text-5xl">
            {props.lang && currentLang.find(itm => itm.key === props.lang).data.faq_heading}
          </h1>
          <div
            data-aos="fade"
            data-aos-duration="1000"
            className="container mx-auto flex w-[95vw] flex-col gap-6 rounded-xl bg-white px-10 py-9 md:w-full md:px-20"
          >
            {faqHome
              ?.find(itm => itm.key === props.lang)
              .data.map((item, index) => (
                <div
                  data-aos={index === 0 ? 'fade-down' : index === 1 ? 'fade' : 'fade-up'}
                  data-aos-duration="1000"
                  className="flex h-max w-full flex-col overflow-hidden bg-[#D37643]"
                  key={index}
                >
                  <div className="relative">
                    <input
                      type="checkbox"
                      className="peer absolute inset-x-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                      checked={activeFaq === item.id}
                      onChange={() => handleChecked(item.id)}
                    />
                    <div className="flex h-max w-full items-center px-4 py-[18px] md:px-11">
                      <p className="pr-5 font-poppins text-base text-white md:pr-0 md:text-[20px]">
                        {item.question}
                      </p>
                    </div>
                    <div
                      className={`absolute right-2 top-1/2 -translate-y-1/2 transition-transform duration-300 ${
                        item.id === activeFaq ? 'rotate-180' : 'rotate-0'
                      }`}
                    >
                      <BiChevronDown size={'28px'} className="text-white" />
                    </div>
                  </div>

                  <div
                    className={`overflow-hidden px-11 transition-all duration-300 ${
                      item.id === activeFaq ? 'max-h-96' : 'max-h-0'
                    } `}
                    style={{ background: 'ghostwhite' }}
                  >
                    <div
                      className="py-5 font-poppins text-base text-black"
                      dangerouslySetInnerHTML={{ __html: item.answer }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
      {/* end faq */}
      <Footer />
    </div>
  )
}

export default HomePage
