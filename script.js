// JS để mở/đóng các section
document.querySelectorAll('.section-header').forEach(header => {
  header.addEventListener('click', () => {
    const content = header.nextElementSibling;
    const arrow = header.querySelector('.arrow');

    if (content.style.display === 'block') {
      content.style.display = 'none';
      arrow.classList.remove('open');
    } else {
      content.style.display = 'block';
      arrow.classList.add('open');
    }
  });
});
// Cho phép đóng/mở Timeline giống Phase
document.querySelectorAll('.phase > strong').forEach(title => {
  title.addEventListener('click', () => {
    const content = title.nextElementSibling;
    content.style.display = content.style.display === 'none' ? 'block' : 'none';
  });
});
