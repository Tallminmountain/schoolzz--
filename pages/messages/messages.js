// pages/messages/messages.js
Page({
  data: { messageList: [] },

  onShow() { this._loadMessages(); },

  _loadMessages() {
    const messageList = wx.getStorageSync('messageList') || [];
    this.setData({ messageList });
    // 更新 tabBar badge
    const unread = messageList.filter(m => m.unread).length;
    if (unread > 0) {
      wx.setTabBarBadge({ index: 1, text: String(unread) });
    } else {
      wx.removeTabBarBadge({ index: 1 });
    }
  },

  onMessageTap(e) {
    const idx = e.currentTarget.dataset.index;
    const msg = this.data.messageList[idx];
    // 标记已读并持久化
    this.setData({ [`messageList[${idx}].unread`]: false });
    wx.setStorageSync('messageList', this.data.messageList);
    // 更新 badge
    const unread = this.data.messageList.filter(m => m.unread).length;
    if (unread > 0) wx.setTabBarBadge({ index: 1, text: String(unread) });
    else wx.removeTabBarBadge({ index: 1 });

    if (msg.type === 'chat') {
      wx.showToast({ title: `与 ${msg.title} 的聊天`, icon: 'none' });
    }
  },

  // 清除所有消息
  clearMessages() {
    wx.showModal({
      title: '清空消息', content: '确定要清空所有消息吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({ messageList: [] });
          wx.setStorageSync('messageList', []);
          wx.removeTabBarBadge({ index: 1 });
          wx.showToast({ title: '已清空', icon: 'success' });
        }
      },
    });
  },
});
