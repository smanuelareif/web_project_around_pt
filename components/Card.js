export default class Card {
  constructor(
    data,
    templateSelector,
    handleImageClick,
    handleLikeCard,
    handleDeleteCard,
    currentUserId,
  ) {
    this._link = data.link;
    this._name = data.name;
    this._isLiked = data.isLiked;
    this._id = data._id;
    this._owner = data.owner;
    this._currentUserId = currentUserId;
    this._handleLikeCard = handleLikeCard;
    this._templateSelector = templateSelector;
    this._handleImageClick = handleImageClick;
    this._handleDeleteCard = handleDeleteCard;
  }

  _getTemplate() {
    const cardElement = document
      .querySelector(this._templateSelector)
      .content.querySelector(".card")
      .cloneNode(true);

    return cardElement;
  }

  _getCardElement() {
    this._element = this._getTemplate();

    this._element.querySelector(".card__title").textContent = this._name;

    const cardImage = this._element.querySelector(".card__image");
    cardImage.src = this._link;
    cardImage.alt = this._name;

    if (this._isLiked) {
      this._element
        .querySelector(".card__like-button")
        .classList.add("card__like-button_is-active");
    }

    if (this._owner !== this._currentUserId) {
      this._element.querySelector(".card__delete-button").remove();
    }

    return this._element;
  }

  _handleLikeClick() {
    this._handleLikeCard(this);
  }

  setLikeStatus(isLiked) {
    this._isLiked = isLiked;

    const likeButton = this._element.querySelector(".card__like-button");

    likeButton.classList.toggle("card__like-button_is-active", this._isLiked);
  }

  _handleDeleteClick() {
    this._handleDeleteCard(this);
  }

  _setEventListeners() {
    const likeButton = this._element.querySelector(".card__like-button");
    likeButton.addEventListener("click", () => {
      this._handleLikeClick();
    });

    const deleteButton = this._element.querySelector(".card__delete-button");

    if (deleteButton) {
      deleteButton.addEventListener("click", () => {
        this._handleDeleteClick();
      });
    }

    const cardImage = this._element.querySelector(".card__image");
    cardImage.addEventListener("click", () => {
      this._handleImageClick(this._name, this._link);
    });
  }

  getView() {
    this._getCardElement();
    this._setEventListeners();

    return this._element;
  }
}
