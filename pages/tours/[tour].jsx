import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid'
import { TfiLocationPin } from 'react-icons/tfi'
import React, { useEffect, useRef, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import Divider from '@/components/utils/divider'
import RecommendCard from '@/components/card/recommendCard'
import { DateInput, EmailInput, TextAreaInput, TextInput } from '@/components/utils/form/input'
import { useRouter } from 'next/router'
import Slider from 'react-slick'
import { useKeenSlider } from 'keen-slider/react'
import { BiChevronLeft, BiChevronRight } from 'react-icons/bi'
import Flatpickr from 'react-flatpickr'
import Link from 'next/link'
import axios from 'axios'
import Image from 'next/image'
import parse from 'html-react-parser'
import { formatPrice } from '@/lib/currency'
import { format, addDays } from 'date-fns'
import Swal from 'sweetalert2'
import { VscChevronRight, VscChevronLeft } from 'react-icons/vsc'
import { TagComponent } from '@/components/utils/button'
import { currentLang } from '@/language/language'
import TermsOfUse from '@/components/modal/termsOfUse'
import PrimaryModal from '@/components/modal/Modal'
import { currentLangModal } from '@/language/modal/lang-modal'
import SkeletonLoading from '@/components/SkeletonLoading'

export const getServerSideProps = async context => {
  const props = {
    tourId: context.query.tour,
    data: [],
    lang: context.query && context.query.lang ? context.query.lang : 'en',
    currency: context.query && context.query.currency ? context.query.currency : 'IDR',
    prerecommend: [],
  }
  await axios
    .get(
      `${process.env.base_url}/tours-and-activities?slug=${props.tourId}&lang=${props.lang}${
        props.currency != 'IDR' ? `&currency=${props.currency}` : ''
      }`,
    )
    .then(res => {
      const data = res.data.data
      props.data = data
    })
    .catch(err => {
      props.data = undefined
    })

  return { props }
}

function Arrow(props) {
  const disabeld = props.disabled ? ' arrow--disabled' : ''
  return (
    <>
      {props.left ? (
        <button
          onClick={props.onClick}
          className={`absolute top-0 z-10 left-2 flex items-center h-16 w-8 bg-primary-orange hover:brightness-105 ${disabeld}`}
        >
          <BiChevronLeft className="text-4xl text-white" />
        </button>
      ) : (
        <button
          onClick={props.onClick}
          className={`absolute top-0 z-10 right-2 flex items-center h-16 w-8 bg-primary-orange hover:brightness-105 ${disabeld}`}
        >
          <BiChevronRight className="text-4xl text-white" />
        </button>
      )}
    </>
  )
}

const TourDetail = props => {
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
  const route = useRouter()
  const [tab, setTab] = useState('desc')
  const maxScrollWidth = useRef(0)
  const [tour, setTour] = useState(props.data ?? undefined)
  const [recommend, setRecommend] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const carousel = useRef(null)
  const [headline, setHeadline] = useState(1)
  const [agree, setAgree] = useState(false)
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    adults: null,
    children: null,
    infants: null,
    notes: '',
    reservation_date: '',
    check_in: '', // contoh : 2023-10-21 00:00:00 (khusus villa),
    check_out: '', // contoh : 2023-10-21 00:00:00 (khusus villa),
  })
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
    adults: '',
    check_in: '',
    check_out: '',
    reservation_date: '',
  })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const minCheckoutDate = values.check_in && addDays(values.check_in, 1)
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

  const handleChange = e => {
    const { name, value } = e.target
    if (name !== 'adults' && name !== 'children' && name !== 'infants') {
      setValues({
        ...values,
        [name]: value,
      })
    } else {
      setValues({
        ...values,
        [name]: value ? parseInt(value) : null,
      })
    }
  }

  const handleChangeDate = selectedDates => {
    setValues({
      ...values,
      reservation_date: selectedDates[0],
    })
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
    if (values.adults === 0) {
      newErrors.adults = 'Number of Adults is required'
    } else if (!isNumberValid(values.adults)) {
      newErrors.adults = 'Only numbers allowed for adults'
    }
    if (!values.reservation_date) {
      newErrors.reservation_date = 'Reservation Date is required'
    }

    setErrors(newErrors)

    if (Object.values(newErrors).some(error => error !== '')) {
      scrollToForm()
    } else {
      const data = {
        name: values.name,
        email: values.email,
        phone: values.phone,
        ref_type: 'tour', // villa,enhance,tour
        ref_code: `${tour.id}`,
        adults: values.adults ?? 0,
        children: values.children ?? 0,
        infants: values.infants ?? 0,
        type: 'manual', //instant,manual
        notes: values.notes,
        reservation_date: format(values.reservation_date, 'yyyy-MM-dd HH:mm:ss'),
        check_in: '', // contoh : 2023-10-21 00:00:00 (khusus villa),
        check_out: '', // contoh : 2023-10-21 00:00:00 (khusus villa),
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
            text: err.message ? err.message : 'Something went wrong.',
            icon: 'error',
            showCancelButton: false,
          })
        })
    }
  }

  const movePrev = index => {
    if (selectedIndex > 0) {
      setSelectedIndex(index)
      setHeadline(tour?.galleries[index].image)
    }
  }

  const moveNext = index => {
    if (selectedIndex < tour?.galleries?.length - 1) {
      setSelectedIndex(index)
      setHeadline(tour?.galleries[index].image)
    }
  }

  const isDisabled = direction => {
    if (direction === 'prev') {
      return currentIndex <= 0
    }

    if (direction === 'next' && carousel.current !== null) {
      return carousel.current.offsetWidth * currentIndex >= maxScrollWidth.current
    }

    return false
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
    function fetchData() {
      axios
        .get(
          `${process.env.base_url}/tours-and-activities?slug=${props.tourId}&lang=${props.lang}${
            props.currency != 'IDR' ? `&currency=${props.currency}` : ''
          }`,
        )
        .then(res => {
          const data = res.data.data
          setTour(data)
        })
        .catch(err => {
          setTour(undefined)
        })
    }
    if (!tour) return fetchData()
  }, [props, tour])

  useEffect(() => {
    function getRecommend() {
      axios
        .get(
          `${process.env.base_url}/tours-and-activities?lang=${props.lang}${
            props.currency != 'IDR' ? `&currency=${props.currency}` : ''
          }`,
        )
        .then(res2 => {
          const result = res2.data.data.filter(itm => itm.id !== tour.id)
          setRecommend(result)
        })
        .catch(err => {
          setRecommend(undefined)
        })
    }
    if (tour) return getRecommend()
  }, [props, tour])

  useEffect(() => {
    if (tour && tour.galleries) {
      setSelectedIndex(0)
      setHeadline(tour.galleries[0].image)
    }
  }, [tour])

  useEffect(() => {
    if (carousel !== null && carousel.current !== null) {
      carousel.current.scrollLeft = carousel.current.offsetWidth * currentIndex
    }
  }, [currentIndex])

  useEffect(() => {
    maxScrollWidth.current = carousel.current
      ? carousel.current.scrollWidth - carousel.current.offsetWidth
      : 0
  }, [])

  const langValue = currentLang.find(itm => itm.key === props.lang).data
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const openPopup = () => {
    setIsPopupOpen(!isPopupOpen)
  }

  return (
    <>
      <Header />
      <div className="bg-white w-full h-[70px] lg:px-[72px] px-4 grid place-items-center">
        <div className="container md:flex md:justify-between grid grid-cols-3 items-center h-full ">
          <p className="text-[25px] font-poppins font-medium text-primary-gray col-span-2 whitespace-nowrap truncate">
            {props?.data.name}
          </p>
          <Link href={'/'}>
            <a className="text-end col-span-1 text-base font-poppins font-normal text-primary-gray">
              {langValue.home}
            </a>
          </Link>
        </div>
      </div>
      <div className="md:px-[72px] px-0 grid place-items-center my-12">
        <div className="">
          <div className="flex flex-col gap-y-10 md:grid md:grid-cols-3 md:gap-x-10 h-full">
            <main className="col-span-2 flex flex-col gap-5">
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
                      selectedIndex < tour?.galleries?.length - 1 ? 'block' : 'hidden'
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
                  <div className="w-full h-full">
                    {!isImageReady && <SkeletonLoading />}
                    <Image
                      onLoadingComplete={handleImageLoad}
                      loading="lazy"
                      src={headline}
                      layout="fill"
                      alt="main image"
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
                {/* end Main Image */}
                {/* sub image */}
                <>
                  <div className="navigation-wrapper">
                    <div ref={sliderRef} className="keen-slider !w-[69vw]">
                      {tour.galleries &&
                        tour.galleries.map((item, index) => (
                          <div className="keen-slider__slide number-slide" key={index}>
                            <div className="w-full h-full flex justify-center items-center outline-none">
                              {!isImageReady && <SkeletonLoading />}
                              <Image
                                onLoadingComplete={handleImageLoad}
                                src={item.image ?? ''}
                                alt="thumbnail"
                                layout="fill"
                                loading="lazy"
                                className={`w-full h-full mx-auto object-cover ${
                                  item.image === headline
                                    ? 'brightness-50 cursor-default'
                                    : 'cursor-pointer'
                                }`}
                                onClick={() => changeHeadline(item.image, index)}
                              />
                            </div>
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
                            currentSlide === instanceRef.current.track.details.slides.length - 1
                          }
                        />
                      </>
                    )}
                  </div>
                </>
                {/* end sub image */}
                {/* main content */}
                <div className="flex flex-col mt-14">
                  <div className="mb-8 flex flex-row md:px-0 px-10">
                    <p className="font-poppins text-base mt-1 text-primary-gray mr-5">
                      {langValue.collections}
                    </p>
                    <div className="flex gap-4 flex-wrap">
                      {tour
                        ? Object.keys(tour.detail.json_collections).map((key, index) => (
                            <TagComponent
                              key={index}
                              borderColor={'border-primary-orange'}
                              customStyle={
                                'text-sm font-poppins text-primary-orange hover:bg-primary-orange hover:text-white'
                              }
                              url={`/tours?collections=${key}&lang=${props.lang}&currency=${props.currency}`}
                              title={Object.values(tour.detail.json_collections)[index]}
                            />
                          ))
                        : ''}
                    </div>
                  </div>
                  {/* tab section */}
                  <div className="flex flex-row gap-x-px">
                    <div
                      className={`px-4 py-2 cursor-pointer ${
                        tab === 'desc' ? 'bg-white' : 'bg-[#F5F4FF]'
                      }`}
                      onClick={() => swtichTab('desc')}
                    >
                      <p className="text-sm font-poppins font-normal text-gray-600 uppercase">
                        {langValue.description}
                      </p>
                    </div>
                    <div
                      className={`px-4 py-2 cursor-pointer ${
                        tab === 'terms' ? 'bg-white' : 'bg-[#F5F4FF]'
                      }`}
                      onClick={() => swtichTab('terms')}
                    >
                      <p className="text-sm font-poppins font-normal text-gray-600 uppercase">
                        {langValue.t_a_c}
                      </p>
                    </div>
                  </div>
                  {/* end tab section */}
                  {/* content section */}
                  {tab === 'desc' ? (
                    <div className="bg-white w-full min-h-max py-8 px-11 font-poppins text-base text-primary-gray">
                      <div className="text-primary-gray font-light leading-[30px] text-base text-justify styled-list custom-paragraph">
                        {parse(tour.detail.description)}
                      </div>
                    </div>
                  ) : (
                    tab === 'terms' && (
                      <div className="bg-white w-full min-h-max py-8 px-11 font-poppins text-base text-primary-gray">
                        <div className="text-primary-gray font-light leading-[30px] text-base text-justify styled-list custom-paragraph">
                          {parse(tour.detail.term_and_condition)}
                        </div>
                      </div>
                    )
                  )}
                </div>
                {/* end main content */}
              </div>
              {/* inquiry form */}
              <section id="inquiry" className="flex bg-black h-full">
                <div className="bg-white w-full py-6 px-9 flex flex-col gap-y-2">
                  <h2 className="text-2xl font-medium text-primary-light-gray capitalize">
                    {langValue.inquiry_form}
                  </h2>
                  <sub className="text-base font-normal text-primary-light-gray">
                    {langValue.interested}
                    <span className="">“{props?.data.name}”</span>
                  </sub>
                  <form className="flex flex-col gap-y-5 mt-4">
                    <div className="flex flex-col gap-y-8 gap-x-8 md:grid md:grid-cols-2 w-full">
                      <TextInput
                        wrapper={'gap-y-2 md:col-span-1 w-full'}
                        id={'name'}
                        name={'name'}
                        required={true}
                        title={langValue.your_name}
                        value={values.name}
                        onChange={handleChange}
                        error={errors.name}
                        labelStyle={
                          'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                        }
                        inputStyle={'text-base text-black font-poppins font-normal'}
                      />
                      <EmailInput
                        wrapper={'gap-y-2 md:col-span-1 w-full'}
                        id={'email'}
                        name={'email'}
                        title={langValue.your_email}
                        required={true}
                        value={values.email}
                        onChange={handleChange}
                        error={errors.email}
                        labelStyle={
                          'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                        }
                        inputStyle={'text-base text-black font-poppins font-normal'}
                      />
                    </div>
                    {/* preferred date & whatsapp */}
                    <div className="flex flex-col gap-y-8 gap-x-8 md:grid md:grid-cols-2 w-full">
                      <TextInput
                        wrapper={'gap-y-2 md:col-span-1 w-full'}
                        id={'phone'}
                        name={'phone'}
                        required={true}
                        title={langValue.wa_number}
                        value={values.phone}
                        onChange={handleChange}
                        error={errors.phone}
                        labelStyle={
                          'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                        }
                        inputStyle={'text-base text-black font-poppins font-normal'}
                      />
                      <div className="flex flex-col gap-y-2 md:col-span-1 w-full">
                        <label
                          htmlFor={'reservation_date'}
                          className={`flex flex-row gap-1 text-primary-light-gray text-sm font-medium font-poppins uppercase items-end`}
                        >
                          {langValue.preferred_date} ({langValue.example}: DD/MM/YY)
                        </label>
                        <Flatpickr
                          data-enable-time
                          required
                          options={{ dateFormat: 'd/m/Y', minDate: 'today' }}
                          value={values.reservation_date}
                          onChange={handleChangeDate}
                          render={({ defaultValue, value, ...props }, ref) => {
                            return (
                              <div className="custom-date-picker-homepage">
                                <input
                                  type="text"
                                  name={'reservation_date'}
                                  id={'reservation_date'}
                                  defaultValue={defaultValue}
                                  ref={ref}
                                  className={`w-full h-9 py-1 px-2 rounded-[4px] border border-[#E9E9E9] bg-[#F9F9FF] text-base text-black font-poppins font-normal`}
                                />
                              </div>
                            )
                          }}
                        />
                        {errors.reservation_date && (
                          <p className="text-sm text-red-500">{errors.reservation_date}</p>
                        )}
                      </div>
                    </div>
                    {/* end preferred date & whatsapp */}
                    {/* guest */}
                    <div className="flex flex-wrap md:grid md:grid-cols-3 gap-6 w-full">
                      <TextInput
                        wrapper={'gap-y-2 md:col-span-1 w-full'}
                        id={'adults'}
                        name={'adults'}
                        required={true}
                        title={langValue.adults}
                        value={values.adults}
                        onChange={handleChange}
                        error={errors.adults}
                        labelStyle={
                          'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                        }
                        inputStyle={'text-base text-black font-poppins font-normal'}
                      />
                      <TextInput
                        wrapper={'gap-y-2 md:col-span-1 w-full'}
                        id={'children'}
                        name={'children'}
                        title={langValue.childrens}
                        subTitle={'(ages 2-12)'}
                        value={values.children}
                        onChange={handleChange}
                        labelStyle={
                          'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                        }
                        inputStyle={'text-base text-black font-poppins font-normal'}
                      />
                      <TextInput
                        wrapper={'gap-y-2 md:col-span-1 w-full'}
                        id={'infants'}
                        name={'infants'}
                        title={langValue.infants}
                        subTitle={'(under 2)'}
                        value={values.infants}
                        onChange={handleChange}
                        labelStyle={
                          'text-primary-light-gray text-sm font-medium font-poppins uppercase'
                        }
                        inputStyle={'text-base text-black font-poppins font-normal'}
                      />
                    </div>
                    {/* end guest */}
                    <TextAreaInput
                      wrapper={'gap-y-2 w-full'}
                      required={true}
                      id={'notes'}
                      cols={5}
                      rows={5}
                      name={'notes'}
                      title={langValue.your_message}
                      value={values.notes}
                      onChange={handleChange}
                      placeholder={langValue.notes_placeholder_inquiry}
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
                      <label className="font-poppins text-sm text-primary-light-gray">
                        {langValue.i_have_read}{' '}
                        <span
                          className="font-poppins text-sm text-primary-orange cursor-pointer hover:underline"
                          onClick={openPopup}
                        >
                          {langValue.t_o_u}
                        </span>
                      </label>
                    </div>
                    <button
                      type="submit"
                      onClick={sendInquiryForm}
                      disabled={
                        agree == false
                          ? true
                          : agree === true
                          ? false
                          : isLoading === true
                          ? true
                          : false
                      }
                      className={` text-white h-9 w-full rounded-md uppercase font-poppins text-base font-bold bg-primary-orange ${
                        agree
                          ? 'opacity-100'
                          : !agree
                          ? 'opacity-80'
                          : isLoading === false
                          ? 'opacity-100'
                          : 'opacity-80'
                      }`}
                    >
                      {isLoading ? <div className="small-spinner" /> : langValue.submit}
                    </button>
                  </form>
                </div>
                {isPopupOpen && <TermsOfUse openPopup={openPopup} lang={props.lang} />}
              </section>
              {/* end inquiry form */}
            </main>
            <aside className="col-span-1 flex flex-col gap-y-7 w-full h-full">
              <div className="flex flex-col gap-y-6 h-max w-full bg-white">
                {!isImageReady && <SkeletonLoading />}
                <Image
                  layout="responsive"
                  width={1}
                  height={1}
                  onLoadingComplete={handleImageLoad}
                  alt="thumbnail"
                  src={tour.galleries ? tour.galleries[0].image : ''}
                  className="w-full h-[271px] bg-cover bg-no-repeat"
                />
                <div className="py-6 px-5">
                  <h2 className="text-primary-gray text-2xl font-poppins font-medium mb-2">
                    {tour.name}
                  </h2>
                  <div className="w-full mb-4">
                    <p className="text-primary-gray text-base font-poppins font-normal">
                      {tour.detail.summary}
                    </p>
                  </div>
                  <div className="flex flex-col gap-y-2 justify-center items-end mb-3">
                    <p className="text-primary-light-gray font-poppins text-base font-normal">
                      {langValue.start_from}
                    </p>
                    <p className="text-[#FDB714] font-poppins text-base font-normal">
                      {formatPrice(tour.rate, props.currency)}
                    </p>
                  </div>
                  <div className="flex flex-col gap-y-3 mb-7">
                    <button
                      className="h-10 w-full bg-primary-orange text-white font-poppins text-lg font-medium rounded-md"
                      onClick={scrollToForm}
                    >
                      {langValue.reservation_inquiry}
                    </button>
                    <button className="h-10 w-full bg-green-whatsapp text-white font-poppins text-lg font-medium rounded-md flex justify-center items-center">
                      <div className="flex items-center">
                        <FaWhatsapp className="text-white text-4xl pr-4" /> {langValue.contact_us}
                      </div>
                    </button>
                  </div>
                  <div className="flex justify-center">
                    <div className="flex flex-col gap-y-2 w-max">
                      <div className="flex flex-row gap-x-2 items-center">
                        <img src="/icons/blue-check.webp" alt="check" className="pt-1" />{' '}
                        <p className="text-primary-gray font-poppins text-base font-light whitespace-nowrap">
                          {langValue.best_deal}
                        </p>
                      </div>
                      <div className="flex flex-row gap-x-2 items-center">
                        <img src="/icons/blue-check.webp" alt="check" className="pt-1" />{' '}
                        <p className="text-primary-gray font-poppins text-base font-light whitespace-nowrap">
                          {langValue.personalized_experience}
                        </p>
                      </div>
                      <div className="flex flex-row gap-x-2 items-center">
                        <img src="/icons/blue-check.webp" alt="check" className="pt-1" />{' '}
                        <p className="text-primary-gray font-poppins text-base font-light whitespace-nowrap">
                          {langValue.complimentary_services}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* recommendation */}
              <div className="flex flex-col bg-[#FEFEFE] px-11 py-5 w-full h-full md:h-[80vh] shadow-[-1px_0px_12px_0px_rgba(0,0,0,0.3)] md:sticky md:top-[7.5rem]">
                <h3 className="text-primary-gray font-poppins text-[20px] font-medium px-2 pb-2">
                  {langValue.rec_tour}
                </h3>
                <Divider width={'full'} />
                <div className="flex flex-col gap-y-3 p-2 overflow-y-auto custom-scrollbar">
                  {recommend.length ? (
                    recommend.slice(0, 4).map((item, index) => (
                      <>
                        <RecommendCard key={index} data={item} page={'tours'} />
                        {index + 1 !== [1, 2, 3, 4].length && <Divider width={'full'} />}
                      </>
                    ))
                  ) : (
                    <p className="text-primary-light-gray text-center pt-10">
                      {langValue.no_data_found}
                    </p>
                  )}
                </div>
              </div>
              {/* end recommendation */}
            </aside>
          </div>
        </div>
      </div>
      <Footer />
      {isSuccess && (
        <PrimaryModal
          handleClick={handleClose}
          title={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.tour.title}
          p1={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.tour.p1}
          p2={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.tour.p2}
          p3={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.tour.p3}
          p4={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.tour.p4}
          lang={props.lang}
        />
      )}
    </>
  )
}

export default TourDetail
