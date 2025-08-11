"use client";
import { Button } from '@/components/ui/button';
import { Languages } from '@/constant/enums';
import { LanguageType } from '@/i18n.config';
import { deliveryFeed, getSubTotal } from '@/lib/cart';
import { formatCurrency } from '@/lib/formatter';
import { removeItemFromCart, selectCartItems } from '@/redux/features/cart/cartSlice';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { Trash2 } from 'lucide-react';
import Image from 'next/image';
import React, { useEffect } from 'react'

export default function CartItems({ cartItems, locale }: { cartItems: { [key: string]: string }, locale: LanguageType }) {
    const dispatch = useAppDispatch();
    const cart = useAppSelector(selectCartItems);

    const subTotal = getSubTotal(cart);

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cart));
    }, [cart]);


    return (
        <div>
            {cart && cart.length > 0 ?
                (
                    <>
                        <ul>
                            {cart.map(item => (
                                <li key={item.id}>
                                    <div className='flex flex-col md:flex-row gap-6 justify-between'>
                                        <div className='flex items-center gap-2'>
                                            <div className='w-24 h-24 relative'>
                                                <Image src={item.image} className='object-contain' alt={item.name} fill />
                                            </div>
                                            <div>
                                                <h4 className='font-semibold md:text-lg'>{item.name}</h4>
                                                <div className='relative'>
                                                    {item.size && (
                                                        <span className='text-sm text-accent'>{cartItems.size}: {item.size.name}</span>
                                                    )}
                                                    {item.extras && item.extras.length > 0 && (
                                                        <div className='flex gap-1 items-center'>
                                                            <span className='text-sm text-accent'>{cartItems.extras}:</span>
                                                            <ul>
                                                                {item.extras.map(extra => (
                                                                    <li key={extra.id}>
                                                                        <span className='text-sm text-accent'>
                                                                            {extra.name} {formatCurrency(extra.price)}
                                                                        </span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}
                                                    <span className={`absolute top-0 text-sm text-black ${locale === Languages.EN ? "right-0" : "left-0"}`}>x{item.quantity}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='flex-1 flex items-center gap-4 justify-end'>
                                            <strong className='text-black'>
                                                {formatCurrency(item.basePrice)}
                                            </strong>
                                            <Button onClick={() => dispatch(removeItemFromCart({ id: item.id }))} variant="secondary" className='border'><Trash2 /></Button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className='flex flex-col justify-end items-end pt-6'>
                            <span className='text-accent font-medium'>
                                {cartItems.subtotal}:
                                <strong className='text-black'>{formatCurrency(subTotal)}</strong>
                            </span>
                            <span className='text-accent font-medium'>
                                {cartItems.delivery}:
                                <strong className='text-black'>{formatCurrency(deliveryFeed)}</strong>
                            </span>
                            <span className='text-accent font-medium'>
                                {cartItems.total}:
                                <strong className='text-black'>{formatCurrency(subTotal + deliveryFeed)}</strong>
                            </span>
                        </div>
                    </>
                )
                :
                (
                    <p className='text-accent'>{cartItems.noProducts}</p>
                )
            }
        </div>
    )
}
