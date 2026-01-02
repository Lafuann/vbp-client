import Accordion from '@/components/Accordion'
import { useState } from 'react'
import MultiLang from '../../language/static-page/lang-detail-faq'

function DetailFAQ({ lang }) {
  const langValue = MultiLang.find(item => item[lang])?.[lang]
  const [activeIndex, setActiveIndex] = useState(null)

  const handleAccordionClick = index => {
    if (activeIndex === index) {
      setActiveIndex(null)
    } else {
      setActiveIndex(index)
    }
  }
  return (
    <>
      <div className="flex sm:flex justify-center items-center flex-col gap-y-5 bg-contact bg-no-repeat bg-cover w-full h-[250px] sm:h-[300px] lg:h-[500px] mb-10">
        <div className=" text-7xl flex flex-col justify-center items-center">
          <h1 className="font-poppins text-2xl md:text-6xl text-white mb-1 text-center">
            {langValue[0].title}
          </h1>
        </div>
      </div>
      <div className="bg-[#FFF5EF] pt-5 px-12 md:pl-[93px] md:pr-[81px] max-md:pb-10 md:pb-[96px] h-full flex justify-center items-center">
        <div className="list">
          {langValue[1].lang.map((item, key) => (
            <Accordion
              key={key}
              datas={item}
              isActive={activeIndex === key}
              onClick={() => handleAccordionClick(key)}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default DetailFAQ
