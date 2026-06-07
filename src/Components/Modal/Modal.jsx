import { Component } from "react";
import style from "./Modal.module.css";
import { createPortal } from "react-dom";

const modalRoot = document.querySelector("#rootModal");

class Modal extends Component {
  componentDidMount() {
    window.addEventListener("keydown", this.handleEscapeClick);
  }

  componentWillUnmount() {
    window.removeEventListener("keydown", this.handleEscapeClick);
  }

  handleEscapeClick = (event) => {
    if (event.code === "Escape") {
      this.props.onClose();
    }
  };

  handleBackdropClick = (evt) => {
    if (evt.target === evt.currentTarget) {
      this.props.onClose();
    }
  };

  render() {
    return createPortal(
      <div onClick={this.handleBackdropClick} className={style.backdrop}>
        <div className={style.modal}>{this.props.children}</div>
      </div>,
      modalRoot,
    );
  }
}

export default Modal;
