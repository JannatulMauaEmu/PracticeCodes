connectDrag()
 {
  const item = document.getElementById(this.id);
  item.addEventListener('dragstart', (event) => {
    event.dataTransfer.setData('text/plain', this.id);
    event.dataTransfer.effectAllowed = 'move';
  });

  item.addEventListener('dragend', (event) => {
    console.log(event);
  });
}