import UrlParser from '../../routes/url-parser';
import RestaurantSource from '../../data/restaurantdb-source';
import LikeButtonInitiator from '../../utils/like-button-initiator';
import {
  createLikeButtonTemplate,
  createRestaurantDetailTemplate,
} from '../templates/restos-template';

const Detail = {
  async render() {
    return `
        <div id="restaurant" class="restaurant"></div>
        <div id="likeButtonContainer"></div>
      `;
  },

  async afterRender() {
    const url = UrlParser.parseActiveUrlWithoutCombiner();
    const restaurant = await RestaurantSource.getRestaurantDetail(url.id);
    const restaurantDetail = document.querySelector('#restaurant');
    const likeButtonContainer = document.querySelector('#likeButtonContainer');

    console.log(restaurant);
    if (restaurant) {
      restaurantDetail.innerHTML = createRestaurantDetailTemplate(restaurant);
      likeButtonContainer.innerHTML = createLikeButtonTemplate();
    } else {
      console.log('Failed to get details');
    }

    LikeButtonInitiator.init({
      likeButtonContainer: document.querySelector('#likeButtonContainer'),
      restaurant: {
        id: restaurant.id,
        name: restaurant.name,
        description: restaurant.description,
        pictureId: restaurant.pictureId,
        city: restaurant.city,
        rating: restaurant.rating,
      },
    });
  },
};

export default Detail;
