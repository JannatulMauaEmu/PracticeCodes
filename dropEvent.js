list.addEventListener('drop', (event) => {
  event.preventDefault();
  const prjId = event.dataTransfer.getData('text/plain');

  if (this.projects.find((p) => p.id === prjId)) {
    return;
  }

  document
    .getElementById(prjId)
    .querySelector('button:last-of-type')
    .click();

  list.parentElement.classList.remove('droppable');
});