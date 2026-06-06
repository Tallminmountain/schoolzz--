const app = getApp();

Page({
  data: {},

  onShow() {
    // 已登录则直接跳首页
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo && userInfo.nickname) {
      // 不自动跳，让用户主动操作
    }
  },

  onSubmit(e) {
    const { username, password } = e.detail.value;
    if (!username || !password) {
      wx.showToast({ title: '请输入账号和密码', icon: 'none' }); return;
    }

    wx.showLoading({ title: '登录中...' });
    setTimeout(() => {
      wx.hideLoading();
      const userInfo = {
        nickname: username,
        studentId: '2024001',
        school: '某某大学',
        avatarUrl: '',
      };
      wx.setStorageSync('userInfo', userInfo);
      app.globalData.userInfo = userInfo;
      wx.showToast({ title: '登录成功！', icon: 'success', duration: 1500 });
      setTimeout(() => wx.switchTab({ url: '/pages/home/home' }), 1500);
    }, 800);
  },

  goToRegister() { wx.navigateTo({ url: '/pages/register/register' }); },
});
