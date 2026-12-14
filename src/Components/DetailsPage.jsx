import { useLocation } from "react-router";
import Details from "./Details";
import { useContext, useState } from "react";
import { CartContext } from "../context";
import Modal from "../Modal";

function DetailsPage(){
    const location = useLocation();
    const racket = location.state?.racket;
    const { addToCart } = useContext(CartContext)
    const [showModal, setShowModal] = useState(false)

    function handleAddToCart(racket){
        addToCart(racket);
        setShowModal(true);

    }
    
    return(
        <>
            <Details racket = {racket} addToCart={handleAddToCart}></Details>
            {showModal && (<Modal onClose={()=>setShowModal(false)}></Modal>)}
        </>
    );

}

export default DetailsPage