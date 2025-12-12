import { Button } from "antd"

export default function ProductCard(props) {

    const { image, title, count, description, lon } = props;

    return (
        <div className='item'>
            <div className='item-image'>
                <img src={image} alt="product1" />
            </div>
            <h3>{title}</h3>
            <p className='item-count'>Тираж: от {count} штук</p>
            <p className='item-description'>{description}</p>
            <Button>Подробнее </Button>
        </div>
    )
}