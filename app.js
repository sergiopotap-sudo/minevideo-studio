// MineVideo Studio — iPhone build

(function () {

  const fileInput = document.getElementById('file');
  const upload = document.getElementById('upload');

  if (fileInput && upload) {

    fileInput.addEventListener('change', function (event) {

      const selectedFile =
        event.target.files &&
        event.target.files[0];

      if (!selectedFile) {
        return;
      }

      if (!selectedFile.type.startsWith('image/')) {
        upload.innerHTML =
          '⚠️<br>Выберите изображение';
        return;
      }

      upload.innerHTML =
        '⏳<br>Загрузка изображения…';

      const reader = new FileReader();

      reader.onload = function (event) {

        upload.innerHTML = '';

        const img = document.createElement('img');

        img.src = event.target.result;
        img.alt = 'Выбранное изображение';

        img.style.width = '100%';
        img.style.height = 'auto';
        img.style.maxHeight = '420px';
        img.style.objectFit = 'contain';
        img.style.borderRadius = '16px';
        img.style.display = 'block';

        upload.appendChild(img);
      };

      reader.onerror = function () {
        upload.innerHTML =
          '❌<br>Ошибка загрузки изображения';
      };

      reader.readAsDataURL(selectedFile);

    });

  }

  function route() {

    const hash =
      location.hash
        .replace('#', '')
        .split('?')[0] || 'home';

    document
      .querySelectorAll('.page')
      .forEach(function (page) {

        page.classList.toggle(
          'active',
          page.id === hash
        );

      });

    window.scrollTo(0, 0);
  }

  window.addEventListener(
    'hashchange',
    route
  );

  route();

})();
