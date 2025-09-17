import Image from 'next/image'
import React from 'react'

export default function OptimizedImage({ src, alt, className = '', ...props }: any) {
  return <Image src={src} alt={alt} className={className} {...props} />
}

