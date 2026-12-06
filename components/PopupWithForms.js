import Popup from "./Popup.js";

export default class PopupWithForm extends Popup {
  constructor(popupSelector, handleFormSubmit) {
    super(popupSelector);

    this._handleFormSubmit = handleFormSubmit;
    this._form = this._popup.querySelector(".popup__form");
    this._inputList = this._form.querySelectorAll(".popup__input");
  }

  _getInputValues() {
    const formValues = {};

    this._inputList.forEach((input) => {
      formValues[input.name] = input.value;
    });

    return formValues;
  }

  setEventListeners() {
    super.setEventListeners();

    this._form.addEventListener("submit", (evt) => {
      evt.preventDefault();

      const submitButton = this._form.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;

      submitButton.textContent = "Salvando...";
      submitButton.disabled = true;

      Promise.resolve(this._handleFormSubmit(this._getInputValues())).finally(
        () => {
          submitButton.textContent = originalText;
          submitButton.disabled = false;
        },
      );
    });
  }

  close() {
    this._form.reset();
    super.close();
  }
}
