# Адвокатське бюро Олександра Кравця

Сучасний лендинг для адвокатського бюро, створений на чистому HTML, CSS та JavaScript.

## 🚀 Особливості

- ✨ Сучасний дизайн з анімаціями
- 📱 Повністю адаптивний (мобільні, планшети, десктоп)
- 🎨 Чистий код без фреймворків
- ⚡ Швидка завантаження
- 🎯 SEO-оптимізований
- ♿ Доступний (accessibility)

## 📁 Структура проекту

```
law-office-website/
├── index.html              # Головна сторінка
├── css/
│   ├── reset.css          # CSS Reset
│   ├── variables.css      # Змінні (кольори, шрифти, відступи)
│   ├── global.css         # Глобальні стилі
│   ├── components.css     # Стилі компонентів
│   ├── sections.css       # Стилі секцій
│   ├── animations.css     # Анімації
│   └── responsive.css     # Адаптивні стилі
├── js/
│   ├── data.js           # Дані сайту
│   ├── animations.js     # Контролер анімацій
│   ├── render.js         # Рендеринг контенту
│   └── main.js           # Основна логіка
├── img/                  # Зображення (додайте свої)
├── fonts/                # Шрифти (якщо потрібні)
└── README.md            # Документація
```

## 🛠️ Технології

- **HTML5** - семантична розмітка
- **CSS3** - сучасні стилі, Flexbox, Grid, CSS Variables
- **JavaScript (ES6+)** - модульна архітектура, класи
- **Intersection Observer API** - для анімацій при скролі

## 📦 Встановлення

1. **Клонуйте або завантажте проект:**
   ```bash
   git clone <repository-url>
   cd law-office-website
   ```

2. **Відкрийте в VS Code:**
   ```bash
   code .
   ```

3. **Запустіть проект:**
   - Використайте розширення **Live Server** в VS Code
   - Або просто відкрийте `index.html` у браузері

## 🎨 Налаштування

### Зміна кольорів

Відредагуйте файл `css/variables.css`:

```css
:root {
    --color-primary: #1E1548;      /* Основний колір */
    --color-accent: #D4A373;       /* Акцентний колір */
    --color-text-dark: #1E1548;    /* Темний текст */
    --color-text-light: #717182;   /* Світлий текст */
}
```

### Зміна контенту

Відредагуйте файл `js/data.js`:

```javascript
const data = {
    services: [...],      // Послуги
    cases: [...],         // Кейси
    processSteps: [...],  // Етапи роботи
    contactInfo: [...]    // Контактна інформація
};
```

### Додавання зображень

1. Помістіть зображення в папку `img/`
2. Оновіть посилання в `index.html`:

```html
<img src="img/your-image.jpg" alt="Description">
```

## 🔧 Розробка

### Додавання нової секції

1. Додайте HTML в `index.html`
2. Додайте стилі в `css/sections.css`
3. За потреби додайте дані в `js/data.js`
4. Додайте логіку рендерингу в `js/render.js`

### Додавання нової анімації

В файлі `css/animations.css`:

```css
@keyframes yourAnimation {
    from { /* початковий стан */ }
    to { /* кінцевий стан */ }
}

.your-animation {
    animation-name: yourAnimation;
}
```

## 📱 Брейкпоінти

```css
/* Планшети */
@media (max-width: 1024px) { }

/* Мобільні */
@media (max-width: 768px) { }

/* Малі мобільні */
@media (max-width: 480px) { }
```

## 🌐 Deployment

### GitHub Pages

1. Завантажте проект на GitHub
2. Перейдіть в Settings → Pages
3. Виберіть branch: main
4. Сайт буде доступний за адресою: `https://yourusername.github.io/repository-name`

### Netlify

1. Перетягніть папку проекту на [netlify.com](https://www.netlify.com)
2. Або підключіть GitHub репозиторій

### Звичайний хостинг

1. Завантажте всі файли на хостинг через FTP
2. Переконайтеся, що `index.html` знаходиться в кореневій папці

## 📝 TODO

- [ ] Додати форму відправки на email
- [ ] Інтегрувати Google Analytics
- [ ] Додати мультимовність (UA/EN)
- [ ] Додати темну тему
- [ ] Оптимізувати зображення

## 🤝 Внесок

1. Fork проекту
2. Створіть feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit змін (`git commit -m 'Add some AmazingFeature'`)
4. Push в branch (`git push origin feature/AmazingFeature`)
5. Відкрийте Pull Request

## 📄 Ліцензія

MIT License - використовуйте вільно для своїх проектів

## 📧 Контакти

Олександр Кравець - info@kravets-law.ua

Website: [https://kravets-law.ua](https://kravets-law.ua)

---

**Зроблено з ❤️ в Україні**
