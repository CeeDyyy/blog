import React from 'react'
import Card from '@/components/card'
import vanilla_enhanced from '@/data/vanilla_enhanced.json'
import { Layout } from '@/components/layout'

function page() {
    return (
        <Layout>
            <h1>My Blog</h1>
            <p>{vanilla_enhanced[0].contents[0].description}</p>
            <Card />
        </Layout>
    )
}

export default page
