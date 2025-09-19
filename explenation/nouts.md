
щоб в закладці був опис сторінки

Підключена можливість донатів з допомогою системи електронних платежів страйп


D:\it_hub\IT_HUB\Node-js\FINAL PROJECT\final_project_version_1\lesson-35-google-auth\animal-eshop-admin\src\shared\components\PageLayout\PageLayout.jsx:5

передаєм через пропс розміри картинки.
D:\it_hub\IT_HUB\Node-js\FINAL PROJECT\final_project_version_1\lesson-35-google-auth\animal-eshop-admin\src\shared\components\ichgram\ichgram.jsx

D:\it_hub\IT_HUB\Node-js\FINAL PROJECT\final_project_version_1\lesson-35-google-auth\animal-eshop-admin\src\modules\Signin\Signin.jsx:71


Як робити картинки на дві клітинки.
D:\it_hub\IT_HUB\Node-js\FINAL PROJECT\final_project_version_1\lesson-35-google-auth\animal-eshop-admin\src\shared\components\InterestsGalery\InterestsGalery.module.css:10

приміняємо дівідер щоб створити лінії
D:\it_hub\IT_HUB\Node-js\FINAL PROJECT\final_project_version_1\lesson-35-google-auth\animal-eshop-admin\src\modules\Login\LoginForm\LoginForm.module.css:17

верстка цікавий момент з центруванням картинки
D:\it_hub\IT_HUB\Node-js\FINAL PROJECT\final_project_version_1\lesson-35-google-auth\animal-eshop-admin\src\modules\Login\Login.jsx:103

щоб лінки були жинні активної сторінки. 
 1. Додав CSS стилі для активного стану:
    - .link.active - жирніший текст (font-weight: 600)
    - .link.active svg - товщі іконки (stroke-width: 2.5)
  2. Оновив Sidebar.jsx:
    - Імпортував useLocation з React Router
    - Додав location для отримання поточного шляху
    - Оновив всі лінки з умовним додаванням класу active
    - Для кнопок Search та Notifications використовую їхні стани isSearchOpen та isNotificationsOpen

  Тепер коли користувач переходить на сторінку або відкриває Search/Notifications панелі, відповідний пункт меню
  стає жирнішим (і текст, і іконка).

  D:\it_hub\IT_HUB\Node-js\FINAL PROJECT\final_project_version_1\lesson-35-google-auth\animal-eshop-admin\src\shared\components\Sidebar\Sidebar.jsx:87