import { Component } from "react";
import style from "./Form.module.css"

class Form extends Component {
    state = {
        name: ""
    }

    handleInputChange = (evt) => {
        const { value } = evt.target
        this.setState({
            name: value
        })
    }

    handleSumbit = (evt) => {
        evt.preventDefault()
        this.props.onInput(this.state.name)
        this.props.onClose()
    }

    render() {
        const { name } = this.state
        return (
            <form onSubmit={this.handleSumbit} className={style.form}>
                <input onChange={this.handleInputChange} value={name} className={style.input} type="text" placeholder="введіть імя" />
                <button className={style.btn} type="submit">Відправити</button>
            </form>
        )
    }
}

export default Form