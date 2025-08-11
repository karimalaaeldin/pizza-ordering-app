"use client"
import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { getTotalAmount } from '@/lib/cart'
import { formatCurrency } from '@/lib/formatter'
import { selectCartItems } from '@/redux/features/cart/cartSlice'
import { useAppSelector } from '@/redux/hooks'

export default function CheckOutForm({ checkoutForm }: {
  checkoutForm: {
    checkOut: string,
    phone: {
      label: string,
      placeholder: string
    },
    address: {
      label: string,
      placeholder: string
    },
    postalCode: {
      label: string,
      placeholder: string
    },
    city: {
      label: string,
      placeholder: string
    },
    country: {
      label: string,
      placeholder: string
    },
    buttonPay: string
  }
}) {
  const cart = useAppSelector(selectCartItems);
  const totalAmount = getTotalAmount(cart);

  return (
    cart && cart.length > 0 && (
      <div className='grid gap-6 bg-gray-100 rounded-md p-4'>
        <h2 className='text-2xl text-black font-semibold'>{checkoutForm.checkOut}</h2>
        <form action="">
          <div className='grid gap-4'>
            <div className='grid gap-1'>
              <Label htmlFor='phone' className='text-accent'>{checkoutForm.phone.label}</Label>
              <Input id='phone' placeholder={checkoutForm.phone.placeholder} type='text' name='phone' />
            </div>
            <div className='grid gap-1'>
              <Label htmlFor='address' className='text-accent'>{checkoutForm.address.label}</Label>
              <Textarea id='address' placeholder={checkoutForm.address.placeholder} name='address' className='resize-none' />
            </div>
            <div className='grid gap-1'>
              <Label htmlFor='postal-code' className='text-accent'>{checkoutForm.postalCode.label}</Label>
              <Input id='postal-code' placeholder={checkoutForm.postalCode.placeholder} type='text' name='postal-code' />
            </div>
            <div className='grid gap-1'>
              <Label htmlFor='city' className='text-accent'>{checkoutForm.city.label}</Label>
              <Input id='city' placeholder={checkoutForm.city.placeholder} type='text' name='city' />
            </div>
            <div className='grid gap-1'>
              <Label htmlFor='country' className='text-accent'>{checkoutForm.country.label}</Label>
              <Input id='country' placeholder={checkoutForm.country.placeholder} type='text' name='country' />
            </div>
            <Button className='h-10'>{checkoutForm.buttonPay} {formatCurrency(totalAmount)}</Button>
          </div>
        </form>
      </div>
    )
  )
}
