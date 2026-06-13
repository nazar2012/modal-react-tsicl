import { Component } from "react";
import style from "./Form.module.css"

class Form extends Component {
    render() {
        return (
            <form className={style.form}>
                <input className={style.input} type="text" placeholder="введіть імя" />
                <button className={style.btn} type="submit">Відправити</button>
            </form>
        )
    }
}

export default Form