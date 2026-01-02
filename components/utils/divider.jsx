import React from 'react'

const Divider = props => {
  return <div className={`bg-primary-light-gray-2 h-px w-${props.width} ${props.styles}`} />
}

export default Divider
