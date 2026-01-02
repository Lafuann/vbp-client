import { formatPrice } from '@/lib/currency'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import parse from 'html-react-parser'
import SkeletonLoading from '../SkeletonLoading'

function CardEnhanced({ data, currency, router }) {
  return (
    <div className="md:grid md:grid-cols-3 bg-white w-full md:w-[1187px] lg:w-full md:h-[284px] mb-[32px] gap-6 max-md:px-10 max-md:py-10">
      <div className="bg-gray-200 flex justify-center items-center overflow-hidden relative">
        <div className="object-cover absolute -top-12 w-[400px] h-full md:block hidden">
          <Image
            src={
              data.galleries && data.galleries.length >= 1
                ? data.galleries[0]?.image
                : '/images/not-found.webp'
            }
            // loader={() => <SkeletonLoading />}

            loading="lazy"
            alt="service"
            layout="responsive"
            width={1}
            height={1}
          />
        </div>
        <div className="md:hidden bg-gray-200 flex justify-center items-center overflow-hidden w-full h-[400px]">
          <img
            src={
              data.galleries && data.galleries.length >= 1
                ? data.galleries[0]?.image
                : '/images/not-found.webp'
            }
            alt="service"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="md:col-span-2 pt-6 md:my-auto flex flex-col gap-2 md:pr-12 w-full h-full">
        <h1 className="text-[25px] font-inter font-medium pb-1 md:mb-4 max-h-20 line-clamp-2 text-[#7C7C7C]">
          {data.name}
        </h1>
        <div className="md:grid grid-flow-row-dense md:grid-cols-5 md:gap-4 h-full grid-rows-1">
          <div className="md:col-span-4 h-[7.5rem]">
            <div className="text-[14px] font-poppins font-light leading-[20px] text-left text-[#4E4E4E] h-full line-clamp-6">
              {parse(data.detail.summary)}
            </div>
          </div>
          <div className="md:flex max-md:pt-6 items-end justify-center text-end md:pb-[29px] ">
            <form action="">
              <div>
                <span className="text-[#7C7C7C] text-[16px] font-normal font-poppins">
                  Start from
                </span>
              </div>
              <div className="text-[#FDB714] text-[16px] font-normal font-poppins pb-[14px]">
                {formatPrice(data.rate, currency)}
              </div>
              <div className="bg-[#D37643] hover:bg-[#a15e39] w-[120px] text-white font-bold py-2 px-4 rounded flex justify-center items-center">
                <Link
                  href={{
                    pathname: `/service/${data.slug}`,
                    query: { ...router.query },
                  }}
                >
                  <a target="_blank" rel="noopener noreferrer">
                    Select
                  </a>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* <div className="md:flex max-md:pt-6 items-center justify-center text-end md:pb-[29px] md:pr-[48px] bg-slate-50">
          <div>
            <div>
              <span className="text-[#7C7C7C] text-[16px] font-normal font-poppins">
                Start from
              </span>
            </div>
            <div className="text-[#FDB714] text-[16px] font-normal font-poppins pb-[14px]">
              <span>{formatPrice(data.rate, currency)}</span>
            </div>
            <Link
              href={{
                pathname: `/service/${data.slug}`,
                query: { ...router.query },
              }}
            >
              <a target="_blank" rel="noopener noreferrer">
                <div className="bg-[#D37643] text-center hover:bg-[#a15e39] w-[120px] text-white font-bold py-2 px-4 rounded">
                  Select
                </div>
              </a>
            </Link>
          </div>
        </div> */}
    </div>
  )
}

export default CardEnhanced
