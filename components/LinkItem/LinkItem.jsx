import { PLATFORMS } from '@/lib/helpers'
import React, { useState } from 'react'
import { useFormContext, useWatch, Controller } from 'react-hook-form'
import { FaLink } from 'react-icons/fa'
import { HiChevronDown, HiOutlineEquals } from 'react-icons/hi2'

const LinkItem = ({ index, remove }) => {
    const [open, setOpen] = useState(false)
    const { register, control } = useFormContext()

    const platformValue = useWatch({
        control,
        name: `links.${index}.platform`
    })

    const isOther = PLATFORMS.find(
        platform => platform.value === platformValue
    )?.name === 'Other'


    return (
        <div className="rounded-xl bg-light flex flex-col gap-4 p-4 md:p-6">
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2 text-text t text-[16px] font-bold'>
                    <HiOutlineEquals />
                    <span>Link #1</span>
                </div>
                <button type='button' onClick={remove} className='text-text t text-[16px]'>Remove</button>
            </div>
            <div className='flex flex-col gap-4'>
                {/* Platforms */}
                <div className='flex flex-col gap-2'>
                    <label htmlFor="platform">Platform</label>
                    <div className={`w-full relative`}>
                        <Controller
                            name={`links.${index}.platform`}
                            control={control}
                            render={({ field }) => {
                                const currentPlatform = PLATFORMS.find(
                                    platform => platform.value === field.value
                                ) || PLATFORMS[0]

                                const CurrentIcon = currentPlatform.icon

                                return (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => setOpen(prev => !prev)}
                                            className={`w-full h-14 p-4 flex items-center justify-between rounded-lg border ${open ? 'shadow-main border-pri' : 'border-border'}`}
                                        >
                                            <span className="flex items-center text-text-sec gap-4">
                                                <CurrentIcon className="w-4 h-4" />

                                                <span className="t text-[16px]">
                                                    {currentPlatform.name}
                                                </span>
                                            </span>

                                            <HiChevronDown className={`pointer-events-none text-pri w-5 h-5 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                                        </button>

                                        {open && (
                                            <div className="absolute z-10 mt-2 w-full max-h-36 overflow-y-auto rounded-lg border border-border bg-white shadow-lg">
                                                {PLATFORMS.map(platform => {
                                                    const PlatformIcon = platform.icon

                                                    return (
                                                        <button
                                                            key={platform.value}
                                                            type="button"
                                                            onClick={() => {
                                                                field.onChange(platform.value)
                                                                setOpen(false)
                                                            }}
                                                            className="w-full h-12 px-4 flex items-center gap-4 text-left hover:bg-gray-100"
                                                        >
                                                            <PlatformIcon className="w-4 h-4 text-text" />

                                                            <span>{platform.name}</span>
                                                        </button>
                                                    )
                                                })}
                                            </div>
                                        )}
                                    </>
                                )
                            }}
                        />

                    </div>
                </div>
                {/* Link */}
                {isOther && (
                    <div className=''>
                        <label htmlFor="other" className='flex flex-col gap-2'>
                            <span>Other</span>
                            <div className='w-fullmin-w-0 h-14 p-4 gap-4 flex items-center rounded-lg border-2 border-border text-text focus-within:shadow-main focus-within:border-pri'>
                                <FaLink className='w-4 h-4' />
                                <input {...register(`links.${index}.customLink`)} type="text" className=" focus-within:outline-none flex-1 min-w-0" />
                            </div>
                        </label>
                    </div>
                )}
                <div className=''>
                    <label htmlFor="link" className='flex flex-col gap-2'>
                        <span>Link</span>
                        <div className='w-fullmin-w-0 h-14 p-4 gap-4 flex items-center rounded-lg border-2 border-border text-text focus-within:shadow-main focus-within:border-pri'>
                            <FaLink className='w-4 h-4' />
                            <input {...register(`links.${index}.link`)} type="url" className=" focus-within:outline-none flex-1 min-w-0" />
                        </div>
                    </label>
                </div>
            </div>

        </div>
    )
}

export default LinkItem