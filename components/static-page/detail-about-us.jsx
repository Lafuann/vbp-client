import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { ImWhatsapp } from 'react-icons/im'
import AOS from 'aos'
import MultiLang from '../../language/static-page/lang-detail-about-us'
import TermsOfUse from '../modal/termsOfUse'
import axios from 'axios'
import Swal from 'sweetalert2'
import PrimaryModal from '@/components/modal/Modal'
import { currentLangModal } from '@/language/modal/lang-modal'
import SkeletonLoading from '../SkeletonLoading'

function DetailAboutUs({ lang }) {
  useEffect(() => {
    AOS.init()
  })

  const [agree, setAgree] = useState(false)

  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const [isSuccess, setIsSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleClose = () => {
    setIsSuccess(false)
    setTimeout(() => {
      window.location.reload()
    }, 500)
  }

  const handleChange = e => {
    const { name, value } = e.target
    setValues(prevValues => ({
      ...prevValues,
      [name]: value,
    }))
  }

  const handleSubmit = e => {
    setIsLoading(true)
    e.preventDefault()
    axios
      .post(`${process.env.base_url}/contact`, values)
      .then(res => {
        setIsLoading(false)
        setIsSuccess(true)
      })
      .catch(err => {
        setIsLoading(false)
        Swal.fire({
          title: langValue.form.errorMessage.title,
          text: langValue.form.errorMessage.text,
          icon: 'error',
          showCancelButton: false,
          showConfirmButton: false,
        }).then(res => {
          if (res.isConfirmed) {
            window.location.reload()
          } else if (res.isDismissed) {
            window.location.reload()
          }
        })
      })
  }

  const [isPopupOpen, setIsPopupOpen] = useState(false)

  const openPopup = () => {
    setIsPopupOpen(!isPopupOpen)
  }

  const phoneNumber = '6281222847970'
  const message = 'Hallo Dunia'
  const encodedMessage = encodeURIComponent(message)
  const whatsappLink = `https://wa.me/6281957117788?text=Hello%20VBP,%20I'm%20in%20need%20of%20help%20or%20advice`

  const langValue = MultiLang.find(item => item[lang])?.[lang]

  return (
    <>
      <div className="overflow-hidden">
        <div className="flex justify-center items-center flex-col gap-y-5 bg-cover bg-about-cover overflow-hidden w-full h-[250px] sm:h-[300px] lg:h-screen " />
        <div className="2xl:container lg:px-4 2xl:px-0 2xl:mx-auto">
          {/* title */}
          <div className="bg-white px-6 sm:px-12 md:px-16 mx-10 2xl:mx-[7.5rem]">
            <h1
              className="text-[30px] text-center font-bold sm:text-[40px] lg:text-[55px] text-primary-orange font-inter pb-4 pt-[29px]"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              {langValue.title}
            </h1>
            <p
              className="font-poppins text-lg text-primary-orange sm:text-xl lg:text-[23px] text-center md:text-justify font-medium tracking-wide 2xl:!leading-[40px] pb-4 pt-2 "
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              {langValue.desc.p1}
            </p>
            <br />
            <p
              className="font-poppins text-lg text-primary-orange sm:text-xl lg:text-[23px] text-center md:text-justify font-medium tracking-wide 2xl:!leading-[40px] pb-4 "
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              {langValue.desc.p2}
            </p>
            <br />
            <p
              className="font-poppins text-lg text-primary-orange sm:text-xl lg:text-[23px] text-center md:text-justify font-medium tracking-wide 2xl:!leading-[40px] pb-8 "
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              {langValue.desc.p3}
            </p>
          </div>
          {/* end title */}
          {/* our story */}
          <div className="lg:flex lg:gap-5 lg:pt-24 pt-6 px-10 md:px-8 2xl:mx-[7.5rem] 2xl:px-0">
            <div data-aos-duration="1000" data-aos="fade-up" className="2xl:w-[40%]">
              <img
                src="/asset/About-Ourstory.webp"
                alt="Gambar"
                className="w-full lg:h-[765px] lg:w-[485px] 2xl:w-full h-full"
              />
            </div>
            {/* our story */}
            <div
              className="bg-white font-poppins h-auto lg:h-[765px] lg:w-[748px] 2xl:w-[60%] w-full py-[35px] px-[27px] lg:px-8 text-center md:text-justify "
              data-aos="fade-up-left"
              data-aos-duration="1000"
            >
              <h2 className=" text-3xl lg:text-[43px] font-bold text-[#D37643] text-center pb-4">
                {langValue.section1.title}
              </h2>
              <div className="flex flex-wrap text-center md:text-justify tracking-wide">
                <p
                  className="text-lg lg:text-[23px] lg:leading-[35px] leading-[25px] font-normal font-poppins text-center md:text-justify"
                  dangerouslySetInnerHTML={{ __html: langValue.section1.desc.p1 }}
                />
                <br />
                <p className="text-lg lg:text-[23px] lg:leading-[35px] leading-[25px] font-normal font-poppins text-center md:text-justify">
                  {langValue.section1.desc.p2}
                </p>
                <br />
                <p className="text-lg lg:text-[23px] lg:leading-[35px] leading-[25px] font-normal text-center md:text-justify">
                  {langValue.section1.desc.p3}
                </p>
              </div>
            </div>
            {/* end our story */}
          </div>
          {/* end our story */}
          {/* our vision */}
          <div className="lg:flex lg:gap-5 lg:pt-24 pt-6 px-10 md:px-8 2xl:mx-[7.5rem] 2xl:px-0">
            <div className="w-full lg:hidden block">
              <img
                className="w-full h-auto sm:h-auto"
                src="/asset/About-Ourvision.webp"
                alt="Gambar"
              />
            </div>
            <div
              className="bg-white lg:w-[670px] h-max lg:h-[430px] 2xl:w-[52%] pb-6 md:pb-0 pt-6 text-[#422925] "
              data-aos="fade-up-right"
              data-aos-duration="1000"
            >
              <h1 className="text-3xl md:text-[43px] text-[#D37643] font-poppins font-bold pb-4 text-center">
                {langValue.section2.title}
              </h1>
              <p
                className="text-lg lg:text-[23px] lg:leading-[35px] not-italic font-normal font-poppins text-center md:text-justify px-[28px] "
                style={{ wordBreak: '' }}
              >
                {langValue.section2.desc.p1}
              </p>
              <p
                className="text-lg lg:text-[23px] lg:leading-[35px] not-italic font-normal font-poppins text-center md:text-justify px-[28px]"
                style={{ wordBreak: '' }}
              >
                {langValue.section2.desc.p2}
              </p>
            </div>
            <div className="lg:block hidden w-[562px] 2xl:w-[48%]">
              <img
                data-aos-duration="1000"
                data-aos="fade-up"
                src="/asset/About-Ourvision.webp"
                alt="Gambar"
                className="h-[430px] w-full 2xl:w-full overflow-hidden object-cover"
              />
            </div>
          </div>
          {/* end our vision */}
          {/* our mission */}
          <div className="lg:flex lg:gap-5 lg:pt-24 pt-6 px-10 md:px-8 2xl:mx-[7.5rem] 2xl:px-0">
            <div className="overflow-hidden lg:h-[467px] lg:w-1/2 w-full 2xl:w-[45%]">
              <Image
                // loader={() => <SkeletonLoading />}

                loading="lazy"
                data-aos-duration="1000"
                data-aos="fade-up"
                src="/asset/About-ourmission.webp"
                alt="Gambar"
                layout="responsive"
                width={1}
                height={1}
              />
            </div>
            <div
              className="px-[25px] pt-[23px] pb-4 bg-white text-[#422925] w-full h-full lg:w-1/2 lg:h-[467px] 2xl:w-[55%]"
              data-aos="fade-up-left"
              data-aos-duration="1000"
            >
              <h1 className="text-3xl lg:text-[43px] text-[#D37643] font-bold pb-4 text-center">
                {langValue.section3.title}
              </h1>
              <p
                className="text-lg lg:text-[23px] lg:leading-[35px] lg:tracking-wide font-poppins font-normal text-center md:text-justify"
                style={{ wordBreak: '' }}
              >
                {langValue.section3.desc.p1}
              </p>
              <p
                className="text-lg lg:text-[23px] md:leading-[35px] lg:tracking-wide font-poppins font-normal text-center md:text-justify"
                style={{ wordBreak: '' }}
              >
                {langValue.section3.desc.p2}
              </p>
            </div>
          </div>
          {/* end our mission */}
          {/* our values */}
          <div className="h-max lg:h-[800px] bg-white mt-10 lg:mt-[91px] mx-10 lg:mx-8 pt-6 2xl:mx-[7.5rem] 2xl:px-0">
            <h1
              className="text-center text-[43px] font-bold px-16"
              data-aos="fade-up"
              data-aos-anchor-placement="center-bottom"
            >
              {langValue.section4.title}
            </h1>

            <div className=" lg:flex justify-around px-8 pt-4" style={{ wordBreak: '' }}>
              <div
                className="lg:pl-[38px] lg:pr-[65px]  text-center"
                data-aos="fade-up"
                data-aos-duration="1000"
                style={{ wordBreak: '' }}
              >
                <Image
                  // loader={() => <SkeletonLoading />}

                  loading="lazy"
                  src="/asset/About-trues.webp"
                  alt="Gambar"
                  width={75}
                  height={75}
                />
                <h1 className="text-center text-[22px] font-medium text-[#323232] font-poppins pt-2">
                  {langValue.section4.item1.title}
                </h1>
                <p
                  className="text-center md:text-justify tracking-tighter md:break-normal  text-lg font-light text-[#686868] font-poppins pt-2"
                  style={{ wordBreak: '' }}
                >
                  {langValue.section4.item1.desc}
                </p>
              </div>
              <div
                className="md:pl-20 md:pr-20 max-md:pt-8 text-center "
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                <Image
                  // loader={() => <SkeletonLoading />}

                  loading="lazy"
                  src="/asset/About-Expertise.webp"
                  alt="Gambar"
                  width={75}
                  height={75}
                />
                <h1 className="text-center text-[22px] font-medium text-[#323232] font-poppins pt-2">
                  {langValue.section4.item2.title}
                </h1>
                <p
                  className="text-center md:text-justify tracking-tighter md:break-normal  leading-normal text-lg font-light text-[#686868] font-poppins pt-2"
                  style={{ wordBreak: '' }}
                >
                  {langValue.section4.item2.desc}
                </p>
              </div>
              <div
                className="md:pl-[65px] md:pr-[54px] max-md:pt-8 text-center"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                <Image
                  // loader={() => <SkeletonLoading />}

                  loading="lazy"
                  src="/asset/personal.webp"
                  alt="Gambar"
                  width={75}
                  height={75}
                />
                <h1
                  className="text-center text-[22px] font-medium text-[#323232] font-poppins pt-2"
                  style={{ wordBreak: '' }}
                >
                  {langValue.section4.item3.title}
                </h1>
                <p
                  className="text-center md:text-justify tracking-tighter md:break-normal  leading-normal text-lg font-light text-[#686868] font-poppins pt-2"
                  style={{ wordBreak: '' }}
                >
                  {langValue.section4.item3.desc}
                </p>
              </div>
            </div>

            <div className=" md:flex justify-around mb-10 md:my-10 pb-4 pt-2 gap-6 px-8 md:px-52 text-center">
              <div
                className="text-center md:pr-10 max-md:pt-8 "
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                <Image
                  // loader={() => <SkeletonLoading />}

                  loading="lazy"
                  src="/asset/About-Giving-png.webp"
                  alt="Gambar"
                  width={75}
                  height={75}
                />
                <h1 className="text-center text-[22px] font-medium text-[#323232] font-poppins pt-2">
                  {langValue.section4.item4.title}
                </h1>
                <p
                  className="text-center md:text-justify tracking-tighter md:break-normal  text-lg text-[#686868] font-light font-poppins pt-2"
                  style={{ wordBreak: '' }}
                >
                  {langValue.section4.item4.desc}
                </p>
              </div>
              <div
                className=" text-center md:pl-10 max-md:pt-8"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                <Image
                  // loader={() => <SkeletonLoading />}

                  loading="lazy"
                  src="/asset/inovation.webp"
                  alt="Gambar"
                  width={75}
                  height={75}
                />
                <h1 className="text-center text-[22px] font-medium text-[#323232] font-poppins pt-2">
                  {langValue.section4.item5.title}
                </h1>
                <p
                  className="text-center md:text-justify tracking-tighter md:break-normal  text-lg font-light text-[#686868] font-poppins pt-2"
                  style={{ wordBreak: '' }}
                >
                  {langValue.section4.item5.desc}
                </p>
              </div>
            </div>
          </div>
          {/* end our values */}
        </div>
        <div className="2xl:container 2xl:mx-auto pt-12">
          <div className=" lg:flex bg-bgbawah bg-no-repeat bg-cover w-full h-full md:py-10 py-5 md:px-20 px-10 md:mt-[60px] justify-center items-center gap-10 md:gap-[80px]">
            <div className=" md:flex md:flex-col text-white text-base sm:text-lg md:text-[23px] font-poppins py-5 text-center md:text-justify tracking-tighter md:break-normal  ">
              <h2
                className="font-poppins text-xl sm:text-2xl md:text-[30px] font-medium mb-1"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                {langValue.section5.title}
              </h2>
              <br />
              <p className="font-normal" data-aos="fade-up" data-aos-duration="1000">
                {langValue.section5.desc.p1}
              </p>
              <br />
              <p data-aos="fade-up" data-aos-duration="1000">
                {langValue.section5.desc.p2}
              </p>
              <br />
              <p data-aos="fade-up" data-aos-duration="1000">
                {langValue.section5.desc.p3}
              </p>
              <br />
              <p data-aos="fade-up" data-aos-duration="1000">
                {langValue.section5.desc.p4}
              </p>
            </div>
            <div
              className=" w-full lg:w-[469px] md:px-10 px-5 h-max bg-white pt-8 text-center items-center justify-center rounded-lg "
              data-aos="fade-up-left"
              data-aos-duration="1000"
            >
              <h1 className="text-center pb-2 font-poppins text-[20px] font-medium">
                {langValue.form.title}
              </h1>
              <p className="pb-4 text-center text-[#7C7C7C] font-poppins text-[16px] font-light">
                {langValue.form.time}
              </p>

              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <button className="bg-[#2AB318]  hover:bg-green-700 text-white font-poppins py-2 px-4 rounded items-center justify-center lg:w-[300px] md:w-[200px] ">
                  <div className="flex justify-center items-center gap-2">
                    <ImWhatsapp size="1.1rem" />
                    <p className="text-sm">{langValue.form.wa}</p>
                  </div>
                </button>
              </a>
              <h3 className="text-[20px] font-medium font-poppins pt-[16px]">
                {langValue.form.email}
              </h3>
              <form onSubmit={handleSubmit}>
                <div className="bg-white border-transparent pt-2 text-start ">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    onChange={handleChange}
                    className=" border-b-2 py-1 border-black-400 outline-none w-full "
                    placeholder={langValue.form.inputName}
                    required
                  />
                </div>
                <div className="bg-white border-transparent pt-3 text-start">
                  <input
                    id="email"
                    name="email"
                    type="text"
                    onChange={handleChange}
                    autoComplete="email"
                    placeholder={langValue.form.inputEmail}
                    className=" border-b-2 py-1 border-black-400 outline-none w-full "
                    required
                  />
                </div>
                <div className="bg-white text-start pt-3">
                  <input
                    id="phone"
                    name="phone"
                    type="text"
                    onChange={handleChange}
                    placeholder={langValue.form.inputWhatsApp}
                    className=" border-b-2 py-1 border-black-400 outline-none w-full "
                    required
                  />
                </div>
                <div className="bg-white text-start pt-4">
                  <textarea
                    rows={4}
                    id="message"
                    name="message"
                    type="text"
                    onChange={handleChange}
                    placeholder={langValue.form.inputMessage}
                    className=" border-b-2 border-black-400 outline-none w-full "
                    required
                  />
                </div>

                <div className="flex items-center pt-[13px]">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={e => setAgree(e.target.checked)}
                    className="mr-2 h-4 w-4 text-gray-400 focus:ring-gray-600 border-gray-300 rounded "
                  />
                  <div className="text-gray-400 text-start font-poppins text-[16px] font-normal">
                    {langValue.form.inputCheck.text1}
                    <span className="text-[#FDB714] pl-1 cursor-pointer" onClick={openPopup}>
                      {langValue.form.inputCheck.text2}
                    </span>
                  </div>
                </div>

                <div className="pt-[32px] pb-[25px]">
                  <button
                    type="submit"
                    disabled={
                      agree === false
                        ? true
                        : agree === true
                        ? false
                        : isLoading === true
                        ? true
                        : false
                    }
                    className={` px-4 py-2 font-medium text-[16px] text-white font-poppins rounded w-full md:w-[380px] bg-primary-orange ${
                      agree
                        ? 'opacity-100 cursor-pointer'
                        : !agree
                        ? 'opacity-80 cursor-default'
                        : isLoading === false
                        ? 'opacity-100 cursor-pointer'
                        : 'opacity-80 cursor-default'
                    } rounded`}
                  >
                    {langValue.form.buttonSubmit}
                  </button>
                </div>
              </form>
            </div>

            {isPopupOpen && <TermsOfUse openPopup={openPopup} lang={lang} />}
          </div>
        </div>
      </div>
      {isSuccess && (
        <PrimaryModal
          handleClick={handleClose}
          title={lang && currentLangModal.find(itm => itm.key === lang).data.contactUs.title}
          p1={lang && currentLangModal.find(itm => itm.key === lang).data.contactUs.p1}
          p2={lang && currentLangModal.find(itm => itm.key === lang).data.contactUs.p2}
          p4={lang && currentLangModal.find(itm => itm.key === lang).data.contactUs.p4}
          lang={lang}
        />
      )}
    </>
  )
}

export default DetailAboutUs
