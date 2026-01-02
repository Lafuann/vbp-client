import React, { useState } from 'react'
import Image from 'next/image'
import { formatPrice } from '@/lib/currency'
import Link from 'next/link'
import { currentLang } from '@/language/language'
import SkeletonLoading from '../SkeletonLoading'

function CardVilla({ data, router }) {
  const [isImageReady, setIsImageReady] = useState(false)

  function handleImageLoad() {
    setIsImageReady(true)
  }
  if (data.name)
    return (
      <div className="mx-auto flex h-max w-80 flex-col items-center overflow-hidden bg-white max-lg:pb-10 md:w-[35rem] lg:h-[260px] lg:w-full lg:flex-row lg:pt-0">
        <div className="mb-4 flex h-max w-full flex-shrink-0 justify-center overflow-hidden bg-primary-light-gray object-cover md:mb-0 md:h-full md:w-auto">
          <div className="h-full w-full overflow-hidden object-cover md:w-[35rem] lg:w-80">
            {!isImageReady && <SkeletonLoading />}
            <Image
              width={1}
              layout="responsive"
              height={1}
              src={data.cover ? data.cover : '/images/not-found.webp'}
              alt="thumbnail"
              onLoadingComplete={handleImageLoad}
              loading="lazy"
              className="object-cover"
            />
          </div>
        </div>
        <div className="w-full items-center px-4 py-2 font-poppins text-[#7C7C7C] md:pb-2 md:pt-8 lg:px-7 lg:py-4">
          <Link
            href={{
              // pathname: `/${data.type === 'manual' ? 'villas' : 'instant-book'}/${data.slug}`,
              pathname: `/villas/${data.slug}`,
              query: { ...router.query },
            }}
          >
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="line-clamp-2 cursor-pointer whitespace-normal font-poppins text-2xl font-medium hover:underline"
              title={data.name}
            >
              {data?.name}
            </a>
          </Link>
          {/* {data?.type.includes('instant') && (
            <div className="flex gap-1 py-2">
              <img className="h-4 w-4" src="/icons/instantbook2.webp" alt="instant-book" />
              <p className="text-sm text-[#5F3C90]">
                {router.query.lang &&
                  currentLang.find(itm => itm.key === router.query.lang).data.instant_book}
              </p>
            </div>
          )} */}
          <div className={`flex gap-1 py-1 ${data?.type === 'instant' ? 'pb-1 pt-0' : 'pt-2'}`}>
            <img className="h-4 w-4" src="/icons/location2.webp" alt="location" />
            <p className="pr-4 text-sm text-[#7C7C7C]">
              {data.location ? data.location.name : 'Unknown'}
            </p>
            <img className="h-4 w-4" src="/icons/bedroom2.webp" alt="bedroom" />
            <p className="text-sm text-[#7C7C7C]">
              {data?.num_bedrooms}{' '}
              {router.query.lang &&
                currentLang.find(itm => itm.key === router.query.lang).data.bedrooms}
            </p>
          </div>
          <div className="h-max w-full items-start justify-between gap-7 lg:flex">
            {/* <p>{data.description.body}</p> */}
            <p
              className={`font-poppins ${
                data?.type === 'instant' ? 'pt-0 lg:line-clamp-4' : 'pt-1 lg:line-clamp-5'
              }`}
            >
              {data?.detail.summary ? data.detail.summary : '-'}
            </p>
            <div
              className={`my-auto flex h-full flex-col items-end justify-center font-poppins ${
                data?.type === 'instant' ? 'pt-0' : 'pt-1'
              }`}
            >
              <h1>
                {router.query.lang &&
                  currentLang.find(itm => itm.key === router.query.lang).data.start_from}
              </h1>
              <p className="truncate whitespace-nowrap py-1 text-base text-[#FDB714]">
                {!data.rate
                  ? '-'
                  : !data.rate.length
                    ? '-'
                    : formatPrice(data?.rate[0]?.rate, data?.rate[0]?.type_rate)}
              </p>
              <Link
                href={{
                  // pathname: `/${data.type === 'manual' ? 'villas' : 'instant-book'}/${data.slug}`,
                  pathname: `/villas/${data.slug}`,
                  query: { ...router.query },
                }}
              >
                <a target="_blank" rel="noopener noreferrer">
                  <button className="h-8 w-[120px] items-center rounded-md bg-[#D37643] font-poppins text-sm text-white hover:bg-gray-400">
                    {router.query.lang &&
                      currentLang.find(itm => itm.key === router.query.lang).data.select}
                  </button>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
}

export default CardVilla
