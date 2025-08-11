import React from 'react'
import MainHeading from '../main-heading'
import { Routes } from '@/constant/enums'
import { getCurrentLocale } from '@/lib/getCurrentLocale';
import getTrans from '@/lib/translation';

export default async function About() {
    const locale = await getCurrentLocale();

    const { home } = await getTrans(locale);
    const { about } = home
    const { descriptions } = about


    return (
        <section className='section-gap' id={Routes.ABOUT}>
            <div className='container text-center'>
                <MainHeading title={about.title} subTitle={about.subtitle} />
                <div className='text-accent max-w-md mx-auto mt-4 flex flex-col gap-4'>
                    <p>{descriptions.one}</p>
                    <p>{descriptions.two}</p>
                    <p>{descriptions.three}</p>
                </div>
            </div>
        </section>
    )
}
