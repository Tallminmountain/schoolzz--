// pages/my-orders/my-orders.js
Page({
  data: { orderList: [], currentTab: 'all' },
  onShow() { this._load(); },
  _load() {
    const orderList = wx.getStorageSync('orderList') || [];
    this.setData({ orderList });
  },
  switchTab(e) {
    this.setData({ currentTab: e.currentTarget.dataset.tab });
  },
  get filteredOrders() { return this.data.orderList; },
  // 通过 WXS 或直接在 wxml 里用 wx:if 过滤
  cancelOrder(e) {
    const idx = e.currentTarget.dataset.index;
    wx.showModal({
      title: '取消订单', content: '确定要取消这个订单吗？',
      success: (res) => {
        if (res.confirm) {
          const orderList = this.data.orderList;
          orderList[idx].status = '已取消';
          this.setData({ orderList });
          wx.setStorageSync('orderList', orderList);
          wx.showToast({ title: '已取消', icon: 'success' });
        }
      },
    });
  },
  confirmReceive(e) {
    const idx = e.currentTarget.dataset.index;
    const orderList = this.data.orderList;
    orderList[idx].status = '已完成';
    this.setData({ orderList });
    wx.setStorageSync('orderList', orderList);
    wx.showToast({ title: '确认收货成功', icon: 'success' });
  },
});
