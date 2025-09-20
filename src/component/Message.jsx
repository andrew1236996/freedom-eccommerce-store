import React from 'react'

const Message = ({Variant , children}) => {
  const getVariantClass = () => {
    switch (Variant) {
        case "sucess":
            return "bg-green-100 text-green-800"
            case "error":
            return "bg-red-100 text-red-800"
            default:
            return "bg-blue-700  text-blue-800"
    }
  }

  return (
    <div className={`p-4 rounded ${getVariantClass()} `}>{children} </div>
  )
}

export default Message
