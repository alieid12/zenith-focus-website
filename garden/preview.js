(() => {
  const demo = document.querySelector('.demo');
  const reset = demo.querySelector('.reset');
  const add = demo.querySelector('.add');
  const counter = demo.querySelector('.minutes');
  const status = demo.querySelector('.status');
  const steps = [...demo.querySelectorAll('template')];

  function show(index) {
    const step = steps[index];
    demo.dataset.stage = index;
    counter.textContent = step.dataset.minutes;
    status.textContent = step.content.textContent.trim();
    add.querySelector('.label').textContent = step.dataset.label;
    reset.disabled = index === 0;
  }

  show(0);
  demo.querySelector('.controls').hidden = reset.hidden = false;
  reset.addEventListener('click', () => {
    show(0);
    add.focus({ preventScroll: true });
  });
  add.addEventListener('click', () => show((Number(demo.dataset.stage) + 1) % steps.length));
})();
