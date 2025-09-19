/* eslint-disable no-plusplus */
const assert = require('assert');

Feature('Unlike Restaurants');

Before(({ I }) => {
  I.amOnPage('/');
});

Scenario('unlike a restaurant', async ({ I }) => {
  // Buka halaman utama
  I.amOnPage('/');
  // Pilih salah satu resto. Misalnya resto pertama
  I.seeElement('.restaurant-list a');
  const firstResto = locate('.restaurant-list a').first();
  const firstRestoName = await I.grabTextFrom(locate('.resto-name').first());
  I.click(firstResto);
  // Aplikasi membawa user ke halaman detail resto
  I.seeElement('#likeButton');
  // Kita menekan tombol menyukai resto
  I.click('#likeButton');
  // Kita buka halaman daftar resto yang disukai
  I.amOnPage('/#/favourite');
  // Kita melihat satu resto yang telah disukai
  I.seeElement('.restaurant-list a');
  const favoritedRestoName = await I.grabTextFrom('.restaurant-list a');
  assert.strictEqual(firstRestoName, favoritedRestoName);
  // Klik resto tersebut
  I.click('.restaurant-list a');
  // Aplikasi membawa user ke halaman detail resto
  I.seeElement('#likeButton');
  // Kita menekan tombol batal menyukai resto
  I.click('#likeButton');
  // Kita buka halaman daftar resto yang disukai
  I.amOnPage('/#/favourite');
  // Kita tidak melihat resto yang disukai lagi
  I.dontSeeElement('.restaurant-list a');
});
