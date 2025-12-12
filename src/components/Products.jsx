import {Button} from 'antd'
import f208 from '../images/Frame_208.png'
import f209 from '../images/Frame_209.png'
import f211 from '../images/Frame_211.png'
import f210 from '../images/Frame_210.png'
import ProductCard from '../features/ProductCard'


export default function Products() {
  return (
    <section className='products_container'>
        <ProductCard 
            image={f208} 
            title={"Упаковка"} 
            count={50} 
            description={"Сделано из крафт-бумаги или плотного картона. Упаковки имеют различные формы и расцветки, изготовим форму под заказ."}/>
        <ProductCard 
            image={f209} 
            title={"Пакеты"} 
            count={200} 
            description={"С прямоугольным дном. От 10 см до 60 см по высоте. Материалы: картон, крафт-бумага. Различные расцветки и дизайн."}
        />
        <ProductCard 
            image={f211} 
            title={"Кейсы"} 
            count={30} 
            description={"Подойдет для документов и других бумаг. Различные расцветки, размеры и плотность. Материал: прессованная бумага."}
        />
        <ProductCard 
            image={f210} 
            title={"Другие изделия "} 
            count={100} 
            description={"Нестандартные упаковки, кейсы и другие изделия различных размеров и конфигураций. Изготовим в кратчайшие сроки."}
        />
    </section>
  )
}
