import Image from 'next/image'
import React from 'react'
import SkeletonLoading from './SkeletonLoading'

const OfflinePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="w-96 h-full overflow-hidden">
        <Image
          // loader={() => <SkeletonLoading />}

          loading="lazy"
          src={'/images/offline.svg'}
          alt="offline"
          layout="responsive"
          width={1}
          height={1}
        />
      </div>
      <h1 className="text-4xl font-bold text-gray-900">You&apos;re offline</h1>
      <p className="mt-4 text-gray-600">Please check your internet connection and try again.</p>
    </div>
  )
}

export default OfflinePage
