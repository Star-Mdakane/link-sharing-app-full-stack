import React from 'react'
import Github from '@/public/images/icon-github.svg'
import Youtube from '@/public/images/icon-youtube.svg'
import Linkedin from '@/public/images/icon-linkedin.svg'
import { FaArrowRight } from 'react-icons/fa'

const PreviewList = () => {
    return (
        <div className='w-full h-fit flex flex-col gap-6'>
            <button type="button" className={`w-full h-14 flex items-center justify-between bg-[#1A1A1A] p-4 rounded-lg`}>
                <div className='flex items-center gap-2'>
                    <Github className="w-5 h-5 [&_path]:fill-white" />
                    <p className='t t-[16px] text-white font-normal'>Github</p>
                </div>
                <FaArrowRight className='text-white w-5' />
            </button>
            <button type="button" className={`w-full h-14 flex items-center justify-between bg-[#EE3939] p-4 rounded-lg`}>
                <div className='flex items-center gap-2'>
                    <Youtube className="w-5 h-5 [&_path]:fill-white" />
                    <p className='t t-[16px] text-white font-normal'>Github</p>
                </div>
                <FaArrowRight className='text-white w-5' />
            </button>
            <button type="button" className={`w-full h-14 flex items-center justify-between bg-[#2D68FF] p-4 rounded-lg`}>
                <div className='flex items-center gap-2'>
                    <Linkedin className="w-5 h-5 [&_path]:fill-white" />
                    <p className='t t-[16px] text-white font-normal'>Github</p>
                </div>
                <FaArrowRight className='text-white w-5' />
            </button>


        </div>
    )
}

export default PreviewList