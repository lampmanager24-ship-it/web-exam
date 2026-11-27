const coursesList = document.getElementById('courses');
const statusEl = document.getElementById('status');

function updateStatus() {
  const count = coursesList.querySelectorAll('li').length;
  statusEl.textContent = `Кількість курсів: ${count}`;
}

const li = document.createElement('li');
li.dataset.id = '3';
li.append('JavaScript ');

const button = document.createElement('button');
button.type = 'button';
button.dataset.action = 'remove';

const span = document.createElement('span');
span.textContent = 'Видалити';

button.append(span);
li.append(button);
coursesList.append(li);

updateStatus();

coursesList.addEventListener('click', (event) => {
  const removeBtn = event.target.closest('button[data-action="remove"]');
  if (!removeBtn || !coursesList.contains(removeBtn)) {
    return;
  }

  const item = removeBtn.closest('li');
  if (item) {
    item.remove();
    updateStatus();
  }
});