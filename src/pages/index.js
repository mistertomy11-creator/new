import "../pages/index.css";
import {
  enableValidation,
  resetValidation,
  validationConfig,
} from "../scripts/validation.js";
import Api from "../utils/Api.js";
import { setButtonText } from "../utils/helpers.js";

const api = new Api({
  baseUrl: "https://around-api.en.tripleten-services.com/v1",
  headers: {
    authorization: "6bc1b03c-111d-44da-8762-fde18a90f013",
    "Content-Type": "application/json",
  },
});

api
  .getAppInfo()
  .then(([cards, users]) => {
    cards.forEach((item) => {
      const cardEl = getCardElement(item);
      cardsList.append(cardEl);
    });
    profileNameEl.textContent = users.name;
    profileDescriptionEl.textContent = users.about;
    avatarModalButton.src = users.avatar;
    console.log(users.name);
    // (DONE)
    //Handle the user's information
    // set the src of the avatar image
    // set the textContent of both the text elements
  })

  .catch(console.error);

//Profile elements
const editProfileButton = document.querySelector(".profile__edit-button");
const avatarModalButton = document.querySelector(".profile__avatar-btn");
const profileNameEl = document.querySelector(".profile__name");
const profileDescriptionEl = document.querySelector(".profile__description");

// Edit form elements
const editProfileModal = document.querySelector("#edit-profile-modal");
const editProfileCloseButton = editProfileModal.querySelector(
  ".modal__close-button"
);
const editProfileFormEl = editProfileModal.querySelector(".modal__form");
const editProfileNameInput = editProfileModal.querySelector(
  "#profile-name-input"
);
const editProfileDescriptionInput = editProfileModal.querySelector(
  "#profile-description-input"
);

//List of modals, for setting overlay click listeners.
//const modals = document.querySelectorAll(".modal");//

// Card form elements
const newPostButton = document.querySelector(".profile__new-post-button");
const newPostModal = document.querySelector("#new-post-modal");
const newPostCloseButton = newPostModal.querySelector(".modal__close-button");
const addCardFormEl = newPostModal.querySelector(".modal__form");
const addSubmitBtn = newPostModal.querySelector(".modal__submit-button");
const captionInputEl = newPostModal.querySelector("#modal-caption-input");
const linkInputEl = newPostModal.querySelector("#card-image-input");

// Avatar form elements
const avatarModal = document.querySelector("#avatar-modal");
const avatarForm = avatarModal.querySelector(".modal__form");
const avatarSubmitBtn = avatarModal.querySelector(".modal__submit-button");
const avatarModalCloseButton = avatarModal.querySelector(
  ".modal__close-button"
);
const avatarInput = avatarModal.querySelector("#profile-avatar-input");

// Add form elements
const addModal = document.querySelector("#delete-modal");
const addform = addModal.querySelector(".modal__form");

// Delete form elements
const deleteModal = document.querySelector("#delete-modal");
const deleteform = deleteModal.querySelector(".modal__form");
const deleteModalCloseButton = newPostModal.querySelector(".modal__close-btn");

//Preview image popup elements
const previewModal = document.querySelector("#preview-modal");
const previewModalCloseButton = previewModal.querySelector(
  ".modal__close-button"
);
const previewImageElement = previewModal.querySelector(".modal__image");
previewModalCloseButton.addEventListener("click", () => {
  previewModal.classList.remove("modal_is-opened");
});

//Card related elements
const cardTemplate = document
  .querySelector("#card-template")
  .content.querySelector(".card");
const cardsList = document.querySelector(".cards__list");

let selectedCard, selectedCardId;

function getCardElement(data) {
  const cardElement = cardTemplate.cloneNode(true);
  const cardTitleEl = cardElement.querySelector(".card__title");
  const cardImageEl = cardElement.querySelector(".card__image");
  const cardLikeButtonEl = cardElement.querySelector(".card__like-button");
  const cardDeleteButtonEl = cardElement.querySelector(".card__delete-button");

  // TODO - if the card is liked, set the active class on the card (video 8) (done?)

  cardTitleEl.textContent = data.name;
  cardImageEl.src = data.link;
  cardImageEl.alt = data.name;

  cardLikeButtonEl.addEventListener("click", (evt) =>
    handleLike(evt, data._id)
  );

  cardDeleteButtonEl.addEventListener("click", () => {
    const deleteModalObj = document.getElementById("delete-modal");
    deleteModalObj.classList.add("modal_is-opened");
    handleDeleteCard(cardElement, data._id);
  });

  cardImageEl.addEventListener("click", () => {
    previewImageElement.src = data.link;
    previewImageElement.alt = data.name;

    const previewCaptionEl = previewModal.querySelector(".modal__caption");
    previewCaptionEl.textContent = data.name;
    previewImageElement.textContent = data.name;
    openModal(previewModal);
  });

  return cardElement;
}

// modal__close-btn fonction
document.addEventListener("DOMContentLoaded", function () {
  const closeBtn = document.querySelector(".modal__close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      closeModal(deleteModal);
    });
  } else {
    console.warn("Close button not found in DOM");
  }
});

// modal__submit-Cancel button fonction
//document.addEventListener("DOMContentLoaded", function () {
//const cancelButton = document.querySelector(".modal__submit-cancel");
//const deleteButton = document.querySelector(".modal__submit-delete");
//const modalContainer = document.querySelector(".modal__container-delete");

//if (cancelButton && deleteButton && modalContainer) {
//cancelButton.addEventListener("click", function (event) {
//event.preventDefault();
//modalContainer.classList.add("hidden");
//});

//deleteButton.addEventListener("click", function (event) {
//event.preventDefault();
//modalContainer.classList.remove("hidden");
//});
//} else {
//console.warn("One or more modal elements not found");
//}
//});

function openModal(modal) {
  modal.classList.add("modal_is-opened");
  modal.addEventListener("click", handleOverlayClick);
  document.addEventListener("keydown", handleEscapeKey);
}

function closeModal(modal) {
  modal.classList.remove("modal_is-opened");
  modal.removeEventListener("click", handleOverlayClick);
  document.removeEventListener("keydown", handleEscapeKey);
}

function handleOverlayClick(evt) {
  if (evt.target.classList.contains("modal")) {
    closeModal(evt.target);
  }
}

function handleEscapeKey(evt) {
  if (evt.key === "Escape") {
    const openModal = document.querySelector(".modal_is-opened");
    if (openModal) {
      closeModal(openModal);
    }
  }
}

editProfileButton.addEventListener("click", function (config) {
  editProfileNameInput.value = profileNameEl.textContent;
  editProfileDescriptionInput.value = profileDescriptionEl.textContent;
  resetValidation(
    editProfileFormEl,
    [(editProfileNameInput, editProfileDescriptionInput)],
    config
  );

  openModal(editProfileModal);
});

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  // change the text content to "Saving..." (video 9)
  const submitBtn = evt.submitter;
  // submitBtn.textContext = "Saving...";
  setButtonText(submitBtn, true);

  api
    .editUserInfo({
      name: editProfileNameInput.value,
      about: editProfileDescriptionInput.value,
    })
    .then((data) => {
      /*TODO- use data argument instead of the input values*/
      profileNameEl.textContent = editProfileNameInput.value;
      profileDescriptionEl.textContent = editProfileDescriptionInput.value;
      editProfileModal.classList.remove("modal_is-opened");
    })
    .catch(console.error)
    .finally(() => {
      // TODO - call setButtonText instead
      // change text content back to "Save" (video 9)(done)
      submitBtn.textContent = "Save";
    });
}

// TODO - implement loading text for all other form submissions (vidoe 9)

// remove - evt.target.classList.toggle("card__like-button_active");
// 1. check whether card is currently liked or not (video 8)
// const isLiked = ???;
// 2. call the changeLikeStatus method, passing it the appropriate arguments
// 3. handle the response (.then and catch)
// 4. in the .then, toggle active class (done)
function handleLike(evt, id) {
  const likeButton = evt.target;
  const isliked = likeButton.classList.contains("card__like-buton_active");
  api
    .changeLikeStatus(id, !isliked)
    .then(() => {
      likeButton.classList.add("card__like-button_active");
    })
    .catch(console.error);
}

// TODO - Finish avatar submission handler
function handleAvatarSubmit(evt) {
  // TODO - Prevent behavior(done)
  evt.preventDefault();
  console.log(avatarInput.value);
  api
    .editAvatarInfo(avatarInput.value)
    .then((data) => {
      console.log(data.avatar);
      //TODO - Set the avatar src(done)
      const profileAvatar = document.querySelector(".profile__avatar");
      profileAvatar.src = data.avatar;
      closeModal(avatarModal);
    })
    .catch(console.error);
}

avatarModalButton.addEventListener("click", function () {
  avatarForm.reset();
  resetValidation(avatarForm, [avatarInput], validationConfig);
  openModal(avatarModal);
});

// TODO video 7
// remove the card from the DOM
// close the modal (done)
function handleDeleteSubmit(evt) {
  evt.preventDefault();
  api
    .deleteCard(selectedCardId)
    .then(() => {
      selectedCard.remove();
      closeModal(deleteModal);
    })
    .catch(console.error);
}

function handleDeleteCard(cardElement, cardId) {
  selectedCard = cardElement;
  selectedCardId = cardId;
  openModal(deleteModal);
}

avatarModalButton.addEventListener("click", function () {
  openModal(avatarModal);
});

avatarModalCloseButton.addEventListener("click", function () {
  closeModal(avatarModal);
});

avatarForm.addEventListener("submit", handleAvatarSubmit);

deleteform.addEventListener("submit", handleDeleteSubmit);

editProfileFormEl.addEventListener("submit", handleProfileFormSubmit);

editProfileCloseButton.addEventListener("click", function () {
  closeModal(editProfileModal);
});

newPostButton.addEventListener("click", function () {
  addCardFormEl.reset();
  resetValidation(
    addCardFormEl,
    [linkInputEl, captionInputEl],
    validationConfig
  );
  openModal(newPostModal);
});

newPostCloseButton.addEventListener("click", function () {
  closeModal(newPostModal);
});

addCardFormEl.addEventListener("submit", function handleNewCardSubmit(evt) {
  evt.preventDefault();

  const inputValues = {
    name: captionInputEl.value.trim(),
    link: linkInputEl.value.trim(),
  };

  addSubmitBtn.textContent = "Saving...";

  api
    .addCard(inputValues)
    .then((data) => {
      const cardElement = getCardElement(data);
      cardsList.prepend(cardElement);
      closeModal(newPostModal);
      evt.target.reset();
    })
    .catch((err) => {
      console.error("Failed to add card:", err);
    })
    .finally(() => {
      addSubmitBtn.textContent = "Save";
    });
});

enableValidation(validationConfig);
