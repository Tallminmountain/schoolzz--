const app = getApp();

Page({
  data: {
    schools: ['北京大学', '清华大学', '复旦大学', '上海交通大学', '浙江大学', '南京大学', '武汉大学', '华中科技大学', '某某大学'],
    selectedSchool: '',
    showSchoolPicker: false,
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [field]: e.detail.value });
  },

  showSchool() { this.setData({ showSchoolPicker: true }); },
  selectSchool(e) {
    this.setData({ selectedSchool: this.data.schools[e.currentTarget.dataset.index], showSchoolPicker: false });
  },
  closePicker() { this.setData({ showSchoolPicker: false }); },

  onSubmit(e) {
    const { username, password } = e.detail.value;
    if (!username || !password) { wx.showToast({ title: '请输入账号和密码', icon: 'none' }); return; }
    if (password.length < 6) { wx.showToast({ title: '密码至少6位', icon: 'none' }); return; }

    wx.showLoading({ title: '注册中...' });
    setTimeout(() => {
      wx.hideLoading();
      const userInfo = {
        nickname: username,
        studentId: '2024001',
        school: this.data.selectedSchool || '某某大学',
        avatarUrl: '',
      };
      wx.setStorageSync('userInfo', userInfo);
      app.globalData.userInfo = userInfo;
      wx.showToast({ title: '注册成功！', icon: 'success', duration: 1500 });
      setTimeout(() => wx.switchTab({ url: '/pages/home/home' }), 1500);
    }, 800);
  },

  goLogin() { wx.navigateBack(); },
});
