import "./App.css";
import Card from "./Components/Card";
// import ResortsLite from "./Components/ResortsLite";

function App() {
    return (
        <>
            <h1>Resorts Lite</h1>
            <hr />
            <div className="main-container">
                <Card
                    image="src\assets\images\1.jpg"
                    name="Indonesia"
                    hotel="Gili Air Hotel"
                    rating={4.8}
                    price="$589/night"
                />
                <Card
                    image="src\assets\images\2.jpg"
                    name="Seychelles"
                    hotel="Hilton Resort"
                    rating={4.2}
                    price="$629/night"
                />
                <Card
                    image="src\assets\images\3.jpg"
                    name="US Virgin Islands"
                    hotel="Goa Resort"
                    rating={3.5}
                    price="$485/night"
                />
                <Card
                    image="src\assets\images\4.jpg"
                    name="Bahamas"
                    hotel="Kuredu Resort"
                    rating={4.1}
                    price="$729/night"
                />
                <Card
                    image="src\assets\images\5.jpg"
                    name="Mauritius"
                    hotel="Trou D'eau Douce"
                    rating={4.9}
                    price="$877/night"
                />
                <Card
                    image="src\assets\images\6.jpg"
                    name="Bermuda"
                    hotel="Staniel Cay Hotel"
                    rating={3.2}
                    price="$365/night"
                />
            </div>
        </>
    );
}

export default App;
