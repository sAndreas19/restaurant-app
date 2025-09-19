/* eslint-disable */
class FavoriteRestaurantSearchPresenter {
  constructor({ favoriteRestaurants, view }) {
    this._listenToSearchRequestByUser();
    this._favoriteRestaurant = favoriteRestaurants;
    this._view = view;
  }

  _listenToSearchRequestByUser() {
    this._queryElement = document.getElementById('query');
    this._queryElement.addEventListener('change', (event) => {
      this._searchRestaurants(event.target.value);
    });
  }

  async _searchRestaurants(latestQuery) {
    this._latestQuery = latestQuery.trim();
    if (this._latestQuery.length > 0) {
      const foundRestaurants = await this._favoriteRestaurant.searchRestaurants(
        this.latestQuery,
      );
      this._showFoundRestaurants(foundRestaurants);
    } else {
      const allRestaurants = await this._favoriteRestaurant.getAllRestaurants();
      this._showFoundRestaurants(allRestaurants);
    }
  }

  _showFoundRestaurants(restaurants) {
    if (!restaurants) return;
    let html;
    if (restaurants.length > 0) {
      html = restaurants.reduce(
        (carry, restaurant) =>
          carry.concat(`
        <li class="restaurant">
          <span class="restaurant__title">${restaurant.title || '-'}</span>
        </li>
      `),
        '',
      );
    } else {
      html = '<div class="restaurants__not__found">Film tidak ditemukan</div>';
    }
    document.querySelector('.restaurants').innerHTML = html;

    document
      .getElementById('restaurant-search-container')
      .dispatchEvent(new Event('restaurants:searched:updated'));
  }

  get latestQuery() {
    return this._latestQuery;
  }
}

export default FavoriteRestaurantSearchPresenter;
