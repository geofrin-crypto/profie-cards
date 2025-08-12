// cardModule.js

export class ProfileCard {
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }

  createCardElement() {
    const card = document.createElement('div');
    card.className = 'card';

    const nameEl = document.createElement('h3');
    nameEl.textContent = this.name;

    const roleEl = document.createElement('p');
    roleEl.textContent = this.role;

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.innerHTML = '&times;';
    removeBtn.setAttribute('aria-label', 'Remove Profile');
    removeBtn.addEventListener('click', () => {
      card.remove();
    });

    card.appendChild(nameEl);
    card.appendChild(roleEl);
    card.appendChild(removeBtn);

    return card;
  }
}
