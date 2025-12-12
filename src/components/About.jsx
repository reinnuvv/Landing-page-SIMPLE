import mainCard from '../images/Folder_v8_Open 1.svg';
import card1 from '../images/Buissnes_Cards_v2.svg';
import card2 from '../images/Buissnes_Cards_v6.svg';
import card3 from '../images/Buissnes_Cards_v5.svg';

export default function About() {
return (
 <section className='about'>
<div className='about__container'>
 
         <div className='about__side-info'>
            <div className='card-preview'>
                    <img src={card1} alt="Результат вашего обучения V.1" />
                    <p className='preview-text'>V.1</p>
                    <p className='preview-text-label'>Результат вашего обучения</p>
                </div>
                <div className='card-preview'>
                    <img src={card2} alt="Результат вашего обучения V.2" />
                    <p className='preview-text'>V.2</p>
                    <p className='preview-text-label'>Результат вашего обучения</p>
                   </div>
                 <div className='card-preview'>
                    <img src={card3} alt="Результат вашего обучения V.3" />
                    <p className='preview-text'>V.3</p>
                    <p className='preview-text-label'>Результат вашего обучения</p>
              </div>
                </div>

            <div className='about__content'>
                 <div className='about__main-image'>
                   <img src={mainCard} alt="Развернутая папка" />
                      </div>

                <div className='about__text-block'>
                    <div className='about__heading-group'>
                       <h2>Максимальная <br/> белизна</h2>
                    </div>

                    <p>Для повышения белизны, гладкости и мягкости в состав бумажной массы вводят белые минеральные вещества: мел, тальк, каолин и др. Эта операция называется наполнением.
Отлив бумажного листа осуществляют на бумагоделательной машине, важнейшей частью которой является непрерывно движущаяся (как транспортер) металлическая или капроновая сетка.</p>
             </div>
       </div>

     </div>
  </section>
  )
}

