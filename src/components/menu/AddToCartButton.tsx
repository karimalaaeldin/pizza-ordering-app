"use client";
import Image from "next/image";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group"
import { formatCurrency } from '../../lib/formatter';
import { Checkbox } from "../ui/checkbox";
import { Extra, ProductSizes, Size } from "@prisma/client";
import { TProduct } from "@/types/product";
import { SetStateAction, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addCartItem, clearCart, removeCartItem, selectCartItems } from "@/redux/features/cart/cartSlice";
import { getItemQuantity } from "@/lib/cart";



function PickSize({ item, sizes, selectedSize, setSelectedSize }: { item: TProduct, sizes: Size[], selectedSize: Size, setSelectedSize: React.Dispatch<SetStateAction<Size>> }) {

    return (
        <RadioGroup defaultValue="comfortable">
            {sizes.map(size => (
                <div key={size.id} className="flex items-center space-x-2 border border-gray-100 rounded-md p-4">
                    <RadioGroupItem
                        value={selectedSize.name}
                        checked={selectedSize.id === size.id}
                        id={size.id}
                        onClick={() => setSelectedSize(size)}
                    />
                    <Label htmlFor={size.id}>{size.name} {formatCurrency(size.price + item.basePrice)}</Label>
                </div>
            ))}
        </RadioGroup>
    )

}
function Extras({ extras, selectedExtra, setSelectedExtra }: { extras: Extra[], selectedExtra: Extra[], setSelectedExtra: React.Dispatch<SetStateAction<Extra[]>> }) {

    const handleExtra = (extra: Extra) => {
        if (selectedExtra.find(element => element.id === extra.id)) {
            const filteredSelectedExtras = selectedExtra.filter(element => element.id !== extra.id);
            setSelectedExtra(filteredSelectedExtras);
        } else {
            setSelectedExtra(prev => [...prev, extra])
        }

    }
    return (
        <>
            <RadioGroup defaultValue="comfortable">
                {extras.map(extra => (
                    <div key={extra.id} className="flex items-center space-x-2 border border-gray-100 rounded-md p-4">
                        <Checkbox
                            id={extra.id}
                            checked={Boolean(selectedExtra.find(element => element.id === extra.id))}
                            // value={selectedExtra.name}
                            onClick={() => handleExtra(extra)}
                        />
                        <Label
                            htmlFor={extra.id}
                            className="text-sm text-accent font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            {extra.name} {formatCurrency(extra.price)}
                        </Label>
                    </div>
                ))}
            </RadioGroup>
        </>
    )

}

function ChooseQuantity({ quantity, item, selectedExtra, selectedSize }: { quantity: number, item: TProduct, selectedExtra: Extra[], selectedSize: Size }) {
    const dispatch = useAppDispatch();

    return (
        <div className="flex items-center flex-col gap-2 mt-4 w-full">
            <div className="flex items-center justify-center gap-2">
                <Button variant="outline" className="hover:bg-primary hover:text-white" onClick={() => dispatch(removeCartItem({ id: item.id }))}>-</Button>
                <div>
                    <span className="text-black">{quantity}</span>
                </div>
                <Button variant="outline" className="hover:bg-primary hover:text-white" onClick={() => dispatch(addCartItem({
                    id: item.id,
                    name: item.name,
                    image: item.image,
                    basePrice: item.basePrice,
                    extras: selectedExtra,
                    size: selectedSize
                }))}>+</Button>
            </div>
            <Button size="sm" onClick={() => dispatch(clearCart())}>Remove</Button>
        </div>
    )

}




export default function AddToCartButton({ item }: { item: TProduct }) {

    const cart = useAppSelector(selectCartItems);
    const quantity = getItemQuantity(item.id, cart);
    const dispatch = useAppDispatch();

    const defaultSize = cart.find(element => element.id === item.id)?.size || item.sizes.find(size => size.name === ProductSizes.SMALL);
    const [selectedSize, setSelectedSize] = useState<Size>(defaultSize!);


    const defaultExtras = cart.find(element => element.id === item.id)?.extras || [];
    const [selectedExtra, setSelectedExtra] = useState<Extra[]>(defaultExtras);

    let totalPrice = item.basePrice;
    if (selectedSize) {
        totalPrice += selectedSize.price
    }
    if (selectedExtra.length > 0) {
        for (const extra of selectedExtra) {
            totalPrice += extra.price
        }
    }


    const handleAddToCart = () => {
        dispatch(addCartItem({
            id: item.id,
            name: item.name,
            basePrice: item.basePrice,
            image: item.image,
            size: selectedSize,
            extras: selectedExtra
        }));
        console.log("Add to cart")
    }


    return (
        <Dialog>

            <DialogTrigger asChild>
                <Button type='button' size="lg" className='mt-4 text-white rounded-full !px-8'>
                    <span>Add To Cart</span>
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">

                <DialogHeader className="flex items-center">

                    <Image src={item.image} alt="image" width={200} height={200} />

                    <DialogTitle>
                        {item.name}
                    </DialogTitle>

                    <DialogDescription className="text-center">
                        {item.description}
                    </DialogDescription>

                </DialogHeader>

                <div className="space-y-10">
                    <div className="space-y-4 text-center">
                        <Label htmlFor="pick-size">Pick your size</Label>
                        <PickSize item={item} sizes={item.sizes} selectedSize={selectedSize} setSelectedSize={setSelectedSize} />
                    </div>
                    <div className="space-y-4 text-center">
                        <Label htmlFor="add-extra">Extra</Label>
                        <Extras extras={item.extras} selectedExtra={selectedExtra} setSelectedExtra={setSelectedExtra} />
                    </div>
                </div>

                <DialogFooter>
                    {quantity === 0 ?
                        (<Button type="submit" className="w-full h-10" onClick={handleAddToCart}>Add To Cart {formatCurrency(totalPrice)}</Button>)
                        :
                        (<ChooseQuantity quantity={quantity} item={item} selectedExtra={selectedExtra} selectedSize={selectedSize} />)
                    }

                </DialogFooter>

            </DialogContent>

        </Dialog>

    )

}
