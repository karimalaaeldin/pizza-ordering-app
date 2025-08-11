import React from 'react'
import MainHeading from '@/components/main-heading'
import Menu from '@/components/menu'
import { getBestSellers } from '@/server/db/products';
import { getCurrentLocale } from '@/lib/getCurrentLocale';
import getTrans from '@/lib/translation';

export default async function BestSellers() {
    const locale = await getCurrentLocale();

    const { home } = await getTrans(locale);
    const {bestSeller} = home

    const bestSellers = await getBestSellers();

    return (
        <section>
            <div className='container'>
                <div className='text-center mb-4'>
                    <MainHeading title={bestSeller.OurBestSellers} subTitle={bestSeller.checkOut} />
                </div>
                <Menu items={bestSellers} />
            </div>
        </section>
    )

}
