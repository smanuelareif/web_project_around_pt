import FormValidator from "../components/FormValidator.js";
import Card from "../components/Card.js";
import Section from "../components/Section.js";
import PopupWithImage from "../components/PopupWithImage.js";
import PopupWithForm from "../components/PopupWithForms.js";
import UserInfo from "../components/UserInfo.js";

const settings = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  errorClass: "popup__error_visible",
  inputErrorClass: "popup__input_type_error",
  inactiveButtonClass: "popup__button_disabled",
};

const initialCards = [
  {
    name: "Vale de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montanhas Carecas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const editButton = document.querySelector(".profile__edit-button");
const addButton = document.querySelector(".profile__add-button");

const newCardForm = document.querySelector("#new-card-form");
const profileForm = document.querySelector("#edit-profile-form");

const newCardFormValidator = new FormValidator(settings, newCardForm);
const profileFormValidator = new FormValidator(settings, profileForm);

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  jobSelector: ".profile__description",
});

const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

const cardsSection = new Section(
  {
    items: initialCards,
    renderer: (item) => {
      const card = new Card(item, "#card-template", handleImageClick);
      return card.getView();
    },
  },
  ".cards__list",
);

const newCardPopup = new PopupWithForm("#new-card-popup", (inputValues) => {
  const cardData = {
    name: inputValues["place-name"],
    link: inputValues.link,
  };

  const card = new Card(cardData, "#card-template", handleImageClick);

  cardsSection.addItem(card.getView());
  newCardPopup.close();
});

const editPopup = new PopupWithForm("#edit-popup", (inputValues) => {
  userInfo.setUserInfo({
    name: inputValues.name,
    job: inputValues.description,
  });

  editPopup.close();
});

newCardFormValidator.setEventListeners();
profileFormValidator.setEventListeners();

newCardPopup.setEventListeners();
editPopup.setEventListeners();

cardsSection.renderItems();

addButton.addEventListener("click", () => {
  newCardFormValidator.resetValidation();
  newCardPopup.open();
});

editButton.addEventListener("click", () => {
  const currentUserInfo = userInfo.getUserInfo();

  profileForm.elements.namedItem("name").value = currentUserInfo.name;
  profileForm.elements.namedItem("description").value = currentUserInfo.job;

  profileFormValidator.resetValidation();
  editPopup.open();
});

function handleImageClick(name, link) {
  imagePopup.open(name, link);
}
