import RestaurantSource from '../../data/restaurantdb-source';
import { createRestaurantItemTemplate } from '../templates/restos-template';

const RestaurantList = {
  async render() {
    return `
        <section class="hero">
          <div class="container">
            <h1>Discover the Best Restaurant in Town</h1>
            <p>Explore restaurants with various specialties</p>
          </div>
        </section>

        <div class="wrapper">
          <h2>Most Popular Restaurant</h2>
        </div>

        <div class="content">
          <div id="restaurantList" class="restaurantList"></div>
        </div>
      `;
  },

  async afterRender() {
    const restosList = await RestaurantSource.getAllRestaurantList();
    const restaurantList = document.querySelector('#restaurantList');
    console.log(restosList);
    restosList.restaurants.forEach((restaurants) => {
      restaurantList.innerHTML += createRestaurantItemTemplate(restaurants);
    });
  },
};

export default RestaurantList;
