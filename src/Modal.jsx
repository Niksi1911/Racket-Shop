import { createPortal } from "react-dom";
import { useNavigate } from "react-router";
import "./Modal.css";

function Modal( {onClose} ){

    const navigate = useNavigate();
    function answerYes(){
        onClose();
        navigate("/cart");
    }

    return createPortal(
        <div className="modal-overlay">
            <div className="modal-box">
                <p>Proizvod je dodan u kosaricu</p>
                <p>Idi na kosaricu</p>
                <button onClick={answerYes}>Da</button>
                <button onClick={onClose}>Ne</button>
            </div>
        </div>,
        document.getElementById("modal")
    );
}
export default Modal
