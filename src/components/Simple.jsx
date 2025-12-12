import  pic from '../images/pic.svg'

export default function Simple() {
    return(
        <section className='simple-section'>
            <div className='simple-description'>
                <h1>Simple скетчбук</h1>
                <p>80 листов, твердая обложка, бумага  Fabriano 200 г/м2. Подойдет и для графики и для акварели. Для самых смелых творческих замыслов!</p>
                <button>Купить</button>
            </div>
            <div>
                <img src={pic} alt="pic" />
            </div>
        </section>
    )
}
