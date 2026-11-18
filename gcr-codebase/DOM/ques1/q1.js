// DOM Element References
const productInput = document.getElementById('productInput');
const addProductBtn = document.getElementById('addProductBtn');
const productList = document.getElementById('productList');

function addProduct() {
  const productName = productInput.value.trim();
  if (!productName) return;

  const listItem = document.createElement('li');
  listItem.innerHTML = `
    <span class="product-text">${productName}</span>
    <div class="actions">
      <button class="edit-btn">Edit</button>
      <button class="delete-btn">Delete</button>
    </div>
  `;

  productList.appendChild(listItem);
  productInput.value = '';
  productInput.focus();
}

function saveEdit(listItem) {
  const editInput = listItem.querySelector('.edit-input');
  if (!editInput) return;

  const updatedText = editInput.value.trim() || editInput.dataset.originalValue;
  const textSpan = document.createElement('span');
  textSpan.className = 'product-text';
  textSpan.textContent = updatedText;

  listItem.replaceChild(textSpan, editInput);
  listItem.querySelector('.edit-btn').textContent = 'Edit';
}

addProductBtn.addEventListener('click', addProduct);
productInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') addProduct();
});

productList.addEventListener('click', (event) => {
  const target = event.target;
  const listItem = target.closest('li');
  if (!listItem) return;

  if (target.classList.contains('delete-btn')) {
    listItem.remove();
  }

  if (target.classList.contains('edit-btn')) {
    const textSpan = listItem.querySelector('.product-text');

    if (textSpan) {
  
      const currentText = textSpan.textContent;
      const editInput = document.createElement('input');
      editInput.type = 'text';
      editInput.className = 'edit-input';
      editInput.value = currentText;
      editInput.dataset.originalValue = currentText;

      listItem.replaceChild(editInput, textSpan);
      editInput.focus();
      target.textContent = 'Save';
    } else {
      saveEdit(listItem);
    }
  }
});

document.addEventListener('click', (event) => {
  const activeEditInput = document.querySelector('.edit-input');
  if (!activeEditInput) return;

  const activeListItem = activeEditInput.closest('li');
  if (!activeListItem.contains(event.target)) {
    saveEdit(activeListItem);
  }
});