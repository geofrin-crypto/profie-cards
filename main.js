// main.js
import { ProfileCard } from './cardModule.js';

const addProfileBtn = document.getElementById('addProfileBtn');
const cardContainer = document.getElementById('cardContainer');

addProfileBtn.addEventListener('click', () => {
  const name = prompt("Enter the person's name:")?.trim();
  if (!name) {
    alert('Name is required.');
    return;
  }

  const role = prompt(`Enter ${name}'s role:`)?.trim();
  if (!role) {
    alert('Role is required.');
    return;
  }

  const newCard = new ProfileCard(name, role);
  const cardElement = newCard.createCardElement();
  cardContainer.appendChild(cardElement);
});
