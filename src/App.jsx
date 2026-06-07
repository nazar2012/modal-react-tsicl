import "./App.css";
import { Component } from "react";
import Modal from "./Components/Modal/Modal";

class App extends Component {
  state = {
    showModal: false,
  };

  handleToggleModal = () => {
    this.setState((prev) => ({
      showModal: !prev.showModal
    }))
  }

  render() {
    const { showModal } = this.state;
    return (
      <>
      <button onClick={this.handleToggleModal} type="button">Відкрити</button>
        {showModal && (
          <Modal onClose={this.handleToggleModal}>
            <h1>modal</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa aut
              tempore cum.
            </p>
            <button onClick={this.handleToggleModal} type="button">Закрити</button>
          </Modal>
        )}
      </>
    );
  }
}

export default App;
