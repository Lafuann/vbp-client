import React, { useState } from 'react'

const Guest = props => {
  const [isPopupVisible, setIsPopupVisible] = useState(false)

  const handleMouseEnter = () => {
    setIsPopupVisible(true)
  }

  const handleMouseLeave = () => {
    setIsPopupVisible(false)
  }

  return (
    <div className="relative">
      <select
        className={`border border-gray-400 outline-none h-10 ${
          props.width ? props.width : 'w-full md:w-24'
        } font-poppins text-sm font-light pl-2`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <option value="guest" disabled selected hidden>
          Guest
        </option>
      </select>
      {isPopupVisible && (
        <div className="absolute bg-white z-10 font-inter font-medium text-xs leading-6 border pl-4 py-3 w-[384px] h-[104px] ">
          The standard occupancy of our villas is 2 guests per room.
          <p>Certain villas allow extra occupants for a fee.</p> Reach out to us to confirm extra
          guests for your selected villa.
        </div>
      )}
    </div>
  )
}

export default Guest
