# 🌿 Green Earth — Plant a Tree, Grow a Future

A responsive tree plantation web application that allows users to browse, filter, and add trees to a shopping cart, supporting a global reforestation campaign.

---

## 🔗 Live Demo

👉 [https://green-life-ah.netlify.app](https://green-life-ah.netlify.app)

---

## 📁 Repository

🐙 [https://github.com/habib-web-dev1/green-earth](https://github.com/habib-web-dev1/green-earth)

---

## 📸 Preview

![Green Earth Banner](./assets/hero-leaf1.png)

---

## ✨ Features

- **Dynamic Tree Listing** — Fetches trees from a live REST API and displays them as cards
- **Category Filter** — Browse trees by category with active state highlighting
- **Tree Details Modal** — Click any tree name to view full details in a modal popup
- **Shopping Cart** — Add trees to cart, track quantities, view item totals, and remove items
- **Loading Spinner** — Smooth loading state while fetching data from the API
- **Donation Form** — A "Plant a Tree Today" form with name, email, and tree quantity options
- **Impact Section** — Showcases campaign milestones (500K+ trees, 120K+ communities, 30+ countries)
- **Fully Responsive** — Optimized for mobile, tablet, and desktop screens

---

## 🛠️ Tech Stack

| Technology           | Purpose                                |
| -------------------- | -------------------------------------- |
| HTML5                | Page structure and semantics           |
| Tailwind CSS v4      | Utility-first styling                  |
| DaisyUI v5           | UI components (navbar, modal, spinner) |
| Vanilla JavaScript   | DOM manipulation & logic               |
| REST API             | Dynamic tree and category data         |
| Google Fonts (Inter) | Typography                             |

---

## 📂 Project Structure

```
assignment-06/
├── assets/
│   ├── about.png          # About section image
│   ├── hero-leaf1.png     # Hero background decoration (left)
│   └── hero-leaf2.png     # Hero background decoration (right)
├── index.html             # Main HTML file
├── style.css              # Custom styles (Tailwind + utility classes)
├── script.js              # All JavaScript logic
└── README.md              # Project documentation
```

---

## 🚀 Getting Started

No build tools or installation required. Just clone and open in a browser.

```bash
git clone https://github.com/habib-web-dev1/green-earth.git
cd green-earth
```

Then open `index.html` in any modern browser.

---

## 🌐 API Reference

Data is fetched from the [Programming Hero Open API](https://openapi.programming-hero.com):

| Endpoint                | Description               |
| ----------------------- | ------------------------- |
| `GET /api/categories`   | Fetch all tree categories |
| `GET /api/plants`       | Fetch all trees           |
| `GET /api/category/:id` | Fetch trees by category   |
| `GET /api/plant/:id`    | Fetch single tree details |

---

## 📋 How It Works

1. On page load, all categories and trees are fetched from the API
2. Users can filter trees by clicking a category from the sidebar
3. Clicking a tree name opens a modal with full details
4. The "Add to Cart" button adds the tree to the cart panel; duplicate items increase quantity
5. Cart items can be removed with the ✕ button; the total updates in real time
6. The donation form at the bottom allows users to pledge tree planting

---

## 👨‍💻 Author

**Habib** — Front-End Web Developer

- GitHub: [@habib-web-dev1](https://github.com/habib-web-dev1)

---

## 📄 License

This project is open source and available for portfolio and demonstration purposes.

---

<div align="center">
  Built with ❤️ by <a href="https://github.com/habib-web-dev1">Ahsan Habib</a>
</div>

> _"The best time to plant a tree was 20 years ago. The second best time is now."_
