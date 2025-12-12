export default function PartnersCard(props) {
    const { image, altText } = props;

    return (
        // Используем класс "partner-item" для стилизации контейнера партнера
        <div className='partner-item'>
            <div className='partner-logo'>
                <img src={image} alt={altText || "Партнерский логотип"} />
            </div>
        </div>
    );
}