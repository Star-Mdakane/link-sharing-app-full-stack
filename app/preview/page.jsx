import React from 'react'


const PreviewPage = () => {
    return (
        <div id='backround' className='relative min-h-screen w-screen'>
            <div className='absolute z-10 top-0 left-0 w-full md:bg-pri rounded-b-4xl h-89'></div>
            <div id="content" className='z-20 w-93.75 md:w-screen max-w-360 h-screen flex flex-col gap-6 md:gap-0 md:px-6 pb-6 md:pb-0'>
                {/* header */}
                <div className='w-93.75 mx-0 md:mx-auto md:w-full h-21 md:h-22 p-4 pl-6 md:p-6 bg-white flex justify-between items-center md:rounded-xl md:my-6'
                >

                </div>
            </div>
        </div>
    )
}

export default PreviewPage