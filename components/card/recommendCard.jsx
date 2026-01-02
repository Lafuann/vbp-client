import { currentLang } from '@/language/language'
import Image from 'next/image'
import React, { useState } from 'react'
import { TfiLocationPin } from 'react-icons/tfi'
import SkeletonLoading from '../SkeletonLoading'
import Link from 'next/link'

const RecommendCard = props => {
  const [isImageReady, setIsImageReady] = useState(false)

  function handleImageLoad() {
    setIsImageReady(true)
  }

  return (
    <Link
      href={`/${props.page}/${props.data.slug ?? props.data.id}?lang=${
        props.lang ?? 'en'
      }&currency=${props.currency ?? 'IDR'}`}
    >
      <a target="_blank" rel="noopener noreferrer">
        <div
          className="z-[99] grid cursor-pointer grid-cols-3 gap-x-4 hover:backdrop-brightness-90"
          title={props.data ? props.data.name : ''}
        >
          <div className="col-span-1 h-[86px] w-full overflow-hidden">
            {!isImageReady && <SkeletonLoading />}
            <Image
              loading="lazy"
              onLoadingComplete={handleImageLoad}
              layout="responsive"
              width={1}
              height={1}
              objectFit="cover"
              src={
                props.data.cover
                  ? props.data.cover
                  : props.data.galleries.length >= 1
                    ? props.data.galleries[0].image
                    : '/images/not-found.webp'
              }
              alt="image"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="col-span-2 flex w-full flex-col gap-y-1">
            <p className="line-clamp-1 font-poppins text-lg font-medium text-primary-gray">
              {props.data ? props.data.name : ''}
            </p>
            {props.page == 'instant-book' && (
              <div className="flex gap-1">
                <img className="h-4 w-4" src="/icons/instantbook2.webp" alt="instant-book" />
                <p className="text-sm text-[#5F3C90]">
                  {props.lang && currentLang.find(itm => itm.key === props.lang).data.instant_book}
                </p>
              </div>
            )}
            {props.page !== 'tours' && (
              <>
                <div className="flex flex-row items-center gap-x-2">
                  <TfiLocationPin className="text-black" />
                  <p className="font-poppins text-sm font-normal text-primary-light-gray">
                    {props.data ? props.data.location.name : ''}
                  </p>
                </div>
                <div className="flex flex-row items-center gap-x-2">
                  <img src="/icons/bed-icon.webp" alt="bed icon" />
                  <p className="font-poppins text-sm font-normal text-primary-light-gray">
                    {props.data ? props.data.num_bedrooms : 0}{' '}
                    {props.lang && currentLang.find(itm => itm.key === props.lang).data.bedrooms}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </a>
    </Link>
  )
}

export default RecommendCard
