import React from 'react'
import Phone from "@/public/images/illustration-phone-mockup.svg"
import PreviewPane from '../PreviewPane/PreviewPane'

const PreviewPanel = () => {
    return (
        <div className="hidden w-140 lg:flex items-center justify-center rounded-xl p-6"
        >
            <div className='relative w-77 aspect-308/632 shrink-0'>
                <Phone className={`w-full h-full`} />
                <div className='absolute top-[10.74%] left-[12%] w-[92.2%] h-[96.5%] overflow-hidden'>
                    <PreviewPane />
                </div>
            </div>
        </div>
    )
}

export default PreviewPanel