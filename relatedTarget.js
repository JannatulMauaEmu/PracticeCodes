list.addEventListener('dragleave', (event) => {
  if (
    event.relatedTarget &&
    event.relatedTarget.closest &&
    event.relatedTarget.closest(`#${this.type}-projects ul`) !== list
  ) {
    list.parentElement.classList.remove('droppable');
  }
});