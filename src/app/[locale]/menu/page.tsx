// import { DATABASE } from '@/lib/prisma';
import Menu from '@/components/menu';
import { getProductsByCategory } from '@/server/db/products';
import React from 'react'

export default async function menuPage() {
    const categories = await getProductsByCategory();
    // console.log(categories)
    return (
        <main>
            {categories.map((category) => (
                <section key={category.id} className='section-gap'>
                    <div className='container text-center'>
                        <h1 className='text-primary font-bold text-4xl italic mb-6'>{category.name}</h1>
                        <Menu items={category.products}/>
                    </div>
                </section>
            ))}
        </main>
    )
}
