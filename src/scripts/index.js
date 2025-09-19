import 'regenerator-runtime';
import '../styles/main.css';
import '../styles/responsive.css';
import '../styles/restosList.css';
import '../styles/restosDetail.css';
// import '../component/restaurant-list.js';
// import '../component/restaurant-item.js';
import App from '../app';
import swRegister from './utils/sw-register';

const app = new App({
  button: document.querySelector('#hamburgerButton'),
  drawer: document.querySelector('#navbarItem'),
  content: document.querySelector('#mainContent'),
});

window.addEventListener('hashchange', () => {
  app.renderPage();
});

window.addEventListener('load', () => {
  app.renderPage();
  swRegister();
});

// const restaurantListElement = document.querySelector('restaurant-list');

// const restaurants = data.restaurants;

// console.log('aman')

// restaurants.forEach(restaurant => {
//     const restaurantItemElement = document.createElement('restaurant-item');
//     restaurantItemElement.note = restaurant; // Menetapkan data restoran
//     restaurantListElement.appendChild(restaurantItemElement);
// });
