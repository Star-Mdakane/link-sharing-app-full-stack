'use client'

import { PLATFORMS } from '@/lib/helpers'
import React, { useState } from 'react'
import { FaLink } from 'react-icons/fa'
import { HiChevronDown, HiOutlineEquals } from 'react-icons/hi2'
import LinkItem from '../LinkItem/LinkItem'

const LinksForm = () => {
    const [open, setOpen] = useState(false)
    const [selected, setSelected] = useState(PLATFORMS[0])
    const [links, setLinks] = useState([])

    const Icon = selected.icon
    return (

        <div className='w-full h-auto max-h-140 rounded-t-xl flex flex-col gap-6 overflow-y-auto scrollbar-none'>
            <LinkItem />
            <LinkItem />
            <LinkItem />
            <LinkItem />
            <LinkItem />
            <LinkItem />
        </div>

    )
}

export default LinksForm