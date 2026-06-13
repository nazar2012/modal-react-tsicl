import "./App.css";
import { Component } from "react";
import Modal from "./Components/Modal/Modal";
import Form from "./Components/Form/Form";
import Title from "./Components/Title/Title";
import Button from "./Components/Button/Button";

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
        <Title />
        {showModal && (
          <Modal onClose={this.handleToggleModal}>
            <Form />
            <button className="btn" onClick={this.handleToggleModal} type="button">Закрити</button>
          </Modal>
        )}
      </>
    );
  }
}

export default App;
