const form = document.getElementById('searchForm');
  const searchInput = document.getElementById('teaSearch');
  const cards = document.querySelectorAll('.card');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const query = searchInput.value.toLowerCase().trim();
    let found = false;
    let foundElement = null;

    if (query === '') {
      cards.forEach(card => {
        card.parentElement.style.display = 'block';
      });
      return;
    }

    cards.forEach(card => {
      const title = card.querySelector('.card-title').textContent.toLowerCase();
      const col = card.parentElement;

      if (title.includes(query) && !found) {
        found = true;
        foundElement = col;
        col.style.display = 'block';
      } else {
        col.style.display = 'none';
      }
    });

    if (found) {
      foundElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    } else {
      alert('Нет такого чая');
      // вернуть всё обратно
      cards.forEach(card => {
        card.parentElement.style.display = 'block';
      });
    }
  });


  
  (() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()