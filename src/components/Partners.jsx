import PartnersCard from '../features/PartnersCard';
import logoHahnemuhle from '../images/Hahnemuhle_logo.svg'; 
import logoCanson from '../images/Canson_logo.svg'; 
import logoTalens from '../images/Royal_Talens_logo.svg'; 
import logoFabriano from '../images/Fabriano_logo.svg'; 

export default function Partners() {
    return (
        <section className='partners'>
            <div className='container'> 
                <div className='partners__title-container'>
                </div>

                <div className='partners_container'>
                    <PartnersCard 
                        image={logoHahnemuhle} 
                        altText={"Логотип Hahnemühle"} 
                    />
                    <PartnersCard 
                        image={logoCanson} 
                        altText={"Логотип Canson"} 
                    />
                    <PartnersCard 
                        image={logoTalens} 
                        altText={"Логотип Royal Talens"} 
                    />
                    <PartnersCard 
                        image={logoFabriano} 
                        altText={"Логотип Fabriano"} 
                    />
                </div>
            </div>
        </section>
    );
}