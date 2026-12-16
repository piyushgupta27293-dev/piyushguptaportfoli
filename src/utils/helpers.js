export function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
