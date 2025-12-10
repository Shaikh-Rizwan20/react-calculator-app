import style from './InputBox.module.css'
const InputBox =({displayValue})=>{
    return(
        <input type="text"className={style['inputbox']} id ='box'  value={displayValue}  readOnly ></input>
    )
}
export default InputBox;