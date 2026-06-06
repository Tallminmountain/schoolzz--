// pages/home/home.js
const app = getApp();

Page({
  data: {
    location: '北京',
    categories: [
      { name: '全部', icon: '/images/home.png' },
      { name: '美妆护肤', icon: '/images/beauty.png' },
      { name: '潮玩周边', icon: '/images/clothing.png' },
      { name: '学习用品', icon: '/images/books.png' },
      { name: '电子数码', icon: '/images/electronics.png' },
    ],
    recommendList: [],
    currentCategory: '全部',
    currentSort: 'default', // default | price-asc | price-desc | newest
    searchKey: '',
  },

  onShow() {
    this._loadData();
  },

  _loadData() {
    let list = app.getAllProducts();
    this.setData({ recommendList: list });
  },

  // 搜索
  onSearch() {
    this._applyFilter();
  },

  onSearchInput(e) {
    this.setData({ searchKey: e.detail.value });
    if (!e.detail.value.trim()) this._applyFilter();
  },

  // 选择分类
  selectCategory(e) {
    this.setData({ currentCategory: e.currentTarget.dataset.name });
    this._applyFilter();
  },

  // 排序
  switchSort(e) {
    this.setData({ currentSort: e.currentTarget.dataset.sort });
    this._applyFilter();
  },

  // 统一筛选 + 排序
  _applyFilter() {
    let list = app.getAllProducts();
    const { searchKey, currentCategory, currentSort } = this.data;

    // 分类筛选
    if (currentCategory && currentCategory !== '全部') {
      list = list.filter(p => p.category === currentCategory);
    }
    // 搜索筛选
    const key = searchKey.trim();
    if (key) {
      list = list.filter(p => p.title.includes(key) || p.desc.includes(key));
    }
    // 排序
    if (currentSort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'newest') {
      list.sort((a, b) => b.id - a.id);
    }

    this.setData({ recommendList: list });
  },

  // 跳转商品详情
  goProduct(e) {
    wx.navigateTo({ url: `/pages/product/product?id=${e.currentTarget.dataset.id}` });
  },

  // 跳转发布页
  goPublish() {
    wx.navigateTo({ url: '/pages/publish/publish' });
  },

  // 下拉刷新
  onPullDownRefresh() {
    this._applyFilter();
    wx.stopPullDownRefresh();
  },

  // 切换位置
  changeLocation() {
    wx.showActionSheet({
      itemList: ['北京', '上海', '广州', '深圳', '杭州', '成都'],
      success: (res) => {
        const locations = ['北京', '上海', '广州', '深圳', '杭州', '成都'];
        this.setData({ location: locations[res.tapIndex] });
      },
    });
  },
});
