import React from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { currentLang } from '../../language/language'
import { TfiClose } from 'react-icons/tfi'
import Link from 'next/link'
import parse from 'html-react-parser'

const PrimaryModal = ({ handleClick, title, p1, p2, p3, p4, lang }) => {
  return (
    <div className="w-screen h-screen fixed top-0 left-0 bg-[#000000B3] flex items-center justify-center z-[999]">
      <div className="flex flex-col w-screen md:w-[830px] h-max gap-4 px-4 md:px-0">
        <div className="w-full flex justify-end items-center">
          <TfiClose
            size={24}
            className="text-[#ADADAD] font-semibold cursor-pointer hover:text-white mr-5 md:mr-0"
            onClick={handleClick}
          />
        </div>
        <div className="h-max w-full py-5 md:py-12 px-4 md:px-8 flex flex-col bg-white rounded-3xl">
          <h1 className="text-[#2D2D2D] text-center font-inter text-xl md:text-[32px] leading-10 font-semibold mb-4 md:mb-8">
            {title}
          </h1>
          <div className="flex flex-col items-center justify-center">
            <div className="text-[#2D2D2D] text-base md:text-lg font-inter font-normal text-center mb-4 md:mb-6">
              {p1}
            </div>
            <div
              className={`text-[#2D2D2D] text-base md:text-lg font-inter font-normal text-center ${
                p3 ? 'mb-4 md:mb-6' : 'mb-0'
              }`}
            >
              {parse(p2)}
            </div>
            {p3 ? (
              <div className="text-[#2D2D2D] text-base md:text-lg font-inter font-normal">{p3}</div>
            ) : (
              ''
            )}
            <Link href="https://wa.me/6281957117788?text=Hello%20VBP,%20I'm%20in%20need%20of%20help%20or%20advice">
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-1 bg-green-whatsapp text-white text-lg font-inter text-center font-medium flex items-center gap-2 capitalize rounded-[5px] my-6 md:my-8"
              >
                <FaWhatsapp size={20} className="text-white" />{' '}
                {lang && currentLang.find(itm => itm.key === lang).data.contact_us}
              </a>
            </Link>
            <div className="text-[#2D2D2D] text-base md:text-lg font-inter font-normal text-center">
              {p4}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default PrimaryModal
