import CONFIG from '../../globals/config';
import 'lazysizes';
import 'lazysizes/plugins/parent-fit/ls.parent-fit';

const createRestaurantDetailTemplate = (restaurants) => `
  <div class="restaurant-detail-page">
  <h2>${restaurants.name}</h2>
  <img class="lazyload" data-src="${CONFIG.BASE_IMAGE_URL + restaurants.pictureId}" alt="${restaurants.name}" crossorigin="anonymous">
  <div class="info">
    <div>
      <h3>City</h3>
      <p>${restaurants.city}</p>
      <h3>Address</h3>
      <p>${restaurants.address}</p>
    </div>
    <div>
      <h3>Rating</h3>
      <p>${restaurants.rating}</p>
    </div>
  </div>
  <div class="description">
    <h3>Description</h3>
    <p>${restaurants.description}</p>
  </div>
  <div class="categories">
    <h3>Categories</h3>
    <ul>
      ${restaurants.categories ? restaurants.categories.map((category) => `<li>${category.name}</li>`).join('') : ''}
    </ul>
  </div>
  <div class="menus">
    <h3>Menus</h3>
    <h4>Foods</h4>
    <ul>
      ${restaurants.menus && restaurants.menus.foods ? restaurants.menus.foods.map((food) => `<li>${food.name}</li>`).join('') : ''}
    </ul>
    <h4>Drinks</h4>
    <ul>
      ${restaurants.menus && restaurants.menus.drinks ? restaurants.menus.drinks.map((drink) => `<li>${drink.name}</li>`).join('') : ''}
    </ul>
  </div>
  <div class="reviews">
    <h3>Customer Reviews</h3>
    ${restaurants.customerReviews ? restaurants.customerReviews.map((review) => `
      <div class="review">
        <h4>${review.name}</h4>
        <p>${review.review}</p>
        <small>${review.date}</small>
      </div>
    `).join('') : ''}
  </div>
  </div>
`;

const createRestaurantItemTemplate = (restaurants) => `
  <div class="restaurant-list">
    <div
    class="card"
    tabindex="0"
    role="article"
    aria-label="${restaurants.name}, ${restaurants.city}"
    >
    <div class="restaurant-detail">
      <img class="detail-img lazyload" alt="${restaurants.name}" data-src="${CONFIG.BASE_IMAGE_URL + restaurants.pictureId}" crossorigin="anonymous"/>
      <div class="restaurant-detail__city">
        <h2>${restaurants.city}</h2>
      </div>
      <div class="restaurant-detail__rating">
        <img class="restoPict" src="../icon/star-solid.svg" width="8px" alt="starImage" crossorigin="anonymous"/>
        <h2>${restaurants.rating}</h2>
      </div>
    </div>
    <div class="restaurant-detail__name">
      <a href="#/detail/${restaurants.id}"><h2 class="resto-name">${restaurants.name}</h2></a>
    </div>
    <div class="restaurant-detail__description">
      <p>${restaurants.description}</p>
    </div>
    </div>
  </div>
`;

const createLikeButtonTemplate = () => `
  <button aria-label="like this restaurant" id="likeButton" class="like">
     <i class="fa fa-heart-o" aria-hidden="true"></i>
  </button>
`;

const createDislikeButtonTemplate = () => `
  <button aria-label="unlike this restaurant" id="likeButton" class="like">
    <i class="fa fa-heart" aria-hidden="true"></i>
  </button>
`;

export {
  createRestaurantItemTemplate,
  createRestaurantDetailTemplate,
  createLikeButtonTemplate,
  createDislikeButtonTemplate,
};
