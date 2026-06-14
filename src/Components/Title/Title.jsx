import { Component } from "react";
import style from "./Title.module.css"

class Title extends Component {
    render() {
        return (
            <>
            <p>Привіт, <span>{this.props.userName}</span></p>
            </>
        )
    }
}

export default Title