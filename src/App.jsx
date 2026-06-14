import "./App.css";
import { Component, use } from "react";
import Modal from "./Components/Modal/Modal";
import Form from "./Components/Form/Form";
import Title from "./Components/Title/Title";

class App extends Component {
  state = {
    showModal: false,
    userName: "Незнайомець"
  };

  handleToggleModal = () => {
    this.setState((prev) => ({
      showModal: !prev.showModal
    }))
  }

  handleInputName = (name) => {
    this.setState({
      userName: name
    })
  }

  render() {
    const { showModal, userName } = this.state;    
    return (
      <>
        <button onClick={this.handleToggleModal} type="button">Відкрити</button>
        <Title userName={userName}/>
        {showModal && (
          <Modal onClose={this.handleToggleModal}>
            <Form onInput={this.handleInputName} onClose={this.handleToggleModal} />
            <button className="btn" onClick={this.handleToggleModal} type="button">Закрити</button>
          </Modal>
        )}
      </>
    );
  }
}

export default App;
