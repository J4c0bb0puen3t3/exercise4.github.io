console.log("Magical Mexico Script Loaded ✅");

//  Datos iniciales 
const initialCards = [
  {
    name: "Playa Paraíso",
    image: "https://images.pexels.com/photos/32356082/pexels-photo-32356082.jpeg"
  },
  {
    name: "Cañón del Sumidero",
    image: "https://images.pexels.com/photos/32762625/pexels-photo-32762625.jpeg"
  },
  {
    name: "Silla de Felipe II",
    image: "https://images.pexels.com/photos/32809805/pexels-photo-32809805.jpeg"
  }
];

// Selección de elementos
const placesGalleryList = document.querySelector(".places-gallery__list");
const modalEditProfile = document.querySelector("#modal-edit-profile");
const modalNewPlace = document.querySelector("#modal-new-place");
const modalImageView = document.querySelector("#modal-image-view");

const btnOpenEdit = document.querySelector(".traveler-profile__edit-btn");
const btnOpenNewPlace = document.querySelector(".traveler-profile__add-place-btn");
const btnsCloseModals = document.querySelectorAll(".modal__close, .modal__close-btn");

const travelerNameElement = document.querySelector(".traveler-profile__name");
const travelerBioElement = document.querySelector(".traveler-profile__bio");

const formEditProfile = document.querySelector("#form-edit-profile");
const formNewPlace = document.querySelector("#form-new-place");

const inputName = document.querySelector("#traveler-name");
const inputBio = document.querySelector("#traveler-bio");
const inputPlaceTitle = document.querySelector("#place-title");
const inputPlaceImage = document.querySelector("#place-image-url");

//  Funciones reutilizables 
const openModal = (modal) => modal.classList.add("modal_is-opened");
const closeModal = (modal) => modal.classList.remove("modal_is-opened");

// Cerrar modal con botones de cierre
btnsCloseModals.forEach((btn) => {
  btn.addEventListener("click", (evt) => {
    const modal = evt.target.closest(".modal");
    closeModal(modal);
  });
});

// Abrir modal de editar perfil
btnOpenEdit.addEventListener("click", () => {
  inputName.value = travelerNameElement.textContent;
  inputBio.value = travelerBioElement.textContent;
  openModal(modalEditProfile);
});

// Abrir modal para nuevo lugar
btnOpenNewPlace.addEventListener("click", () => {
  formNewPlace.reset();
  openModal(modalNewPlace);
});

//  Función para crear tarjetas 
const createCard = (card) => {
  const template = document.querySelector("#template-place-card").content.cloneNode(true);
  const cardElement = template.querySelector(".place-card");

  const img = cardElement.querySelector(".place-card__image");
  const title = cardElement.querySelector(".place-card__title");
  const deleteBtn = cardElement.querySelector(".place-card__delete-button");
  const likeBtn = cardElement.querySelector(".place-card__like-button");

  img.src = card.image;
  img.alt = card.name;
  title.textContent = card.name;

  // Evento eliminar
  deleteBtn.addEventListener("click", () => cardElement.remove());

  // Evento like
  likeBtn.addEventListener("click", () => likeBtn.classList.toggle("place-card__like-button_active"));

  // Evento para abrir imagen en modal
  img.addEventListener("click", () => {
    const modalImage = modalImageView.querySelector(".modal__image");
    const modalCaption = modalImageView.querySelector(".modal__caption");
    modalImage.src = card.image;
    modalImage.alt = card.name;
    modalCaption.textContent = card.name;
    openModal(modalImageView);
  });

  return cardElement;
};

// Render inicial de tarjetas
initialCards.forEach((card) => {
  placesGalleryList.appendChild(createCard(card));
});

// Validación dinámica
const validateForm = (form) => {
  const inputs = Array.from(form.querySelectorAll(".modal__input"));
  const submitBtn = form.querySelector(".modal__submit");

  const toggleButtonState = () => {
    submitBtn.disabled = inputs.some(input => !input.validity.valid);
  };

  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      const errorElement = form.querySelector(`#${input.id}-error`);
      if (!input.validity.valid) {
        errorElement.textContent = input.validationMessage;
        errorElement.classList.add("modal__error_visible");
      } else {
        errorElement.textContent = "";
        errorElement.classList.remove("modal__error_visible");
      }
      toggleButtonState();
    });
  });

  toggleButtonState();
};

[formEditProfile, formNewPlace].forEach(validateForm);

//  Guardar cambios del perfil 
formEditProfile.addEventListener("submit", (evt) => {
  evt.preventDefault();
  travelerNameElement.textContent = inputName.value;
  travelerBioElement.textContent = inputBio.value;
  closeModal(modalEditProfile);
});

//  Crear nueva tarjeta 
formNewPlace.addEventListener("submit", (evt) => {
  evt.preventDefault();
  const newCard = {
    name: inputPlaceTitle.value,
    image: inputPlaceImage.value
  };
  placesGalleryList.prepend(createCard(newCard));
  closeModal(modalNewPlace);
});
