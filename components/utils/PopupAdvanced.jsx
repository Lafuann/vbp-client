import React from 'react'

const Popup = ({ checkboxes, onCheckboxChange, data }) => {
  return (
    <div
      className="absolute bg-white z-10 font-poppins font-medium text-base leading-6 border p-4 shadow-md shadow-black md:max-w-[913px] md:w-[913px] flex-wrap w-full top-11 lg:right-0 md:-right-56 md:left-auto right-auto left-0 rounded-xl transform grid md:grid-cols-2 grid-cols-1 md:h-max h-96 overflow-y-auto custom-scrollbar gap-x-4 grid-flow-row"
      style={{ zIndex: 100 }}
    >
      {data
        ? data.length
          ? data.map(item => (
              <div key={item.id} className="flex gap-x-2 w-full items-center justify-start">
                <div className="flex-none w-4 h-full">
                  <input
                    type="checkbox"
                    value={item.id}
                    id={item.name}
                    name={item.name}
                    className="form-checkbox cursor-pointer my-4 w-4 h-4"
                    checked={checkboxes?.find(itm => itm === item.id) ? true : false}
                    onChange={() => onCheckboxChange(item.id)}
                  />
                </div>
                <label htmlFor={item.name} className="flex-grow cursor-pointer hover:text-black">
                  {item.name}
                </label>
              </div>
            ))
          : ''
        : ''}
    </div>
  )
}

export default Popup
