import Image from 'next/image'
import React, { useState } from 'react'
import parse from 'html-react-parser'
import { formatPrice } from '@/lib/currency'
import Link from 'next/link'
import { currentLang } from '@/language/language'
import SkeletonLoading from '../SkeletonLoading'

function CardTour({ currency, data, router, page }) {
  const [isImageReady, setIsImageReady] = useState(false)

  function handleImageLoad() {
    setIsImageReady(true)
  }
  return (
    <>
      <div className="flex md:flex-row flex-col gap-6 bg-white w-full md:h-[260px] mb-[32px] pb-8 md:pb-0">
        <div className="bg-white md:w-[400px] w-full md:h-full overflow-hidden object-cover">
          {!isImageReady && <SkeletonLoading />}
          <Image
            src={
              data.galleries &&
              data.galleries.length &&
              data.galleries[0] &&
              data.galleries[0]?.image
            }
            alt="Tour"
            onLoadingComplete={handleImageLoad}
            loading="lazy"
            layout="responsive"
            width={1}
            height={1}
            className="object-cover"
          />
        </div>
        <div className="md:py-6 flex flex-col md:gap-4 gap-2 md:pr-10 w-full h-full md:px-0 px-5 ">
          <h1
            className="text-[25px] font-poppins font-medium h-max line-clamp-2 text-[#7C7C7C] cursor-default"
            title={data.name}
          >
            {data.name}
          </h1>
          <div className="md:grid grid-flow-row-dense md:grid-cols-5 md:gap-4 h-max grid-rows-1 ">
            <div className="md:col-span-4 h-[7.5rem] ">
              <div className="text-[14px] font-poppins font-light leading-[20px] text-left text-[#4E4E4E] h-full line-clamp-6">
                {parse(data.detail.summary)}
              </div>
            </div>
            <div className="flex max-md:pt-6 items-end  justify-end text-end ">
              <form action="">
                <div>
                  <span className="text-[#7C7C7C] text-[16px] font-normal font-poppins">
                    {router.query.lang &&
                      currentLang.find(itm => itm.key === router.query.lang).data.start_from}
                  </span>
                </div>
                <div className="text-[#FDB714] text-[16px] font-normal font-poppins pb-[14px]">
                  {formatPrice(data.rate, currency)}
                </div>
                <Link
                  href={{
                    pathname: `/${page}/` + data.slug,
                    query: { ...router.query },
                  }}
                >
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#D37643] hover:bg-[#a15e39] w-[120px] text-white font-bold py-2 px-4 rounded flex justify-center items-center"
                  >
                    {router.query.lang &&
                      currentLang.find(itm => itm.key === router.query.lang).data.select}
                  </a>
                </Link>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default CardTour
