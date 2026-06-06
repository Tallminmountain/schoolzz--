// pages/product/product.js
const app = getApp();

Page({
  data: {
    product: null,
    currentImageIndex: 0,
    isFavorite: false,
    relatedProducts: [],
  },

  onLoad(options) {
    const id = parseInt(options.id);
    this._productId = id;
    this._loadProduct(id);
  },

  onShow() {
    // 从其他页面返回时刷新收藏状态
    if (this._productId) this._checkFavorite();
  },

  _loadProduct(id) {
    const product = app.getAllProducts().find(p => p.id === id);
    if (!product) return;

    // 浏览量 +1 并持久化
    product.views = (product.views || 0) + 1;
    this._persistProduct(product);

    // 相关商品（同分类，排除自己）
    const related = app.getAllProducts()
      .filter(p => p.category === product.category && p.id !== id)
      .slice(0, 4);

    this.setData({ product, relatedProducts: related });
    this._checkFavorite();
  },

  _checkFavorite() {
    const favList = wx.getStorageSync('favoriteList') || [];
    this.setData({ isFavorite: favList.includes(this._productId) });
  },

  _persistProduct(product) {
    const list = wx.getStorageSync('publishedList') || [];
    const idx = list.findIndex(p => p.id === product.id);
    if (idx !== -1) {
      list[idx] = product;
      wx.setStorageSync('publishedList', list);
    }
  },

  onSwiperChange(e) {
    this.setData({ currentImageIndex: e.detail.current });
  },

  previewImage(e) {
    wx.previewImage({ current: e.currentTarget.dataset.src, urls: this.data.product.images });
  },

  // 收藏（持久化）
  toggleFavorite() {
    let favList = wx.getStorageSync('favoriteList') || [];
    if (this.data.isFavorite) {
      favList = favList.filter(id => id !== this._productId);
    } else {
      favList.push(this._productId);
    }
    wx.setStorageSync('favoriteList', favList);
    this.setData({ isFavorite: !this.data.isFavorite });
    wx.showToast({ title: this.data.isFavorite ? '已收藏' : '已取消收藏', icon: 'none' });
  },

  // 加入购物车
  addToCart() {
    const product = this.data.product;
    let cartList = wx.getStorageSync('cartList') || [];
    const existIdx = cartList.findIndex(item => item.id === product.id);
    if (existIdx > -1) {
      cartList[existIdx].count += 1;
    } else {
      cartList.push({
        id: product.id, title: product.title, price: product.price,
        image: product.image, seller: product.seller, count: 1, checked: true,
      });
    }
    wx.setStorageSync('cartList', cartList);
    wx.showToast({ title: '已加入购物车', icon: 'success' });
  },

  // 联系卖家 → 跳转消息
  contactSeller() {
    const seller = this.data.product.seller;
    wx.showModal({
      title: '联系卖家',
      content: `卖家：${seller.name}\n学号：${seller.studentId}\n评分：${seller.rating}⭐`,
      confirmText: '发消息',
      success: (res) => {
        if (res.confirm) {
          wx.switchTab({ url: '/pages/messages/messages' });
        }
      },
    });
  },

  wantToBuy() {
    const product = this.data.product;
    product.wantCount = (product.wantCount || 0) + 1;
    this.setData({ product });
    this._persistProduct(product);
    wx.showToast({ title: '已发送求购意向', icon: 'success' });
  },

  // 跳转相关商品
  goRelated(e) {
    const id = e.currentTarget.dataset.id;
    wx.redirectTo({ url: `/pages/product/product?id=${id}` });
  },

  onShareAppMessage() {
    const p = this.data.product;
    return { title: p.title, path: `/pages/product/product?id=${p.id}` };
  },
});
