import Popup from "./Popup.js";

export default class PopupWithConfirmation extends Popup {
  constructor(popupSelector) {
    super(popupSelector);
    this._submitButton = this._popup.querySelector(".popup__button");
  }

  setSubmitAction(action) {
    this._handleSubmit = action;
  }

  setEventListeners() {
    super.setEventListeners();

    this._popup
      .querySelector("#confirmation-form")
      .addEventListener("submit", (evt) => {
        evt.preventDefault();
        this._handleSubmit();
      });
  }
}
