showMoreInfoHandler() 
{
  if (this.hasActiveTooltip) {
    return;
  }
  const projectElement = document.getElementById(this.id);
  const tooltipText = projectElement.dataset.extraInfo;

  import('./Tooltip.js').then(module => {
    const tooltip = new module.Tooltip(
      () => {
        this.hasActiveTooltip = false;
      },
      tooltipText,
      this.id
    );
    tooltip.attach();
    this.hasActiveTooltip = true;
  });
}