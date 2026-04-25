import React from 'react'

const PropsImg = ({ src, alt, size,  }) => {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <img 
        src={src} 
        alt={alt}
        style={{ width: size, height: size }}
        className="rounded-md object-cover"
      />
    
    </div>
  )
}
export default PropsImg
