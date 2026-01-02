import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { TfiLocationPin } from 'react-icons/tfi'
import React, { useEffect, useRef, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import Divider from '@/components/utils/divider'
import RecommendCard from '@/components/card/recommendCard'
import { EmailInput, TextAreaInput, TextInput } from '@/components/utils/form/input'
import { BiChevronLeft, BiChevronRight } from 'react-icons/bi'
import { useKeenSlider } from 'keen-slider/react'
import Link from 'next/link'
import Flatpickr from 'react-flatpickr'
import axios from 'axios'
import parse from 'html-react-parser'
import Swal from 'sweetalert2'
import { format, addDays } from 'date-fns'
import Iframe from 'react-iframe'
import { formatPrice } from '@/lib/currency'
import { VscChevronRight, VscChevronLeft } from 'react-icons/vsc'
import Image from 'next/image'
import { TagComponent } from '@/components/utils/button'
import { currentLang } from '@/language/language'
import TermsOfUse from '@/components/modal/termsOfUse'
import PrimaryModal from '@/components/modal/Modal'
import { currentLangModal } from '@/language/modal/lang-modal'
import SkeletonLoading from '@/components/SkeletonLoading'

export async function getServerSideProps(context) {
  const props = {
    villa: context.query.villa,
    data: null,
    lang: context.query && context.query.lang ? context.query.lang : 'en',
    currency: context.query && context.query.currency ? context.query.currency : 'IDR',
    prerecommend: [],
  }

  await axios
    .get(
      `${process.env.base_url}/villas?slug=${props.villa}&type_villa=all&lang=${props.lang}${
        props.currency != 'IDR' ? `&currency=${props.currency}` : ''
      }`,
    )
    .then(res => {
      const data = res.data.data
      if (res.data.status) {
        props.data = data
      } else {
        props.data = null
      }
    })
    .catch(err => {
      props.data = null
    })

  return { props }
}

const VillaDetail = props => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [sliderRef, instanceRef] = useKeenSlider({
    initial: 0,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel)
    },
    created() {
      setLoaded(true)
    },
    breakpoints: {
      '(min-width: 400px)': {
        slides: { perView: 5, spacing: 15 },
      },
      '(min-width: 1000px)': {
        slides: { perView: 8.5, spacing: 10 },
      },
    },
    slides: { perView: 3, spacing: 10 },
  })
  const [tab, setTab] = useState('desc')
  const [villa, setVilla] = useState(props.data ? props.data : undefined)
  const [recommend, setRecommend] = useState([])
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
    adults: '',
    children: '',
    infants: '',
    total_guest: '',
    check_in: '',
    check_out: '',
  })
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    adults: null,
    children: null,
    infants: null,
    notes: null,
    check_in: null, // contoh : 2023-10-21 00:00:00 (khusus villa),
    check_out: null, // contoh : 2023-10-21 00:00:00 (khusus villa),
  })
  const minCheckoutDate = values.check_in && addDays(values.check_in, 1)
  const carousel = useRef(null)
  const [headline, setHeadline] = useState(1)
  const [agree, setAgree] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [collections, setCollections] = useState(null)
  const [features, setFeatures] = useState(null)
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isImageReady, setIsImageReady] = useState(false)

  function handleImageLoad() {
    setIsImageReady(true)
  }

  const slickSettings = {
    infinite: false,
    speed: 500,
    slidesToShow: 8.5,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 1300,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 5,
        },
      },
      {
        breakpoint: 1100,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 3,
        },
      },
    ],
  }

  const handleClose = () => {
    setIsSuccess(false)
    setTimeout(() => {
      window.location.reload()
    }, 500)
  }

  const movePrev = index => {
    if (selectedIndex > 0) {
      setSelectedIndex(index)
      setHeadline(villa?.gallery[index].image)
    }
  }

  const moveNext = index => {
    if (selectedIndex < villa?.gallery?.length - 1) {
      setSelectedIndex(index)
      setHeadline(villa?.gallery[index].image)
    }
  }

  const getRecommend = () => {
    axios
      .get(
        `${process.env.base_url}/villas?location_slug=${villa.location.slug}&bedrooms=${
          villa.num_bedrooms
        }&limit=5&type_villa=all&lang=${props.lang}${
          props.currency != 'IDR' ? `&currency=${props.currency}` : ''
        }`,
      )
      .then(res => {
        const result = res.data.data.filter(itm => itm.id !== props.data.id)
        setRecommend(result ?? [])
      })
      .catch(err => {
        console.log('err', err)
        setRecommend(undefined)
      })
  }

  const handleChange = e => {
    const { name, value } = e.target
    if (name !== 'adults' && name !== 'children' && name !== 'infants') {
      setValues({
        ...values,
        [name]: value,
      })
    } else {
      if (value >= 0) {
        setValues({
          ...values,
          [name]: value ? parseInt(value) : null,
        })
      }
    }
  }

  const handleChangeCI = selectedDates => {
    setValues({
      ...values,
      check_in: selectedDates[0],
    })
  }

  const handleChangeCO = selectedDates => {
    setValues({
      ...values,
      check_out: selectedDates[0],
    })
  }

  const openPopup = () => {
    setIsPopupOpen(!isPopupOpen)
  }

  const isEmailValid = email => {
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
    return emailRegex.test(email)
  }

  const isNumberValid = number => {
    const numberRegex = /^[0-9]+$/
    return numberRegex.test(number)
  }

  const sendInquiryForm = e => {
    setIsLoading(true)
    const maxGuest = villa.num_bedrooms * 2
    const totalGuest = values.adults + values.children
    const newErrors = {}
    e.preventDefault()

    if (!values.name) {
      newErrors.name = 'Name is required!'
    }
    if (!values.email) {
      newErrors.email = 'Email address is required!'
    } else if (!isEmailValid(values.email)) {
      newErrors.email = 'Invalid Email Address'
    }
    if (!values.phone) {
      newErrors.phone = 'Phone number is required'
    } else if (!isNumberValid(values.phone)) {
      newErrors.phone = 'Phone number must be number'
    }
    if (values.adults <= 0) {
      newErrors.adults = 'Number of adults cannot be less than 0'
    } else if (!values.adults) {
      newErrors.adults = 'Number of Adults is required'
    } else if (!isNumberValid(values.adults)) {
      newErrors.adults = 'Only numbers allowed for adults'
    }
    if (values.children && values.children <= 0) {
      newErrors.children = 'Number of children cannot be less than 0'
    } 
    if (!values.check_in) {
      newErrors.check_in = 'Check in date is required'
    }
    if (!values.check_out) {
      newErrors.check_out = 'Check out date is required'
    }
    if (totalGuest > maxGuest) {
      newErrors.total_guest = `This villa can only accommodate a total of ${maxGuest} guests.`
    }

    setErrors(newErrors)

    if (Object.values(newErrors).some(error => error !== '')) {
      scrollToForm()
    } else {
      const data = {
        name: values.name,
        email: values.email,
        phone: values.phone,
        ref_type: 'villa', // villa,enhance,tour
        ref_code: `${villa.id}`,
        adults: values.adults,
        children: values.children ? values.children : 0,
        infants: values.infants ? values.infants : 0,
        type: 'manual', //instant,manual
        notes: values.notes,
        check_in: format(values.check_in, 'yyyy-MM-dd HH:mm:ss'), // contoh : 2023-10-21 00:00:00 (khusus villa),
        check_out: format(values.check_out, 'yyyy-MM-dd HH:mm:ss'), // contoh : 2023-10-21 00:00:00 (khusus villa),
      }
      axios
        .post(`${process.env.base_url}/booking`, data)
        .then(res => {
          setIsLoading(false)
          setIsSuccess(true)
        })
        .catch(err => {
          setIsLoading(false)
          Swal.fire({
            title: 'Failed',
            text: err.data.message ? err.data.message : 'Something went wrong.',
            icon: 'error',
            showCancelButton: false,
          })
        })
    }
  }

  const changeHeadline = (val, index) => {
    setSelectedIndex(index)
    setHeadline(val)
  }

  const swtichTab = value => {
    setTab(value)
  }

  const scrollToForm = () => {
    const formElement = document.getElementById('inquiry')
    setIsLoading(false)
    if (formElement) {
      formElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }

  useEffect(() => {
    if (villa) {
      try {
        let tempCollections = JSON.parse(villa.detail.json_collections)
        let tempFeatures = JSON.parse(villa.detail.json_advance_features)
        if (typeof tempCollections === 'object') {
          setCollections(tempCollections)
        }
        if (typeof tempFeatures === 'object') {
          setFeatures(tempFeatures)
        }
      } catch {
        let tempCollections = villa.detail.json_collections
        let tempFeatures = villa.detail.json_advance_features
        if (typeof tempCollections === 'object') {
          setCollections(tempCollections)
        }
        if (typeof tempFeatures === 'object') {
          setFeatures(tempFeatures)
        }
      }
    }
  }, [villa])

  useEffect(() => {
    if (villa) getRecommend()
    if (villa && villa.gallery) {
      setSelectedIndex(0)
      setHeadline(villa.gallery[0].image)
    }
  }, [villa])

  useEffect(() => {
    function fetchData() {
      if (!props.data)
        axios
          .get(
            `${process.env.base_url}/villas?slug=${props.villa}&type_villa=all&lang=${props.lang}${
              props.currency != 'IDR' ? `&currency=${props.currency}` : ''
            }`,
          )
          .then(res => {
            const data = res.data.data
            setVilla(data)
          })
          .catch(err => {
            setVilla(undefined)
            console.log('err', err)
          })
    }
    return fetchData()
  }, [props])

  return (
    <>
      <Header />
      {villa ? (
        <>
          <div className="bg-white w-full h-[70px] lg:px-[72px] px-4 grid place-items-center">
            <div className="container md:flex md:justify-between grid grid-cols-3 items-center h-full ">
              <p className="text-[25px] font-poppins font-medium text-primary-gray col-span-2 whitespace-nowrap truncate">
                {villa ? villa.name : ''}
              </p>
              <Link href={'/'}>
                <a className="col-span-1 text-base font-poppins font-normal text-primary-gray text-end">
                  {props.lang && currentLang.find(itm => itm.key === props.lang).data.home}
                </a>
              </Link>
            </div>
          </div>
          <div className="md:px-[72px] px-0 grid place-items-center my-12">
            <div className="">
              <div className="flex flex-col gap-y-10 md:grid md:grid-cols-3 md:gap-x-10 h-full">
                <main className="col-span-2">
                  <div className="flex flex-col h-max">
                    {/* Main Image */}
                    <div className="lg:h-[550px] lg:w-full h-[260px] w-screen relative overflow-hidden lg:px-0 p-2">
                      <div
                        onClick={() => movePrev(selectedIndex - 1)}
                        className={`${
                          selectedIndex > 0 ? 'block' : 'hidden'
                        } cursor-pointer absolute top-1/2 left-0 -translate-y-1/2 overflow-hidden h-16 group hover:bg-primary-light-gray hover:bg-opacity-25 w-10 z-50`}
                      >
                        <div className="relative">
                          <VscChevronLeft
                            size={'4rem'}
                            className={
                              'text-primary-gray absolute top-0 -left-3 group-hover:text-white group-active:text-primary-light-gray'
                            }
                          />
                        </div>
                      </div>
                      <div
                        onClick={() => moveNext(selectedIndex + 1)}
                        className={`${
                          selectedIndex < villa?.gallery?.length - 1 ? 'block' : 'hidden'
                        } cursor-pointer absolute top-1/2 right-0 -translate-y-1/2 overflow-hidden h-16 group hover:bg-primary-light-gray hover:bg-opacity-25 w-10 z-50`}
                      >
                        <div className="relative">
                          <VscChevronRight
                            size={'4rem'}
                            className={
                              'text-primary-gray absolute top-0 -left-3 group-hover:text-white group-active:text-primary-light-gray'
                            }
                          />
                        </div>
                      </div>
                      <div className="w-full h-full ">
                        {!isImageReady && <SkeletonLoading />}
                        <Image
                          onLoadingComplete={handleImageLoad}
                          loading="lazy"
                          src={headline}
                          layout="fill"
                          onloadd
                          alt="main image"
                          className="object-cover w-full h-full"
                        />
                      </div>
                    </div>
                    {/* end Main Image */}
                    {/* sub image */}
                    {villa ? (
                      <>
                        <div className="navigation-wrapper">
                          <div ref={sliderRef} className="keen-slider !w-[69vw]">
                            {villa.gallery &&
                              villa.gallery.map((item, index) => (
                                <div
                                  className={`keen-slider__slide number-slide${index + 1}`}
                                  key={index}
                                >
                                  {!isImageReady && <SkeletonLoading />}
                                  <Image
                                    layout="fill"
                                    loading="lazy"
                                    onLoadingComplete={handleImageLoad}
                                    src={item.image ?? ''}
                                    alt="thumbnail"
                                    className={`w-full h-full object-cover bg-gray-500 ${
                                      item.image === headline
                                        ? 'brightness-50 cursor-default'
                                        : 'cursor-pointer'
                                    }`}
                                    onClick={() => changeHeadline(item.image, index)}
                                  />
                                </div>
                              ))}
                          </div>
                          {loaded && instanceRef.current && (
                            <>
                              <Arrow
                                left
                                onClick={e => e.stopPropagation() || instanceRef.current?.prev()}
                                disabled={currentSlide === 0}
                              />

                              <Arrow
                                onClick={e => e.stopPropagation() || instanceRef.current?.next()}
                                disabled={
                                  currentSlide ===
                                  instanceRef.current.track.details.slides.length - 1
                                }
                              />
                            </>
                          )}
                        </div>
                      </>
                    ) : (
                      ''
                    )}
                    {/* end sub image */}
                    {/* main content */}
                    <div className="flex flex-col mt-14">
                      {features ? (
                        <div className="mb-8 flex flex-row md:px-0 px-10">
                          <p className="font-poppins text-base mt-1 text-primary-gray mr-10">
                            {props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data.features}
                          </p>
                          <div className="flex gap-4 flex-wrap">
                            {Object.keys(features).map((key, index) => (
                              <TagComponent
                                key={index}
                                borderColor={'border-primary-orange'}
                                customStyle={
                                  'text-sm font-poppins text-primary-orange hover:bg-primary-orange hover:text-white'
                                }
                                url={`/villas?advance=${key}&lang=${props.lang}&currency=${props.currency}`}
                                title={Object.values(features)[index]}
                              />
                            ))}
                          </div>
                        </div>
                      ) : (
                        ''
                      )}
                      {collections ? (
                        <div className="mb-8 flex flex-row md:px-0 px-10">
                          <p className="font-poppins text-base mt-1 text-primary-gray mr-5">
                            {props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data.collections}
                          </p>
                          <div className="flex gap-4 flex-wrap">
                            {Object.keys(collections).map((key, index) => (
                              <TagComponent
                                key={index}
                                borderColor={'border-primary-orange'}
                                customStyle={
                                  'text-sm font-poppins text-primary-orange hover:bg-primary-orange hover:text-white'
                                }
                                url={`/villas?collections=${key}&lang=${props.lang}&currency=${props.currency}`}
                                title={Object.values(collections)[index]}
                              />
                            ))}
                          </div>
                        </div>
                      ) : (
                        ''
                      )}
                      {/* tab section */}
                      <div className="flex flex-row gap-x-px">
                        <div
                          className={`px-4 py-2 cursor-pointer flex justify-center items-center ${
                            tab === 'desc' ? 'bg-white' : 'bg-[#F5F4FF]'
                          }`}
                          onClick={() => swtichTab('desc')}
                        >
                          <p className="text-sm font-poppins font-normal text-gray-600 uppercase">
                            {props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data.description}
                          </p>
                        </div>
                        <div
                          className={`px-4 py-2 cursor-pointer flex justify-center items-center ${
                            tab === 'terms' ? 'bg-white' : 'bg-[#F5F4FF]'
                          }`}
                          onClick={() => swtichTab('terms')}
                        >
                          <p className="text-sm font-poppins font-normal text-gray-600 uppercase">
                            {props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data.t_a_c}
                          </p>
                        </div>
                        <div
                          className={`px-4 py-2 cursor-pointer flex justify-center items-center ${
                            tab === 'map' ? 'bg-white' : 'bg-[#F5F4FF]'
                          }`}
                          onClick={() => swtichTab('map')}
                        >
                          <p className="text-sm font-poppins font-normal text-gray-600 uppercase">
                            {props.lang && currentLang.find(itm => itm.key === props.lang).data.map}
                          </p>
                        </div>
                      </div>
                      {/* end tab section */}
                      {/* content section */}
                      <div className="w-full min-h-[500px]">
                        {tab === 'desc' ? (
                          <div className="bg-white w-full min-h-[500px] py-8 px-11 font-poppins text-base text-primary-gray">
                            <div className="text-primary-gray font-light leading-[30px] text-base text-justify styled-list custom-paragraph">
                              {villa && villa.detail ? parse(villa.detail.description) : ''}
                            </div>
                          </div>
                        ) : tab === 'terms' ? (
                          <div className="bg-white w-full min-h-[500px] py-8 px-11 font-poppins text-base text-primary-gray custom-paragraph">
                            <div className="text-primary-gray font-light leading-[30px] text-base text-justify styled-list">
                              {villa && villa?.detail ? parse(villa.detail.term_and_condition) : ''}
                            </div>
                          </div>
                        ) : (
                          <div className="bg-white w-full min-h-max font-poppins text-base text-primary-gray">
                            <Iframe url={villa?.maps_link ?? ''} width="100%" height="500px" />
                          </div>
                        )}
                      </div>
                    </div>
                    <section className="relative block h-full">
                      <div className="absolute -top-16" id="inquiry" />
                      <div className="bg-white mt-11 py-6 px-9 flex flex-col gap-y-2 col-span-2">
                        <h2 className="text-2xl font-medium text-primary-light-gray capitalize">
                          {props.lang &&
                            currentLang.find(itm => itm.key === props.lang).data.inquiry_form}
                        </h2>
                        <sub className="text-base font-normal text-primary-light-gray">
                          {props.lang &&
                            currentLang.find(itm => itm.key === props.lang).data.interested}{' '}
                          <span className="capitalize">“{villa ? villa.name : ''}”</span>
                        </sub>
                        <form className="flex flex-col gap-y-5 mt-4">
                          <TextInput
                            wrapper={'gap-y-2 w-full'}
                            id={'name'}
                            name={'name'}
                            title={
                              props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data.your_name
                            }
                            value={values.name}
                            onChange={handleChange}
                            error={errors.name}
                            labelStyle={
                              'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                            }
                            inputStyle={'text-base text-black font-poppins font-normal'}
                          />
                          <div className="flex flex-col gap-y-8 gap-x-8 md:grid md:grid-cols-2 w-full">
                            <EmailInput
                              wrapper={'gap-y-2 md:col-span-1 w-full'}
                              id={'email'}
                              name={'email'}
                              title={
                                props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.your_email
                              }
                              value={values.email}
                              onChange={handleChange}
                              error={errors.email}
                              labelStyle={
                                'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                              }
                              inputStyle={'text-base text-black font-poppins font-normal'}
                            />
                            <TextInput
                              wrapper={'gap-y-2 md:col-span-1 w-full'}
                              id={'phone'}
                              name={'phone'}
                              title={
                                props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.wa_number
                              }
                              value={values.phone}
                              onChange={handleChange}
                              error={errors.phone}
                              labelStyle={
                                'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                              }
                              inputStyle={'text-base text-black font-poppins font-normal'}
                            />
                          </div>
                          <div className="flex flex-col gap-y-8 gap-x-8 md:grid md:grid-cols-2 w-full">
                            <div className={`flex flex-col gap-y-2 md:col-span-1 w-full`}>
                              <label
                                htmlFor={'check-in'}
                                className={`flex flex-row gap-1 text-primary-light-gray text-sm font-medium font-poppins uppercase items-end`}
                              >
                                <span className="uppercase">
                                  {props.lang &&
                                    currentLang.find(itm => itm.key === props.lang).data.checkin}
                                </span>
                                <p className="font-normal text-primary-light-gray text-xs">
                                  (
                                  {props.lang &&
                                    currentLang.find(itm => itm.key === props.lang).data
                                      .example}{' '}
                                  : DD/MM/YYYY)
                                </p>
                              </label>
                              <Flatpickr
                                data-enable-time
                                required
                                options={{ dateFormat: 'd/m/Y', minDate: 'today' }}
                                value={values.check_in}
                                onChange={handleChangeCI}
                                render={({ defaultValue, value, ...props }, ref) => {
                                  return (
                                    <input
                                      type="text"
                                      name={'check_in'}
                                      id={'check_in'}
                                      defaultValue={defaultValue}
                                      ref={ref}
                                      className={`w-full h-9 py-1 px-2 rounded-[4px] border border-[#E9E9E9] bg-[#F9F9FF] text-base text-black font-poppins font-normal`}
                                    />
                                  )
                                }}
                              />
                              {errors.check_in && (
                                <p className="text-sm text-red-500">{errors.check_in}</p>
                              )}
                            </div>
                            <div className={`flex flex-col gap-y-2 md:col-span-1 w-full`}>
                              <label
                                htmlFor={'check-out'}
                                className={`flex flex-row gap-1 text-primary-light-gray text-sm font-medium font-poppins uppercase items-end`}
                              >
                                <span className="uppercase">
                                  {props.lang &&
                                    currentLang.find(itm => itm.key === props.lang).data.checkout}
                                </span>
                                <p className="font-normal text-primary-light-gray text-xs">
                                  (
                                  {props.lang &&
                                    currentLang.find(itm => itm.key === props.lang).data
                                      .example}{' '}
                                  : DD/MM/YYYY)
                                </p>
                              </label>
                              <Flatpickr
                                options={{
                                  dateFormat: 'd/m/Y',
                                  minDate: values.check_in ? minCheckoutDate : 'today',
                                }}
                                required
                                value={values.check_out}
                                onChange={handleChangeCO}
                                render={({ defaultValue, value, ...props }, ref) => {
                                  return (
                                    <input
                                      type="text"
                                      name={'check_out'}
                                      id={'check_out'}
                                      defaultValue={defaultValue}
                                      ref={ref}
                                      className={`w-full h-9 py-1 px-2 rounded-[4px] border border-[#E9E9E9] bg-[#F9F9FF] text-base text-black font-poppins font-normal`}
                                    />
                                  )
                                }}
                              />
                              {errors.check_out && (
                                <p className="text-sm text-red-500">{errors.check_out}</p>
                              )}
                            </div>
                          </div>
                          <div className="md:grid md:grid-cols-3 flex flex-wrap gap-6 w-full">
                            <TextInput
                              type="number"
                              wrapper={'gap-y-2 md:col-span-1 w-full'}
                              id={'adults'}
                              name={'adults'}
                              title={
                                props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.adults
                              }
                              value={values.adults}
                              onChange={handleChange}
                              error={errors.adults}
                              labelStyle={
                                'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                              }
                              inputStyle={'text-base text-black font-poppins font-normal'}
                            />
                            <TextInput
                              type="number"
                              wrapper={'gap-y-2 md:col-span-1 w-full'}
                              id={'children'}
                              name={'children'}
                              error={errors.children}
                              title={
                                props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.childrens
                              }
                              subTitle={
                                props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.ages_2_12
                              }
                              value={values.children}
                              onChange={handleChange}
                              labelStyle={
                                'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                              }
                              inputStyle={'text-base text-black font-poppins font-normal'}
                            />
                            <TextInput
                              type="number"
                              wrapper={'gap-y-2 md:col-span-1 w-full'}
                              id={'infants'}
                              name={'infants'}
                              title={
                                props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.infants
                              }
                              subTitle={
                                props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.under_2
                              }
                              value={values.infants}
                              onChange={handleChange}
                              labelStyle={
                                'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                              }
                              inputStyle={'text-base text-black font-poppins font-normal'}
                            />
                          </div>
                          {errors.total_guest && (
                            <div className="flex justify-center w-full bg-red-500 p-2 rounded-lg">
                              <p className="text-sm text-white">{errors.total_guest}</p>
                            </div>
                          )}
                          <TextAreaInput
                            wrapper={'gap-y-2 w-full'}
                            id={'notes'}
                            cols={5}
                            rows={5}
                            name={'notes'}
                            title={
                              props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data.your_message
                            }
                            placeholder={
                              props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data
                                .notes_placeholder_inquiry
                            }
                            value={values.notes}
                            onChange={handleChange}
                            labelStyle={
                              'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                            }
                            inputStyle={'text-base text-black font-poppins font-normal'}
                          />
                          <div className="flex flex-row gap-x-2 w-full">
                            <input
                              type="checkbox"
                              name="agree"
                              id="agree"
                              checked={agree}
                              onChange={e => setAgree(e.target.checked)}
                            />
                            <div className="font-poppins text-sm text-primary-light-gray">
                              {props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data
                                  .i_have_read}{' '}
                              <span
                                className="font-poppins text-sm text-primary-orange cursor-pointer hover:underline"
                                onClick={openPopup}
                              >
                                {props.lang &&
                                  currentLang.find(itm => itm.key === props.lang).data.t_o_u}
                              </span>
                              .
                            </div>
                          </div>
                          <button
                            onClick={sendInquiryForm}
                            disabled={
                              agree === false
                                ? true
                                : agree === true
                                ? false
                                : isLoading === true
                                ? true
                                : false
                            }
                            className={` text-white h-9 w-full rounded-md font-poppins text-base font-bold bg-primary-orange ${
                              agree
                                ? 'opacity-100'
                                : !agree
                                ? 'opacity-80'
                                : isLoading === false
                                ? 'opacity-100'
                                : 'opacity-80'
                            }`}
                          >
                            {isLoading ? (
                              <div className="small-spinner" />
                            ) : (
                              props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data.submit
                            )}
                          </button>
                        </form>
                      </div>
                    </section>
                    {/* end main content */}
                  </div>
                </main>
                <div className="col-span-1 flex flex-col gap-y-7 w-full h-full">
                  <div className="flex flex-col gap-y-6 h-max w-full bg-white">
                    {!isImageReady && <SkeletonLoading />}
                    <Image
                      onLoadingComplete={handleImageLoad}
                      loading="lazy"
                      layout="responsive"
                      width={1}
                      height={1}
                      alt="cover"
                      src={villa?.cover ? villa.cover : '/images/dummy-image.webp'}
                      className="w-full h-[271px] object-cover bg-no-repeat"
                    />
                    <div className="py-6 px-5">
                      <h2 className="text-primary-gray text-2xl font-poppins font-medium mb-2">
                        {villa ? villa.name : ''}
                      </h2>
                      <div className="flex gap-x-3 mb-3">
                        <div className="flex flex-row gap-x-2 items-center">
                          <TfiLocationPin className="text-black" />
                          <p className="font-poppins text-sm text-primary-light-gray font-normal">
                            {villa ? villa.location.name : 'Unknown'}
                          </p>
                        </div>
                        <div className="flex flex-row gap-x-2 items-center">
                          <img src="/icons/bed-icon.webp" alt="bed icon" />
                          <p className="font-poppins text-sm text-primary-light-gray font-normal">
                            {villa ? villa.num_bedrooms : 0}{' '}
                            {props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data.bedrooms}
                          </p>
                        </div>
                      </div>
                      <div className="w-full mb-4">
                        <p className="text-primary-gray text-base font-poppins font-normal">
                          {villa && villa.detail ? villa.detail?.summary : ''}
                        </p>
                      </div>
                      <div className="flex flex-col gap-y-2 justify-center items-end mb-3">
                        <p className="text-primary-light-gray font-poppins text-base font-normal">
                          {props.lang &&
                            currentLang.find(itm => itm.key === props.lang).data.start_from}
                        </p>
                        <p className="text-[#FDB714] font-poppins text-base font-normal">
                          {villa && villa.rate
                            ? formatPrice(villa.rate[0]?.rate, villa.rate[0]?.type_rate)
                            : '-'}
                        </p>
                      </div>
                      <div className="flex flex-col gap-y-3 mb-7">
                        <button
                          className="h-10 w-full bg-primary-orange text-white font-poppins text-lg font-medium rounded-md"
                          onClick={scrollToForm}
                        >
                          {props.lang &&
                            currentLang.find(itm => itm.key === props.lang).data
                              .reservation_inquiry}
                        </button>
                        <a
                          href="https://wa.me/6281957117788?text=Hello%20VBP,%20I'm%20in%20need%20of%20help%20or%20advice"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-10 w-full bg-green-whatsapp text-white font-poppins text-lg font-medium rounded-md flex justify-center items-center"
                        >
                          <div className="flex items-center">
                            <FaWhatsapp className="text-white text-4xl pr-4" />{' '}
                            {props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data.contact_us}
                          </div>
                        </a>
                      </div>
                      <div className="flex flex-col gap-y-2 px-11">
                        <div className="flex flex-row gap-x-2 items-center">
                          <img src="/icons/blue-check.webp" alt="check" className="pt-1" />{' '}
                          <p className="text-primary-gray font-poppins text-base font-light">
                            {props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data.best_price}
                          </p>
                        </div>
                        <div className="flex flex-row gap-x-2 items-center">
                          <img src="/icons/blue-check.webp" alt="check" className="pt-1" />{' '}
                          <p className="text-primary-gray font-poppins text-base font-light">
                            {props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data
                                .concierge_included}
                          </p>
                        </div>
                        <div className="flex flex-row gap-x-2 items-center">
                          <img src="/icons/blue-check.webp" alt="check" className="pt-1" />{' '}
                          <p className="text-primary-gray font-poppins text-base font-light">
                            {props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data
                                .complimentary_services}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* recommendation */}
                  <div className="flex flex-col bg-[#FEFEFE] h-[65.5rem] mt-10  py-5 w-full md:h-[530px] shadow-[-1px_0px_12px_0px_rgba(0,0,0,0.3)] md:sticky md:top-[7.5rem]">
                    <div className="px-11">
                      <h3 className="text-primary-gray font-poppins text-[20px] font-medium px-2 pb-2">
                        {props.lang &&
                          currentLang.find(itm => itm.key === props.lang).data.our_favorite_villas}
                      </h3>
                      <Divider width={'full'} />
                    </div>
                    <div className="flex flex-col gap-y-3 p-2 ml-11 pr-11 overflow-y-auto custom-scrollbar">
                      {recommend.length ? (
                        recommend.slice(0, 4).map((item, index) => (
                          <>
                            <RecommendCard
                              data={item}
                              key={index}
                              page={'villas'}
                              lang={props.lang}
                              currency={props.currency}
                            />
                            {index + 1 !== [1, 2, 3, 4].length && <Divider width={'full'} />}
                          </>
                        ))
                      ) : (
                        <p className="text-primary-light-gray text-center pt-10">
                          {props.lang &&
                            currentLang.find(itm => itm.key === props.lang).data.no_data_found}
                        </p>
                      )}
                    </div>
                  </div>
                  {/* end recommendation */}
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="h-[500px] w-full flex justify-center items-center">
          <p className="text-[25px] text-primary-gray text-center">
            {parse(
              props.lang && currentLang.find(itm => itm.key === props.lang).data.villa_not_found,
            )}
          </p>
        </div>
      )}
      {isPopupOpen && <TermsOfUse openPopup={openPopup} lang={props.lang} />}
      <Footer />
      {isSuccess && (
        <PrimaryModal
          handleClick={handleClose}
          title={
            props.lang && currentLangModal.find(itm => itm.key === props.lang).data.villa.title
          }
          p1={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.villa.p1}
          p2={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.villa.p2}
          p3={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.villa.p3}
          p4={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.villa.p4}
          lang={props.lang}
        />
      )}
    </>
  )
}

function Arrow(props) {
  const disabeld = props.disabled ? ' arrow--disabled' : ''
  return (
    <>
      {props.left ? (
        <button
          onClick={props.onClick}
          className={`absolute top-0 left-2 flex items-center h-16 w-8 bg-primary-orange hover:brightness-105 ${disabeld}`}
        >
          <BiChevronLeft className="text-4xl text-white" />
        </button>
      ) : (
        <button
          onClick={props.onClick}
          className={`absolute top-0 right-2 flex items-center h-16 w-8 bg-primary-orange hover:brightness-105 ${disabeld}`}
        >
          <BiChevronRight className="text-4xl text-white" />
        </button>
      )}
    </>
  )
}
export default VillaDetail
