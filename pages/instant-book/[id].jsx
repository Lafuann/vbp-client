import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { TfiLocationPin } from 'react-icons/tfi'
import React, { useEffect, useRef, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import Divider from '@/components/utils/divider'
import RecommendCard from '@/components/card/recommendCard'
import Slider from 'react-slick'
import { BiChevronLeft, BiChevronRight } from 'react-icons/bi'
import { useKeenSlider } from 'keen-slider/react'
import Link from 'next/link'
import Flatpickr from 'react-flatpickr'
import parse from 'html-react-parser'
import axios from 'axios'
import { GuestDropdown } from '@/components/utils/dropdown'
import { format, differenceInDays, parseISO, addDays } from 'date-fns'
import Iframe from 'react-iframe'
import Image from 'next/image'
import { formatPrice } from '@/lib/currency'
import Swal from 'sweetalert2'
import { VscChevronRight, VscChevronLeft } from 'react-icons/vsc'
import 'keen-slider/keen-slider.min.css'
import { TagComponent } from '@/components/utils/button'
import { currentLang } from '@/language/language'
import TermsOfUse from '@/components/modal/termsOfUse'
import PrimaryModal from '@/components/modal/Modal'
import { currentLangModal } from '@/language/modal/lang-modal'
import flatpickr from 'flatpickr'
import { FaRegCircleCheck } from 'react-icons/fa6'
import { AiOutlineCloseCircle } from 'react-icons/ai'
import ICAL from 'ical.js'
import SkeletonLoading from '@/components/SkeletonLoading'

export const getServerSideProps = async context => {
  const props = {
    id: context.query.id,
    data: [],
    prerecommend: [],
    lang: context.query && context.query.lang ? context.query.lang : 'en',
    currency: context.query && context.query.currency ? context.query.currency : 'IDR',
    currency_rate: null,
    icsData: null,
  }

  await axios
    .get(
      `${process.env.base_url}/villa/${props.id}?lang=${props.lang}${
        props.currency != 'IDR' ? `&currency=${props.currency}` : ''
      }`,
    )
    .then(async res => {
      const data = res.data.data
      props.data = data
      axios
        .get(
          `${process.env.base_url}/villas?location_slug=${data.location_data.location_slug}&bedrooms=${data.num_bedrooms}&limit=4&type_villa=all`,
        )
        .then(res => {
          const result = res.data.data.filter(itm => itm.id !== data.id)
          props.prerecommend = result
        })
        .catch(err => {
          props.prerecommend = null
        })
      if (data.source === 'system' && data.type === 'instant' && data.api_link) {
        try {
          const response = await fetch(data.api_link)
          props.icsData = await response.text()
        } catch {
          props.icsData = null
        }
      }
    })
    .catch(err => {
      console.log('err', err)
      props.data = null
    })

  await axios
    .get(
      `${process.env.base_url}/currencies${
        props.currency != 'IDR' ? `?name=${props.currency}` : ''
      }`,
    )
    .then(res => {
      props.currency_rate = res.data.data[0]
    })
    .catch(err => {
      props.currency_rate = null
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

const InstantDetail = props => {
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
  const [villa, setVilla] = useState(props.data ? props.data : null)
  const [recommend, setRecommend] = useState(props.prerecommend ? props.prerecommend : null)
  const [tab, setTab] = useState('desc')
  const carousel = useRef(null)
  const checkInRef = useRef()
  const checkOutRef = useRef()
  const [headline, setHeadline] = useState(1)
  const [agree, setAgree] = useState(false)
  const [errors, setErrors] = useState({
    fullname: '',
    email: '',
    phone: '',
    adults: '',
    children: '',
    total_guest: '',
    check_in: '',
    check_out: '',
    agree: '',
  })
  const [values, setValues] = useState({
    fullname: '',
    email: '',
    phone: '',
    adults: null,
    children: null,
    infants: null,
    notes: null,
    raw_check_in_date: '',
    raw_check_out_date: '',
    range: [],
    check_in: '', // contoh : 2023-10-21 00:00:00 (khusus villa),
    check_out: '', // contoh : 2023-10-21 00:00:00 (khusus villa),
    total_night: 0,
    requiredRoom: 0,
    price: 0,
  })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const minCheckoutDate = values.raw_check_in_date && addDays(values.raw_check_in_date, 1)
  const [collections, setCollections] = useState(null)
  const [features, setFeatures] = useState(null)
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [dataICS, setDataICS] = useState(null)
  const [checkAvaibility, setCheckAvaibility] = useState({
    message: '',
    status: false,
    is_available: false,
  })
  const [isImageReady, setIsImageReady] = useState(false)

  function handleImageLoad() {
    setIsImageReady(true)
  }

  const parseICS = icsData => {
    const events = []
    const lines = icsData.split('\n')

    let currentEvent = null
    for (const line of lines) {
      if (line.startsWith('BEGIN:VEVENT')) {
        currentEvent = {}
      } else if (line.startsWith('END:VEVENT')) {
        if (currentEvent) {
          events.push(currentEvent)
        }
        currentEvent = null
      } else if (currentEvent) {
        const [key, value] = line.split(':')
        currentEvent[key] = value
      }
    }

    return events.map(event => ({
      title: event.SUMMARY,
      start: new Date(
        event.DTSTART.replace(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z/, '$1-$2-$3T$4:$5:$6Z'),
      ),
      end: new Date(
        event.DTEND.replace(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z/, '$1-$2-$3T$4:$5:$6Z'),
      ),
    }))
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
      setHeadline(villa?.gallery[index]?.image)
    }
  }

  const moveNext = index => {
    if (selectedIndex < villa?.gallery?.length - 1) {
      setSelectedIndex(index)
      setHeadline(villa?.gallery[index]?.image)
    }
  }

  const changeHeadline = (val, index) => {
    setSelectedIndex(index)
    setHeadline(val)
  }

  const swtichTab = value => {
    setTab(value)
  }

  const handleChange = e => {
    const { name, value } = e.target
    setValues({
      ...values,
      [name]: value,
    })
  }

  const handleChangeCI = e => {
    setValues({
      ...values,
      check_in: e.target.value,
    })
  }

  const handleChangeCO = e => {
    setValues({
      ...values,
      check_out: e.target.value,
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
    const newErrors = {}
    const maxGuest = villa.num_bedrooms * 2
    const totalGuest = values.adults + values.children
    e.preventDefault()
    if (!values.check_in) {
      newErrors.check_in = 'Check-in is required'
    }
    if (!values.check_out) {
      newErrors.check_out = 'Check-out is required'
    }
    if (!values.fullname) {
      newErrors.fullname = 'Name is required!'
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
      newErrors.adults = 'Adults is required'
    }
    if (values.children && values.children <= 0) {
      newErrors.children = 'Number of children cannot be less than 0'
    } 
    if (totalGuest > maxGuest) {
      newErrors.total_guest = `This villa can only accommodate a total of ${maxGuest} guests.`
    }
    if (agree === false) {
      newErrors.agree = 'Please check the terms of use'
    }

    setErrors(newErrors)

    if (Object.values(newErrors).some(error => error !== '')) {
      const formElement = document.getElementById('form')
      setIsLoading(false)
      if (formElement) {
        formElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }

      setIsLoading(false)
    } else {
      const data = {
        name: values.fullname,
        email: values.email,
        phone: values.phone,
        ref_type: 'villa', // villa,enhance,tour
        ref_code: `${props.data.id}`,
        adults: values.adults ?? 0,
        children: values.children ?? 0,
        infants: values.infants ?? 0,
        type: 'instant', //instant,manual
        notes: values.notes,
        reservation_date: '',
        check_in: format(values.raw_check_in_date, 'yyyy-MM-dd HH:mm:ss'), // contoh : 2023-10-21 00:00:00 (khusus villa),
        check_out: format(values.raw_check_out_date, 'yyyy-MM-dd HH:mm:ss'), // contoh : 2023-10-21 00:00:00 (khusus villa),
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

  const filterBedroom = total => {
    return Math.ceil(total / 2)
  }

  const handleChangeGuest = val => {
    const total = val.adults + val.childrens
    const kamarDibutuhkan = filterBedroom(total)
    setValues({
      ...values,
      requiredRoom: kamarDibutuhkan,
      adults: val.adults,
      children: val.childrens,
      infants: val.infants,
    })
  }

  useEffect(() => {
    if (villa) {
      if (villa.rate) {
        if (props.currency_rate && props.currency != 'IDR') {
          const result = villa.rate[0].rate * props.currency_rate.rate
          setValues({ ...values, price: result })
        } else {
          setValues({ ...values, price: villa.rate[0].rate })
        }
      }
    }
  }, [villa, props.currency_rate])

  useEffect(() => {
    if (props.icsData) setDataICS(parseICS(props.icsData))
  }, [props.icsData])

  // onchange function for checkin checkout date
  useEffect(() => {
    if (villa)
      if (villa.source === 'farsight') {
        // apabila data villa dari farsight
        flatpickr(checkInRef.current, {
          dateFormat: 'd-m-Y',
          minDate: 'today',
          onChange: function (selectedDates, dateStr, instance) {
            setErrors({ ...errors, check_in: '' })
            setValues({ ...values, check_in: dateStr, raw_check_in_date: selectedDates[0] })
          },
        })
        flatpickr(checkOutRef.current, {
          dateFormat: 'd-m-Y',
          minDate: values.check_in ? minCheckoutDate : 'today',
          onChange: function (selectedDates, dateStr, instance) {
            if (!values.check_in) {
              setErrors({
                ...errors,
                check_in:
                  props.lang &&
                  currentLang.find(itm => itm.key === props.lang).data.fill_check_in_first,
              })
            } else {
              setValues({ ...values, check_out: dateStr, raw_check_out_date: selectedDates[0] })
              setCheckAvaibility({ ...checkAvaibility, status: true })
              axios
                .get(
                  `${process.env.base_url}/villa/avail/${villa.id}?start_date=${format(
                    values.raw_check_in_date,
                    'yyyy-MM-dd',
                  )}&end_date=${format(selectedDates[0], 'yyyy-MM-dd')}`,
                )
                .then(res => {
                  setCheckAvaibility({ ...checkAvaibility, status: false })
                  if (res.data.data.is_available) {
                    setCheckAvaibility({
                      ...checkAvaibility,
                      is_available: true,
                      message:
                        props.lang &&
                        currentLang.find(itm => itm.key === props.lang).data
                          .villa_available_farsight,
                    })
                  } else {
                    setCheckAvaibility({
                      ...checkAvaibility,
                      is_available: false,
                      message:
                        props.lang &&
                        currentLang.find(itm => itm.key === props.lang).data.villa_booked_farsight,
                    })
                  }
                })
                .catch(err => {
                  console.log('err', err)
                  setCheckAvaibility({ ...checkAvaibility, status: false })
                })
            }
          },
        })
      } else if (villa.source === 'system' && villa.type === 'instant' && dataICS) {
        // apabila data villa dari icals
        const disabledDates = []
        const getDatesBetweenRange = (startDate, endDate) => {
          const dates = []
          let currentDate = new Date(startDate)

          while (currentDate <= new Date(endDate)) {
            dates.push(new Date(currentDate))
            currentDate.setDate(currentDate.getDate() + 1)
          }

          return dates
        }
        dataICS
          .filter(itm => itm.title.toLowerCase() === 'reservation')
          .forEach(reservation => {
            const startDate = new Date(reservation.start)
            const endDate = new Date(reservation.end)

            const datesInRange = getDatesBetweenRange(startDate, endDate)
            disabledDates.push(...datesInRange)
          })

        flatpickr(checkInRef.current, {
          dateFormat: 'd-m-Y',
          minDate: 'today',
          onChange: function (selectedDates, dateStr, instance) {
            setValues({ ...values, check_in: dateStr, raw_check_in_date: selectedDates[0] })
          },
          disable: disabledDates,
        })
        flatpickr(checkOutRef.current, {
          dateFormat: 'd-m-Y',
          minDate: values.check_in ? minCheckoutDate : 'today',
          onChange: function (selectedDates, dateStr, instance) {
            setValues({ ...values, check_out: dateStr, raw_check_out_date: selectedDates[0] })
          },
          disable: disabledDates,
        })
      } else {
        // apabila data villa bertipe instant manual booking
        const enabledDates = villa.rate
          .filter(itm => itm.status === 0)
          .map(item => ({
            from: format(new Date(item.start_date), 'dd-MM-yyyy'),
            to: format(new Date(item.end_date), 'dd-MM-yyyy'),
          }))
        flatpickr(checkInRef.current, {
          dateFormat: 'd-m-Y',
          minDate: 'today',
          onChange: function (selectedDates, dateStr, instance) {
            setValues({ ...values, check_in: dateStr, raw_check_in_date: selectedDates[0] })
          },
          enable: enabledDates,
        })
        flatpickr(checkOutRef.current, {
          dateFormat: 'd-m-Y',
          minDate: values.check_in ? minCheckoutDate : 'today',
          onChange: function (selectedDates, dateStr, instance) {
            setValues({ ...values, check_out: dateStr, raw_check_out_date: selectedDates[0] })
          },
          enable: enabledDates,
        })
      }
  }, [villa, values, minCheckoutDate])
  // end onchange function for checkin checkout date

  useEffect(() => {
    if (villa) {
      try {
        let tempCollections = JSON.parse(villa.detail[0].json_collections)
        let tempFeatures = JSON.parse(villa.detail[0].json_advance_features)
        if (typeof tempCollections === 'object') {
          setCollections(tempCollections)
        }
        if (typeof tempFeatures === 'object') {
          setFeatures(tempFeatures)
        }
      } catch {
        let tempCollections = villa.detail[0].json_collections
        let tempFeatures = villa.detail[0].json_advance_features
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
    if (values.check_in && values.check_out) {
      const calculateTotalPrice = (startDate, endDate) => {
        const startDateTime = new Date(startDate).getTime()
        const endDateTime = new Date(endDate).getTime()
        const oneDay = 24 * 60 * 60 * 1000 // Satu hari dalam milidetik

        let totalPrice = 0

        // Iterasi melalui rentang tanggal pemesanan
        for (let currentDate = startDateTime; currentDate < endDateTime; currentDate += oneDay) {
          const currentDateObj = new Date(currentDate)
          const currentDateFormatted = currentDateObj.toISOString().split('T')[0]

          // Cek apakah ada data ketersediaan pada tanggal tertentu
          const availability = villa.rate.find(
            item =>
              item.start_date <= currentDateFormatted && item.end_date >= currentDateFormatted,
          )

          // Jika ada data ketersediaan, tambahkan ke total harga
          if (availability && props.currency != 'IDR') {
            totalPrice += parseFloat(availability.rate * props.currency_rate.rate)
          } else {
            totalPrice += parseFloat(availability.rate)
          }
        }

        return totalPrice
      }

      setValues({
        ...values,
        price: calculateTotalPrice(
          format(values.raw_check_in_date, 'yyyy-MM-dd'),
          format(values.raw_check_out_date, 'yyyy-MM-dd'),
        ),
        total_night: Math.floor(
          (values.raw_check_out_date - values.raw_check_in_date) / (1000 * 60 * 60 * 24),
        ),
      })
    }
  }, [values.check_in, values.check_out])

  useEffect(() => {
    if (villa && villa.gallery) {
      setSelectedIndex(0)
      setHeadline(villa.gallery[0]?.image)
    }
  }, [villa])

  useEffect(() => {
    function fetchData() {
      if (!props.data)
        axios
          .get(
            `${process.env.base_url}/villa/${props.id}?lang=${props.lang}${
              props.currency != 'IDR' ? `&currency=${props.currency}` : ''
            }`,
          )
          .then(res => {
            const data = res.data.data
            setVilla(data)
          })
          .catch(err => {
            setVilla(null)
          })

      if (props.data && !props.prerecommend.length)
        axios
          .get(
            `${process.env.base_url}/villas?location_slug=${
              props.data.location_data.location_slug
            }&bedrooms=${props.data.num_bedrooms}&limit=4&type_villa=all&lang=${props.lang}${
              props.currency != 'IDR' ? `&currency=${props.currency}` : ''
            }`,
          )
          .then(res => {
            const result = res.data.data.filter(itm => itm.id !== props.data.id)
            setRecommend(result)
          })
          .catch(err => {
            console.log('err', err)
            setRecommend(null)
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
                <a className="text-end col-span-1 text-base font-poppins font-normal text-primary-gray">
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
                          {villa.gallery &&
                            villa.gallery.map((item, index) => (
                              <div
                                className={`keen-slider__slide number-slide${index + 1}`}
                                key={index}
                              >
                                {!isImageReady && <SkeletonLoading />}
                                <Image
                                  src={item.image ?? ''}
                                  alt="thumbnail"
                                  layout="fill"
                                  onLoadingComplete={handleImageLoad}
                                  loading="lazy"
                                  // width={12}
                                  // height={8}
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
                                instanceRef.current.track.details?.slides.length - 1
                              }
                            />
                          </>
                        )}
                      </div>
                    </>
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
                                url={`/instant-book?advance=${key}&lang=${props.lang}&currency=${props.currency}`}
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
                          className={`px-4 py-2 cursor-pointer text-center flex justify-center items-center ${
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
                          className={`px-4 py-2 cursor-pointer text-center flex justify-center items-center ${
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
                          className={`px-4 py-2 cursor-pointer text-center flex justify-center items-center ${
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
                              {villa && villa.detail ? parse(villa.detail[0].description) : ''}
                            </div>
                          </div>
                        ) : tab === 'terms' ? (
                          <div className="bg-white w-full min-h-[500px] py-8 px-11 font-poppins text-base text-primary-gray">
                            <div className="text-primary-gray font-light leading-[30px] text-base text-justify styled-list custom-paragraph">
                              {villa && villa?.detail
                                ? parse(villa.detail[0].term_and_condition)
                                : ''}
                            </div>
                          </div>
                        ) : (
                          <div className="bg-white w-full min-h-max font-poppins text-base text-primary-gray">
                            <div className="bg-white w-full h-max font-poppins text-base text-primary-gray">
                              <Iframe url={villa?.maps_link ?? ''} width="100%" height="500px" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    {/* end main content */}
                  </div>
                </main>
                <aside className="col-span-1">
                  <div className="flex flex-col gap-y-7 w-full h-full">
                    <div className="flex flex-col h-max w-full bg-white">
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
                      <div className="pb-6 px-5 relative pt-11">
                        {checkAvaibility.status ? (
                          <div className="absolute w-full h-full bg-gray-800 bg-opacity-40 top-0 left-0 flex justify-center items-start pt-[232px] z-10">
                            <div className="flex gap-1 justify-center items-center">
                              <div className="small-spinner" />
                              <p className="text-white text-lg font-medium font-poppins text-center">
                                Checking villa availability...
                              </p>
                            </div>
                          </div>
                        ) : (
                          ''
                        )}
                        <h2 className="relative text-primary-gray text-2xl font-poppins font-medium mb-2">
                          <div id="form" className="h-1 w-full absolute -top-10" />
                          {villa ? villa.name : ''}
                        </h2>
                        <div className="flex gap-x-3 mb-3">
                          <div className="flex flex-row gap-x-2 items-center">
                            <TfiLocationPin className="text-black" />
                            <p className="font-poppins text-sm text-primary-light-gray font-normal">
                              {villa ? villa.location_data.location_name : 'Unknown'}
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
                        <div className="w-full h-max p-2 grid grid-cols-2 gap-2 bg-white border border-primary-light-gray-2">
                          <div className="col-span-1 flex flex-col gap-3 custom-date-picker">
                            <p className="font-medium font-poppins text-base text-primary-light-gray capitalize">
                              {props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.checkin}
                            </p>

                            <input
                              value={values.check_in}
                              onChange={handleChangeCI}
                              id="checkin"
                              type="text"
                              ref={checkInRef}
                              placeholder="add dates"
                              className="w-full pt-2 bg-white font-poppins text-sm font-light"
                            />
                            {errors.check_in && (
                              <p className="text-sm text-red-500">{errors.check_in}</p>
                            )}
                          </div>
                          <div className="col-span-1 flex flex-col gap-3 custom-date-picker">
                            <p className="font-medium font-poppins text-base text-primary-light-gray capitalize">
                              {props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.checkout}
                            </p>
                            <input
                              value={values.check_out}
                              onChange={handleChangeCO}
                              id="checkout"
                              type="text"
                              ref={checkOutRef}
                              placeholder="add dates"
                              className="w-full bg-white pt-2 font-poppins text-sm font-light"
                            />
                            {errors.check_out && (
                              <p className="text-sm text-red-500">{errors.check_out}</p>
                            )}
                          </div>
                          {checkAvaibility.message && checkAvaibility.status === false ? (
                            <div className="col-span-2 flex gap-1">
                              {checkAvaibility.is_available ? (
                                <FaRegCircleCheck size={'23px'} className="text-green-whatsapp" />
                              ) : (
                                <AiOutlineCloseCircle size={'25px'} className="text-red-500" />
                              )}
                              <p
                                className={`${
                                  checkAvaibility.is_available
                                    ? 'text-green-whatsapp'
                                    : 'text-red-500'
                                } text-sm`}
                              >
                                {checkAvaibility.message}
                              </p>
                            </div>
                          ) : (
                            ''
                          )}
                        </div>
                        <div className="w-full h-max p-2 grid grid-cols-1 bg-[#F5F5F5] border border-primary-light-gray-2">
                          <div className="col-span-1 flex items-center gap-2">
                            <p className="font-poppins text-primary-light-gray text-sm pr-3">
                              {props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.from}
                            </p>
                            <p className="text-[#FDB714] font-poppins text-[20px] font-bold">
                              {formatPrice(values.price, props.currency)}
                            </p>
                            <p className="font-poppins text-primary-light-gray text-sm">
                              /{values.total_night > 0 ? ' ' + values.total_night : ''}{' '}
                              {props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.nights}
                            </p>
                          </div>
                        </div>
                        <div className="w-full h-max p-2 grid grid-cols-1 bg-[#F5F5F5] border border-primary-light-gray-2">
                          <div className="col-span-1 flex flex-col gap-3">
                            <p className="font-poppins text-[#7C7C7C] text-sm">
                              {props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data
                                  .desc_guest_instant_1}{' '}
                              <br />
                              {props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data
                                  .desc_guest_instant_2}
                            </p>
                          </div>
                        </div>

                        <form className="flex flex-col gap-2 bg-white mt-5 mb-6 font-poppins">
                          {errors.total_guest && (
                            <div className="flex justify-center w-full p-2 bg-red-500 rounded-lg">
                              <p className="text-sm text-white">{errors.total_guest}</p>
                            </div>
                          )}
                          <div className="flex flex-col gap-1">
                            <input
                              name="fullname"
                              type="text"
                              className="py-2 border-b border-b-[#898A89] w-full h-max"
                              placeholder={
                                props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.fullname
                              }
                              value={values.fullname}
                              onChange={handleChange}
                            />
                            {errors.fullname && (
                              <p className="text-sm text-red-500">{errors.fullname}</p>
                            )}
                          </div>
                          <div className="flex flex-col gap-1">
                            <input
                              name="email"
                              type="text"
                              className="py-2 border-b border-b-[#898A89] w-full h-max"
                              placeholder={
                                props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.email
                              }
                              value={values.email}
                              onChange={handleChange}
                            />
                            {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                          </div>
                          <div className="flex flex-col gap-1">
                            <input
                              name="phone"
                              type="text"
                              className="py-2 border-b border-b-[#898A89] w-full h-max"
                              placeholder={
                                props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.wa_number_2
                              }
                              value={values.phone}
                              onChange={handleChange}
                            />
                            {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
                          </div>
                          <div className="flex flex-col gap-1 w-full">
                            <GuestDropdown
                              adult={values.adults}
                              child={values.children}
                              infant={values.infants}
                              onChange={val => handleChangeGuest(val)}
                              buttonStyle={
                                'text-start py-2 border-b border-b-[#898A89] w-full h-max'
                              }
                              placeholder={
                                props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data.guests
                              }
                              className={'bg-white'}
                              placeholderStyle={'text-placeholder-guest !font-normal'}
                            />
                            {errors.adults && (
                              <p className="text-sm text-red-500">{errors.adults}</p>
                            )}
                            {errors.children && (
                              <p className="text-sm text-red-500">{errors.children}</p>
                            )}
                          </div>
                          <div className="flex flex-col gap-1">
                            <textarea
                              name="notes"
                              value={values.notes}
                              rows="2"
                              className="py-2 border-b border-b-[#898A89] w-full h-max"
                              placeholder={
                                props.lang &&
                                currentLang.find(itm => itm.key === props.lang).data
                                  .notes_placeholder_instant
                              }
                              onChange={handleChange}
                            />
                          </div>
                          <div className="flex flex-col gap-1">
                            <div className="flex gap-1 w-full h-max mt-3">
                              <input
                                type="checkbox"
                                name="agree"
                                className="cursor-pointer"
                                id="agree"
                                checked={agree}
                                onChange={e => setAgree(e.target.checked)}
                              />
                              <label className="text-primary-light-gray text-xs">
                                {props.lang &&
                                  currentLang.find(itm => itm.key === props.lang).data.i_have_read}

                                <span
                                  className="text-primary-orange pl-1 hover:underline cursor-pointer"
                                  onClick={openPopup}
                                >
                                  {props.lang &&
                                    currentLang.find(itm => itm.key === props.lang).data.t_o_u}
                                  .
                                </span>
                              </label>
                            </div>
                            {errors.agree && <p className="text-sm text-red-500">{errors.agree}</p>}
                          </div>
                        </form>

                        <div className="flex flex-col gap-y-3 mb-7">
                          <button
                            disabled={isLoading === true ? true : false}
                            className={`h-10 w-full bg-primary-orange ${
                              isLoading === false ? 'opacity-100' : 'opacity-80'
                            } text-white font-poppins text-lg font-medium rounded-md`}
                            onClick={sendInquiryForm}
                          >
                            {isLoading ? (
                              <div className="small-spinner" />
                            ) : (
                              props.lang &&
                              currentLang.find(itm => itm.key === props.lang).data.reserve
                            )}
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
                            currentLang.find(itm => itm.key === props.lang).data
                              .our_favorite_villas}
                        </h3>
                        <Divider width={'full'} />
                      </div>
                      <div className="flex flex-col gap-y-3 p-2 overflow-y-auto custom-scrollbar ml-11 pr-11">
                        {recommend.length ? (
                          recommend.slice(0.4).map((item, index) => (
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
                </aside>
              </div>
            </div>
          </div>
          {isPopupOpen && <TermsOfUse openPopup={openPopup} lang={props.lang} />}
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

      <Footer />
      {isSuccess && (
        <PrimaryModal
          handleClick={handleClose}
          title={
            props.lang && currentLangModal.find(itm => itm.key === props.lang).data.instant.title
          }
          p1={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.instant.p1}
          p2={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.instant.p2}
          p3={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.instant.p3}
          p4={props.lang && currentLangModal.find(itm => itm.key === props.lang).data.instant.p4}
          lang={props.lang}
        />
      )}
    </>
  )
}

export default InstantDetail
