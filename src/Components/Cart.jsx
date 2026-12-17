import { useContext } from "react"
import { CartContext } from "../context"


function Cart(){
    const {cart} = useContext(CartContext)

    if(cart.length ===0){
        return(
            <p>Kosarica je prazna</p>
        )
    }

    return(
        <div>
            <h1>KOSARICA</h1>
            {cart.map((item)=>{
                return(
                    <div key={item._id}>
                        <p>{item.name}</p>
                        <p> | Kolicina : {item.quantity}</p>
                        <p> | Cijena : {item.price * item.quantity}</p>
                    </div>
                )
            })}
                

        </div>
    );
}

export default Cart