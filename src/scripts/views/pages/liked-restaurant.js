import FavoriteRestaurantIdb from '../../data/favorite-restaurant-idb';
import { createRestaurantItemTemplate } from '../templates/restos-template';

const Like = {
  async render() {
    return `
      <div class="content">
        <h2>Liked Resto</h2>
        <div id="restaurants" class="restaurants">
 
        </div>
      </div>
    `;
  },
  /* eslint-disable no-shadow */
  async afterRender() {
    const restaurants = await FavoriteRestaurantIdb.getAllRestaurants();
    const restaurantContainer = document.querySelector('#restaurants');
    console.log(restaurants);

    restaurants.forEach((restaurants) => {
      restaurantContainer.innerHTML += createRestaurantItemTemplate(restaurants);
    });
  },
  /* eslint-enable no-shadow */
};

export default Like;
