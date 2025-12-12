import logo from '../images/logo_1.svg'
import facebook from '../images/Frame.svg'
import twitter from '../images/Frame (1).svg'
import insta from '../images/Frame (2).svg'
import youtube from '../images/Frame (3).svg'

export default function Footer() {
    return(
        <footer className='footer-background'>
            <div className='footer-section'>
                <div>
                    <img src={logo} alt="logo" />
                </div>

                <div className="social">
                    <img src={facebook} alt="facebook" />
                    <img src={twitter} alt="twitter" />
                    <img src={insta} alt="insta" />
                    <img src={youtube} alt="youtube" />
                </div>
            </div>
        </footer>
    )
}