import React from 'react'

const ButtonContainer = ({ from }) => {
    return (
        <div className="h-22 md:h-26 w-full p-4 flex items-center md:justify-end">
            <button type='submit' form={from === 'links' ? 'linksForm' : 'profileForm'} className='w-full md:w-21.25 h-14 bg-pri text-white rounded-lg t text-[16px] font-semibold'>
                Save
            </button>
        </div>
    )
}

export default ButtonContainer