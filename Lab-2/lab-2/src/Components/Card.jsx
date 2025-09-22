export default function Card(props) {
    return (
        <div className="Card-Component">
            <img src={props.image} alt="" width="150px" height="250px" />
            <h3>{props.name}</h3>
            <h4>{props.hotel}</h4>
            <p style={{ color: props.rating > 4.0 ? "green" : "red" }}>
                {props.rating} ★
            </p>
            <p>{props.price}</p>
        </div>
    );
}
