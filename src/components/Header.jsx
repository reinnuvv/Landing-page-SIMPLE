import logo from '../images/Frame_85.png';
import search from '../images/Frame_217.png';

export default function Header() {
  return (
   <header>
     <div className="container links">
            <div className='logo-and-mobile-search'> 
                <div><img src={logo} alt="logo" className='logo-img'/></div>
                <img src={search} alt="search" className='search-img-mobile-search-icon' /> 
            </div>
             <nav>
                <li>Продукция</li>
                <li>Материалы</li>
                <li>О нас</li>
                <li>Контакты</li>
                <img src={search} alt="search" className='search-img' />
             </nav>
          </div>
  </header>
 )
}
