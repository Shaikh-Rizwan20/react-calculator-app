const Buttons =({calCulation})=>{
  let Arrays = [
  'c','1','2','+',
  '3','4','5','-',
  '6','7','8','*',
  '9','0','.','/',
  '='
];


    return(
        <>
       {Arrays.map((item,index)=>(
    <button className="col-sm-3 btn btn-primary m-1 calc-btn" key ={index} onClick={()=>calCulation(item)}>  
    {item}    
    </button>
))}

    </>
    )
}
export default Buttons;