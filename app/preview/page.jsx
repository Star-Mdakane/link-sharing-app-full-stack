import PreviewPane from '@/components/PreviewPane/PreviewPane'
import Link from 'next/link'
import React from 'react'


const PreviewPage = () => {
    return (
        <div id='backround' className='relative min-h-screen w-screen'>
            <div className='absolute z-10 top-0 left-0 w-full md:bg-pri rounded-b-4xl h-89'></div>
            <div id="content" className='z-20 w-93.75 md:w-screen max-w-360 mx-auto h-screen flex flex-col gap-12.5 md:gap-22 md:px-6 pb-6 md:pb-0'>
                {/* header */}
                <div className=' z-30 w-93.75 mx-0 md:mx-auto md:w-full h-21 md:h-22 p-4 pl-6 md:p-6 flex justify-between items-center md:rounded-xl md:my-6 bg-white'
                >
                    <Link href="/" className='flex px-6 py-4 items-center justify-center gap-2 rounded-lg border border-pri text-pri t text-[16px] font-semibold'>
                        Back to Editor
                    </Link>
                    <button className='flex px-6 py-4 items-center justify-center gap-2 rounded-lg bg-pri text-white t text-[16px] font-semibold'>
                        Share Link
                    </button>
                </div>
                <div className='w-full h-full flex justify-center'>
                    <div className='z-40 md:bg-white py-14 px-12 w-59 md:w-87.5 h-fit min-h-120 md:min-h-144 md:rounded-3xl grid place-content-center md:shadow-[0px_0px_32px_0px_rgba(0,0,0,0.10)]'>
                        <PreviewPane />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PreviewPage