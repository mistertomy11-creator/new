export const validationConfig = {
  formSelector: ".modal__form",
  inputSelector: ".modal__input",
  submitButtonSelector: ".modal__submit-button",
  inactiveButtonClass: "modal__button_inactive",
  inputErrorClass: "modal__input_type_error",
  errorClass: "modal__error_visible",
};

const showNameError = (formEl, nameEl, errorSignal, config) => {
  const errorSignalEl = formEl.querySelector(`#${nameEl.id}-errorSignal`);
  errorSignalEl.textContent = errorSignal;
  nameEl.classList.add(config.inputErrorClass);
};

const hideNameError = (formEl, nameEl, config) => {
  const errorSignalEl = formEl.querySelector(`#${nameEl.id}-errorSignal`);
  errorSignalEl.textContent = "";
  nameEl.classList.remove(config.inputErrorClass);
};

const checkNameValidity = (formEl, NameEl, config) => {
  if (!NameEl.validity.valid) {
    showNameError(formEl, NameEl, NameEl.validationMessage, config);
  } else {
    hideNameError(formEl, NameEl, config);
  }
};

const showDescriptionError = (formEl, describeEl, errorNotice, config) => {
  const errorNoticeEl = formEl.querySelector(`#${describeEl.id}-errorNotice`);
  errorNoticeEl.textContent = errorNotice;
  describeEl.classList.add(config.inputErrorClass);
};

const hideDescribeError = (formEl, describeEl, config) => {
  const errorNoticeEl = formEl.querySelector(`#${describeEl.id}-error`);
  errorNoticeEl.textContent = "";
  describeEl.classList.remove(config.inputErrorClass);
};

const checkDescriptionValidity = (formEl, describeEl, config) => {
  if (!describeEl.validity.valid) {
    showDescriptionError(
      formEl,
      describeEl,
      describeEl.validationMessage,
      config
    );
  } else {
    hideDescribeError(formEl, describeEl, config);
  }
};

const showCaptionError = (formEl, captionEl, error, config) => {
  const errorEl = formEl.querySelector(`#${captionEl.id}-error`);
  errorEl.textContent = error;
  captionEl.classList.add(config.inputErrorClass);
};

const hideCaptionError = (formEl, captionEl, config) => {
  const errorEl = formEl.querySelector(`#${captionEl.id}-error`);
  errorEl.textContent = "";
  captionEl.classList.remove(config.inputErrorClass);
};

const checkCaptionValidity = (formEl, captionEl, config) => {
  if (!captionEl.validity.valid) {
    showCaptionError(formEl, captionEl, captionEl.validationMessage, config);
  } else {
    hideCaptionError(formEl, captionEl, config);
  }
};

const showInputError = (formEl, inputEl, errorMsg, config) => {
  const errorMsgEl = formEl.querySelector(`#${inputEl.id}-error`);
  errorMsgEl.textContent = errorMsg;
  inputEl.classList.add(config.inputErrorClass);
};

const hideInputError = (formEl, inputEl, config) => {
  const errorMsgEl = formEl.querySelector(`#${inputEl.id}-error`);
  errorMsgEl.textContent = "";
  inputEl.classList.remove(config.inputErrorClass);
};

const checkInputValidity = (formEl, inputEl, config) => {
  if (!inputEl.validity.valid) {
    showInputError(formEl, inputEl, inputEl.validationMessage, config);
  } else {
    hideInputError(formEl, inputEl, config);
  }
};

const hasInvalidInput = (inputList) => {
  return inputList.some((input) => {
    return !input.validity.valid;
  });
};

const toggleButtonState = (inputList, buttonEl, config) => {
  if (!buttonEl) return;

  if (hasInvalidInput(inputList)) {
    inactiveButton(buttonEl, config);
  } else {
    buttonEl.disabled = false;

    buttonEl.classList.remove(config.inactiveButtonClass);
  }
};

const inactiveButton = (buttonEl, config) => {
  if (!buttonEl) return;
  buttonEl.disabled = true;
  buttonEl.classList.add(config.inactiveButtonClass);
};

export const resetValidation = (formEl, inputList, config) => {
  inputList.forEach((input) => {
    hideInputError(formEl, input, config);
  });
};

const setEventListeners = (formEl, config) => {
  const inputList = Array.from(formEl.querySelectorAll(config.inputSelector));
  const buttonEl = formEl.querySelector(config.submitButtonSelector);

  toggleButtonState(inputList, buttonEl, config);

  inputList.forEach((inputEl) => {
    inputEl.addEventListener("input", function () {
      checkInputValidity(formEl, inputEl, config);
      toggleButtonState(inputList, buttonEl, config);
    });
  });
};

export const enableValidation = (config) => {
  const formList = document.querySelectorAll(config.formSelector);
  formList.forEach((formEl) => {
    setEventListeners(formEl, config);
  });
};
