'use client'

import Image from 'next/image'
import React, { useState } from 'react'
import Anon from '@/public/anon.png'

const UserBio = () => {

    const [loaded, setLoaded] = useState(false)
    return (
        <div className='w-full flex flex-col gap-6 items-center'>
            <div className='relative w-24 h-24 rounded-full bg-[#eee] border-4 border-pri overflow-hidden'>
                {!loaded && (
                    <div className="absolute inset-0 animate-pulse bg-gray-400" />
                )}
                {/* <Image
                    src={'/anon.png'}
                    alt={"bio"}
                    size="96px"
                    fill
                    loading='eager'
                    onLoad={() => setLoaded(true)}
                    className={`object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'
                        }`}
                /> */}
            </div>
            <div className='w-full flex flex-col gap-2 items-center'>
                <p className='t text-[18px] font-semibold text-text-sec'>
                    Ben Wright
                </p>
                <p className='t text-[14px] font-normal text-text'>
                    ben@example.com
                </p>
            </div>
        </div>
    )
}

export default UserBio