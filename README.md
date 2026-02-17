# 🍽️ Gourmet Haven - Restaurant Website

A modern, responsive restaurant website built with HTML, CSS, and JavaScript.

![Restaurant Website](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200)

## ✨ Features

### Design & Layout
- 📱 **Mobile-First Responsive Design** - Optimized for all devices
- 🌓 **Dark/Light Theme Toggle** - User preference with localStorage
- 🎨 **Modern UI/UX** - Clean, professional design
- ⚡ **Fast Performance** - Optimized images and lazy loading

### Interactive Elements
- 🎬 **Video Hero Section** - Background video with fallback system
- 🎠 **Image Carousel** - Day/Night view toggle with smooth transitions
- 🍽️ **Interactive Menu** - Filter by category and dietary preferences
- 📊 **Calorie Toggle** - Show/hide calorie information
- 🎯 **Scroll Animations** - Smooth fade-in effects

### Menu Features
- 🔍 **Category Filters** - Starters, Mains, Desserts, Drinks
- 🥗 **Dietary Filters** - Veg, Non-Veg, Spicy, Chef's Special, Gluten-Free
- 🏷️ **Visual Badges** - Quick identification of dish types
- 🍷 **Pairing Suggestions** - Wine/drink recommendations
- 👨‍🍳 **Chef Profiles** - Meet the culinary team

### Sections
1. **Hero** - Video background with call-to-action
2. **About** - Restaurant story and features
3. **Chefs** - Team profiles
4. **Menu** - Interactive card-style menu
5. **Experience the Vibe** - Day/Night carousel
6. **Behind the Bar** - Signature cocktails
7. **Gallery** - Photo showcase
8. **Host an Event** - Event booking form
9. **Testimonials** - Customer reviews
10. **Contact** - Reservation form

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools required!

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/restaurant-website.git
   cd restaurant-website
   ```

2. **Add your video (optional)**
   - Place your video file in the `videos/` folder
   - Update the filename in `index.html` (line 38)
   - Recommended: 1080p landscape, under 10MB

3. **Open in browser**
   ```bash
   # Option 1: Direct file open
   # Just double-click index.html
   
   # Option 2: Use a local server (recommended)
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (if you have http-server)
   npx http-server -p 8000
   ```

4. **Visit** `http://localhost:8000`

## 📁 Project Structure

```
restaurant-website/
├── index.html          # Main HTML file
├── styles.css          # All styles (2400+ lines)
├── script.js           # JavaScript functionality
├── videos/
│   └── cooking_video_1080p_web.mp4  # Hero background video
├── .gitignore          # Git ignore file
└── README.md           # This file
```

## 🎨 Customization

### Change Colors
Edit CSS variables in `styles.css` (lines 10-25):
```css
:root {
    --primary-color: #e74c3c;    /* Main brand color */
    --secondary-color: #f39c12;  /* Accent color */
    /* ... more variables */
}
```

### Update Menu Items
Edit the menu section in `index.html` (lines 156-535):
```html
<div class="menu-item-card" data-category="mains" data-tags="non-veg">
    <!-- Update dish details here -->
</div>
```

### Change Restaurant Info
Update contact section in `index.html` (lines 960+):
- Address
- Phone number
- Email
- Business hours

## 🌐 Deployment

### GitHub Pages (Free)
1. Go to repository Settings → Pages
2. Select branch: `main`, folder: `/ (root)`
3. Your site will be live at `https://yourusername.github.io/restaurant-website`

### Netlify (Free)
1. Drag and drop the project folder to [Netlify Drop](https://app.netlify.com/drop)
2. Or connect your GitHub repository

### Vercel (Free)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## 📱 Browser Support

| Browser | Version |
|---------|---------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |
| Opera | 76+ |

## 🎯 Features Breakdown

### Hero Section
- Autoplay background video
- Fallback image if video fails
- Manual play button
- Parallax scroll effect
- Smooth content fade-in

### Menu System
- 5 category tabs
- 5 dietary filter buttons
- Calorie toggle
- Hover zoom effects
- "Pairs well with" suggestions
- Chef's special badges

### Event Booking
- Guest count selector (+/- buttons)
- Visual range indicator
- Service style checkboxes
- Budget range selector
- Form validation

### Theme System
- Sun/Moon toggle icon
- localStorage persistence
- Smooth color transitions
- Affects all sections

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox, Animations
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Font Awesome 6** - Icons
- **Unsplash** - Images
- **Pexels/Coverr** - Videos

## 📝 To-Do / Future Enhancements

- [ ] Add online ordering system
- [ ] Integrate real reservation API
- [ ] Add user reviews system
- [ ] Multi-language support
- [ ] Add nutritional information modal
- [ ] Gift card purchase system
- [ ] Loyalty program integration

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Made with ❤️ for food lovers everywhere**

*Enjoy your meal!* 🍴
