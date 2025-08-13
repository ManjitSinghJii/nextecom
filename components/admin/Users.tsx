'use client'
import { Card, Skeleton } from 'antd'
import Image from 'next/image'
import React from 'react'

const Users = () => {
  return (
    <div className='grid grid-cols-4 gap-8'>
      <Skeleton active className='col-span-4'/>      {
        Array(20).fill(0).map((item, index)=> (
          <Card hoverable key={index}>
             <div className='flex flex-col items-center gap-6'>
              <Image 
                src='/images/avt.png'
                width={100}
                height={100}
                alt={`avt${index}`}
                className='rounded-full'
                objectFit='cover'
              />
              <Card.Meta
                title="Manjit Singh"
                description="manjitsingh@gmail.com"
              />
              <label className='text-zinc-600 font-medium'>jan 3, 2025</label>
             </div>
          </Card>
        ))
      }
    </div>
  )
}

export default Users