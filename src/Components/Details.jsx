import React from "react";

class Details extends React.Component {

    render() {
        const racket = this.props.racket;

        if (!racket) {
            return(
                <p>No racket info</p>
            )            
        }

        return (
            <div>
                <h1>{racket.name}</h1>

                <p>ID: {racket._id}</p>
                <p>Sport: {racket.sport}</p>
                <p>Brand: {racket.brand}</p>
                <p>Price: {racket.price} €</p>
                <p>Weight: {racket.weight} g</p>
                <p>Level: {racket.level}</p>
                <p>Description: {racket.description}</p>

                <button onClick={() => this.props.addToCart(racket)}>
                    Dodaj u kosaricu
                </button>
            </div>
        );

    }
}

export default Details