import "./DisplayRackets.css";
import { Link } from "react-router";

function DisplayRackets({ rackets }) {

    return (
        <>
            {rackets.map((racket) => {
                return (
                    <div className="racketsDisplay" key={racket._id}>
                        <span>{racket.name}</span>
                        
                        <Link to={`/details/${racket._id}`} state={{ racket }}>
                            <button>INFO</button>
                        </Link>
                        
                    </div>
                );
            })}
        </>
    );
}

export default DisplayRackets