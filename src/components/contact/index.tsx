import { Routes } from '@/constant/enums'
import React from 'react'
import MainHeading from '../main-heading'
import getTrans from '@/lib/translation';
import { getCurrentLocale } from '@/lib/getCurrentLocale';

export default async function Contact() {
    const locale = await getCurrentLocale();

    const { home } = await getTrans(locale);
    const { contact } = home
    return (
        <section className='section-gap' id={Routes.CONTACT}>
            <div className='container text-center'>
                <MainHeading title={contact.contactUs} subTitle={contact['Don\'tHesitate']} />
                <div className='mt-8'>
                    <a className='text-4xl underline text-accent' href="tel+01150307014">+01150307014</a>
                </div>
            </div>
        </section>
    )
}
