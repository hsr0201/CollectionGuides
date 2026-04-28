<template>
  <div class="guide-selection-page">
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
        <span class="balance">我的余额：¥0</span>
        <a href="#" class="my-orders">我的订单</a>
        <span class="divider">·</span>
        <a href="#" class="vip-link">开通直采通</a>
        <div class="user-info">
          <img src="https://i.pravatar.cc/64?img=12" alt="用户头像" class="avatar" />
          <span class="username">和世界「北...</span>
        </div>
      </div>
    </header>

    <!-- 步骤进度条 -->
    <div class="steps-container">
      <div class="steps">
        <div class="step-item completed">
          <div class="step-number">1</div>
          <div class="step-title">编辑行程</div>
        </div>
        <div class="step-line completed"></div>
        <div class="step-item completed">
          <div class="step-number">2</div>
          <div class="step-title">选车选服务</div>
        </div>
        <div class="step-line completed"></div>
        <div class="step-item completed">
          <div class="step-number">3</div>
          <div class="step-title">支付预估价</div>
        </div>
        <div class="step-line completed"></div>
        <div class="step-item active">
          <div class="step-number">4</div>
          <div class="step-title">选向导</div>
        </div>
      </div>
    </div>

    <!-- 页面标题 -->
    <div class="page-title-section">
      <h1 class="page-title">支付预估价，开始选向导</h1>
      <p class="page-subtitle">预计4小时完成报价，多退少补，未选到满意向导随时免费取消</p>
    </div>

    <!-- 面包屑 -->
    <div class="breadcrumb">
      <a href="#">← 首页</a>
      <span class="separator">/</span>
      <span>包车</span>
      <span class="separator">/</span>
      <span class="current">订单详情</span>
    </div>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 左侧内容 -->
      <div class="left-content">
        <!-- 向导响应中状态卡片 -->
        <div class="card status-card">
          <div class="status-header">
            <h2 class="status-title">向导响应中</h2>
            <p class="status-desc">您已支付成功，向导响应中</p>
            <p class="order-no">订单号 24107240851</p>
          </div>

          <!-- 进度时间轴 -->
          <div class="timeline">
            <div class="timeline-item completed">
              <div class="timeline-icon">📋</div>
              <div class="timeline-content">
                <div class="timeline-title">商户下单</div>
                <div class="timeline-time">2025/04/27 14:08</div>
              </div>
            </div>
            <div class="timeline-item active">
              <div class="timeline-icon">⏱️</div>
              <div class="timeline-content">
                <div class="timeline-title">向导报价中</div>
                <div class="timeline-desc">预计10分钟内收到报价</div>
              </div>
            </div>
            <div class="timeline-item pending">
              <div class="timeline-icon">✓</div>
              <div class="timeline-content">
                <div class="timeline-title">立即成团</div>
                <div class="timeline-desc">选择向导后，即刻成团</div>
              </div>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="status-actions">
            <button class="action-btn outline" @click="showCancelConfirm = true">取消订单</button>
            <button class="action-btn primary">再次发单</button>
          </div>
        </div>

        <!-- 选向导提示 -->
        <div class="notice-bar">
          <span class="notice-icon">💡</span>
          <span class="notice-text">选向导必读：您需要在04月29日 05点27分前选择喜欢的向导和车辆，超时未选需重新预定</span>
        </div>

        <!-- 直采通提示 -->
        <div class="vip-notice">
          <span class="vip-icon">👑</span>
          <span class="vip-text">尊敬的直采通商户，本次订单您使用了免预付发单权益，当前只需支付30%订金即可锁定向导</span>
        </div>

        <!-- 向导响应状态 -->
        <div class="card response-status-card">
          <div class="response-header">
            <div class="response-badge">响应中</div>
            <p class="response-desc">建议再等待更多向导报价后选择，更容易选到满意方案</p>
          </div>

          <!-- 4.2 常用向导优先报价状态 -->
          <div class="priority-quote-card inline">
            <div class="priority-quote-header">
              <h3 class="card-title">常用向导报价进展</h3>
            </div>

            <div class="priority-guide-summary-line">
              <div class="summary-segment" v-for="group in groupedPriorityGuides" :key="group.status">
                <span class="priority-guide-status simple" :class="`status-${group.status}`">
                  {{ group.label }}
                </span>
                <span class="summary-names">{{ group.guides.map(guide => guide.name).join('、') || '暂无' }}</span>
              </div>
            </div>
          </div>

          <div class="available-guides">
            <h4 class="section-title">当前有2个向导可选</h4>
            <div class="guide-options">
              <div class="guide-option">
                <div class="guide-profile">
                  <img src="https://i.pravatar.cc/120?img=22" alt="向导宋伟头像" class="guide-avatar" />
                  <div class="guide-info">
                    <div class="guide-name">宋伟 <span class="guide-tag">V3</span></div>
                    <div class="guide-tags">
                      <span class="tag">36条点评</span>
                      <span class="tag">累计服务10次</span>
                    </div>
                    <div class="guide-car">
                      <span class="car-icon">🚗</span>
                      <span>奔驰舒适5座</span>
                    </div>
                  </div>
                </div>
                <div class="guide-price">
                  <div class="price-row">
                    <span class="price-label">一口价</span>
                    <span class="price-value">¥21000</span>
                  </div>
                  <div class="price-detail">含税/费合计 ¥21420</div>
                </div>
                <div class="guide-actions">
                  <button class="btn-text">联系TA</button>
                  <button class="btn-primary">选择TA</button>
                </div>
              </div>

              <div class="guide-option">
                <div class="guide-profile">
                  <img src="https://i.pravatar.cc/120?img=24" alt="向导宋苍头像" class="guide-avatar" />
                  <div class="guide-info">
                    <div class="guide-name">宋苍 <span class="guide-tag super">V4</span></div>
                    <div class="guide-tags">
                      <span class="tag">54条点评</span>
                      <span class="tag">累计服务8次</span>
                    </div>
                    <div class="guide-car">
                      <span class="car-icon">🚗</span>
                      <span>宝马豪华5座</span>
                    </div>
                  </div>
                </div>
                <div class="guide-price">
                  <div class="price-row">
                    <span class="price-label">送机</span>
                    <span class="price-value">¥18000</span>
                  </div>
                  <div class="price-detail">含税/费合计 ¥18360</div>
                </div>
                <div class="guide-actions">
                  <button class="btn-text">联系TA</button>
                  <button class="btn-primary">选择TA</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 行程信息卡片 -->
        <div class="card trip-info-card">
          <div class="trip-header">
            <h2 class="trip-title">贝尔法斯特出发4日整日包车</h2>
            <p class="trip-date">2026年08月09日 - 2026年08月12日 共4天行程</p>
          </div>
          <div class="trip-detail">
            <div class="car-type">
              <span class="car-name">舒适5座</span>
            </div>
            <p class="car-capacity">可乘坐4人，2件行李</p>
            <p class="service-type">当地华人向导及服务</p>
          </div>
          <div class="trip-notice">
            <p class="notice-item">
              <span class="notice-icon">ⓘ</span>
              下单后，可在选向导时看到具体的服务车型及车牌号
            </p>
            <p class="notice-item">
              <span class="notice-icon">ⓘ</span>
              下单前，请务必仔细阅读退改规则
            </p>
          </div>
          <div class="trip-features">
            <div class="feature-item">
              <span class="feature-icon">✓</span>
              <span>未选到满意向导，车辆前可免费取消</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">✓</span>
              <span>最快5分钟即有向导报价</span>
            </div>
          </div>
        </div>

        <!-- 出行人信息 -->
        <div class="card info-card">
          <div class="info-row">
            <div class="info-item">
              <span class="info-label">出行人信息</span>
              <span class="info-value">5普通成人，0儿童，0老人</span>
            </div>
            <div class="info-item">
              <span class="info-label">行李数</span>
              <span class="info-value">2件26寸</span>
            </div>
          </div>
        </div>

        <!-- 行程联系人 -->
        <div class="card contact-card">
          <h3 class="card-title">行程联系人</h3>
          <p class="card-subtitle">仅用于平台客服与商户沟通，不涉及客人沟通</p>
          <div class="contact-grid">
            <div class="contact-item">
              <span class="contact-label">联系人</span>
              <span class="contact-value">木子</span>
            </div>
            <div class="contact-item">
              <span class="contact-label">联系电话</span>
              <span class="contact-value">86 13536953199</span>
            </div>
            <div class="contact-item">
              <span class="contact-label">微信号</span>
              <span class="contact-value">暂无</span>
            </div>
          </div>
          <div class="group-number">
            <span class="label">内部团号</span>
            <span class="value">YT2608153</span>
          </div>
        </div>
      </div>

      <!-- 右侧内容 -->
      <div class="right-content">
        <!-- 订单费用总览 -->
        <div class="card price-overview-card">
          <h3 class="card-title">订单费用总览</h3>
          <div class="price-list">
            <div class="price-item">
              <span class="price-label">预估费用总额</span>
              <span class="price-value">¥17,949</span>
            </div>
            <div class="price-item total">
              <span class="price-label">订单金额合计</span>
              <span class="price-value total-price">¥17,949</span>
            </div>
            <div class="price-item paid">
              <span class="price-label">已付金额合计</span>
              <span class="price-value">¥0</span>
            </div>
          </div>
        </div>

        <!-- 预付选向导说明 -->
        <div class="card guide-info-card">
          <h3 class="card-title">预付选向导 多退少补</h3>
          <p class="info-text">预计4小时内即可完成选向导，您可以通过图片、评价选择最心仪的向导，以及他的报价。</p>
          <p class="info-text">在出发前取消选中的向导、车辆或价格，可随时免费取消。</p>
          <a href="#" class="link">了解具体流程</a>
        </div>

        <!-- 费用说明 -->
        <div class="card fee-info-card">
          <div class="fee-item">
            <span class="fee-icon">📝</span>
            <span class="fee-text">费用包含说明</span>
          </div>
          <div class="fee-item">
            <span class="fee-icon">📋</span>
            <span class="fee-text">退改规则说明</span>
          </div>
        </div>

        <!-- 扫码关注 -->
        <div class="card qrcode-card">
          <div class="qrcode-section">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=https%3A%2F%2Fexample.com%2Fwechat" alt="公众号关注二维码" class="qrcode-img" />
            <div class="qrcode-info">
              <h4 class="qrcode-title">扫码关注公众号</h4>
              <ul class="qrcode-list">
                <li>不错过向导和平台消息</li>
                <li>第一时间获取出团消息</li>
                <li>快速联系您的向导</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="showCancelConfirm" class="debug-modal-mask" @click.self="closeCancelConfirm">
      <div class="debug-modal">
        <h3 class="debug-modal-title">确认取消订单</h3>
        <p class="debug-modal-text">取消后将停止向导报价流程，此状态仅用于截图调试。</p>
        <div class="debug-modal-actions">
          <button class="debug-modal-btn plain" @click="closeCancelConfirm">暂不取消</button>
          <button class="debug-modal-btn danger" @click="closeCancelConfirm">确认取消</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GuideSelectionPage',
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
      showCancelConfirm: false,
      priorityQuote: {
        remainingSeconds: 512,
        stats: {
          notified: 6,
          read: 4,
          quoting: 2
        },
        guides: [
          { id: 1, name: '顾言', status: 'unread' },
          { id: 2, name: '林嘉', status: 'read_pending' },
          { id: 3, name: '赵海', status: 'read_pending' },
          { id: 4, name: '宋伟', status: 'quoted' },
          { id: 5, name: '宋苍', status: 'quoted' }
        ]
      },
      statusIconMap: {
        unread: '•',
        notified: '✓',
        read_pending: '👁',
        quoted: '✓'
      },
      statusTextMap: {
        unread: '未读',
        read_pending: '已读未报价',
        quoted: '已报价'
      }
    }
  },
  mounted() {
    if (this.debugScreenshot && this.debugStates.includes('modal-open')) {
      this.showCancelConfirm = true
    }
  },
  computed: {
    countdownText() {
      const minutes = String(Math.floor(this.priorityQuote.remainingSeconds / 60)).padStart(2, '0')
      const seconds = String(this.priorityQuote.remainingSeconds % 60).padStart(2, '0')
      return `${minutes}:${seconds}`
    },
    priorityProgress() {
      const notified = this.priorityQuote.stats.notified
      const read = this.priorityQuote.stats.read
      if (!notified) {
        return 0
      }
      return Math.min(100, Math.round((read / notified) * 100))
    },
    groupedPriorityGuides() {
      const statusOrder = ['unread', 'read_pending', 'quoted']
      return statusOrder.map(status => ({
        status,
        label: this.statusTextMap[status],
        guides: this.priorityQuote.guides.filter(guide => guide.status === status)
      }))
    }
  },
  methods: {
    closeCancelConfirm() {
      this.showCancelConfirm = false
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

.guide-selection-page {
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

.vip-link {
  color: #faad14;
  text-decoration: none;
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

.username {
  color: #333;
}

/* 步骤进度条 */
.steps-container {
  background-color: #fff;
  padding: 24px 0;
  border-bottom: 1px solid #e8e8e8;
}

.steps {
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 800px;
  margin: 0 auto;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.step-number {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #f0f0f0;
  color: #999;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 500;
}

.step-item.completed .step-number {
  background-color: #1890ff;
  color: #fff;
}

.step-item.active .step-number {
  background-color: #722ed1;
  color: #fff;
}

.step-title {
  font-size: 14px;
  color: #999;
}

.step-item.completed .step-title,
.step-item.active .step-title {
  color: #333;
}

.step-line {
  width: 80px;
  height: 2px;
  background-color: #e8e8e8;
  margin: 0 16px;
  margin-bottom: 24px;
}

.step-line.completed {
  background-color: #1890ff;
}

/* 页面标题 */
.page-title-section {
  text-align: center;
  padding: 32px 0 16px;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.page-subtitle {
  font-size: 13px;
  color: #999;
}

/* 面包屑 */
.breadcrumb {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px 16px;
  font-size: 14px;
  color: #666;
}

.breadcrumb a {
  color: #1890ff;
  text-decoration: none;
}

.separator {
  margin: 0 8px;
  color: #d9d9d9;
}

.current {
  color: #333;
}

/* 主内容区 */
.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px 40px;
  display: flex;
  gap: 24px;
}

.left-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.right-content {
  width: 360px;
}

/* 卡片样式 */
.card {
  background-color: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.card-subtitle {
  font-size: 12px;
  color: #999;
  margin-bottom: 12px;
}

/* 状态卡片 */
.status-card {
  border: 1px solid #e8e8e8;
}

.status-header {
  margin-bottom: 20px;
}

.status-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.status-desc {
  font-size: 14px;
  color: #666;
  margin-bottom: 4px;
}

.order-no {
  font-size: 13px;
  color: #999;
}

/* 时间轴 */
.timeline {
  display: flex;
  justify-content: space-between;
  margin-bottom: 24px;
  padding: 20px 0;
  border-top: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;
}

.timeline-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  flex: 1;
  position: relative;
}

.timeline-item:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 20px;
  right: -50%;
  width: 100%;
  height: 2px;
  background-color: #e8e8e8;
}

.timeline-item.completed:not(:last-child)::after {
  background-color: #52c41a;
}

.timeline-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  z-index: 1;
}

.timeline-item.completed .timeline-icon {
  background-color: #52c41a;
  color: #fff;
}

.timeline-item.active .timeline-icon {
  background-color: #722ed1;
  color: #fff;
}

.timeline-title {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.timeline-time,
.timeline-desc {
  font-size: 12px;
  color: #999;
}

/* 状态操作按钮 */
.status-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.action-btn {
  padding: 10px 24px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.action-btn.outline {
  border: 1px solid #d9d9d9;
  background: #fff;
  color: #666;
}

.action-btn.outline:hover {
  border-color: #722ed1;
  color: #722ed1;
}

.action-btn.primary {
  border: 1px solid #722ed1;
  background: #722ed1;
  color: #fff;
}

.action-btn.primary:hover {
  background: #531dab;
}

/* 提示条 */
.notice-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background-color: #e6f7ff;
  border: 1px solid #91d5ff;
  border-radius: 6px;
  font-size: 13px;
  color: #1890ff;
}

.vip-notice {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: linear-gradient(135deg, #fff7e6 0%, #fff1b8 100%);
  border: 1px solid #ffd591;
  border-radius: 6px;
  font-size: 13px;
  color: #d48806;
}

/* 4.2 常用向导优先报价状态 */
.priority-quote-card {
  border: 1px solid #e8e8e8;
}

.priority-quote-card.inline {
  margin: 16px 0 0;
  padding: 14px 16px;
  border-radius: 8px;
  background: #fafafa;
}

.priority-quote-header {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.priority-quote-header .card-title {
  margin-bottom: 0;
}

.countdown-badge {
  background-color: #fff1f0;
  color: #cf1322;
  border: 1px solid #ffa39e;
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 12px;
}

.priority-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}

.priority-inline-stats {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 10px 12px;
  border: 1px solid #f0f0f0;
  background: #fafafa;
  border-radius: 8px;
  margin-bottom: 12px;
}

.inline-stat {
  font-size: 12px;
  color: #666;
}

.inline-stat strong {
  color: #333;
  font-size: 14px;
  margin-left: 2px;
}

.inline-dot {
  color: #d9d9d9;
  font-size: 12px;
}

.priority-stat-item {
  background-color: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 6px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.priority-stat-label {
  color: #8c8c8c;
  font-size: 12px;
}

.priority-stat-value {
  color: #333;
  font-size: 18px;
  font-weight: 600;
}

.priority-progress {
  margin-bottom: 14px;
}

.priority-progress-title {
  color: #666;
  font-size: 13px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.priority-progress-track {
  height: 8px;
  background-color: #f0f0f0;
  border-radius: 999px;
  overflow: hidden;
}

.priority-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #722ed1 0%, #9254de 100%);
  transition: width 0.3s ease;
}

.priority-progress-text {
  font-size: 12px;
  color: #8c8c8c;
}

.priority-guide-list {
  border-top: 1px solid #f0f0f0;
  padding-top: 10px;
}

.priority-guide-summary-line {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: nowrap;
  white-space: nowrap;
  overflow: hidden;
}

.summary-segment {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #333;
}

.summary-segment:not(:last-child)::after {
  content: '；';
  color: #bfbfbf;
  margin-left: 2px;
}

.summary-names {
  color: #333;
}

.priority-guide-list.simple {
  border-top: none;
  padding-top: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  flex: 1;
}

.priority-guide-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: #333;
  padding: 8px 0;
}

.priority-guide-list.simple .priority-guide-item {
  padding: 6px 10px;
  border: 1px solid #f0f0f0;
  border-radius: 999px;
  background: #fafafa;
  gap: 8px;
}

.priority-guide-status {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 999px;
}

.priority-guide-status.simple {
  min-width: 56px;
  text-align: center;
}

.priority-guide-status.status-read_pending {
  color: #1677ff;
  background-color: #e6f4ff;
}

.priority-guide-status.status-unread {
  color: #8c8c8c;
  background-color: #f5f5f5;
}

.priority-guide-status.status-quoted {
  color: #389e0d;
  background-color: #f6ffed;
}

/* 响应状态卡片 */
.response-status-card {
  border: 1px solid #e8e8e8;
}

.response-header {
  text-align: center;
  padding: 20px 0;
  border-bottom: 1px solid #f0f0f0;
}

.response-badge {
  display: inline-block;
  padding: 4px 12px;
  background-color: #722ed1;
  color: #fff;
  border-radius: 20px;
  font-size: 12px;
  margin-bottom: 12px;
}

.response-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.response-desc {
  font-size: 13px;
  color: #999;
}

.available-guides {
  padding-top: 16px;
}

.section-title {
  font-size: 14px;
  color: #666;
  margin-bottom: 16px;
}

.guide-options {
  display: flex;
  gap: 16px;
}

.guide-option {
  flex: 1;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  padding: 16px;
  transition: all 0.3s;
}

.guide-option:hover {
  border-color: #722ed1;
  box-shadow: 0 4px 12px rgba(114, 46, 209, 0.1);
}

.guide-profile {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.guide-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
}

.guide-info {
  flex: 1;
}

.guide-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.guide-tag {
  display: inline-block;
  padding: 2px 6px;
  background-color: #722ed1;
  color: #fff;
  border-radius: 4px;
  font-size: 11px;
  margin-left: 4px;
}

.guide-tag.super {
  background-color: #faad14;
}

.guide-tags {
  display: flex;
  gap: 8px;
  margin-bottom: 4px;
}

.tag {
  font-size: 12px;
  color: #666;
}

.guide-car {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #999;
}

.guide-price {
  text-align: center;
  padding: 12px 0;
  border-top: 1px dashed #e8e8e8;
  border-bottom: 1px dashed #e8e8e8;
  margin-bottom: 12px;
}

.price-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 4px;
}

.price-label {
  font-size: 13px;
  color: #666;
}

.price-value {
  font-size: 20px;
  font-weight: 600;
  color: #ff4d4f;
}

.price-detail {
  font-size: 12px;
  color: #999;
}

.guide-actions {
  display: flex;
  gap: 8px;
}

.btn-text {
  flex: 1;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  font-size: 13px;
  color: #666;
  cursor: pointer;
}

.btn-primary {
  flex: 1;
  padding: 8px;
  border: 1px solid #722ed1;
  border-radius: 4px;
  background: #722ed1;
  font-size: 13px;
  color: #fff;
  cursor: pointer;
}

/* 行程信息卡片 */
.trip-info-card {
  border: 1px solid #e8e8e8;
}

.trip-header {
  margin-bottom: 16px;
}

.trip-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.trip-date {
  font-size: 13px;
  color: #999;
}

.trip-detail {
  background-color: #f6ffed;
  border: 1px solid #b7eb8f;
  border-radius: 6px;
  padding: 16px;
  margin-bottom: 16px;
}

.car-type {
  margin-bottom: 8px;
}

.car-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.car-capacity {
  font-size: 13px;
  color: #666;
  margin-bottom: 4px;
}

.service-type {
  font-size: 13px;
  color: #333;
}

.trip-notice {
  margin-bottom: 16px;
}

.notice-item {
  font-size: 13px;
  color: #666;
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
}

.notice-icon {
  color: #1890ff;
  font-size: 14px;
}

.trip-features {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #52c41a;
}

.feature-icon {
  width: 16px;
  height: 16px;
  background-color: #52c41a;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
}

/* 信息卡片 */
.info-card {
  border: 1px solid #e8e8e8;
}

.info-row {
  display: flex;
  gap: 24px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-label {
  font-size: 13px;
  color: #999;
}

.info-value {
  font-size: 14px;
  color: #333;
}

/* 联系人卡片 */
.contact-card {
  border: 1px solid #e8e8e8;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

.contact-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.contact-label {
  font-size: 12px;
  color: #999;
}

.contact-value {
  font-size: 14px;
  color: #333;
}

.group-number {
  display: flex;
  gap: 8px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.group-number .label {
  font-size: 12px;
  color: #999;
}

.group-number .value {
  font-size: 14px;
  color: #333;
}

/* 右侧卡片 */
.price-overview-card {
  border: 1px solid #e8e8e8;
}

.price-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.price-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price-item.total {
  padding: 12px 0;
  border-top: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;
}

.price-item.paid {
  padding-top: 4px;
}

.price-item .price-label {
  font-size: 14px;
  color: #666;
}

.price-item .price-value {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.price-item.total .price-value {
  font-size: 24px;
  color: #722ed1;
  font-weight: 600;
}

.guide-info-card {
  border: 1px solid #e8e8e8;
}

.info-text {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 8px;
}

.link {
  font-size: 13px;
  color: #1890ff;
  text-decoration: none;
}

.fee-info-card {
  border: 1px solid #e8e8e8;
}

.fee-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 0;
  font-size: 14px;
  color: #666;
  cursor: pointer;
}

.fee-item:not(:last-child) {
  border-bottom: 1px solid #f0f0f0;
}

.qrcode-card {
  border: 1px solid #e8e8e8;
}

.qrcode-section {
  display: flex;
  gap: 16px;
  align-items: center;
}

.qrcode-img {
  width: 120px;
  height: 120px;
}

.qrcode-info {
  flex: 1;
}

.qrcode-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.qrcode-list {
  list-style: none;
  font-size: 12px;
  color: #999;
}

.qrcode-list li {
  margin-bottom: 4px;
  padding-left: 12px;
  position: relative;
}

.qrcode-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #722ed1;
}

.debug-modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
}

.debug-modal {
  width: 420px;
  background: #fff;
  border-radius: 10px;
  padding: 20px;
}

.debug-modal-title {
  font-size: 18px;
  color: #333;
  margin-bottom: 10px;
}

.debug-modal-text {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 16px;
}

.debug-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.debug-modal-btn {
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  background: #fff;
  padding: 8px 14px;
  font-size: 13px;
  cursor: pointer;
}

.debug-modal-btn.danger {
  border-color: #cf1322;
  background: #cf1322;
  color: #fff;
}
</style>
