'use client'

import React from 'react'
import Github from '@/public/images/icon-github.svg'
import Youtube from '@/public/images/icon-youtube.svg'
import Linkedin from '@/public/images/icon-linkedin.svg'
import { FaArrowRight } from 'react-icons/fa'
import { useSortable, isSortable } from '@dnd-kit/react/sortable'


const ListItem = ({ id, index }) => {
    const { ref, isDragSource } = useSortable({ id, index })
    return (
        <div ref={ref} style={{ opacity: isDragSource ? 0.4 : 1 }} className={`w-full h-14 flex items-center justify-between bg-[#EE3939] p-4 rounded-lg`}>
            <div className='flex items-center gap-2'>
                <Youtube className="w-5 h-5 [&_path]:fill-white" />
                <p className='t t-[16px] text-white font-normal'>Github</p>
            </div>
            <FaArrowRight className='text-white w-5' />
        </div>
    )
}

export default ListItem