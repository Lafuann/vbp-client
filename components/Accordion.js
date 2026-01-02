import React from 'react'
import { AiOutlineDown } from 'react-icons/ai'

const Accordion = props => {
  return (
    <div className={` w-full  border mb-5 md:mb-[30px] group`} style={{}}>
      <div
        className={`flex items-center px-5 pb-5 pt-5 max-md:gap-4 text-white bg-[#D37643] ${
          props.isActive ? 'md:pl-[70px] md:pr-[75px]' : ''
        }`}
        onClick={props.onClick}
      >
        <div
          className={` w-full font-medium font-poppins text-[20px] ${
            props.isActive ? ' font-extrabold' : ''
          }`}
        >
          {props.datas.question}
        </div>
        <div
          className={`text-xl rotate-30 cursor-pointer duration-500 ${
            props.isActive ? 'rotate-[180deg]' : ''
          }`}
        >
          <AiOutlineDown size="1.1rem" />
        </div>
      </div>
      <div
        className={`overflow-hidden  font-poppins font-light text-[18px] px-5 md:pl-[70px] md:pr-[130px] text-justify tracking-tighter md:break-normal  ${
          props.isActive ? 'py-5' : ''
        }  `}
        style={{
          maxHeight: props.isActive ? '1000px' : '0',
          opacity: props.isActive ? '1' : '0',
          transition: 'max-height 0.3s ease-out, opacity 0.3s ease-out',
          background: 'ghostwhite',
        }}
      >
        {props.datas.answer}
        <br />
        {props.datas.answers}
      </div>
    </div>
  )
}

export default Accordion
