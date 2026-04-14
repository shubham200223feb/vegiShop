
import React ,{useState,useRef} from "react"
const Form =(props)=>{
    const [error,seterror]= useState([]);
    const Nameref= useRef();
    const Quantityref= useRef();
    const Pricesref= useRef();
    const[Name,setName]= useState('');
    const[Quantity,setQuantity]= useState('');
    const[Prices ,setPrices]= useState('');
    const formSubmite=(e)=>{
        e.preventDefault()


  let errors = [];

  if (Name === "") {
    errors.push("name");
  }

  if (Quantity === "" || Quantity <= 0) {
    errors.push("quantity");
  }

  if (Prices === "") {
    errors.push("prices");
  }

  seterror(errors);

  if (errors.length > 0) return;

        props.onAdd({Name:Name,Quantity:Quantity,Prices:Prices});
        seterror([]);
        setName('');
        setPrices('');
        setQuantity('')
    }
    
    return (
        <section>
            <h1>Vegi Shop</h1>
        <form onSubmit={formSubmite}>
            <label>Name:
                <input className={error.find((item)=>(item=="name"))?"error":""} ref={Nameref} onChange={(e)=>{setName(e.target.value);console.log(e.target.value)  }} type="text" placeholder="Plss enter the Product name" value={Name}></input>
            </label>
            <label>Quantity:<input className={error.find((item)=>(item=="quantity"))?"error":""}  ref={Quantityref} onChange={(e)=>{setQuantity(e.target.value);console.log(e.target.value)}} placeholder="plss quanty of product" type="Number" value={Quantity}></input></label>
        <label>prices<input className={error.find((item)=>(item=="prices"))?"error":""} ref={Pricesref} onChange={(e)=>{setPrices(e.target.value);console.log(e.target.value)}} type="Number" placeholder="plss enter the prices of single quantity" value={Prices}></input></label>
        <button type="submit">Add Product</button>
        </form>
        </section>
    )
}
export default Form;