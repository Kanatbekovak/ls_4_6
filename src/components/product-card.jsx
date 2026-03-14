import {Card, Tag, Typography} from 'antd'
import { useNavigate } from 'react-router-dom'


export function ProductCard ({product}) {
    const navigate = useNavigate()
    return (
    <>
        <Card 
        hoverable
        cover={
            <img src='https://cdn-icons-png.flaticon.com/256/11565/11565122.png' alt={product.name} />
        }
        onClick={()=> navigate(`/products/${product.id}`)}
        >
            <div>
                <Typography.Title level={5}>
                    {product.name}
                </Typography.Title>
                <Typography.Text>
                    {product.price}
                </Typography.Text>
                <Tag color={'blue'}>{product.year}</Tag>
                <Typography.Paragraph type={'secondary'}>{product.description}</Typography.Paragraph>
            </div>
        </Card>
    </>
    )
}