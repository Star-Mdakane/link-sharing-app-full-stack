import ButtonContainer from '@/components/ButtonContainer/ButtonContainer'
import Header from '@/components/Header/Header'
import PreviewPanel from '@/components/PreviewPanel/PreviewPanel'
import Link from 'next/link'
import React from 'react'
import Pic from "@/public/images/icon-upload-image.svg"

const ProfilePage = () => {
    return (
        <div className='w-93.75 md:w-screen max-w-360 h-screen flex flex-col gap-6 md:gap-0 md:px-6 pb-6 md:pb-0'>
            <Header />
            <div className='flex flex-1 w-93.75 md:w-full h-auto max-h-235 md:max-h-222  md:rounded-xl md:mb-6 gap-6 overflow-hidden'>
                <PreviewPanel />
                <div id='profile' className='md:w-full bg-white w-86 rounded-xl max-w-202 mx-auto lg:ml-auto lg:mx-0 flex flex-col p-6 pb-0'>
                    <div className='flex-1 flex flex-col gap-10  overflow-y-auto scrollbar-none overflow-hidden'>
                        <div>
                            <h2 className='t text-[24px] md:text-[32px] text-text-sec font-semibold'>
                                Profile Details
                            </h2>
                            <p className='t text-[16px] text-text'>
                                Add your details to create a personal touch to your profile.
                            </p>
                        </div>
                        <div className='flex flex-col gap-6'>
                            <div id="p-pic" className='p-6 grid md:grid-cols-[232px_1fr] gap-4 bg-light rounded-xl'>
                                <p className='t text-[16px] text-text flex items-center'>
                                    Profile picture
                                </p>
                                <div className='flex flex-col md:flex-row gap-4'>
                                    <button className='w-37.5 h-37.5 md:w-48 md:h-48 flex flex-col bg-[#EEEEEE] rounded-xl shrink-0 items-center justify-center text-pri'>
                                        <Pic />
                                        <span className='t text-[16px] font-semibold flex items-center'>+ Upload image</span>
                                    </button>
                                    <p className='t text-[12px] text-text flex items-center'>
                                        Image must be below 1024x1024px. Use PNG or JPG format.
                                    </p>
                                </div>

                            </div>
                            <div id="p-details" className='p-6 flex flex-col bg-light gap-2 rounded-xl'>
                                <label htmlFor='name' className='grid md:grid-cols-[232px_1fr] text-[16px] t text-text-sec gap-2 md:gap-4 items-center'>
                                    <span className='md:text-text t text-[12px] md:text-[16px]'>First name*</span>
                                    <input type="text" name="" id="name" placeholder='Ben' className='h-14 bg-white rounded-lg p-4 border border-[#D9D9D9] focus-within:outline-none' />
                                </label>
                                <label htmlFor='surname' className='grid md:grid-cols-[232px_1fr] text-[16px] t text-text-sec gap-2 md:gap-4 items-center'>
                                    <span className='md:text-text t text-[12px] md:text-[16px]'>Last name*</span>
                                    <input type="text" name="" id="surname" placeholder='Wright' className='h-14 bg-white rounded-lg p-4 border border-[#D9D9D9] focus-within:outline-none' />
                                </label>
                                <label htmlFor='email' className='grid md:grid-cols-[232px_1fr] text-[16px] t text-text-sec gap-2 md:gap-4 items-center'>
                                    <span className='md:text-text t text-[12px] md:text-[16px]'>Email</span>
                                    <input type="email" name="" id="email" placeholder='ben@example.com' className='h-14 bg-white rounded-lg p-4 border border-[#D9D9D9] focus-within:outline-none' />
                                </label>
                            </div>
                        </div>
                    </div>
                    <ButtonContainer />
                </div>
            </div>
        </div>
    )
}

export default ProfilePage