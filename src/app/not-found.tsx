import Link from 'next/link'
import React from 'react'

export default function NotFound() {
    return (
        <html>
            <body>
                <div>
                    <h2>Not Found</h2>
                    <p>Could not find request resource</p>
                    <Link href={"/"}>Return Home</Link>
                </div>
            </body>
        </html>
    )
}
