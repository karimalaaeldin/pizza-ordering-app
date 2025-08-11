import React from 'react'
import Image from 'next/image'
import { formatCurrency } from '@/lib/formatter'
import AddToCartButton from './AddToCartButton'
import { TProduct } from '@/types/product'


export default function MenuItem({ item }: { item: TProduct }) {

    return (
        <li>
            <div className='relative w-48 h-48 mx-auto'>
                <Image src={item.image} className='object-cover' width={192} height={192} alt={item.name} />
            </div>
            <div className='flex items-center justify-between mb-4'>
                <h4 className='font-semibold text-xl my-3'>{item.name}</h4>
                <strong className='text-accent'>{formatCurrency(item.basePrice)}</strong>
            </div>
            <p className='text-gray-500 text-sm line-clamp-3'>
                {item.description}
            </p>
            <AddToCartButton item={item}/>
        </li>
    )
}
