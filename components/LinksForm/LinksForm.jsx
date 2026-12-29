'use client'

import React, { useState } from 'react'
import LinkItem from '../LinkItem/LinkItem'

const LinksForm = ({ fields, remove, onSubmit }) => {
    const [links, setLinks] = useState([])



    return (

        <form id='form' onSubmit={onSubmit} className='w-full min-h-0 max-h-140 rounded-t-xl flex flex-col gap-6 overflow-y-auto scrollbar-none'>
            {fields.map((field, index) => (
                <LinkItem key={field.id} index={index} remove={() => remove(index)} />
            ))}

        </form>

    )
}

export default LinksForm