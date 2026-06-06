// pages/cart/cart.js
Page({
  data: {
    cartList: [],
    isAllChecked: false,
    totalPrice: 0,
    checkedCount: 0,
  },

  onShow() { this._loadCart(); },

  _loadCart() {
    const cartList = wx.getStorageSync('cartList') || [];
    this.setData({ cartList });
    this._calcTotal();
  },

  _calcTotal() {
    const cartList = this.data.cartList;
    let totalPrice = 0, checkedCount = 0, allChecked = cartList.length > 0;
    cartList.forEach(item => {
      if (item.checked) { totalPrice += item.price * item.count; checkedCount++; }
      else { allChecked = false; }
    });
    this.setData({ totalPrice: totalPrice.toFixed(2), checkedCount, isAllChecked: allChecked });
  },

  _saveCart() {
    wx.setStorageSync('cartList', this.data.cartList);
  },

  toggleCheck(e) {
    const idx = e.currentTarget.dataset.index;
    this.setData({ [`cartList[${idx}].checked`]: !this.data.cartList[idx].checked });
    this._saveCart(); this._calcTotal();
  },

  toggleAllCheck() {
    const isAll = !this.data.isAllChecked;
    const cartList = this.data.cartList.map(item => ({ ...item, checked: isAll }));
    this.setData({ cartList, isAllChecked: isAll });
    this._saveCart(); this._calcTotal();
  },

  increaseCount(e) {
    const idx = e.currentTarget.dataset.index;
    this.setData({ [`cartList[${idx}].count`]: this.data.cartList[idx].count + 1 });
    this._saveCart(); this._calcTotal();
  },

  decreaseCount(e) {
    const idx = e.currentTarget.dataset.index;
    if (this.data.cartList[idx].count <= 1) {
      // 数量为1时再减 → 确认删除
      this.removeItem(idx);
      return;
    }
    this.setData({ [`cartList[${idx}].count`]: this.data.cartList[idx].count - 1 });
    this._saveCart(); this._calcTotal();
  },

  removeItem(idx) {
    wx.showModal({
      title: '移除商品', content: '确定要从购物车移除该商品吗？',
      success: (res) => {
        if (res.confirm) {
          const cartList = this.data.cartList;
          cartList.splice(idx, 1);
          this.setData({ cartList });
          this._saveCart(); this._calcTotal();
        }
      },
    });
  },

  onDelete(e) { this.removeItem(e.currentTarget.dataset.index); },

  // 去结算 → 生成订单
  goCheckout() {
    if (this.data.checkedCount === 0) {
      wx.showToast({ title: '请先选择商品', icon: 'none' }); return;
    }
    const checkedItems = this.data.cartList.filter(item => item.checked);
    const totalAmount = checkedItems.reduce((sum, item) => sum + item.price * item.count, 0);

    wx.showModal({
      title: '确认下单',
      content: `共 ${checkedItems.length} 件商品，合计 ¥${totalAmount.toFixed(2)}\n\n配送方式：校园面交`,
      confirmText: '提交订单',
      success: (res) => {
        if (res.confirm) {
          // 创建订单
          const orderList = wx.getStorageSync('orderList') || [];
          const order = {
            id: Date.now(),
            items: checkedItems,
            totalAmount: totalAmount.toFixed(2),
            status: '待确认',
            createTime: new Date().toLocaleString(),
          };
          orderList.unshift(order);
          wx.setStorageSync('orderList', orderList);

          // 从购物车移除已结算商品
          const remaining = this.data.cartList.filter(item => !item.checked);
          this.setData({ cartList: remaining });
          this._saveCart(); this._calcTotal();

          wx.showToast({ title: '下单成功！', icon: 'success' });
        }
      },
    });
  },

  goHome() { wx.switchTab({ url: '/pages/home/home' }); },
});
