# 🍽️ Meals Explorer

A modern React application that fetches meal data from a public API and displays it in beautiful, responsive meal cards. Users can browse recipes, explore cuisines from around the world, watch cooking videos, and access recipe sources.

## ✨ Features

- 🍜 Browse meals from a public API
- 🌎 View cuisine origin and meal categories
- 🖼️ High-quality meal images
- 🏷️ Display meal tags
- 📖 Access original recipe sources
- 📺 Watch cooking tutorials on YouTube
- 📱 Fully responsive design
- ⚡ Loading and error handling
- 🎨 Modern UI built with Tailwind CSS

---

## 🚀 Tech Stack

- React
- JavaScript
- Tailwind CSS
- Fetch API

---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/JagdeepChoudhary/meals-explorer.git
```

Navigate to the project:

```bash
cd meals-explorer
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

## 🌐 API

This project uses the FreeAPI meals endpoint:

```txt
https://api.freeapi.app/api/v1/public/meals
```

---

## 📂 Project Structure

```txt
src/
├── App.jsx
├── main.jsx
├── index.css
└── assets/
```

---

## 🎯 Functionality

### Data Fetching

The application fetches meals using the Fetch API when the component mounts.

### Loading State

A loading indicator is displayed while data is being fetched.

### Error Handling

User-friendly error messages are shown when the API request fails.

### Meal Cards

Each card displays:

- Meal Image
- Meal Name
- Category
- Cuisine Area
- Description Preview
- Tags
- Recipe Source Link
- YouTube Tutorial Link

---

<!-- ## 📸 Screenshots

Add screenshots of your application here.

```txt
screenshots/
├── home-page.png
├── meal-card.png
```

--- -->

## 🔮 Future Improvements

- Search meals by name
- Filter by category
- Filter by cuisine
- Pagination
- Dark mode
- Favorites system
- Recipe details modal
- Skeleton loaders

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

## 👨‍💻 Author

Built with React and Tailwind CSS as a frontend practice project focused on API integration, state management, and responsive UI development.
