// pages/my-listings/my-listings.js
const app = getApp();
Page({
  data: { listings: [] },
  onShow() { this._load(); },
  _load() {
    const userInfo = wx.getStorageSync('userInfo') || {};
    const all = app.getAllProducts();
    const listings = all.filter(p => p.seller && p.seller.name === (userInfo.nickname || '我'));
    this.setData({ listings });
  },
  goProduct(e) {
    wx.navigateTo({ url: `/pages/product/product?id=${e.currentTarget.dataset.id}` });
  },
  deleteItem(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '删除商品', content: '确定要删除这个商品吗？', confirmColor: '#FF3B30',
      success: (res) => {
        if (res.confirm) {
          app.deleteProduct(id);
          this._load();
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      },
    });
  },
  goPublish() { wx.navigateTo({ url: '/pages/publish/publish' }); },
});
