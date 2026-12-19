import React from 'react'
import PreviewList from '../PreviewList/PreviewList'
import UserBio from '../UserBio/UserBio'

const PreviewPane = () => {
    return (
        <div className='w-59 flex flex-col gap-14 items-center md:bg-white'
        >
            <UserBio />
            <PreviewList />
        </div>
    )
}

export default PreviewPane