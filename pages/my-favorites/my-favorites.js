// pages/my-favorites/my-favorites.js
const app = getApp();
Page({
  data: { favorites: [] },
  onShow() { this._load(); },
  _load() {
    const favIds = wx.getStorageSync('favoriteList') || [];
    const all = app.getAllProducts();
    const favorites = all.filter(p => favIds.includes(p.id));
    this.setData({ favorites });
  },
  goProduct(e) {
    wx.navigateTo({ url: `/pages/product/product?id=${e.currentTarget.dataset.id}` });
  },
  removeFav(e) {
    const id = e.currentTarget.dataset.id;
    let favIds = wx.getStorageSync('favoriteList') || [];
    favIds = favIds.filter(fid => fid !== id);
    wx.setStorageSync('favoriteList', favIds);
    this._load();
    wx.showToast({ title: '已取消收藏', icon: 'none' });
  },
});
