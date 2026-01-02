import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { currentLang } from '@/language/language'
import SkeletonLoading from '../SkeletonLoading'

const CardBlog = props => {
  const langValue = currentLang.find(itm => itm.key === props.lang).data
  const [isImageReady, setIsImageReady] = useState(false)

  function handleImageLoad() {
    setIsImageReady(true)
  }
  return (
    <>
      <div className="lg:flex w-full md:max-h-[382px] h-max md:shadow-lg">
        <div className="flex justify-center lg:w-2/5 w-full h-full">
          <div className="w-full h-max relative object-cover ">
            {!isImageReady && <SkeletonLoading />}
            <Image
              layout="responsive"
              className="object-cover w-full h-full rounded-xl"
              width={5}
              height={4.2}
              onLoadingComplete={handleImageLoad}
              loading="lazy"
              src={props.data.cover ? props.data.cover : '/images/not-found.webp'}
              alt="cover"
            />
          </div>
        </div>
        <div className="flex flex-col gap-4 md:gap-0 lg:mt-0 mt-4 lg:w-3/5 w-full justify-between items-start md:py-4 md:px-7 px-4 py-4">
          <p className="font-poppins font-medium text-2xl text-primary-orange">
            {props.data.category}
          </p>
          <div className="flex flex-col min-h-[130px] gap-4 md:gap-0">
            <div className="flex flex-wrap w-full">
              <h1 className="text-[#422925] text-3xl leading-10 font-poppins line-clamp-2">
                {props.data.title}
              </h1>
            </div>
            <div className="flex flex-wrap w-full">
              <p className="text-[#4E4E4E] text-lg font-poppins leading-8 line-clamp-2">
                {props.data.summary}
              </p>
            </div>
          </div>
          <Link href={`blogs/${props.data.slug}?lang=${props.lang}&currency=${props.currency}`}>
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="capitalize flex justify-center items-center text-center rounded-md border border-primary-orange py-2 px-5 font-poppins taxt-base md:text-xl font-medium leading-normal bg-primary-orange text-white hover:brightness-90"
            >
              {langValue.read_more}
            </a>
          </Link>
        </div>
      </div>

      <div className="mt-2 bg-primary-light-gray-2 w-full h-px md:hidden block" />
    </>
  )
}

export default CardBlog
