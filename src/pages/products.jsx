import React, { useEffect } from 'react'
import { useProductsStore } from '../store/products-store'
import { Col, Row } from 'antd'
import { ProductCard } from '../components/product-card.jsx'

export const Products = () => {
    const { data , loading ,loadData } = useProductsStore()

    useEffect(()=> {
        loadData()
    },[])

    if(loading) {
        return <div>LOADING...</div>
    }
  return (
    <Row gutter={[24,24]}
    >
        {data?.map(item => (
            <Col key={item.id} xs={24} sm={12} md={8} lg={6}>
                <ProductCard product={item}/>
            </Col>
        ))}
    </Row>
  )
}
