"use client"
import Image from 'next/image'
import React from 'react'

const Logo = () => {
  return (
    <Image 
        src='/images/logo.jpg'
        width={120}
        alt='logo'
        height={0}
        priority
        style={{width: 'auto', height: 'auto'}}
    />
  )
}

export default Logo