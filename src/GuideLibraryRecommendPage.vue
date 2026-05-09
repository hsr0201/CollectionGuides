<template>
  <div class="guide-library-page">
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
      <aside class="sidebar">
        <div class="menu-section">
          <div class="menu-item">
            <span class="menu-icon">⭐</span>
            <span class="menu-text">星标向导</span>
          </div>
          <div class="menu-item active">
            <span class="menu-icon">👥</span>
            <span class="menu-text">常用向导库</span>
          </div>
        </div>
      </aside>

      <main class="main-content">
        <div class="page-header">
          <div class="header-left">
            <button class="back-btn" @click="goBack">← 返回</button>
            <h1 class="page-title">常用向导库</h1>
          </div>
          <button class="invite-btn" @click="showToast('邀请入驻功能演示中', 'info')">+ 邀请入驻</button>
        </div>

        <div class="search-section">
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input
              type="text"
              v-model="searchKeyword"
              placeholder="搜索向导姓名/城市"
              class="search-input"
              @input="currentPage = 1"
            />
            <button v-if="searchKeyword" class="clear-btn" @click="clearSearch">✕</button>
          </div>
        </div>

        <div class="filter-bar">
          <div class="filter-left">
            <div class="city-filter" :class="{ 'debug-open': isDebugState('dropdown-open') }">
              <span class="filter-icon">📍</span>
              <select v-model="selectedCity" class="city-select" @change="currentPage = 1">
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
              <div v-if="debugScreenshot && isDebugState('dropdown-open')" class="debug-city-options">
                <div class="debug-city-option">全部城市</div>
                <div class="debug-city-option">东京</div>
                <div class="debug-city-option">大阪</div>
              </div>
            </div>
            <div class="guide-count">
              共<span class="count">{{ filteredGuides.length }}</span>位常用向导
            </div>
          </div>
          <div class="filter-right">
            <span class="view-all" @click="showAll">去选择向导 →</span>
          </div>
        </div>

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

        <!-- 推荐加入常用库（服务过但未入库；无可用推荐时展示空状态） -->
        <div v-if="showRecommendSection" class="recommend-card">
          <div class="recommend-header">
            <div class="recommend-heading">
              <h2 class="recommend-title">
                <span class="recommend-title-icon" aria-hidden="true">✨</span>
                推荐加入
              </h2>
              <p v-if="recommendedGuides.length" class="recommend-subtitle">
                这些向导曾为您服务但尚未加入常用向导库，添加后下次发单可优先邀请报价。
              </p>
              <p v-else class="recommend-subtitle recommend-subtitle--muted">
                曾为您服务过的向导若未在下方库中，会出现在此处供您一键加入。
              </p>
            </div>
            <span
              :class="['recommend-count-pill', { 'recommend-count-pill--zero': recommendableCount === 0 }]"
            >
              共 {{ recommendableCount }} 位可推荐
            </span>
          </div>

          <div v-if="recommendedGuides.length" class="recommend-list">
            <div v-for="guide in recommendedGuides" :key="guide.name" class="recommend-item">
              <div class="recommend-left">
                <div class="recommend-avatar-wrap">
                  <img :src="guide.avatar" :alt="guide.name" class="recommend-avatar" />
                </div>
                <div class="recommend-info">
                  <div class="recommend-name-row">
                    <span class="recommend-name">{{ guide.name }}</span>
                    <span :class="['guide-level', guide.levelClass]">{{ guide.level }}</span>
                  </div>
                  <div class="recommend-meta-row">
                    <span class="recommend-city">📍 {{ guide.city }}</span>
                    <span class="recommend-dot">·</span>
                    <span class="recommend-times">服务 {{ guide.serviceTimes }} 次</span>
                    <span class="recommend-dot">·</span>
                    <span class="recommend-last">最近 {{ guide.lastService }}</span>
                  </div>
                </div>
              </div>
              <button type="button" class="recommend-add-btn" @click="addToGuideLibrary(guide)">
                加入常用库
              </button>
            </div>
          </div>

          <div v-else class="recommend-empty" aria-live="polite">
            <div class="recommend-empty-visual" aria-hidden="true">
              <span class="recommend-empty-icon">📭</span>
            </div>
            <p class="recommend-empty-title">暂无可推荐的向导</p>
            <p class="recommend-empty-desc">
              曾为您服务过的向导均已加入常用向导库；若有新的行程服务，符合资格的向导会再次出现在这里。
            </p>
          </div>
        </div>

        <div v-if="viewMode === 'grid'" class="guide-list grid-view">
          <div v-for="(guide, index) in paginatedGuides" :key="index" class="guide-card">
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
                <button class="action-btn chat" @click="showToast(`已向 ${guide.name} 发起询价（演示）`, 'success')">
                  <span class="btn-icon">💬</span>
                  询价
                </button>
                <button class="action-btn order" @click="showToast(`已向 ${guide.name} 发起指定向导下单（演示）`, 'success')">
                  <span class="btn-icon">📋</span>
                  指定向导下单
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="guide-list list-view">
          <div class="list-header">
            <span class="col-avatar">头像</span>
            <span class="col-name">姓名</span>
            <span class="col-level">等级</span>
            <span class="col-city">城市</span>
            <span class="col-contact">最近联系</span>
            <span class="col-actions">操作</span>
          </div>
          <div v-for="(guide, index) in paginatedGuides" :key="index" class="list-item">
            <div class="col-avatar">
              <img :src="guide.avatar" :alt="guide.name" class="guide-avatar-small" />
            </div>
            <span class="col-name">{{ guide.name }}</span>
            <span :class="['col-level', guide.levelClass]">{{ guide.level }}</span>
            <span class="col-city">{{ guide.city }}</span>
            <span class="col-contact">{{ guide.lastContact }}</span>
            <div class="col-actions">
              <button class="action-btn-small chat" @click="showToast(`已向 ${guide.name} 发起询价（演示）`, 'success')">询价</button>
              <button class="action-btn-small order" @click="showToast(`已向 ${guide.name} 发起指定向导下单（演示）`, 'success')">指定向导下单</button>
            </div>
          </div>
        </div>

        <div v-if="filteredGuides.length === 0" class="empty-state">
          <div class="empty-icon">👥</div>
          <p class="empty-text">暂无符合条件的向导</p>
          <p class="empty-hint">试试调整筛选条件或搜索关键词</p>
        </div>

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

    <transition name="toast">
      <div v-if="toast.show" :class="['toast', toast.type]">
        {{ toast.message }}
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'GuideLibraryRecommendPage',
  props: {
    debugScreenshot: {
      type: Boolean,
      default: false
    },
    debugStates: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      searchKeyword: '',
      selectedCity: '',
      currentSort: 'default',
      viewMode: 'grid',
      currentPage: 1,
      pageSize: 8,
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
      // 已在常用向导库中的向导（示例）
      guideList: [
        {
          name: '张三',
          level: 'V3 优质向导',
          levelClass: 'level-v3',
          city: '深圳',
          lastContact: '2小时前',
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
          tags: ['美食达人', '普通话'],
          avatar: 'https://randomuser.me/api/portraits/women/17.jpg',
          online: false
        },
        {
          name: '赵六',
          level: 'V4 超级向导',
          levelClass: 'level-v4',
          city: '东京',
          lastContact: '1周前',
          tags: ['日语精通', '商务接待', '美食'],
          avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
          online: false
        }
      ],
      // 服务过该用户的向导（但未入库），用于推荐加入区块
      servedGuides: [
        {
          name: '刘一',
          level: 'V3 优质向导',
          levelClass: 'level-v3',
          city: '东京',
          serviceTimes: 6,
          lastService: '2周前',
          tags: ['商务接待', '日语', '英语'],
          avatar: 'https://randomuser.me/api/portraits/men/14.jpg',
          online: true
        },
        {
          name: '沈二',
          level: 'V2 新锐向导',
          levelClass: 'level-v2',
          city: '大阪',
          serviceTimes: 3,
          lastService: '1月前',
          tags: ['购物攻略', '日语'],
          avatar: 'https://randomuser.me/api/portraits/women/41.jpg',
          online: false
        },
        {
          name: '许三',
          level: 'V4 超级向导',
          levelClass: 'level-v4',
          city: '京都',
          serviceTimes: 4,
          lastService: '3周前',
          tags: ['历史讲解', '茶道', '日语'],
          avatar: 'https://randomuser.me/api/portraits/men/9.jpg',
          online: true
        },
        {
          name: '唐四',
          level: 'V3 优质向导',
          levelClass: 'level-v3',
          city: '冲绳',
          serviceTimes: 2,
          lastService: '2月前',
          tags: ['海岛游', '亲子游'],
          avatar: 'https://randomuser.me/api/portraits/women/46.jpg',
          online: false
        }
      ]
    }
  },
  computed: {
    baseGuideList() {
      if (this.debugScreenshot && this.isDebugState('empty')) {
        return []
      }
      return this.guideList
    },
    /** 不在常用库中、可推荐的「曾服务」向导（完整列表，用于统计） */
    recommendableServedGuides() {
      const inLibrary = new Set(this.baseGuideList.map(g => g.name))
      return this.servedGuides.filter(g => !inLibrary.has(g.name))
    },
    /** 可推荐人数（与列表一致；截图 debugStates 含 recommend-empty 时强制为 0） */
    recommendableCount() {
      if (this.debugScreenshot && this.isDebugState('recommend-empty')) {
        return 0
      }
      return this.recommendableServedGuides.length
    },
    /** 有「曾服务」数据时展示推荐区块（含列表或空状态） */
    showRecommendSection() {
      return this.servedGuides.length > 0
    },
    recommendedGuides() {
      if (this.debugScreenshot && this.isDebugState('recommend-empty')) {
        return []
      }
      return this.recommendableServedGuides.slice(0, 4)
    },
    filteredGuides() {
      let result = [...this.baseGuideList]
      if (this.searchKeyword) {
        const keyword = this.searchKeyword.toLowerCase()
        result = result.filter(guide =>
          guide.name.toLowerCase().includes(keyword) || guide.city.toLowerCase().includes(keyword)
        )
      }
      if (this.selectedCity) {
        result = result.filter(guide => guide.city === this.selectedCity)
      }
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
      return Math.max(1, Math.ceil(this.filteredGuides.length / this.pageSize))
    },
    paginatedGuides() {
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      return this.filteredGuides.slice(start, end)
    }
  },
  methods: {
    isDebugState(state) {
      return this.debugScreenshot && this.debugStates.includes(state)
    },
    goBack() {
      window.history.back()
    },
    clearSearch() {
      this.searchKeyword = ''
      this.currentPage = 1
    },
    showAll() {
      this.selectedCity = ''
      this.searchKeyword = ''
      this.currentSort = 'default'
      this.currentPage = 1
    },
    handleSort(value) {
      this.currentSort = value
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
    addToGuideLibrary(guide) {
      const exists = this.guideList.some(g => g.name === guide.name)
      if (exists) {
        this.showToast('该向导已在常用向导库中', 'info')
        return
      }
      this.guideList.unshift({
        name: guide.name,
        level: guide.level,
        levelClass: guide.levelClass,
        city: guide.city,
        lastContact: '刚刚',
        tags: guide.tags || [],
        avatar: guide.avatar,
        online: !!guide.online
      })
      this.showToast(`已添加 ${guide.name} 到常用向导库`, 'success')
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

.main-container {
  display: flex;
  padding-top: 60px;
  min-height: 100vh;
}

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

.menu-item {
  display: flex;
  align-items: center;
  padding: 10px 20px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 14px;
  color: #333;
}

.menu-item.active {
  background-color: #722ed1;
  color: #fff;
}

.menu-icon {
  width: 20px;
  margin-right: 12px;
  font-size: 14px;
}

.menu-text {
  flex: 1;
}

.main-content {
  flex: 1;
  margin-left: 200px;
  padding: 24px 32px;
}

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

.clear-btn {
  background: none;
  border: none;
  color: #999;
  cursor: pointer;
  font-size: 14px;
  padding: 4px;
}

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

.city-filter.debug-open .city-select {
  border-color: #722ed1;
  box-shadow: 0 0 0 2px rgba(114, 46, 209, 0.15);
}

.debug-city-options {
  position: absolute;
  top: calc(100% + 6px);
  left: 24px;
  min-width: 120px;
  z-index: 20;
  background: #fff;
  border: 1px solid #722ed1;
  border-radius: 6px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  overflow: hidden;
}

.debug-city-option {
  padding: 8px 12px;
  font-size: 13px;
  color: #333;
}

.debug-city-option + .debug-city-option {
  border-top: 1px solid #f0f0f0;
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

.select-arrow {
  position: absolute;
  right: 10px;
  font-size: 10px;
  color: #999;
  pointer-events: none;
}

.guide-count {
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

.view-btn.active {
  background: #722ed1;
  border-color: #722ed1;
  color: #fff;
}

/* 推荐加入：强调区块，与下方列表区分 */
.recommend-card {
  position: relative;
  margin-bottom: 20px;
  padding: 20px 22px 18px;
  border-radius: 12px;
  border: 1px solid #ede7f6;
  background: linear-gradient(165deg, #faf8ff 0%, #ffffff 55%);
  box-shadow: 0 4px 14px rgba(114, 46, 209, 0.06);
}

.recommend-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 14px;
  bottom: 14px;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: linear-gradient(180deg, #9254de 0%, #722ed1 100%);
}

.recommend-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px 16px;
  margin-bottom: 16px;
  padding-left: 4px;
}

.recommend-heading {
  flex: 1;
  min-width: min(100%, 320px);
}

.recommend-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 700;
  color: #262626;
  letter-spacing: 0.02em;
}

.recommend-title-icon {
  font-size: 18px;
  line-height: 1;
  filter: grayscale(0.1);
}

.recommend-subtitle {
  margin: 0;
  max-width: 52em;
  font-size: 13px;
  line-height: 1.65;
  color: #8c8c8c;
}

.recommend-count-pill {
  flex-shrink: 0;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: #531dab;
  background: #f9f0ff;
  border: 1px solid #efdbff;
  white-space: nowrap;
}

.recommend-count-pill--zero {
  color: #8c8c8c;
  background: #fafafa;
  border-color: #f0f0f0;
}

.recommend-subtitle--muted {
  color: #bfbfbf;
}

/* 无可推荐向导时的空状态 */
.recommend-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 28px 20px 8px;
  margin-top: 4px;
  border-radius: 10px;
  border: 1px dashed #e8e0f5;
  background: rgba(255, 255, 255, 0.65);
}

.recommend-empty-visual {
  width: 64px;
  height: 64px;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: linear-gradient(145deg, #f5f0ff 0%, #faf8ff 100%);
  border: 1px solid #efdbff;
}

.recommend-empty-icon {
  font-size: 30px;
  line-height: 1;
  opacity: 0.9;
}

.recommend-empty-title {
  margin: 0 0 8px;
  font-size: 15px;
  font-weight: 600;
  color: #595959;
}

.recommend-empty-desc {
  margin: 0;
  max-width: 30rem;
  font-size: 13px;
  line-height: 1.7;
  color: #8c8c8c;
}

.recommend-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.recommend-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid #f0f0f0;
  background: #fff;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.recommend-item:hover {
  border-color: #d3adf7;
  box-shadow: 0 2px 10px rgba(114, 46, 209, 0.08);
}

.recommend-left {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
  flex: 1;
}

.recommend-avatar-wrap {
  flex-shrink: 0;
  padding: 2px;
  border-radius: 50%;
  background: linear-gradient(135deg, #d3adf7, #b37feb);
}

.recommend-avatar {
  display: block;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #fff;
}

.recommend-info {
  min-width: 0;
  flex: 1;
}

.recommend-name-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 6px;
}

.recommend-name {
  font-size: 15px;
  font-weight: 600;
  color: #262626;
}

.recommend-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
  font-size: 12px;
  color: #8c8c8c;
  line-height: 1.5;
}

.recommend-city {
  color: #595959;
}

.recommend-dot {
  color: #d9d9d9;
  user-select: none;
}

.recommend-add-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 36px;
  padding: 0 18px;
  border-radius: 8px;
  border: none;
  background: linear-gradient(180deg, #9254de 0%, #722ed1 100%);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(114, 46, 209, 0.35);
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease,
    filter 0.15s ease;
  flex: 0 0 auto;
}

.recommend-add-btn:hover {
  filter: brightness(1.05);
  box-shadow: 0 4px 12px rgba(114, 46, 209, 0.4);
}

.recommend-add-btn:active {
  transform: translateY(1px);
}

@media (max-width: 560px) {
  .recommend-card {
    padding: 16px 14px 14px;
  }

  .recommend-header {
    flex-direction: column;
    align-items: stretch;
  }

  .recommend-count-pill {
    align-self: flex-start;
  }

  .recommend-item {
    flex-direction: column;
    align-items: stretch;
  }

  .recommend-add-btn {
    width: 100%;
    justify-content: center;
  }
}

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
  border: 2px solid transparent;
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

.action-btn.order {
  background-color: #722ed1;
  border: 1px solid #722ed1;
  color: #fff;
}

.btn-icon {
  font-size: 14px;
}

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

.action-btn-small.order {
  background: #722ed1;
  border: 1px solid #722ed1;
  color: #fff;
}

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
}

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

.page-btn.active {
  background: #722ed1;
  border-color: #722ed1;
  color: #fff;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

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
</style>

