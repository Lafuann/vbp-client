import TermsOfUse from '@/components/modal/termsOfUse'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { ImWhatsapp } from 'react-icons/im'
import MultiLang from '../../language/static-page/lang-detail-contact-us'
import axios from 'axios'
import Swal from 'sweetalert2'
import PrimaryModal from '@/components/modal/Modal'
import { currentLangModal } from '@/language/modal/lang-modal'
import SkeletonLoading from '../SkeletonLoading'

const DetailContactUs = ({ lang }) => {
  const phoneNumber = '6281957117788'
  const message = "Hello VBP, I'm in need of help or advice"
  const encodedMessage = encodeURIComponent(message)
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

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

  const langValue = MultiLang.find(item => item[lang])?.[lang]

  return (
    <>
      <div className={`flex flex-col items-center`}>
        <div className="flex justify-center items-center flex-col gap-y-5 bg-contact bg-no-repeat bg-cover mb-10 w-full lg:h-[710px] md:[600px] sm:h[500px] h-[400px]">
          <div className=" text-7xl flex flex-col justify-center items-center">
            <h1 className="font-poppins lg:text-6xl md:text-5xl sm:text-4xl text-3xl text-white pb-1">
              {langValue.title}
            </h1>
            <p className="lg:text-3xl md:text-2xl sm:text-lg text-base text-center font-poppins text-white gap-4">
              {langValue.caption}
            </p>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <button className="bg-[#2AB318]  hover:bg-green-700 text-white font-poppins py-2 px-4 rounded items-center justify-center lg:w-[300px] md:w-[200px] w-[150px]">
                <div className="flex justify-center items-center gap-2">
                  <ImWhatsapp size="1.1rem" />
                  <p className="text-sm">{langValue.wa}</p>
                </div>
              </button>
            </a>
          </div>
        </div>
        <div className="md:grid md:grid-cols-2 md:px-10 px-6 gap-[70px] pb-[60px] pt-5 container">
          <div className="flex flex-col justify-start items-start font-poppins ">
            <h1 className="lg:text-4xl md:text-3xl sm:text-2xl text-xl">{langValue.text1}</h1>
            <p className="lg:text-4xl md:text-3xl sm:text-2xl text-xl mb-4">{langValue.text2}</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-1 w-full">
              <input
                name="name"
                required
                onChange={handleChange}
                placeholder={langValue.form.inputName}
                className="border-b-2 border-[#ABB2C2] outline-none bg-transparent h-[40px] text-base w-full"
              />
              <input
                name="email"
                autoComplete="email"
                required
                onChange={handleChange}
                placeholder={langValue.form.inputEmail}
                className="border-b-2 border-[#ABB2C2] outline-none bg-transparent h-[40px] text-base w-full "
              />
              <input
                required
                onChange={handleChange}
                name="phone"
                placeholder={langValue.form.inputWa}
                className="border-b-2 border-[#ABB2C2] outline-none bg-transparent h-[40px] text-base mb-2 w-full "
              />
              <textarea
                required
                onChange={handleChange}
                name="message"
                rows={4}
                placeholder={langValue.form.inputMessage}
                className="border-b-2 border-[#ABB2C2] outline-none bg-transparent h-max text-base mb-4 w-full"
              />
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={e => setAgree(e.target.checked)}
                  className="mr-2 h-4 w-4 text-gray-400 focus:ring-gray-600 border-gray-300 rounded "
                />
                <h1 className="text-gray-400 font-poppins font-normal">
                  {langValue.form.inputCheck.text1}
                  <span
                    className="text-[#D37643] pl-1 cursor-pointer hover:underline"
                    onClick={openPopup}
                  >
                    {langValue.form.inputCheck.text2}
                  </span>
                </h1>
              </div>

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
                className={`mt-4 px-4 py-2 w-full text-white bg-primary-orange ${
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
            </form>
            {isPopupOpen && <TermsOfUse openPopup={openPopup} lang={lang} />}
          </div>
          <div className="md:block hidden bg-black w-full h-full">
            <Image
              // loader={() => <SkeletonLoading />}

              loading="lazy"
              width={1}
              height={1}
              layout="responsive"
              src="/images/photocontact.webp"
              alt="contact"
            />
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

export default DetailContactUs
