<template>
  <div class="guide-library-page">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="header-left">
        <div class="logo">
          <span class="logo-icon">☁️</span>
          <span class="logo-text">小云智能</span>
        </div>
        <nav class="nav-menu">
          <a href="#" class="nav-item">首页</a>
          <a href="#" class="nav-item active">全球包车</a>
          <a href="#" class="nav-item">接送机</a>
          <a href="#" class="nav-item">酒店</a>
          <a href="#" class="nav-item">当地小团</a>
          <a href="#" class="nav-item">全球机票</a>
          <a href="#" class="nav-item">定制魔方</a>
          <a href="#" class="nav-item">AI询价助手</a>
        </nav>
      </div>
      <div class="header-right">
        <span class="balance">我的余额：¥425,634</span>
        <a href="#" class="my-orders">我的订单</a>
        <span class="divider">·</span>
        <span class="vip-badge">直采通生效中</span>
        <div class="user-info">
          <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="avatar" class="avatar" />
          <span class="username">顶悦旅游一...</span>
        </div>
      </div>
    </header>

    <div class="main-container">
      <!-- 左侧侧边栏 -->
      <aside class="sidebar">
        <div class="menu-section">
          <div class="menu-item">
            <span class="menu-icon">🎯</span>
            <span class="menu-text">定制魔方</span>
            <span class="arrow">▼</span>
          </div>
        </div>

        <div class="menu-section">
          <div class="menu-item">
            <span class="menu-icon">🚗</span>
            <span class="menu-text">包车订单</span>
          </div>
          <div class="menu-item">
            <span class="menu-icon">🏨</span>
            <span class="menu-text">酒店</span>
            <span class="arrow">▼</span>
          </div>
          <div class="menu-item">
            <span class="menu-icon">📋</span>
            <span class="menu-text">历史订单</span>
          </div>
          <div class="menu-item">
            <span class="menu-icon">📄</span>
            <span class="menu-text">合同管理</span>
            <span class="arrow">▼</span>
          </div>
          <div class="menu-sub-item">模板管理</div>
          <div class="menu-sub-item">印章管理</div>
          <div class="menu-sub-item">印章审批</div>
        </div>

        <div class="menu-section">
          <div class="menu-item">
            <span class="menu-icon">✓</span>
            <span class="menu-text">审批</span>
          </div>
          <div class="menu-item">
            <span class="menu-icon">🎫</span>
            <span class="menu-text">优惠券</span>
          </div>
          <div class="menu-item">
            <span class="menu-icon">⭐</span>
            <span class="menu-text">我的收藏</span>
          </div>
          <div class="menu-item active">
            <span class="menu-icon">👥</span>
            <span class="menu-text">常用向导库</span>
          </div>
          <div class="menu-item">
            <span class="menu-icon">📌</span>
            <span class="menu-text">常用信息</span>
          </div>
        </div>

        <div class="menu-section">
          <div class="menu-item">
            <span class="menu-icon">👤</span>
            <span class="menu-text">个人中心</span>
          </div>
        </div>
      </aside>

      <!-- 主内容区 -->
      <main class="main-content">
        <!-- 页面标题栏 -->
        <div class="page-header">
          <div class="header-left">
            <button class="back-btn" @click="goBack">← 返回</button>
            <h1 class="page-title">常用向导库</h1>
          </div>
          <button class="invite-btn" @click="showInviteModal">+ 邀请入驻</button>
        </div>

        <!-- 搜索框 -->
        <div class="search-section">
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input 
              type="text" 
              v-model="searchKeyword"
              @input="handleSearch"
              placeholder="搜索向导姓名/城市" 
              class="search-input"
            />
            <button v-if="searchKeyword" class="clear-btn" @click="clearSearch">✕</button>
          </div>
        </div>

        <!-- 筛选栏 -->
        <div class="filter-bar">
          <div class="filter-left">
            <div class="city-filter">
              <span class="filter-icon">📍</span>
              <select v-model="selectedCity" @change="handleFilterChange" class="city-select">
                <option value="">全部城市</option>
                <option value="东京">东京</option>
                <option value="大阪">大阪</option>
                <option value="京都">京都</option>
                <option value="北海道">北海道</option>
                <option value="冲绳">冲绳</option>
                <option value="深圳">深圳</option>
                <option value="广州">广州</option>
              </select>
              <span class="select-arrow">▼</span>
            </div>
            <div class="guide-count">
              共<span class="count">{{ filteredGuides.length }}</span>位常用向导
            </div>
          </div>
          <div class="filter-right">
            <span class="view-all" @click="showAll">去选择 →</span>
          </div>
        </div>

        <!-- 排序和视图切换 -->
        <div class="toolbar">
          <div class="sort-options">
            <span class="sort-label">排序：</span>
            <button 
              v-for="option in sortOptions" 
              :key="option.value"
              :class="['sort-btn', { active: currentSort === option.value }]"
              @click="handleSort(option.value)"
            >
              {{ option.label }}
            </button>
          </div>
          <div class="view-toggle">
            <button :class="['view-btn', { active: viewMode === 'grid' }]" @click="viewMode = 'grid'">▦</button>
            <button :class="['view-btn', { active: viewMode === 'list' }]" @click="viewMode = 'list'">☰</button>
          </div>
        </div>

        <!-- 向导卡片列表 - 网格视图 -->
        <div v-if="viewMode === 'grid'" class="guide-list grid-view">
          <div 
            v-for="(guide, index) in filteredGuides" 
            :key="index" 
            class="guide-card"
            @mouseenter="hoveredIndex = index"
            @mouseleave="hoveredIndex = -1"
          >
            <div class="guide-avatar-wrapper">
              <img :src="guide.avatar" :alt="guide.name" class="guide-avatar" />
              <span v-if="guide.online" class="online-badge"></span>
            </div>
            <div class="guide-info">
              <div class="guide-header">
                <div class="guide-identity">
                  <span class="guide-name">{{ guide.name }}</span>
                  <span :class="['guide-level', guide.levelClass]">{{ guide.level }}</span>
                </div>
                <span class="guide-city">📍{{ guide.city }}</span>
              </div>
              <div class="guide-tags">
                <span v-for="(tag, i) in guide.tags" :key="i" class="tag">{{ tag }}</span>
              </div>
              <div class="guide-contact">
                <span class="contact-label">最近联系：</span>
                <span class="contact-time">{{ guide.lastContact }}</span>
              </div>
              <div class="guide-actions">
                <button class="action-btn chat" @click="handleInquiry(guide)">
                  <span class="btn-icon">💬</span>
                  询价
                </button>
                <button class="action-btn order" @click="handleOrder(guide)">
                  <span class="btn-icon">📋</span>
                  指定下单
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 向导列表 - 列表视图 -->
        <div v-else class="guide-list list-view">
          <div class="list-header">
            <span class="col-avatar">头像</span>
            <span class="col-name">姓名</span>
            <span class="col-level">等级</span>
            <span class="col-city">城市</span>
            <span class="col-contact">最近联系</span>
            <span class="col-actions">操作</span>
          </div>
          <div 
            v-for="(guide, index) in filteredGuides" 
            :key="index" 
            class="list-item"
          >
            <div class="col-avatar">
              <img :src="guide.avatar" :alt="guide.name" class="guide-avatar-small" />
            </div>
            <span class="col-name">{{ guide.name }}</span>
            <span :class="['col-level', guide.levelClass]">{{ guide.level }}</span>
            <span class="col-city">{{ guide.city }}</span>
            <span class="col-contact">{{ guide.lastContact }}</span>
            <div class="col-actions">
              <button class="action-btn-small chat" @click="handleInquiry(guide)">询价</button>
              <button class="action-btn-small order" @click="handleOrder(guide)">下单</button>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-if="filteredGuides.length === 0" class="empty-state">
          <div class="empty-icon">👥</div>
          <p class="empty-text">暂无符合条件的向导</p>
          <p class="empty-hint">试试调整筛选条件或搜索关键词</p>
          <button class="invite-btn-small" @click="showInviteModal">+ 邀请入驻</button>
        </div>

        <!-- 分页 -->
        <div v-if="filteredGuides.length > 0" class="pagination">
          <button class="page-btn prev" :disabled="currentPage === 1" @click="prevPage">‹</button>
          <button 
            v-for="page in totalPages" 
            :key="page"
            :class="['page-btn', { active: currentPage === page }]"
            @click="goToPage(page)"
          >
            {{ page }}
          </button>
          <button class="page-btn next" :disabled="currentPage === totalPages" @click="nextPage">›</button>
        </div>
      </main>
    </div>

    <!-- 询价弹窗 -->
    <div v-if="showInquiryModal" class="modal-overlay" @click.self="closeInquiryModal">
      <div class="modal inquiry-modal">
        <div class="modal-header">
          <h3>向 {{ selectedGuide?.name }} 询价</h3>
          <button class="close-btn" @click="closeInquiryModal">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>行程类型</label>
            <select v-model="inquiryForm.tripType" class="form-select">
              <option value="charter">包车服务</option>
              <option value="airport">接送机</option>
              <option value="custom">定制行程</option>
            </select>
          </div>
          <div class="form-group">
            <label>行程日期</label>
            <input type="date" v-model="inquiryForm.date" class="form-input" />
          </div>
          <div class="form-group">
            <label>行程天数</label>
            <input type="number" v-model="inquiryForm.days" min="1" class="form-input" />
          </div>
          <div class="form-group">
            <label>人数</label>
            <input type="number" v-model="inquiryForm.persons" min="1" class="form-input" />
          </div>
          <div class="form-group">
            <label>备注</label>
            <textarea v-model="inquiryForm.remark" class="form-textarea" placeholder="请输入您的需求..."></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-cancel" @click="closeInquiryModal">取消</button>
          <button class="btn-primary" @click="submitInquiry">发送询价</button>
        </div>
      </div>
    </div>

    <!-- 下单确认弹窗 -->
    <div v-if="showOrderModal" class="modal-overlay" @click.self="closeOrderModal">
      <div class="modal order-modal">
        <div class="modal-header">
          <h3>确认向 {{ selectedGuide?.name }} 下单</h3>
          <button class="close-btn" @click="closeOrderModal">✕</button>
        </div>
        <div class="modal-body">
          <div class="guide-summary">
            <img :src="selectedGuide?.avatar" :alt="selectedGuide?.name" class="guide-avatar-modal" />
            <div class="guide-detail">
              <p class="guide-name-large">{{ selectedGuide?.name }}</p>
              <p class="guide-level-text">{{ selectedGuide?.level }} · {{ selectedGuide?.city }}</p>
            </div>
          </div>
          <div class="order-notice">
            <p class="notice-title">⚠️ 下单须知</p>
            <ul class="notice-list">
              <li>下单后向导将在24小时内响应</li>
              <li>如向导超时未响应，系统将自动取消订单</li>
              <li>订单费用将在向导确认后从余额中扣除</li>
            </ul>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-cancel" @click="closeOrderModal">取消</button>
          <button class="btn-primary" @click="confirmOrder">确认下单</button>
        </div>
      </div>
    </div>

    <!-- 邀请入驻弹窗 -->
    <div v-if="showInviteModalFlag" class="modal-overlay" @click.self="closeInviteModal">
      <div class="modal invite-modal">
        <div class="modal-header">
          <h3>邀请向导入驻</h3>
          <button class="close-btn" @click="closeInviteModal">✕</button>
        </div>
        <div class="modal-body">
          <div class="invite-tabs">
            <button 
              :class="['tab-btn', { active: inviteTab === 'link' }]"
              @click="inviteTab = 'link'"
            >
              链接邀请
            </button>
            <button 
              :class="['tab-btn', { active: inviteTab === 'code' }]"
              @click="inviteTab = 'code'"
            >
              邀请码
            </button>
          </div>
          <div v-if="inviteTab === 'link'" class="invite-content">
            <p class="invite-desc">复制以下链接发送给向导进行邀请</p>
            <div class="invite-link-box">
              <input type="text" :value="inviteLink" readonly class="invite-link-input" />
              <button class="copy-btn" @click="copyLink">复制</button>
            </div>
          </div>
          <div v-else class="invite-content">
            <p class="invite-desc">将以下邀请码发送给向导</p>
            <div class="invite-code-box">
              <span class="invite-code">{{ inviteCode }}</span>
              <button class="copy-btn" @click="copyCode">复制</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast 提示 -->
    <transition name="toast">
      <div v-if="toast.show" :class="['toast', toast.type]">
        {{ toast.message }}
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'MyFavoritesGuidePage',
  data() {
    return {
      searchKeyword: '',
      selectedCity: '',
      currentSort: 'default',
      viewMode: 'grid',
      currentPage: 1,
      pageSize: 8,
      hoveredIndex: -1,
      showInquiryModal: false,
      showOrderModal: false,
      showInviteModalFlag: false,
      inviteTab: 'link',
      selectedGuide: null,
      inviteLink: 'https://xiaoyun.com/invite/guide?code=XY20241205ABC',
      inviteCode: 'XY20241205ABC',
      inquiryForm: {
        tripType: 'charter',
        date: '',
        days: 1,
        persons: 1,
        remark: ''
      },
      sortOptions: [
        { label: '默认', value: 'default' },
        { label: '最近联系', value: 'contact' },
        { label: '等级', value: 'level' }
      ],
      toast: {
        show: false,
        message: '',
        type: 'success'
      },
      guideList: [
        {
          name: '张三',
          level: 'V3 优质向导',
          levelClass: 'level-v3',
          city: '深圳',
          lastContact: '2小时前',
          comment: '服务态度很好，熟悉当地景点',
          tags: ['熟悉景点', '粤语', '英语'],
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
          online: true
        },
        {
          name: '李四',
          level: 'V2 新锐向导',
          levelClass: 'level-v2',
          city: '广州',
          lastContact: '昨天',
          comment: '沟通顺畅，准时到达',
          tags: ['美食达人', '普通话'],
          avatar: 'https://randomuser.me/api/portraits/women/17.jpg',
          online: false
        },
        {
          name: '王五',
          level: 'V3 优质向导',
          levelClass: 'level-v3',
          city: '深圳',
          lastContact: '3天前',
          comment: '非常专业，强烈推荐',
          tags: ['摄影指导', '英语', '日语'],
          avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
          online: true
        },
        {
          name: '赵六',
          level: 'V4 超级向导',
          levelClass: 'level-v4',
          city: '东京',
          lastContact: '1周前',
          comment: '日语流利，讲解精彩',
          tags: ['日语精通', '商务接待', '美食'],
          avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
          online: false
        },
        {
          name: '钱七',
          level: 'V2 新锐向导',
          levelClass: 'level-v2',
          city: '大阪',
          lastContact: '2周前',
          comment: '人很热情，路线安排合理',
          tags: ['购物攻略', '日语'],
          avatar: 'https://randomuser.me/api/portraits/men/55.jpg',
          online: false
        },
        {
          name: '孙八',
          level: 'V3 优质向导',
          levelClass: 'level-v3',
          city: '京都',
          lastContact: '3周前',
          comment: '历史知识丰富',
          tags: ['历史讲解', '日语', '茶道'],
          avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
          online: true
        },
        {
          name: '周九',
          level: 'V2 新锐向导',
          levelClass: 'level-v2',
          city: '北海道',
          lastContact: '1月前',
          comment: '冬季行程安排妥当',
          tags: ['滑雪', '温泉', '日语'],
          avatar: 'https://randomuser.me/api/portraits/men/67.jpg',
          online: false
        },
        {
          name: '吴十',
          level: 'V3 优质向导',
          levelClass: 'level-v3',
          city: '冲绳',
          lastContact: '2月前',
          comment: '海边行程经验丰富',
          tags: ['海岛游', '潜水', '日语'],
          avatar: 'https://randomuser.me/api/portraits/women/33.jpg',
          online: false
        },
        {
          name: '陈十一',
          level: 'V2 新锐向导',
          levelClass: 'level-v2',
          city: '东京',
          lastContact: '2月前',
          comment: '交通路线熟悉',
          tags: ['地铁达人', '日语'],
          avatar: 'https://randomuser.me/api/portraits/men/12.jpg',
          online: false
        },
        {
          name: '林十二',
          level: 'V3 优质向导',
          levelClass: 'level-v3',
          city: '深圳',
          lastContact: '3月前',
          comment: '服务周到细致',
          tags: ['亲子游', '粤语', '英语'],
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
          online: false
        },
        {
          name: '黄十三',
          level: 'V4 超级向导',
          levelClass: 'level-v4',
          city: '广州',
          lastContact: '3月前',
          comment: '高端定制经验丰富',
          tags: ['高端定制', '粤语', '英语'],
          avatar: 'https://randomuser.me/api/portraits/men/77.jpg',
          online: true
        },
        {
          name: '周十四',
          level: 'V2 新锐向导',
          levelClass: 'level-v2',
          city: '深圳',
          lastContact: '4月前',
          comment: '年轻有活力',
          tags: ['网红打卡', '摄影'],
          avatar: 'https://randomuser.me/api/portraits/women/55.jpg',
          online: false
        }
      ]
    }
  },
  computed: {
    filteredGuides() {
      let result = [...this.guideList]
      
      // 搜索过滤
      if (this.searchKeyword) {
        const keyword = this.searchKeyword.toLowerCase()
        result = result.filter(guide => 
          guide.name.toLowerCase().includes(keyword) ||
          guide.city.toLowerCase().includes(keyword) ||
          guide.tags.some(tag => tag.toLowerCase().includes(keyword))
        )
      }
      
      // 城市筛选
      if (this.selectedCity) {
        result = result.filter(guide => guide.city === this.selectedCity)
      }
      
      // 排序
      if (this.currentSort === 'contact') {
        const order = { '刚刚': 0, '1分钟前': 1, '5分钟前': 2, '10分钟前': 3, '30分钟前': 4, '1小时前': 5, '2小时前': 6, '昨天': 7, '3天前': 8, '1周前': 9, '2周前': 10, '3周前': 11, '1月前': 12, '2月前': 13, '3月前': 14, '4月前': 15 }
        result.sort((a, b) => (order[a.lastContact] || 99) - (order[b.lastContact] || 99))
      } else if (this.currentSort === 'level') {
        result.sort((a, b) => {
          const levelOrder = { 'V1 注册用户': 1, 'V2 新锐向导': 2, 'V3 优质向导': 3, 'V4 超级向导': 4 }
          return (levelOrder[b.level] || 0) - (levelOrder[a.level] || 0)
        })
      }
      
      return result
    },
    totalPages() {
      return Math.ceil(this.filteredGuides.length / this.pageSize)
    },
    paginatedGuides() {
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      return this.filteredGuides.slice(start, end)
    }
  },
  methods: {
    goBack() {
      window.history.back()
    },
    handleSearch() {
      this.currentPage = 1
    },
    clearSearch() {
      this.searchKeyword = ''
      this.currentPage = 1
    },
    handleFilterChange() {
      this.currentPage = 1
    },
    handleSort(value) {
      this.currentSort = value
      this.currentPage = 1
    },
    showAll() {
      this.selectedCity = ''
      this.searchKeyword = ''
      this.currentSort = 'default'
      this.currentPage = 1
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
      }
    },
    goToPage(page) {
      this.currentPage = page
    },
    handleInquiry(guide) {
      this.selectedGuide = guide
      this.showInquiryModal = true
    },
    handleOrder(guide) {
      this.selectedGuide = guide
      this.showOrderModal = true
    },
    closeInquiryModal() {
      this.showInquiryModal = false
      this.inquiryForm = {
        tripType: 'charter',
        date: '',
        days: 1,
        persons: 1,
        remark: ''
      }
    },
    closeOrderModal() {
      this.showOrderModal = false
    },
    submitInquiry() {
      this.showToast('询价已发送，向导将尽快回复', 'success')
      this.closeInquiryModal()
    },
    confirmOrder() {
      this.showToast(`已向 ${this.selectedGuide.name} 发送订单请求`, 'success')
      this.closeOrderModal()
    },
    showInviteModal() {
      this.showInviteModalFlag = true
    },
    closeInviteModal() {
      this.showInviteModalFlag = false
    },
    copyLink() {
      navigator.clipboard.writeText(this.inviteLink).then(() => {
        this.showToast('链接已复制到剪贴板', 'success')
      })
    },
    copyCode() {
      navigator.clipboard.writeText(this.inviteCode).then(() => {
        this.showToast('邀请码已复制到剪贴板', 'success')
      })
    },
    showToast(message, type = 'success') {
      this.toast.message = message
      this.toast.type = type
      this.toast.show = true
      setTimeout(() => {
        this.toast.show = false
      }, 3000)
    }
  }
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.guide-library-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* 顶部导航栏 */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
  height: 60px;
  background-color: #fff;
  border-bottom: 1px solid #e8e8e8;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 40px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo-icon {
  font-size: 24px;
}

.logo-text {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.nav-menu {
  display: flex;
  gap: 24px;
}

.nav-item {
  font-size: 14px;
  color: #666;
  text-decoration: none;
  transition: color 0.3s;
}

.nav-item:hover,
.nav-item.active {
  color: #1890ff;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 14px;
  color: #666;
}

.balance {
  color: #333;
}

.my-orders {
  color: #666;
  text-decoration: none;
}

.vip-badge {
  color: #faad14;
  background-color: #fffbe6;
  border: 1px solid #ffe58f;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.divider {
  color: #d9d9d9;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

/* 主容器 */
.main-container {
  display: flex;
  padding-top: 60px;
  min-height: 100vh;
}

/* 左侧侧边栏 */
.sidebar {
  width: 200px;
  background-color: #fff;
  border-right: 1px solid #e8e8e8;
  padding: 16px 0;
  position: fixed;
  left: 0;
  top: 60px;
  bottom: 0;
  overflow-y: auto;
}

.menu-section {
  border-bottom: 1px solid #f0f0f0;
  padding: 8px 0;
}

.menu-section:last-child {
  border-bottom: none;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 10px 20px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 14px;
  color: #333;
}

.menu-item:hover {
  background-color: #f5f5f5;
}

.menu-item.active {
  background-color: #722ed1;
  color: #fff;
  border-right: none;
}

.menu-icon {
  width: 20px;
  margin-right: 12px;
  font-size: 14px;
}

.menu-text {
  flex: 1;
}

.arrow {
  font-size: 12px;
  color: #999;
}

.menu-item.active .arrow {
  color: #fff;
}

.menu-sub-item {
  padding: 8px 20px 8px 52px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.menu-sub-item:hover {
  color: #1890ff;
}

/* 主内容区 */
.main-content {
  flex: 1;
  margin-left: 200px;
  padding: 24px 32px;
}

/* 页面标题栏 */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.back-btn {
  background: none;
  border: none;
  font-size: 14px;
  color: #1890ff;
  cursor: pointer;
  margin-right: 16px;
}

.back-btn:hover {
  text-decoration: underline;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.invite-btn {
  padding: 8px 20px;
  background: linear-gradient(135deg, #722ed1 0%, #531dab 100%);
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.3s;
}

.invite-btn:hover {
  opacity: 0.9;
}

/* 搜索框 */
.search-section {
  margin-bottom: 20px;
}

.search-box {
  display: flex;
  align-items: center;
  max-width: 400px;
  padding: 12px 16px;
  background-color: #fff;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  transition: border-color 0.3s;
}

.search-box:focus-within {
  border-color: #722ed1;
}

.search-icon {
  margin-right: 12px;
  font-size: 16px;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  color: #333;
  background: transparent;
}

.search-input::placeholder {
  color: #bfbfbf;
}

.clear-btn {
  background: none;
  border: none;
  color: #999;
  cursor: pointer;
  font-size: 14px;
  padding: 4px;
}

.clear-btn:hover {
  color: #666;
}

/* 筛选栏 */
.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background-color: #fff;
  border-radius: 8px;
  margin-bottom: 16px;
}

.filter-left {
  display: flex;
  align-items: center;
  gap: 24px;
}

.city-filter {
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
}

.filter-icon {
  font-size: 14px;
}

.city-select {
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  padding: 6px 28px 6px 12px;
  font-size: 14px;
  color: #333;
  background: #fff;
  cursor: pointer;
  appearance: none;
  min-width: 120px;
}

.city-select:focus {
  outline: none;
  border-color: #722ed1;
}

.select-arrow {
  position: absolute;
  right: 10px;
  font-size: 10px;
  color: #999;
  pointer-events: none;
}

.guide-count {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #666;
}

.guide-count .count {
  color: #722ed1;
  font-weight: 600;
}

.view-all {
  color: #1890ff;
  cursor: pointer;
  font-size: 14px;
}

.view-all:hover {
  text-decoration: underline;
}

/* 工具栏 */
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.sort-options {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sort-label {
  font-size: 14px;
  color: #666;
}

.sort-btn {
  padding: 4px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.sort-btn:hover {
  border-color: #722ed1;
  color: #722ed1;
}

.sort-btn.active {
  background: #722ed1;
  border-color: #722ed1;
  color: #fff;
}

.view-toggle {
  display: flex;
  gap: 4px;
}

.view-btn {
  width: 32px;
  height: 32px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.view-btn:hover {
  border-color: #722ed1;
  color: #722ed1;
}

.view-btn.active {
  background: #722ed1;
  border-color: #722ed1;
  color: #fff;
}

/* 向导卡片列表 - 网格视图 */
.guide-list.grid-view {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 16px;
}

.guide-card {
  display: flex;
  gap: 16px;
  background-color: #fff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: all 0.3s;
  border: 2px solid transparent;
}

.guide-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: #722ed1;
}

.guide-avatar-wrapper {
  position: relative;
  width: 60px;
  height: 60px;
  flex-shrink: 0;
}

.guide-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
}

.online-badge {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background-color: #52c41a;
  border: 2px solid #fff;
  border-radius: 50%;
}

.guide-info {
  flex: 1;
  min-width: 0;
}

.guide-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.guide-identity {
  display: flex;
  align-items: center;
  gap: 8px;
}

.guide-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.guide-level {
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 4px;
}

.level-v2 {
  color: #52c41a;
  background-color: #f6ffed;
}

.level-v3 {
  color: #722ed1;
  background-color: #f9f0ff;
}

.level-v4 {
  color: #fa8c16;
  background-color: #fff7e6;
}

.guide-city {
  font-size: 13px;
  color: #999;
}

.guide-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}

.tag {
  font-size: 11px;
  color: #666;
  background-color: #f5f5f5;
  padding: 2px 8px;
  border-radius: 4px;
}

.guide-contact {
  font-size: 13px;
  color: #666;
  margin-bottom: 12px;
}

.contact-label {
  color: #999;
}

.guide-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s;
}

.action-btn.chat {
  background-color: #fff;
  border: 1px solid #722ed1;
  color: #722ed1;
}

.action-btn.chat:hover {
  background-color: #722ed1;
  color: #fff;
}

.action-btn.order {
  background-color: #722ed1;
  border: 1px solid #722ed1;
  color: #fff;
}

.action-btn.order:hover {
  background-color: #531dab;
  border-color: #531dab;
}

.btn-icon {
  font-size: 14px;
}

/* 列表视图 */
.guide-list.list-view {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}

.list-header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #fafafa;
  border-bottom: 1px solid #f0f0f0;
  font-size: 13px;
  color: #666;
  font-weight: 500;
}

.list-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.3s;
}

.list-item:last-child {
  border-bottom: none;
}

.list-item:hover {
  background: #f9f9f9;
}

.col-avatar {
  width: 60px;
}

.guide-avatar-small {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.col-name {
  flex: 1;
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.col-level {
  width: 100px;
  font-size: 12px;
}

.col-city {
  width: 80px;
  font-size: 13px;
  color: #666;
}

.col-contact {
  width: 100px;
  font-size: 13px;
  color: #999;
}

.col-actions {
  width: 140px;
  display: flex;
  gap: 8px;
}

.action-btn-small {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.action-btn-small.chat {
  background: #fff;
  border: 1px solid #722ed1;
  color: #722ed1;
}

.action-btn-small.chat:hover {
  background: #722ed1;
  color: #fff;
}

.action-btn-small.order {
  background: #722ed1;
  border: 1px solid #722ed1;
  color: #fff;
}

.action-btn-small.order:hover {
  background: #531dab;
  border-color: #531dab;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: #fff;
  border-radius: 8px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-text {
  font-size: 16px;
  color: #333;
  margin-bottom: 8px;
}

.empty-hint {
  font-size: 14px;
  color: #999;
  margin-bottom: 20px;
}

.invite-btn-small {
  padding: 8px 16px;
  background: #722ed1;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
}

.invite-btn-small:hover {
  background: #531dab;
}

/* 分页 */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
}

.page-btn {
  min-width: 32px;
  height: 32px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.page-btn:hover:not(:disabled) {
  border-color: #722ed1;
  color: #722ed1;
}

.page-btn.active {
  background: #722ed1;
  border-color: #722ed1;
  color: #fff;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  background: #fff;
  border-radius: 12px;
  width: 90%;
  max-width: 480px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #f0f0f0;
}

.modal-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 20px;
  color: #999;
  cursor: pointer;
}

.close-btn:hover {
  color: #666;
}

.modal-body {
  padding: 24px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid #f0f0f0;
}

.btn-cancel {
  padding: 8px 20px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  background: #fff;
  font-size: 14px;
  color: #666;
  cursor: pointer;
}

.btn-cancel:hover {
  border-color: #722ed1;
  color: #722ed1;
}

.btn-primary {
  padding: 8px 20px;
  border: none;
  border-radius: 6px;
  background: linear-gradient(135deg, #722ed1 0%, #531dab 100%);
  font-size: 14px;
  color: #fff;
  cursor: pointer;
}

.btn-primary:hover {
  opacity: 0.9;
}

/* 表单样式 */
.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  font-size: 14px;
  color: #333;
  margin-bottom: 8px;
}

.form-select,
.form-input,
.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  font-size: 14px;
  color: #333;
}

.form-select:focus,
.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: #722ed1;
}

.form-textarea {
  min-height: 100px;
  resize: vertical;
}

/* 订单确认弹窗 */
.guide-summary {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: #f9f9f9;
  border-radius: 8px;
  margin-bottom: 16px;
}

.guide-avatar-modal {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
}

.guide-name-large {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.guide-level-text {
  font-size: 14px;
  color: #666;
}

.order-notice {
  background: #fffbe6;
  border: 1px solid #ffe58f;
  border-radius: 8px;
  padding: 16px;
}

.notice-title {
  font-size: 14px;
  font-weight: 600;
  color: #d48806;
  margin-bottom: 12px;
}

.notice-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.notice-list li {
  font-size: 13px;
  color: #8c6d1f;
  line-height: 1.8;
  position: relative;
  padding-left: 16px;
}

.notice-list li::before {
  content: '•';
  position: absolute;
  left: 4px;
}

/* 邀请弹窗 */
.invite-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.tab-btn {
  flex: 1;
  padding: 10px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  background: #fff;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.tab-btn.active {
  border-color: #722ed1;
  color: #722ed1;
  background: #f9f0ff;
}

.invite-desc {
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
}

.invite-link-box,
.invite-code-box {
  display: flex;
  gap: 8px;
}

.invite-link-input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  font-size: 14px;
  color: #333;
  background: #f5f5f5;
}

.invite-code-box {
  justify-content: center;
  align-items: center;
}

.invite-code {
  font-size: 24px;
  font-weight: 600;
  color: #722ed1;
  letter-spacing: 4px;
}

.copy-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  background: #722ed1;
  font-size: 14px;
  color: #fff;
  cursor: pointer;
}

.copy-btn:hover {
  background: #531dab;
}

/* Toast */
.toast {
  position: fixed;
  top: 80px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  color: #fff;
  z-index: 2000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.toast.success {
  background: #52c41a;
}

.toast.error {
  background: #ff4d4f;
}

.toast.info {
  background: #1890ff;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-20px);
}

/* 响应式 */
@media (max-width: 1200px) {
  .guide-list.grid-view {
    grid-template-columns: 1fr;
  }
}
</style>
