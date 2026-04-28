<template>
  <div class="booking-confirm-page">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="header-left">
        <div class="logo">
          <span class="logo-icon">☁️</span>
          <span class="logo-text">小云智能</span>
        </div>
        <nav class="nav-menu">
          <a href="#" class="nav-item active">首页</a>
          <a href="#" class="nav-item">全球包车</a>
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
          <img src="https://via.placeholder.com/32" alt="avatar" class="avatar" />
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
        <div class="step-item active">
          <div class="step-number">3</div>
          <div class="step-title">支付预估价</div>
        </div>
        <div class="step-line"></div>
        <div class="step-item">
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

    <!-- 返回上一步 -->
    <div class="back-link">
      <a href="#">← 返回上一步</a>
    </div>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 左侧内容 -->
      <div class="left-content">
        <!-- 行程信息卡片 -->
        <div class="card trip-info-card">
          <div class="trip-header">
            <h2 class="trip-title">东京出发3日全天包车</h2>
            <p class="trip-date">2026-04-30出发</p>
          </div>
          <div class="trip-detail">
            <div class="car-type">
              <span class="car-name">舒适7座</span>
              <span class="car-date">04/30-05/02</span>
              <span class="car-tag">含保险 · 中文司机</span>
            </div>
            <p class="car-capacity">可乘坐6人 · 2件24寸行李</p>
            <p class="service-type">当地华人向导及服务</p>
          </div>
          <div class="trip-notice">
            <p class="notice-item">
              <span class="notice-icon">ⓘ</span>
              下单后，可在选向导时看到具体的服务车型及车牌号
            </p>
            <p class="notice-item">
              <span class="notice-icon warning">⚠</span>
              下单前，请务必仔细阅读退改规则
            </p>
          </div>
        </div>

        <!-- 出行人信息 -->
        <div class="card passenger-info-card">
          <div class="form-row">
            <div class="form-item">
              <label class="form-label">出行人信息</label>
              <input type="text" placeholder="您未添加出行人信息" class="form-input" readonly />
            </div>
            <div class="form-item">
              <label class="form-label">行李数</label>
              <input type="text" placeholder="您未添加行李数" class="form-input" readonly />
            </div>
          </div>
        </div>

        <!-- 行程联系人 -->
        <div class="card contact-card">
          <h3 class="card-title">行程联系人</h3>
          <p class="card-subtitle">仅用于平台客服与商户沟通，不涉及客人沟通</p>
          <div class="form-item">
            <select class="form-select">
              <option>请选择客户</option>
            </select>
          </div>
          <div class="contact-info">
            <div class="contact-name">侯思睿</div>
            <div class="contact-phone">
              <span class="phone-code">中国大陆 +86</span>
              <span class="phone-number">15688328887</span>
            </div>
          </div>
        </div>

        <!-- 内部团号 -->
        <div class="card group-number-card">
          <h3 class="card-title">内部团号</h3>
          <p class="card-subtitle">非必填，仅用于您内部对账</p>
          <div class="form-item">
            <input type="text" placeholder="非必填" class="form-input" />
          </div>
        </div>

        <!-- 给向导留言 -->
        <div class="card message-card">
          <h3 class="card-title">给向导留言</h3>
          <p class="card-subtitle">为保障交易安全，请勿发送手机号、微信号等联系方式，平台将自动检测并保护您的隐私。</p>
          <div class="form-item">
            <textarea 
              placeholder="建议您将行程的其它需求、对向导的诉求等描述在此" 
              class="form-textarea"
              rows="3"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- 右侧内容 -->
      <div class="right-content">
        <!-- 费用明细 -->
        <div class="card price-card">
          <h3 class="card-title">费用明细</h3>
          <div class="price-list">
            <div class="price-item">
              <span class="price-label">预估费用总额</span>
              <span class="price-value">{{ estimateTotalDisplay }}</span>
            </div>
            <div class="price-divider"></div>
            <div class="price-item">
              <span class="price-label">预估用车金额</span>
              <span class="price-value">{{ estimateTotalDisplay }}</span>
            </div>
            <div class="price-sub-item">
              <div class="sub-item-detail">
                <span class="sub-name">舒适7座</span>
                <span class="sub-price">预估 {{ estimateTotalDisplay }}</span>
              </div>
              <div class="sub-item-date">04/30-05/02 | 含保险 · 中文司机</div>
            </div>
            <div class="price-item">
              <span class="price-label">税/费</span>
              <span class="price-value">0元</span>
            </div>
            <div class="price-divider"></div>
            <div class="price-item total">
              <span class="price-label">合计</span>
              <span class="price-value total-price">{{ estimateTotalDisplay }}</span>
            </div>
          </div>
        </div>

        <!-- 常用向导优先报价模块 -->
        <div class="card priority-booking-card">
          <div class="priority-header">
            <h3 class="card-title">常用向导优先报价</h3>
            <button class="help-btn" @click="showGuideHelp = true">查看说明</button>
          </div>
          <p class="card-subtitle">开启后，优先等待您选择的常用向导报价</p>

          <div class="priority-setting agreement">
            <div class="setting-left">
              <div class="setting-title">开启优先报价</div>
              <div class="setting-desc">{{ enablePriority ? '已开启：可选择向导' : '已关闭：系统随机派单' }}</div>
            </div>
            <label class="switch" :aria-label="enablePriority ? '关闭常用向导优先报价' : '开启常用向导优先报价'">
              <input class="switch-input" type="checkbox" v-model="enablePriority" />
              <span class="switch-slider"></span>
            </label>
          </div>

          <!-- 向导选择列表（开启时显示） -->
          <transition name="slide">
            <div v-if="enablePriority" class="guide-select-section">
              <p class="guide-select-tip">勾选您希望优先报价的向导：</p>
              <div class="guide-select-list">
                <label 
                  v-for="guide in availableGuides" 
                  :key="guide.id" 
                  class="guide-select-item"
                  :class="{ selected: selectedGuideIds.includes(guide.id) }"
                >
                  <input 
                    type="checkbox" 
                    :value="guide.id" 
                    v-model="selectedGuideIds" 
                    class="guide-checkbox"
                  />
                  <img :src="guide.avatar" :alt="guide.name" class="guide-mini-avatar" />
                  <div class="guide-mini-info">
                    <span class="guide-mini-name">{{ guide.name }}</span>
                    <span class="guide-mini-tag" :class="'V' + guide.level">V{{ guide.level }}</span>
                  </div>
                  <span class="guide-select-status">{{ guide.online ? '🟢' : '⚫' }}</span>
                </label>
              </div>
              <div class="guide-select-actions">
                <button class="select-all-btn" @click="selectAllGuides">全选</button>
                <button class="clear-all-btn" @click="clearAllGuides">清空</button>
              </div>
            </div>
          </transition>
        </div>

        <!-- 发单模块 -->
        <div class="card submit-card">
          <h3 class="card-title">发单</h3>
          <div class="agreement">
            <label class="checkbox-label">
              <input type="checkbox" class="checkbox" />
              <span class="checkbox-text">
                我已阅读并同意 <a href="#">《退改规则说明》</a> 和 <a href="#">《费用包含说明》</a>
              </span>
            </label>
          </div>
          <button class="submit-btn" type="button">
            预付发单<span class="submit-btn-amount">{{ estimateTotalDisplay }}</span>
          </button>

          <div class="promotion-inline">
            <span class="promotion-icon">💎</span>
            <span class="promotion-text">开通直采通，立享免预付发单</span>
            <span class="promotion-arrow">→</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 常用向导优先报价说明弹窗 -->
    <div v-if="showGuideHelp" class="help-modal" @click.self="showGuideHelp = false">
      <div class="help-modal-content">
        <div class="help-modal-header">
          <h3 class="help-modal-title">📋 常用向导优先报价</h3>
          <button class="help-modal-close" @click="showGuideHelp = false">×</button>
        </div>
        <div class="help-modal-body">
          <h4>这是什么？</h4>
          <p>
            您已在<strong>常用向导库</strong>建好名单后，可在此勾选希望<strong>优先看到本单</strong>的向导。预付发单后，平台会在规则约定的<strong>等待期</strong>内，先向所选向导推送询价。<strong>向导是否接单、报价，全凭本人意愿</strong>；平台只负责通知与撮合触达，<strong>不保证</strong>对方必须报价或必须成交。
          </p>

          <h4>怎么走？</h4>
          <div class="flow-step">
            <span class="flow-step-num">1</span>
            <span class="flow-step-text">打开发单页的优先报价选项，按「去选择向导」勾选（可选人数上限以页面为准）</span>
          </div>
          <div class="flow-step">
            <span class="flow-step-num">2</span>
            <span class="flow-step-text">预付发单成功后，在等待期内先把本单推给所选向导</span>
          </div>
          <div class="flow-step">
            <span class="flow-step-num">3</span>
            <span class="flow-step-text">向导可看单，自行决定是否报价或联系您；一直不回应也不算违约</span>
          </div>
          <div class="flow-step">
            <span class="flow-step-num">4</span>
            <span class="flow-step-text">在等待期内与您谈妥并完成选向导/锁单；超时或仍不满意，再按规则由系统继续撮合其他向导或走其他路径</span>
          </div>

          <h4>还请注意</h4>
          <ul>
            <li>可选人数与能否勾选，一律以本页及弹窗上的提示为准。</li>
            <li>若在等待期内没有您认可的报价或未成交，本单会继续按规则开放给其他符合条件的服务方（含系统推荐等），具体以当期规则为准。</li>
            <li>常用向导名单请在「常用向导库」里添加、修改。</li>
          </ul>

          <div class="help-tip">
            💡 建议事先在「常用向导库」里固化合作向导，能少花时间反复比价；能不能最终成交，仍看双方是否与规则一致。
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BookingConfirmPage',
  data() {
    return {
      // 与本页费用明细一致的预估合计，用于预付按钮旁展示（演示占位）
      estimateTotalDisplay: '¥4576',
      // 常用向导优先报价开关
      enablePriority: false,
      // 可选的常用向导列表
      availableGuides: [
        { id: 1, name: '宋伟', level: 3, avatar: 'https://randomuser.me/api/portraits/men/32.jpg', online: true },
        { id: 2, name: '宋苍', level: 4, avatar: 'https://randomuser.me/api/portraits/men/45.jpg', online: false },
        { id: 3, name: '李明', level: 2, avatar: 'https://randomuser.me/api/portraits/women/44.jpg', online: true },
        { id: 4, name: '张华', level: 3, avatar: 'https://randomuser.me/api/portraits/men/52.jpg', online: true },
        { id: 5, name: '王芳', level: 2, avatar: 'https://randomuser.me/api/portraits/women/28.jpg', online: false }
      ],
      // 已选择的向导ID列表
      selectedGuideIds: [],
      // 是否显示说明弹窗
      showGuideHelp: false
    }
  },
  methods: {
    selectAllGuides() {
      this.selectedGuideIds = this.availableGuides.map(g => g.id)
    },
    clearAllGuides() {
      this.selectedGuideIds = []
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

.booking-confirm-page {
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

/* 返回链接 */
.back-link {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px 16px;
}

.back-link a {
  font-size: 14px;
  color: #1890ff;
  text-decoration: none;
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
  display: flex;
  flex-direction: column;
  gap: 16px;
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
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.car-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.car-date {
  font-size: 13px;
  color: #666;
}

.car-tag {
  font-size: 12px;
  color: #52c41a;
  background-color: #f6ffed;
  border: 1px solid #b7eb8f;
  padding: 2px 8px;
  border-radius: 4px;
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
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.notice-item {
  font-size: 13px;
  color: #666;
  display: flex;
  align-items: center;
  gap: 6px;
}

.notice-icon {
  color: #1890ff;
  font-size: 14px;
}

.notice-icon.warning {
  color: #faad14;
}

/* 表单样式 */
.form-row {
  display: flex;
  gap: 16px;
}

.form-item {
  flex: 1;
}

.form-label {
  display: block;
  font-size: 13px;
  color: #666;
  margin-bottom: 8px;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  font-size: 14px;
  color: #333;
  background-color: #fafafa;
  transition: border-color 0.3s;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #1890ff;
}

.form-input::placeholder,
.form-textarea::placeholder {
  color: #bfbfbf;
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

/* 联系人信息 */
.contact-info {
  margin-top: 12px;
  padding: 12px;
  background-color: #fafafa;
  border-radius: 6px;
}

.contact-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
}

.contact-phone {
  display: flex;
  align-items: center;
  gap: 12px;
}

.phone-code {
  font-size: 13px;
  color: #666;
  padding: 4px 8px;
  background-color: #fff;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
}

.phone-number {
  font-size: 14px;
  color: #333;
}

/* 费用明细 */
.price-card {
  border: 1px solid #e8e8e8;
}

.price-list {
  margin-bottom: 16px;
}

.price-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
}

.price-item.total {
  padding-top: 16px;
}

.price-label {
  font-size: 14px;
  color: #666;
}

.price-value {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.price-value.total-price {
  font-size: 20px;
  color: #722ed1;
  font-weight: 600;
}

.price-divider {
  height: 1px;
  background-color: #f0f0f0;
}

.price-sub-item {
  padding: 8px 0 8px 16px;
  margin-bottom: 8px;
}

.sub-item-detail {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
}

.sub-name {
  font-size: 13px;
  color: #666;
}

.sub-price {
  font-size: 13px;
  color: #999;
}

.sub-item-date {
  font-size: 12px;
  color: #999;
}

/* 协议勾选 */
.agreement {
  padding: 12px;
  border: 1px solid #f0f0f0;
  background: #fafafa;
  border-radius: 8px;
  margin-bottom: 12px;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
}

.checkbox {
  margin-top: 2px;
}

.checkbox-text {
  font-size: 13px;
  color: #666;
  line-height: 1.5;
}

.checkbox-text a {
  color: #1890ff;
  text-decoration: none;
}

/* 提交按钮 */
.submit-btn {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #722ed1 0%, #531dab 100%);
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.3s;
}

.submit-btn:hover {
  opacity: 0.9;
}

.submit-btn-amount {
  margin-left: 8px;
  font-variant-numeric: tabular-nums;
  opacity: 0.95;
}

/* 发单模块 */
.submit-card {
  border: 1px solid #e8e8e8;
  background: #fff;
}

.submit-card .submit-btn {
  margin-top: 8px;
}

.promotion-inline {
  margin-top: 14px;
  padding: 12px 12px;
  border-radius: 8px;
  background: linear-gradient(135deg, #fff7e6 0%, #fff1b8 100%);
  border: 1px solid #ffd591;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.promotion-icon {
  font-size: 18px;
}

.promotion-text {
  flex: 1;
  font-size: 13px;
  color: #d48806;
  font-weight: 600;
}

.promotion-arrow {
  color: #d48806;
  font-size: 16px;
}

/* 常用向导优先报价模块（跟随右栏卡片体系，不做强装饰） */
.priority-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

.priority-header .card-title {
  margin-bottom: 0;
}

.priority-setting {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.setting-left {
  flex: 1;
  min-width: 0;
}

.setting-title {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.setting-desc {
  font-size: 12px;
  color: #8c8c8c;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.switch {
  position: relative;
  width: 44px;
  height: 24px;
  flex: 0 0 auto;
  cursor: pointer;
}

.switch-input {
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
}

.switch-slider {
  position: absolute;
  inset: 0;
  background: #d9d9d9;
  border-radius: 999px;
  transition: background 0.2s ease;
}

.switch-slider::before {
  content: '';
  position: absolute;
  width: 18px;
  height: 18px;
  left: 3px;
  top: 3px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.2s ease;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.switch-input:checked + .switch-slider {
  background: #722ed1;
}

.switch-input:checked + .switch-slider::before {
  transform: translateX(20px);
}

.switch-input:focus-visible + .switch-slider {
  outline: 3px solid rgba(114, 46, 209, 0.25);
  outline-offset: 2px;
}

.help-btn {
  padding: 4px 10px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  color: #666;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.help-btn:hover {
  border-color: #722ed1;
  color: #722ed1;
}

.radio-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.radio-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid #e8e8e8;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.radio-item input {
  display: none;
}

.radio-item:hover {
  border-color: #722ed1;
}

.radio-item.active {
  border-color: #722ed1;
  background: #f8f0ff;
}

.radio-circle {
  width: 18px;
  height: 18px;
  border: 2px solid #d9d9d9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.radio-item.active .radio-circle {
  border-color: #722ed1;
  background: #722ed1;
}

.radio-item.active .radio-circle::after {
  content: '✓';
  color: #fff;
  font-size: 10px;
}

.radio-text {
  font-size: 13px;
  color: #333;
}

/* 向导选择列表 */
.guide-select-section {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px dashed #e8e8e8;
}

.guide-select-tip {
  font-size: 12px;
  color: #666;
  margin-bottom: 10px;
}

.guide-select-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 180px;
  overflow-y: auto;
}

.guide-select-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid #e8e8e8;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.guide-select-item:hover {
  border-color: #722ed1;
  background: #fafafa;
}

.guide-select-item.selected {
  border-color: #722ed1;
  background: #f8f0ff;
}

.guide-checkbox {
  width: 16px;
  height: 16px;
  accent-color: #722ed1;
}

.guide-mini-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.guide-mini-info {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 6px;
}

.guide-mini-name {
  font-size: 13px;
  color: #333;
  font-weight: 500;
}

.guide-mini-tag {
  padding: 2px 5px;
  border-radius: 4px;
  font-size: 10px;
  color: #fff;
  background: #722ed1;
}

.guide-mini-tag.V4 {
  background: #faad14;
}

.guide-select-status {
  font-size: 11px;
  color: #999;
}

.guide-select-actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

.select-all-btn,
.clear-all-btn {
  padding: 5px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  font-size: 12px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.select-all-btn:hover,
.clear-all-btn:hover {
  border-color: #722ed1;
  color: #722ed1;
}

/* 过渡动画 */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* 说明弹窗 */
.help-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.help-modal-content {
  width: 480px;
  max-height: 80vh;
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  overflow-y: auto;
}

.help-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.help-modal-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.help-modal-close {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: #f0f0f0;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.help-modal-body {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
}

.help-modal-body h4 {
  font-size: 15px;
  color: #333;
  margin: 16px 0 8px;
}

.help-modal-body ul {
  padding-left: 20px;
}

.help-modal-body li {
  margin-bottom: 8px;
}

.flow-step {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  background: #fafafa;
  border-radius: 6px;
  margin: 8px 0;
}

.flow-step-num {
  width: 24px;
  height: 24px;
  background: #722ed1;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.flow-step-text {
  flex: 1;
  font-size: 13px;
  color: #333;
}

.help-tip {
  margin-top: 16px;
  padding: 12px;
  background: #fff7e6;
  border-radius: 6px;
  font-size: 13px;
  color: #d48806;
}
</style>
