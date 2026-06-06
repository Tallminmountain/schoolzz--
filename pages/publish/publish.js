// pages/publish/publish.js
const app = getApp();

Page({
  data: {
    images: [], title: '', desc: '', price: '', originalPrice: '',
    category: '', condition: '',
    categories: ['美妆护肤', '潮玩周边', '学习用品', '电子数码', '生活用品', '服饰鞋包', '其他'],
    conditions: ['全新', '九成新', '八成新', '七成新', '六成新及以下'],
    showCategoryPicker: false, showConditionPicker: false,
  },

  chooseImage() {
    const remaining = 9 - this.data.images.length;
    if (remaining <= 0) { wx.showToast({ title: '最多9张', icon: 'none' }); return; }
    wx.chooseMedia({
      count: remaining, mediaType: ['image'], sourceType: ['album', 'camera'], sizeType: ['compressed'],
      success: (res) => {
        const newImages = res.tempFiles.map(f => f.tempFilePath);
        this.setData({ images: [...this.data.images, ...newImages] });
      },
    });
  },

  removeImage(e) {
    const idx = e.currentTarget.dataset.index;
    const images = this.data.images;
    images.splice(idx, 1);
    this.setData({ images });
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [field]: e.detail.value });
  },

  showCategory() { this.setData({ showCategoryPicker: true }); },
  showCondition() { this.setData({ showConditionPicker: true }); },
  selectCategory(e) {
    this.setData({ category: this.data.categories[e.currentTarget.dataset.index], showCategoryPicker: false });
  },
  selectCondition(e) {
    this.setData({ condition: this.data.conditions[e.currentTarget.dataset.index], showConditionPicker: false });
  },
  closePicker() { this.setData({ showCategoryPicker: false, showConditionPicker: false }); },

  submit() {
    const { images, title, desc, price, originalPrice, category, condition } = this.data;
    if (images.length === 0) { wx.showToast({ title: '请上传图片', icon: 'none' }); return; }
    if (!title.trim()) { wx.showToast({ title: '请输入名称', icon: 'none' }); return; }
    if (!price) { wx.showToast({ title: '请输入价格', icon: 'none' }); return; }
    if (!category) { wx.showToast({ title: '请选择分类', icon: 'none' }); return; }

    const userInfo = wx.getStorageSync('userInfo') || { nickname: '匿名用户', studentId: '------' };
    const newProduct = {
      id: Date.now(),
      title: title.trim(),
      desc: desc.trim() || '暂无描述',
      price: parseFloat(price),
      originalPrice: originalPrice ? parseFloat(originalPrice) : 0,
      category,
      condition: condition || '九成新',
      image: images[0],
      images,
      seller: { name: userInfo.nickname || '我', avatar: userInfo.avatarUrl || '', studentId: userInfo.studentId || '------', rating: 5.0 },
      status: '在售',
      time: '刚刚',
      views: 0,
      wantCount: 0,
    };

    app.addProduct(newProduct);
    wx.showToast({ title: '发布成功！', icon: 'success' });
    setTimeout(() => wx.navigateBack(), 1500);
  },
});
