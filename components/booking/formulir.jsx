import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { RiHotelBedLine } from 'react-icons/ri'
import ReCAPTCHA from 'react-google-recaptcha'
import TermsAndConditionId from '@/components/modal/termsAndConditionId'
import Footer from '../Footer'
import { format, parseISO } from 'date-fns'
import { en } from 'date-fns/locale'
import axios from 'axios'
import Swal from 'sweetalert2'
import { formatPrice } from '@/lib/currency'
import { language } from '@/language/pages/lang-formulir'
import SkeletonLoading from '../SkeletonLoading'

function Formulir({ id, data, lang, currency }) {
  const info = data?.data.info
  const summary = data?.data.summary
  const info_product = data?.data.product_info
  const [isLoad, setIsLoad] = useState(false)
  const [recaptchaValue, setRecaptchaValue] = useState(null)
  const now = new Date()
  const today = now.toISOString().slice(0, 16)
  const [code, setCode] = useState('')
  const [voucher, setVoucher] = useState()
  const [success, setSuccess] = useState(false)
  const [agree, setAgree] = useState(false)

  const [checkedItems, setCheckedItems] = useState({
    growth: false,
    disorder: false,
    motorDevelopment: false,
    mentalHealth: false,
    cognitiveMaturity: false,
    careAndIntervention: false,
    parentAndEducatorDecisions: false,
  })

  const [values, setValues] = useState({
    first_name: '', //'Test Villa API',
    last_name: '',
    email: info?.email ?? '', //'indra.gunanda@gmail.com',
    phone: info?.phone ?? '', //'628996926184',
    country: '', //'IDR',
    state: '', //'as',
    city: '', //'as',
    zip_code: '', //'as',
    estimated_arrival_time: '', //'2020-09-10 11:00:00',
    special_request: info?.notes ?? '', //'test',
    time: '',
  })

  const [errors, setErrors] = useState({
    first_name: '', //'Test Villa API',
    last_name: '',
    email: '', //'indra.gunanda@gmail.com',
    phone: '', //'628996926184',
    country: '', //'IDR',
    state: '', //'as',
    city: '', //'as',
    zip_code: '', //'as',
    estimated_arrival_time: '', //'2020-09-10 11:00:00',
    special_request: '', //'test',
    time: '',
  })

  const handleCheckboxChange = name => {
    setCheckedItems(prevItems => ({
      ...prevItems,
      [name]: !prevItems[name],
    }))
  }

  const convertMinDate = data => {
    const date = new Date(data)
    const year = date.getFullYear()
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const day = date.getDate().toString().padStart(2, '0')
    const hours = date.getHours().toString().padStart(2, '0')
    const minutes = date.getMinutes().toString().padStart(2, '0')
    return `${year}-${month}-${day}T${hours}:${minutes}`
  }

  const minDate = convertMinDate(info?.check_in)
  // format(values.estimated_arrival_time, 'yyyy-MM-dd HH:mm:ss')

  const canSubmit = Object.values(checkedItems).some(item => item)

  const [isPopupOpen, setIsPopupOpen] = useState(false)

  const openPopup = () => {
    setIsPopupOpen(!isPopupOpen)
  }

  const handleChangeTime = e => {
    const { value } = e.target
    const checkinDate = info?.check_in
    const combineDateTime = `${checkinDate.split('T')[0]}T${value}:00.000Z`
    setValues({
      ...values,
      time: value,
      estimated_arrival_time: combineDateTime,
    })
  }

  const isNumberValid = number => {
    const numberRegex = /^[0-9]+$/
    return numberRegex.test(number)
  }

  const handlePayNow = async e => {
    e.preventDefault()
    const newErrors = {}

    if (!values.first_name) {
      newErrors.first_name = 'First Name is required'
    }
    if (!values.last_name) {
      newErrors.last_name = 'Last Name is required'
    }
    if (!values.phone) {
      newErrors.phone = 'Phone is required'
    } else if (!isNumberValid(values.phone)) {
      newErrors.phone = 'Phone must be number'
    }
    if (!values.country) {
      newErrors.country = 'Country is required'
    }
    if (!values.state) {
      newErrors.state = 'Province is required'
    }
    if (!values.city) {
      newErrors.city = 'City is required'
    }
    if (!values.zip_code) {
      newErrors.zip_code = 'Zip Code is required'
    }
    if (!values.time) {
      newErrors.time = 'Estimated Arrival Time is required'
    }
    // if (!values.special_request) {
    //   newErrors.special_request = 'Special Request is required'
    // }

    setErrors(newErrors)

    if (Object.values(newErrors).some(error => error !== '')) {
      const formElement = document.getElementById('form')
      // setIsLoading(false)
      if (formElement) {
        formElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }
      // setIsLoading(false)
    } else {
      if (recaptchaValue) {
        // Lakukan tindakan yang sesuai jika reCAPTCHA diverifikasi
        if (isLoad === false) {
          setIsLoad(true)
          const parsedDate = parseISO(values.estimated_arrival_time)
          const data = {
            first_name: values.first_name,
            last_name: values.last_name,
            email: values.email,
            phone: values.phone,
            country: values.country,
            state: values.state,
            city: values.city,
            zip_code: values.zip_code,
            estimated_arrival_time: format(parsedDate, 'yyyy-MM-dd HH:mm:ss'),
            special_request: values.special_request,
          }
          await axios
            .post(`${process.env.base_url}/payment/${id}`, data)
            .then(async res => {
              setIsLoad(false)
              const token = res.data.data.token
              if (token) {
                await snap.pay(token, {
                  onSuccess: function () {
                    setSuccess(true)
                    Swal.fire({
                      icon: 'success',
                      title: `Payment Successful!!`,
                      html: `<center><p>Thank you for your payment.</p></center>`,
                      showCancelButton: false,
                      confirmButtonText: 'Go to Home',
                    }).then(res => {
                      if (res.isConfirmed) {
                        window.location.href = `/?lang=${lang}&currency=${currency}`
                      } else if (res.isDismissed) {
                        window.location.href = `/?lang=${lang}&currency=${currency}`
                      }
                    })
                  },
                  onPending: function () {
                    Swal.fire({
                      icon: 'info',
                      title: 'Your transaction is pending!',
                      text: `Please wait for the admin to confirm your payment`,
                    })
                  },
                  onError: function () {
                    Swal.fire({
                      icon: 'error',
                      title: 'Your transaction is failed!',
                      text: `Something went wrong! Please try again.`,
                    })
                  },
                  onClose: function () {
                    Swal.fire({
                      icon: 'warning',
                      title: 'Your payment has been postponed!',
                      text: `You can make a payment again using the payment link in your email.`,
                    })
                  },
                })
              }
            })
            .catch(err => {
              setIsLoad(false)
              Swal.fire({
                icon: 'error',
                title: 'Something went wrong',
                text: 'Please check your data again or try again later',
                showCancelButton: false,
              })
            })
        }
      } else {
        // Tindakan jika reCAPTCHA tidak diverifikasi
        Swal.fire({
          icon: 'error',
          title: 'User not verivied the reCAPTCHA',
          text: 'Please check the reCAPTCHA',
          showCancelButton: false,
        })
      }
    }
  }

  const handleRecaptchaChange = value => {
    setRecaptchaValue(value)
  }

  const handleApplyVoucher = e => {
    e.preventDefault()
    axios
      .post(`${process.env.base_url}/payment-voucher`, {
        booking_code: id,
        voucher_code: code,
      })
      .then(res => {
        setVoucher(res.data.data)
        Swal.fire({
          icon: 'success',
          title: 'Voucher applied!',
        })
      })
      .catch(err => {
        Swal.fire({
          icon: 'error',
          title: err?.response.data.message ?? 'Failed to apply voucher',
        })
      })
  }

  return (
    <>
      <div className="flex sm:flex justify-center items-center flex-col gap-y-5 bg-form bg-no-repeat bg-cover w-full h-[250px] sm:h-[300px] lg:h-[500px]  mb-10">
        <div className=" text-7xl flex flex-col justify-center items-center">
          <h1 className="font-poppins text-4xl md:text-6xl text-white mb-1">
            {lang && language.find(itm => itm.key === lang).data.title_villa}
          </h1>
        </div>
      </div>
      <div className="flex justify-center w-full">
        <div className="flex pb-10 container w-full justify-center">
          <div className="bg-white h-max md:mt-[57px] md:pt-[27px] px-10">
            {/* order */}
            <h2 className="text-[25px] font-poppins max-md:pt-4 text-[#4E4E4E] ">
              {summary?.items[0].name}
            </h2>
            <div className="flex gap-6 pt-2">
              <div className="flex gap-2">
                <Image
                  // loader={() => <SkeletonLoading />}

                  loading="lazy"
                  src="/asset/Icon-Location.webp"
                  alt="Gambar"
                  width={16}
                  height={16}
                />
                <h4 className="text-[14px] font-poppins text-[#7C7C7C] ">
                  {info_product?.info.location_data.location_name}
                </h4>
              </div>
              <div className="flex gap-2 items-center">
                <Image
                  // loader={() => <SkeletonLoading />}

                  loading="lazy"
                  src="/asset/bedroom.webp"
                  alt="Gambar"
                  width={16}
                  height={16}
                />
                <h4 className="text-[14px] font-poppins text-[#7C7C7C]">
                  {info_product?.info.num_bedrooms}{' '}
                  {lang && language.find(itm => itm.key === lang).data.bedrooms}
                </h4>
              </div>
            </div>
            <div className="pt-4">
              <h2 className="text-[14px] font-medium font-poppins font pb-[6px] text-[#4E4E4E]">
                {lang && language.find(itm => itm.key === lang).data.guest_fullname}
              </h2>
              <input
                type="text"
                name="text"
                readOnly
                defaultValue={info?.name}
                className=" border p-2 border-[#ABB2C2] outline-none w-full md:w-[315px] h-[44px]"
              />
            </div>
            <div className="md:flex md:gap-[18px] pt-4 pb-6">
              <div className="flex md:flex-row flex-col gap-4">
                <div>
                  <h2 className="text-[14px] font-medium font-poppins pb-[6px] text-[#4E4E4E]">
                    {lang && language.find(itm => itm.key === lang).data.adult}
                  </h2>
                  <input
                    readOnly
                    defaultValue={info?.adults}
                    className=" pl-1 pb-1 pt-1 pr-8 border border-[#ABB2C2] w-full md:w-[245px] h-[44px]"
                    name="cars"
                    id="cars"
                  />
                </div>
                <div>
                  <h2 className="text-[14px] font-medium font-poppins pb-[6px] text-[#4E4E4E]">
                    {lang && language.find(itm => itm.key === lang).data.children}{' '}
                    <span className="text-[10px] text-[#4E4E4E]">
                      ({lang && language.find(itm => itm.key === lang).data.ages_2_12})
                    </span>{' '}
                  </h2>
                  <input
                    readOnly
                    defaultValue={info?.children}
                    className=" pl-1 pb-1 pt-1 pr-8 border border-[#ABB2C2] w-full md:w-[245px] h-[44px]"
                    name="cars"
                    id="cars"
                  />
                </div>
                <div>
                  <h2 className="text-[14px] font-medium font-poppins pb-[6px] text-[#4E4E4E]">
                    {lang && language.find(itm => itm.key === lang).data.infant}{' '}
                    <span className="text-[10px] text-[#4E4E4E]">
                      ({lang && language.find(itm => itm.key === lang).data.under_2})
                    </span>{' '}
                  </h2>
                  <input
                    readOnly
                    defaultValue={info?.infants}
                    className=" pl-1 pb-1 pt-1 pr-8 border border-[#ABB2C2] w-full md:w-[245px] h-[44px]"
                    name="cars"
                    id="cars"
                  />
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-[14px] font-medium font-poppins font pb-[6px] text-[#4E4E4E]">
                {lang && language.find(itm => itm.key === lang).data.important_note}
              </h2>
              <input
                readOnly
                defaultValue={summary?.important_notes}
                type="text"
                name="text"
                autoComplete="email"
                className=" border p-2 border-[#ABB2C2] outline-none w-full md:w-[765px] h-[44px]"
              />
            </div>
            {/* end order */}
            <div className="pt-[20px] pb-[12px]">
              <hr className=" md:w-[765px] w-full h-[1px] bg-black pb-[0.7px]" />
            </div>
            {/* payment */}
            <form className="bg-white relative">
              <div className="absolute -top-32 left-0" id="form" />
              <div>
                <h2 className="text-[25px] font-poppins text-[#4E4E4E]">
                  {lang && language.find(itm => itm.key === lang).data.payment}
                </h2>
                <h2 className="text-[14px] font-poppins text-[#7C7C7C]">
                  {lang && language.find(itm => itm.key === lang).data.guest_detail}
                </h2>
                <div className=" max-md:flex gap-4">
                  <div className=" md:flex gap-[18px] pt-4 ">
                    <div>
                      <h2 className="text-[14px] font-medium font-poppins pb-[6px] text-[#4E4E4E]">
                        {lang && language.find(itm => itm.key === lang).data.first_name}
                      </h2>
                      <input
                        required
                        value={values.first_name}
                        onChange={e =>
                          setValues({
                            ...values,
                            first_name: e.target.value,
                          })
                        }
                        type="text"
                        placeholder="first name"
                        autoComplete="email"
                        className=" border p-2 border-[#ABB2C2] outline-none w-full md:w-[245px] h-[44px]"
                      />
                      {errors.first_name && (
                        <p className="mt-1 text-sm text-red-500">{errors.first_name}</p>
                      )}
                    </div>
                    <div>
                      <h2 className="text-[14px] font-medium font-poppins pb-[6px] max-md:pt-4 text-[#4E4E4E]">
                        {lang && language.find(itm => itm.key === lang).data.last_name}
                      </h2>
                      <input
                        value={values.last_name}
                        onChange={e =>
                          setValues({
                            ...values,
                            last_name: e.target.value,
                          })
                        }
                        type="text"
                        name="text"
                        placeholder="last name"
                        autoComplete="email"
                        className=" border p-2 border-[#ABB2C2] outline-none w-full md:w-[245px] h-[44px]"
                      />
                      {errors.last_name && (
                        <p className="mt-1 text-sm text-red-500">{errors.last_name}</p>
                      )}
                    </div>
                    <div>
                      <h2 className="text-[14px] font-medium font-poppins pb-[6px] max-md:pt-4 text-[#4E4E4E]">
                        {lang && language.find(itm => itm.key === lang).data.email}
                      </h2>
                      <input
                        type="text"
                        name="text"
                        readOnly
                        defaultValue={info?.email}
                        className=" border p-2 border-[#ABB2C2] outline-none w-full md:w-[245px] h-[44px]"
                      />
                    </div>
                  </div>
                  <div className=" md:flex gap-[18px] pt-4">
                    <div>
                      <h2 className="text-[14px] font-medium font-poppins pb-[6px] text-[#4E4E4E]">
                        {lang && language.find(itm => itm.key === lang).data.phone_number}
                      </h2>
                      <input
                        value={values.phone}
                        onChange={e =>
                          setValues({
                            ...values,
                            phone: e.target.value,
                          })
                        }
                        type="text"
                        name="text"
                        className=" border p-2 border-[#ABB2C2] outline-none w-full md:w-[245px] h-[44px]"
                        required
                      />
                      {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                    </div>
                    <div>
                      <h2 className="text-[14px] font-medium font-poppins pb-[6px] max-md:pt-4 text-[#4E4E4E]">
                        {lang && language.find(itm => itm.key === lang).data.country}
                      </h2>
                      <input
                        required
                        value={values.country}
                        onChange={e =>
                          setValues({
                            ...values,
                            country: e.target.value,
                          })
                        }
                        className=" pl-1 pb-1 pt-1 pr-8 border text-black border-[#ABB2C2] w-full md:w-[245px] h-[44px]"
                        name="cars"
                        id="cars"
                      />
                      {errors.country && (
                        <p className="mt-1 text-sm text-red-500">{errors.country}</p>
                      )}
                    </div>
                    <div>
                      <h2 className="text-[14px] font-medium font-poppins pb-[6px] max-md:pt-4 text-[#4E4E4E]">
                        {lang && language.find(itm => itm.key === lang).data.province}
                      </h2>
                      <input
                        required
                        value={values.state}
                        onChange={e =>
                          setValues({
                            ...values,
                            state: e.target.value,
                          })
                        }
                        className=" pl-1 pb-1 pt-1 pr-8 border text-black border-[#ABB2C2] w-full md:w-[245px] h-[44px]"
                        name="cars"
                        id="cars"
                      />
                      {errors.state && <p className="mt-1 text-sm text-red-500">{errors.state}</p>}
                    </div>
                  </div>
                </div>
                <div className=" md:flex gap-[18px] pt-4">
                  <div>
                    <h2 className="text-[14px] font-medium font-poppins pb-[6px] text-[#4E4E4E]">
                      {lang && language.find(itm => itm.key === lang).data.city}
                    </h2>
                    <input
                      required
                      value={values.city}
                      onChange={e =>
                        setValues({
                          ...values,
                          city: e.target.value,
                        })
                      }
                      className=" pl-1 pb-1 pt-1 pr-8 border text-black border-[#ABB2C2] w-full md:w-[245px] h-[44px]"
                      name="cars"
                      id="cars"
                    />
                    {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city}</p>}
                  </div>
                  <div>
                    <h2 className="text-[14px] font-medium font-poppins pb-[6px] max-md:pt-4 text-[#4E4E4E]">
                      {lang && language.find(itm => itm.key === lang).data.zip_code}
                    </h2>
                    <input
                      required
                      value={values.zip_code}
                      onChange={e =>
                        setValues({
                          ...values,
                          zip_code: e.target.value,
                        })
                      }
                      type="number"
                      name="zipcode"
                      id="zipcode"
                      className=" pl-1 pb-1 pt-1 pr-1 border text-black border-[#ABB2C2] w-full md:w-[245px] h-[44px]"
                    />
                    {errors.zip_code && (
                      <p className="mt-1 text-sm text-red-500">{errors.zip_code}</p>
                    )}
                  </div>
                  <div>
                    <h2 className="text-[14px] font-medium font-poppins pb-[6px] max-md:pt-4 text-[#4E4E4E]">
                      {lang && language.find(itm => itm.key === lang).data.arrival_time}
                    </h2>
                    <input
                      required
                      value={values.time}
                      onChange={e => handleChangeTime(e)}
                      type="time"
                      name="arrival"
                      id="arrival"
                      className=" pl-1 pb-1 pt-1 pr-1 border text-black border-[#ABB2C2] w-full md:w-[245px] h-[44px]"
                    />
                    {errors.time && <p className="mt-1 text-sm text-red-500">{errors.time}</p>}
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-[14px] font-medium font-poppins pb-[6px] pt-4 text-[#4E4E4E]">
                  {lang && language.find(itm => itm.key === lang).data.special_request}
                </h2>

                <textarea
                  cols={5}
                  rows={5}
                  value={values.special_request}
                  onChange={e =>
                    setValues({
                      ...values,
                      special_request: e.target.value,
                    })
                  }
                  type="text"
                  name="text"
                  className="border p-2 border-[#ABB2C2] outline-none w-full md:w-[770px] h-full"
                />
              </div>
              <div className="flex md:w-[300px] h-full border-4 rounded-md mt-[40px] mb-[11px]">
                <input
                  value={code}
                  onChange={e => {
                    setCode(e.target.value)
                  }}
                  className="bg-white rounded-l p-2 flex-1 outline-none"
                  id="promo"
                  type="promo"
                  aria-label="promo"
                  placeholder={
                    lang && language.find(itm => itm.key === lang).data.placeholder_promo
                  }
                />
                <button
                  onClick={handleApplyVoucher}
                  className="bg-blue-600 hover:bg-blue-700 duration-300 text-white shadow p-1 px-4 rounded-md"
                >
                  {lang && language.find(itm => itm.key === lang).data.apply}
                </button>
              </div>
              {voucher ? (
                <p className="pb-[25px] font-poppins text-[#7C7C7C]">
                  {voucher.voucher_detail} <span className="text-[#F66565]">*</span>{' '}
                </p>
              ) : (
                ''
              )}
              <div className="bg-white w-full h-full mt-[10px] md:hidden block">
                <div className="bg-[#4B3057] text-white text-[24px] font-medium items-center justify-center text-center py-6 px-4 rounded-lg w-full md:w-[320px] h-[85px] ">
                  {lang && language.find(itm => itm.key === lang).data.booking_summary}
                </div>
                <div className="px-[20px] pt-[16px] text-[#4E4E4E]">
                  <p className="text-[18px] font-poppins font-medium">
                    {lang && language.find(itm => itm.key === lang).data.checkin}
                  </p>
                  <p className="font-inter text-[14px] font-light">
                    {format(new Date(info?.check_in), 'EEEE, d MMMM yyyy', { locale: en })}
                  </p>
                  <p className="text-[18px] font-poppins font-medium pt-2">
                    {lang && language.find(itm => itm.key === lang).data.checkout}
                  </p>
                  <p className="font-inter text-[14px] font-light ">
                    {format(new Date(info?.check_out), 'EEEE, d MMMM yyyy', { locale: en })}
                  </p>
                  <p className="text-[18px] font-poppins font-medium pt-6">
                    {summary?.items[0].name}
                  </p>
                  <div className="flex gap-2">
                    <Image
                      // loader={() => <SkeletonLoading />}

                      loading="lazy"
                      src="/asset/Icon-Location.webp"
                      alt="Gambar"
                      width={16}
                      height={16}
                    />
                    <p className="font-poppins font-regular text-[14px] ">
                      {info_product?.info.location_data.location_name}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Image
                      // loader={() => <SkeletonLoading />}

                      loading="lazy"
                      src="/asset/bedroom.webp"
                      alt="Gambar"
                      width={16}
                      height={16}
                    />
                    <p className="text-[14px] font-poppins font-regular">
                      {info_product?.info.num_bedrooms}{' '}
                      {lang && language.find(itm => itm.key === lang).data.bedrooms}
                    </p>
                  </div>
                  <div className="flex py-2 items-center justify-between">
                    <p className="text-[18px] font-poppins font-medium ">
                      {lang && language.find(itm => itm.key === lang).data.villa_charges}{' '}
                    </p>
                    <p className="text-end text-[#FDB714] text-[14px] font-poppins font-regular">
                      {formatPrice(summary.items[0]?.price, currency)}
                    </p>
                  </div>
                  <hr className=" md:w-[280px] w-full h-[1px] bg-black pb-[0.3px] pr-2" />

                  {/* <div className="flex pt-2 items-center justify-between">
                    <p className="text-[18px] font-poppins font-medium ">Airport Pick Up</p>
                    <p className=" text-[#FDB714] text-[14px] font-poppins font-regular">
                      Rp.000.000.000
                    </p>
              </div> */}
                  {summary.items.length > 1 && (
                    <div className="flex py-2 items-center justify-between">
                      <p className="text-[18px] font-poppins font-medium ">
                        {summary.items[1].name}
                      </p>
                      <p className=" text-[#FDB714] text-[14px] font-poppins font-regular">
                        {formatPrice(summary.items[1]?.price, currency)}
                      </p>
                    </div>
                  )}
                  <hr className=" md:w-[280px] w-full h-[1px] bg-black pb-[0.2px] pr-2" />
                  <div className="flex pt-2 items-center justify-between">
                    <p className="text-[18px] font-poppins font-bold ">
                      {lang && language.find(itm => itm.key === lang).data.grand_total}
                    </p>
                    <p className="text-[#FDB714] text-[14px] font-poppins items-beetwen font-regular">
                      {formatPrice(summary.total, currency)}
                    </p>
                  </div>
                  {summary?.payments[0].payment_feedback === null &&
                  summary?.payments[0].type === 'dp' ? (
                    <>
                      <div className="flex pt-2 items-center justify-between">
                        <p className="text-[18px] font-poppins font-medium ">
                          {lang && language.find(itm => itm.key === lang).data.down_payment}
                        </p>
                        <p className=" text-[#FDB714] text-[14px] font-poppins font-regular">
                          {formatPrice(summary?.payments[0].total, currency)}
                        </p>
                      </div>
                    </>
                  ) : (
                    summary?.payments.length > 1 && (
                      <>
                        <div className="flex pt-2 items-center justify-between">
                          <p className="text-[18px] font-poppins font-medium capitalize">
                            {lang && language.find(itm => itm.key === lang).data.remaining_balance}
                          </p>
                          <p className=" text-[#FDB714] text-[14px] font-poppins font-regular">
                            {formatPrice(summary?.payments[1].total, currency)}
                          </p>
                        </div>
                        <div className="flex text-[10px] pt-2 pb-10 items-center gap-2">
                          <p>
                            {lang &&
                              language.find(itm => itm.key === lang).data.remaining_balance_date}
                          </p>
                          <p>
                            {format(new Date(summary?.payments[1].due_date), 'EEEE, d MMMM yyyy', {
                              locale: en,
                            })}
                          </p>
                        </div>
                      </>
                    )
                  )}
                </div>
              </div>
              <hr className=" md:w-[781px] w-full h-[1px] bg-black pb-[0.7px]" />
              <div className="flex pt-[25px] pb-[26px] gap-[10px] items-center">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={e => setAgree(e.target.checked)}
                    className="mr-2 h-4 w-4 text-gray-400 focus:ring-gray-600 border-gray-300 rounded "
                  />
                  <p className=" font-poppins font-normal text-[#7C7C7C]">
                    {lang && language.find(itm => itm.key === lang).data.i_have_read}
                    <button className="text-[#FDB714] pl-1" onClick={openPopup}>
                      {lang && language.find(itm => itm.key === lang).data.t_a_c}
                    </button>
                  </p>
                </div>
              </div>
              <ReCAPTCHA
                sitekey={process.env.recaptcha_site_key}
                onChange={handleRecaptchaChange}
              />
              <div className="pt-[21px] pb-[38px]">
                <button
                  type="submit"
                  disabled={
                    agree == false ? true : agree === true ? false : isLoad === true ? true : false
                  }
                  onClick={handlePayNow}
                  className={`bg-[#D37643] text-white px-4 py-2 font-medium text-base font-inte rounded w-[164px] h-[40px] ${
                    agree
                      ? 'opacity-100'
                      : !agree
                      ? 'opacity-80'
                      : isLoad === false
                      ? 'opacity-100'
                      : 'opacity-80'
                  } rounded`}
                >
                  {isLoad ? (
                    <span className="small-spinner" />
                  ) : (
                    lang && language.find(itm => itm.key === lang).data.paynow
                  )}
                </button>
              </div>
            </form>
            {/* end payment */}
          </div>
          <div className="bg-white md:w-[320px] md:h-[70vh] md:max-h-[70vh] mt-[57px] ml-[30px] max-md:mx-10 sticky top-32 md:block hidden rounded-t-lg">
            <div className="bg-[#4B3057] text-white text-[24px] font-medium items-center justify-center text-center py-6 px-4 rounded-lg w-full md:w-[320px] h-[85px] sticky top-0 ">
              {lang && language.find(itm => itm.key === lang).data.booking_summary}
            </div>
            <div className="pb-5 px-[20px] pt-[16px] text-[#4E4E4E] h-full md:h-[350px] overflow-y-scroll overflow-x-clip custom-scrollbar">
              <p className="text-[18px] font-poppins font-medium">
                {lang && language.find(itm => itm.key === lang).data.checkin}
              </p>
              <p className="font-inter text-[14px] font-light">
                {format(new Date(info?.check_in), 'EEEE, d MMMM yyyy', { locale: en })}
              </p>
              <p className="text-[18px] font-poppins font-medium pt-2">
                {lang && language.find(itm => itm.key === lang).data.checkout}
              </p>
              <p className="font-inter text-[14px] font-light ">
                {format(new Date(info?.check_out), 'EEEE, d MMMM yyyy', { locale: en })}
              </p>
              <p className="text-[18px] font-poppins font-medium pt-6">{summary?.items[0].name}</p>
              <div className="flex gap-2">
                <Image
                  // loader={() => <SkeletonLoading />}

                  loading="lazy"
                  src="/asset/Icon-Location.webp"
                  alt="Gambar"
                  width={16}
                  height={16}
                />
                <p className="font-poppins font-regular text-[14px] ">
                  {info_product?.info.location_data.location_name}
                </p>
              </div>
              <div className="flex gap-2">
                <Image
                  // loader={() => <SkeletonLoading />}

                  loading="lazy"
                  src="/asset/bedroom.webp"
                  alt="Gambar"
                  width={16}
                  height={16}
                />
                <p className="text-[14px] font-poppins font-regular">
                  {info_product?.info.num_bedrooms}{' '}
                  {lang && language.find(itm => itm.key === lang).data.bedrooms}
                </p>
              </div>
              <div className="flex pt-[13px] pb-[9px] items-center justify-between">
                <p className="text-[18px] font-poppins font-medium ">
                  {lang && language.find(itm => itm.key === lang).data.villa_charges}{' '}
                </p>
                <p className="text-end text-[#FDB714] text-[14px] font-poppins font-regular">
                  {formatPrice(summary.items[0]?.price, currency)}
                </p>
              </div>
              <hr className=" md:w-[280px] w-full h-[1px] bg-black pb-[0.3px] pr-2" />

              {/* <div className="flex pt-2 items-center justify-between">
                <p className="text-[18px] font-poppins font-medium ">Airport Pick Up</p>
                <p className=" text-[#FDB714] text-[14px] font-poppins font-regular">
                  Rp.000.000.000
                </p>
              </div> */}
              {summary.items.length > 1 && (
                <div className="flex py-2 items-center justify-between">
                  <p className="text-[18px] font-poppins font-medium ">{summary.items[1].name}</p>
                  <p className=" text-[#FDB714] text-[14px] font-poppins font-regular">
                    {formatPrice(summary.items[1]?.price, currency)}
                  </p>
                </div>
              )}
              <hr className=" md:w-[280px] w-full h-[1px] bg-black pb-[0.2px] pr-2" />
              <div className="flex pt-2 items-center justify-between">
                <p className="text-[18px] font-poppins font-bold ">
                  {lang && language.find(itm => itm.key === lang).data.grand_total}
                </p>
                <p className="text-[#FDB714] text-[14px] font-poppins items-beetwen font-regular">
                  {formatPrice(summary.total, currency)}
                </p>
              </div>
              {summary?.payments[0].payment_feedback === null &&
              summary?.payments[0].type === 'dp' ? (
                <>
                  <div className="flex pt-2 items-center justify-between">
                    <p className="text-[18px] font-poppins font-medium ">
                      {lang && language.find(itm => itm.key === lang).data.down_payment}
                    </p>
                    <p className=" text-[#FDB714] text-[14px] font-poppins font-regular">
                      {formatPrice(summary?.payments[0].total, currency)}
                    </p>
                  </div>
                </>
              ) : (
                summary?.payments.length > 1 && (
                  <>
                    <div className="flex pt-2 items-center justify-between">
                      <p className="text-[18px] font-poppins font-medium capitalize">
                        {lang && language.find(itm => itm.key === lang).data.remaining_balance}
                      </p>
                      <p className=" text-[#FDB714] text-[14px] font-poppins font-regular">
                        {formatPrice(summary?.payments[1].total, currency)}
                      </p>
                    </div>
                    <div className="flex text-[10px] pt-2 pb-10 items-center gap-2">
                      <p>
                        {lang && language.find(itm => itm.key === lang).data.remaining_balance_date}
                      </p>
                      <p>
                        {format(new Date(summary?.payments[1].due_date), 'EEEE, d MMMM yyyy', {
                          locale: en,
                        })}
                      </p>
                    </div>
                  </>
                )
              )}
            </div>
          </div>
        </div>
      </div>
      {isPopupOpen && <TermsAndConditionId openPopup={openPopup} />}
    </>
  )
}

export default Formulir
