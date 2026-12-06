import FormValidator from "../components/FormValidator.js";
import Card from "../components/Card.js";
import Section from "../components/Section.js";
import PopupWithImage from "../components/PopupWithImage.js";
import PopupWithForm from "../components/PopupWithForms.js";
import UserInfo from "../components/UserInfo.js";
import Api from "../components/Api.js";
import PopupWithConfirmation from "../components/PopupWithConfirmation.js";

const settings = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  errorClass: "popup__error_visible",
  inputErrorClass: "popup__input_type_error",
  inactiveButtonClass: "popup__button_disabled",
};

const api = new Api({
  baseUrl: "https://around-api.pt-br.tripleten-services.com/v1",
  headers: {
    authorization: "dbe0cf4a-8c02-4c58-933c-b580e7df05e5",
    "Content-Type": "application/json",
  },
});

const editButton = document.querySelector(".profile__edit-button");
const addButton = document.querySelector(".profile__add-button");

const profileImage = document.querySelector(".profile__image");

const newCardForm = document.querySelector("#new-card-form");
const profileForm = document.querySelector("#edit-profile-form");

const avatarForm = document.querySelector("#avatar-form");

const avatarFormValidator = new FormValidator(settings, avatarForm);
const newCardFormValidator = new FormValidator(settings, newCardForm);
const profileFormValidator = new FormValidator(settings, profileForm);

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  jobSelector: ".profile__description",
});

const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

const confirmationPopup = new PopupWithConfirmation("#confirmation-popup");
confirmationPopup.setEventListeners();

function handleLikeCard(card) {
  const isLiked = !card._isLiked;

  api
    .changeLikeCard(card._id, isLiked)
    .then((updatedCard) => {
      card.setLikeStatus(updatedCard.isLiked);
    })
    .catch((err) => {
      console.log(err);
    });
}

let currentUserId;

const cardsSection = new Section(
  {
    items: [],
    renderer: (item) => {
      const card = new Card(
        item,
        "#card-template",
        handleImageClick,
        handleLikeCard,
        handleDeleteCard,
        currentUserId,
      );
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

  return api
    .addCard(cardData)
    .then((cardData) => {
      const card = new Card(
        cardData,
        "#card-template",
        handleImageClick,
        handleLikeCard,
        handleDeleteCard,
        currentUserId,
      );

      cardsSection.addItem(card.getView());
      newCardPopup.close();
    })
    .catch((err) => {
      console.log(err);
    });
});

const editPopup = new PopupWithForm("#edit-popup", (inputValues) => {
  const userData = {
    name: inputValues.name,
    about: inputValues.description,
  };

  return api
    .setUserInfo(userData)
    .then((userData) => {
      userInfo.setUserInfo({
        name: userData.name,
        job: userData.about,
      });

      editPopup.close();
    })
    .catch((err) => {
      console.log(err);
    });
});

const avatarPopup = new PopupWithForm("#avatar-popup", (inputValues) => {
  return api
    .setUserAvatar(inputValues.avatar)
    .then((userData) => {
      profileImage.src = userData.avatar;
      avatarPopup.close();
    })
    .catch((err) => {
      console.log(err);
    });
});

newCardFormValidator.setEventListeners();
profileFormValidator.setEventListeners();

newCardPopup.setEventListeners();
editPopup.setEventListeners();

avatarFormValidator.setEventListeners();
avatarPopup.setEventListeners();

api
  .getAppInfo()
  .then(([userData, cardsData]) => {
    currentUserId = userData._id;
    profileImage.src = userData.avatar;

    userInfo.setUserInfo({
      name: userData.name,
      job: userData.about,
    });

    cardsSection._items = cardsData;

    cardsSection.renderItems();
  })
  .catch((err) => {
    console.log(err);
  });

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

profileImage.addEventListener("click", () => {
  avatarFormValidator.resetValidation();
  avatarPopup.open();
});

function handleImageClick(name, link) {
  imagePopup.open(name, link);
}

function handleDeleteCard(card) {
  confirmationPopup.setSubmitAction(() => {
    api
      .deleteCard(card._id)
      .then(() => {
        card._element.remove();
        confirmationPopup.close();
      })
      .catch((err) => {
        console.log(err);
      });
  });

  confirmationPopup.open();
}
