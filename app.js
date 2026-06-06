// app.js
App({
  onLaunch() {
    // 初始化存储
    if (!wx.getStorageSync('cartList')) wx.setStorageSync('cartList', []);
    if (!wx.getStorageSync('favoriteList')) wx.setStorageSync('favoriteList', []);
    if (!wx.getStorageSync('orderList')) wx.setStorageSync('orderList', []);
    if (!wx.getStorageSync('messageList')) wx.setStorageSync('messageList', this._defaultMessages());
    if (!wx.getStorageSync('publishedList')) {
      // 首次启动写入默认商品
      wx.setStorageSync('publishedList', this._defaultProducts());
    }
    // 加载用户信息
    this.globalData.userInfo = wx.getStorageSync('userInfo') || null;
  },

  /** 默认模拟商品 */
  _defaultProducts() {
    return [
      {
        id: 1, title: '全新MAC口红', desc: '全新未拆封，色号DIVA，室友送的生日礼物但我已经有同款了',
        price: 128, originalPrice: 170, category: '美妆护肤', condition: '全新',
        image: '/images/beauty.png', images: ['/images/beauty.png'],
        seller: { name: '小美同学', avatar: '', studentId: '2022001', rating: 4.9 },
        status: '在售', time: '2小时前', views: 234, wantCount: 12,
      },
      {
        id: 2, title: '高等数学同济第七版', desc: '上学期用的，有少量笔记标注，不影响使用。上下册一起出',
        price: 15, originalPrice: 45, category: '学习用品', condition: '九成新',
        image: '/images/books.png', images: ['/images/books.png'],
        seller: { name: '学霸小王', avatar: '', studentId: '2021032', rating: 5.0 },
        status: '在售', time: '5小时前', views: 567, wantCount: 28,
      },
      {
        id: 3, title: 'AirPods Pro 2代', desc: '买了半年，因为换了头戴式耳机用不到了，功能完好，配件齐全',
        price: 899, originalPrice: 1899, category: '电子数码', condition: '九成新',
        image: '/images/electronics.png', images: ['/images/electronics.png'],
        seller: { name: '科技达人', avatar: '', studentId: '2023015', rating: 4.8 },
        status: '在售', time: '1天前', views: 892, wantCount: 45,
      },
      {
        id: 4, title: '泡泡玛特盲盒 整套', desc: 'Molly星际旅行系列，整套12个+隐藏款，全新未拆',
        price: 680, originalPrice: 899, category: '潮玩周边', condition: '全新',
        image: '/images/clothing.png', images: ['/images/clothing.png'],
        seller: { name: '潮玩少女', avatar: '', studentId: '2022088', rating: 4.7 },
        status: '在售', time: '3天前', views: 456, wantCount: 33,
      },
      {
        id: 5, title: 'iPad Air 5 64G WiFi版', desc: '去年买的，主要用来记笔记，带类纸膜和Apple Pencil 2代',
        price: 3200, originalPrice: 4399, category: '电子数码', condition: '八成新',
        image: '/images/electronics.png', images: ['/images/electronics.png'],
        seller: { name: '数码小刘', avatar: '', studentId: '2021066', rating: 4.9 },
        status: '在售', time: '6小时前', views: 1203, wantCount: 67,
      },
      {
        id: 6, title: '完美日记眼影盘', desc: '用过两次，不适合自己，颜色很美，适合日常妆',
        price: 49, originalPrice: 129, category: '美妆护肤', condition: '九成新',
        image: '/images/beauty.png', images: ['/images/beauty.png'],
        seller: { name: '化妆新手', avatar: '', studentId: '2023044', rating: 4.6 },
        status: '在售', time: '2天前', views: 321, wantCount: 15,
      },
    ];
  },

  /** 默认消息 */
  _defaultMessages() {
    return [
      { id: 1, type: 'system', title: '系统通知', content: '欢迎使用校转转！快来发布你的闲置好物吧~', time: '刚刚', unread: true, icon: '🔔' },
      { id: 2, type: 'chat', title: '小美同学', content: '你好，那个口红还在吗？可以便宜点吗？', time: '10:30', unread: true, icon: '' },
      { id: 3, type: 'chat', title: '学霸小王', content: '教材已经帮你留着了，什么时候方便来拿？', time: '昨天', unread: false, icon: '' },
      { id: 4, type: 'system', title: '交易提醒', content: '您发布的"AirPods Pro 2代"有新的求购意向', time: '昨天', unread: false, icon: '📦' },
    ];
  },

  /** 获取所有商品（默认 + 用户发布） */
  getAllProducts() {
    return wx.getStorageSync('publishedList') || [];
  },

  /** 添加商品 */
  addProduct(product) {
    const list = this.getAllProducts();
    product.id = Date.now();
    product.time = '刚刚';
    product.views = 0;
    product.wantCount = 0;
    product.status = '在售';
    list.unshift(product);
    wx.setStorageSync('publishedList', list);
    return product;
  },

  /** 删除商品 */
  deleteProduct(id) {
    let list = this.getAllProducts();
    list = list.filter(p => p.id !== id);
    wx.setStorageSync('publishedList', list);
  },

  globalData: {
    userInfo: null,
  },
});
