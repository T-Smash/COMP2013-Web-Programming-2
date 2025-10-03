import { useState } from "react";

export default function ColorBox({ colors }) {
    function getRandomNumber(numItems) {
        return Math.floor(Math.random() * numItems);
    }

    const numItems = 25;
    const [randomNumber, setRandomNumber] = useState(getRandomNumber(numItems));

    return (
        <div
            className="ColorBox"
            onClick={() => setRandomNumber(getRandomNumber(numItems))}
            style={{ backgroundColor: colors[randomNumber] }}
        ></div>
    );
}
