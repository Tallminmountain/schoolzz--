// pages/profile/profile.js
Page({
  data: {
    userInfo: {},
    stats: { following: 0, followers: 0, posts: 0 },
    menuList: [
      { icon: '📦', title: '我的发布', path: '/pages/my-listings/my-listings' },
      { icon: '📋', title: '我的订单', path: '/pages/my-orders/my-orders' },
      { icon: '❤️', title: '我的收藏', path: '/pages/my-favorites/my-favorites' },
      { icon: '🛒', title: '我买到的', path: '/pages/my-orders/my-orders' },
      { icon: '💰', title: '我卖出的', path: '/pages/my-listings/my-listings' },
      { icon: '🪪', title: '实名认证', path: '' },
      { icon: '⚙️', title: '设置', path: '' },
    ],
    isLoggedIn: false,
  },

  onShow() { this._loadData(); },

  _loadData() {
    const userInfo = wx.getStorageSync('userInfo');
    const publishedList = wx.getStorageSync('publishedList') || [];
    const favList = wx.getStorageSync('favoriteList') || [];
    const orderList = wx.getStorageSync('orderList') || [];

    if (userInfo && userInfo.nickname) {
      // 计算真实发布数
      const myPosts = publishedList.filter(p => p.seller && p.seller.name === userInfo.nickname).length;
      this.setData({
        userInfo,
        isLoggedIn: true,
        stats: {
          following: favList.length,
          followers: Math.floor(Math.random() * 50),
          posts: myPosts,
        },
      });
    } else {
      this.setData({
        userInfo: { nickname: '未登录', studentId: '', school: '' },
        isLoggedIn: false,
        stats: { following: 0, followers: 0, posts: 0 },
      });
    }
  },

  changeAvatar() {
    wx.chooseMedia({
      count: 1, mediaType: ['image'], sourceType: ['album', 'camera'], sizeType: ['compressed'],
      success: (res) => {
        const tempPath = res.tempFiles[0].tempFilePath;
        const userInfo = this.data.userInfo;
        userInfo.avatarUrl = tempPath;
        this.setData({ userInfo });
        wx.setStorageSync('userInfo', userInfo);
        wx.showToast({ title: '头像已更新', icon: 'success' });
      },
    });
  },

  editNickname() {
    if (!this.data.isLoggedIn) { wx.navigateTo({ url: '/pages/login/login' }); return; }
    wx.showModal({
      title: '修改昵称', editable: true, placeholderText: '输入新昵称',
      content: this.data.userInfo.nickname,
      success: (res) => {
        if (res.confirm && res.content) {
          const userInfo = this.data.userInfo;
          userInfo.nickname = res.content;
          this.setData({ userInfo });
          wx.setStorageSync('userInfo', userInfo);
        }
      },
    });
  },

  onMenuTap(e) {
    const idx = e.currentTarget.dataset.index;
    const menu = this.data.menuList[idx];
    if (menu.path) {
      wx.navigateTo({ url: menu.path });
    } else {
      wx.showToast({ title: '功能开发中...', icon: 'none' });
    }
  },

  goLogin() { wx.navigateTo({ url: '/pages/login/login' }); },

  // 退出登录
  logout() {
    wx.showModal({
      title: '退出登录', content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('userInfo');
          this.setData({
            userInfo: { nickname: '未登录', studentId: '', school: '' },
            isLoggedIn: false,
            stats: { following: 0, followers: 0, posts: 0 },
          });
          wx.showToast({ title: '已退出', icon: 'success' });
        }
      },
    });
  },
});
