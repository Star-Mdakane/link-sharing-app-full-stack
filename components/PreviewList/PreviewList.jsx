'use client'

import React, { useState } from 'react'
import Github from '@/public/images/icon-github.svg'
import Youtube from '@/public/images/icon-youtube.svg'
import Linkedin from '@/public/images/icon-linkedin.svg'
import { FaArrowRight } from 'react-icons/fa'
import { DragDropProvider } from '@dnd-kit/react'
import { useSortable, isSortable } from '@dnd-kit/react/sortable'
import ListItem from '../ListItem/ListItem'

// function SortableItem({ id, index }) {
//     const { ref, isDragSource } = useSortable({ id, index })
//     return (
//         <div className='w-20 h-5 bg-blue-500 rounded-lg mb-2' ref={ref} style={{ opacity: isDragSource ? 0.4 : 1 }}>
//             Item {id}
//         </div>
//     )
// }

function PreviewList() {
    // const item = { id: 1, index: 1 }
    const [items, setItems] = useState([1, 2, 3, 4, 5])

    return (
        <div className='w-full h-fit flex flex-col gap-6'>
            <DragDropProvider
                onDragEnd={(e) => {
                    if (e.canceled) return;
                    const { source } = e.operation;

                    if (isSortable(source)) {
                        const { initialIndex, index } = source;
                        if (initialIndex !== index) {
                            setItems((items) => {
                                const newItems = [...items];
                                const [removed] = newItems.splice(initialIndex, 1)
                                newItems.splice(index, 0, removed)
                                return newItems;
                            })
                        }
                    }
                }}
            >

                <div className='flex flex-col gap-6'>
                    {/* {items.map((id, index) => (
                        <SortableItem key={id} id={id} index={index} />
                    ))} */}
                    <ListItem id={1} index={1} />
                    <ListItem id={2} index={2} />
                    <ListItem id={3} index={3} />
                </div>

                {/* <ListItem item={item} />

                <button type="button" className={`w-full h-14 flex items-center justify-between bg-[#EE3939] p-4 rounded-lg`}>
                    <div className='flex items-center gap-2'>
                        <Youtube className="w-5 h-5 [&_path]:fill-white" />
                        <p className='t t-[16px] text-white font-normal'>Github</p>
                    </div>
                    <FaArrowRight className='text-white w-5' />
                </button>
                <button type="button" className={`w-full h-14 flex items-center justify-between bg-[#2D68FF] p-4 rounded-lg`}>
                    <div className='flex items-center gap-2'>
                        <Linkedin className="w-5 h-5 [&_path]:fill-white" />
                        <p className='t t-[16px] text-white font-normal'>Github</p>
                    </div>
                    <FaArrowRight className='text-white w-5' />
                </button> */}
            </DragDropProvider>
        </div>
    )
}

export default PreviewList