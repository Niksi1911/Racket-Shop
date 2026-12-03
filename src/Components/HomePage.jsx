import { useEffect, useState } from "react";
import axios from "axios";
import DisplayRackets from "./DisplayRackets";
import "./HomePage.css";
import heroImage from "../assets/hero.png"

function HomePapge() {

    const [rackets, setRackets] = useState([]);
    const [sport, setSport] = useState('');
    const [brand, setBrand] = useState('');

    const [sports, setSports] = useState([]);
    const brands = [...new Set(rackets.map((racket) => racket.brand))];

    // 1. POZIV: sportovi
    useEffect(() => {
        axios
            .get('https://mockserver.in/api/wild-cloud-6648/rackets')
            .then((response) => {
                setSports(response.data.sports);
            })
            .catch((error) => {
                console.error(error);
            });
    }, []);

    // 2. POZIV: reketi odabranog sporta
    useEffect(() => {
        if (!sport) {
            return;
        }
        axios
            .get(`https://mockserver.in/api/wild-cloud-6648/rackets/${sport}`)
            .then((response) => {
                setRackets(response.data.rackets);
            })
            .catch((error) => {
                console.error(error);
            });
    }, [sport]);

    function changeSport(event) {
        setSport(event.target.value);
        setBrand('');
        setRackets([]);
    }

    function changeBrand(event) {
        setBrand(event.target.value);
    }

    // PRIKAZ REKETA
    let racketsToDisplay = rackets;
    if (brand) {
        racketsToDisplay = rackets.filter((item) => {
            return (
                item.brand === brand
            );
        })
    }

    return (
        <>
            <div className="hero-container">
                <div className="hero-text">
                    <h1>Your GAME Your RACKET </h1>
                    <p>Find the racket that fits your style of play.</p>
                </div>
                <div className="hero-image">
                    <img src={heroImage} alt="" />
                </div>
            </div>


            
            <form>
                <label htmlFor="sport">Choose a sport: </label>

                {/* PRVI DROP DOWN */}
                <select id="sport" onChange={changeSport} value={sport}>
                    <option value="" disabled hidden>
                        Choose a sport
                    </option>

                    {sports.map((item) => {
                        let displayName;

                        if (item === "stolniTenis") {
                            displayName = "Table Tennis";
                        } else {
                            displayName = item.charAt(0).toUpperCase() + item.slice(1)
                        }
                        return (
                            <option key={item} value={item}>
                                {displayName}
                            </option>
                        );
                    })}
                </select>

                {/* DRUGI DROP DOWN */}
                {sport && (
                    <>
                        <label htmlFor="brand">Choose a brand: </label>

                        <select id="brand" onChange={changeBrand} value={brand}>
                            <option value="" disabled hidden>
                                Choose a brand
                            </option>

                            {brands.map((item) => {
                                return (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                );
                            })}
                        </select>
                    </>
                )}
            </form>

            <DisplayRackets rackets={racketsToDisplay} />


        </>
    );
}

export default HomePapge