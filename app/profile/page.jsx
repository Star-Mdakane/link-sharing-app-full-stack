'use client'

import ButtonContainer from '@/components/ButtonContainer/ButtonContainer'
import Header from '@/components/Header/Header'
import PreviewPanel from '@/components/PreviewPanel/PreviewPanel'
import React, { useEffect, useState } from 'react'
import Pic from "@/public/images/icon-upload-image.svg"
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import Image from 'next/image'

const ProfilePage = () => {

    const { register, formState: { errors }, control, handleSubmit, watch } = useForm({
        defaultValues: {

            image: null,
            name: '',
            surname: '',
            email: ''

        }
    })

    const fileList = useWatch({
        control,
        name: 'image'
    })

    const [preview, setPreview] = useState(null)

    useEffect(() => {
        const file = fileList?.[0]
        if (!file || !(file instanceof File)) {
            setPreview(null)
            return
        }

        const url = URL.createObjectURL(file)
        setPreview(url)
        return () => URL.revokeObjectURL(url)
    }, [fileList])

    const onSubmit = (data) => {
        console.log(data.image?.[0])
        console.log('RAW', data)

        // const formData = new FormData()
        // if (data.image?.[0]) {
        //     formData.append('image', data.image[0])
        // }
        // console.log("sending", data.image?.[0])
    }


    return (
        <div className='w-93.75 md:w-screen max-w-360 h-screen flex flex-col gap-6 md:gap-0 md:px-6 pb-6 md:pb-0'>
            <Header />
            <div className='flex flex-1 w-93.75 md:w-full h-auto max-h-235 md:max-h-222  md:rounded-xl md:mb-6 gap-6 overflow-hidden'>
                <PreviewPanel />
                <div id='profile' className='md:w-full bg-white w-86 rounded-xl max-w-202 mx-auto lg:ml-auto lg:mx-0 flex flex-col'>
                    <div className='flex-1 flex flex-col gap-10  overflow-y-auto scrollbar-none overflow-hidden p-6'>
                        <div>
                            <h2 className='t text-[24px] md:text-[32px] text-text-sec font-semibold'>
                                Profile Details
                            </h2>
                            <p className='t text-[16px] text-text'>
                                Add your details to create a personal touch to your profile.
                            </p>
                        </div>
                        <form id='profileForm' onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-6'>
                            <div id="p-pic" className='p-6 grid md:grid-cols-[232px_1fr] gap-4 bg-light rounded-xl'>
                                <p className='t text-[16px] text-text flex items-center'>
                                    Profile picture
                                </p>
                                <div className='flex flex-col md:flex-row gap-4'>
                                    <label className='w-37.5 h-37.5 md:w-48 md:h-48 flex flex-col bg-[#EEEEEE] rounded-xl shrink-0 items-center justify-center text-pri cursor-pointer'>
                                        {preview ? (
                                            <Image
                                                src={preview}
                                                alt='pre'
                                                width={50}
                                                height={50} />
                                        ) : <Pic />}

                                        <span className='t text-[16px] font-semibold flex items-center'>+ Upload image</span>
                                        <input
                                            accept='image/*'
                                            type="file"
                                            className='sr-only'
                                            {...register('image')}
                                        />
                                    </label>
                                    <p className='t text-[12px] text-text flex items-center'>
                                        Image must be below 1024x1024px. Use PNG or JPG format.
                                    </p>
                                </div>

                            </div>
                            <div id="p-details" className='p-6 flex flex-col bg-light gap-2 rounded-xl'>
                                <label htmlFor='name' className='grid md:grid-cols-[232px_1fr] text-[16px] t text-text-sec gap-2 md:gap-4 items-center'>
                                    <span className='md:text-text t text-[12px] md:text-[16px]'>First name*</span>
                                    <input id='name' type="text" {...register('name')} placeholder='Ben' className='h-14 bg-white rounded-lg p-4 border border-[#D9D9D9] focus-within:outline-none' />
                                </label>
                                <label htmlFor='surname' className='grid md:grid-cols-[232px_1fr] text-[16px] t text-text-sec gap-2 md:gap-4 items-center'>
                                    <span className='md:text-text t text-[12px] md:text-[16px]'>Last name*</span>
                                    <input id='surname' type="text" {...register('surname')} placeholder='Wright' className='h-14 bg-white rounded-lg p-4 border border-[#D9D9D9] focus-within:outline-none' />
                                </label>
                                <label htmlFor='email' className='grid md:grid-cols-[232px_1fr] text-[16px] t text-text-sec gap-2 md:gap-4 items-center'>
                                    <span className='md:text-text t text-[12px] md:text-[16px]'>Email</span>
                                    <input id='email' type="email" {...register('email')} placeholder='ben@example.com' className='h-14 bg-white rounded-lg p-4 border border-[#D9D9D9] focus-within:outline-none' />
                                </label>
                            </div>
                        </form>
                    </div>
                    <ButtonContainer from={'profile'} />
                </div>
            </div>
        </div>
    )
}

export default ProfilePage