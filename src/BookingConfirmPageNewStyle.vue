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
      <!-- 左侧内容（保持与旧版一致：示例占位） -->
      <div class="left-content">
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

        <div class="card contact-card">
          <h3 class="card-title">行程联系人</h3>
          <p class="card-subtitle">仅用于平台客服与商户沟通，不涉及客人沟通</p>
          <div class="form-item debug-select-wrap">
            <select class="form-select" :class="{ 'debug-focus': isDebugState('dropdown-open') }">
              <option>请选择客户</option>
            </select>
            <div v-if="debugScreenshot && isDebugState('dropdown-open')" class="debug-dropdown-panel">
              <div class="debug-option">客户A（调试态）</div>
              <div class="debug-option">客户B（调试态）</div>
              <div class="debug-option">客户C（调试态）</div>
            </div>
          </div>
          <div class="contact-info">
            <div class="contact-name">侯思睿</div>
            <div class="contact-phone">
              <span class="phone-code">中国大陆 +86</span>
              <span class="phone-number">15688328887</span>
            </div>
          </div>
        </div>

        <div class="card group-number-card">
          <h3 class="card-title">内部团号</h3>
          <p class="card-subtitle">非必填，仅用于您内部对账</p>
          <div class="form-item">
            <input type="text" placeholder="非必填" class="form-input" />
          </div>
        </div>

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

        <div class="card">
          <h3 class="card-title">开票服务费</h3>
          <p class="card-subtitle">按预估金额的 2% 计开票服务费，金额向下取整到分；取消勾选则不计入合计。</p>
          <label class="checkbox-label">
            <input v-model="needInvoice" type="checkbox" class="checkbox" />
            <span class="checkbox-text">需要开具发票（含开票服务费）</span>
          </label>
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
              <span class="price-value">{{ estimateBaseDisplay }}</span>
            </div>
            <div class="price-divider"></div>
            <div class="price-item">
              <span class="price-label">预估用车金额</span>
              <span class="price-value">{{ estimateBaseDisplay }}</span>
            </div>
            <div class="price-sub-item">
              <div class="sub-item-detail">
                <span class="sub-name">舒适7座</span>
                <span class="sub-price">预估 {{ estimateBaseDisplay }}</span>
              </div>
              <div class="sub-item-date">04/30-05/02 | 含保险 · 中文司机</div>
            </div>
            <div class="price-item">
              <span class="price-label">开票服务费</span>
              <span class="price-value">{{ estimateInvoiceServiceFeeDisplay }}</span>
            </div>
            <div class="price-divider"></div>
            <div class="price-item total">
              <span class="price-label">合计</span>
              <span class="price-value total-price">{{ estimateGrandTotalDisplay }}</span>
            </div>
          </div>
        </div>

        <!-- 常用向导优先报价 + 发单（合一卡片） -->
        <div class="card priority-booking-card">
          <div class="priority-header">
            <h3 class="card-title">发单</h3>
          </div>
          <div class="guide-block-label-row">
            <p class="guide-block-label">常用向导优先报价</p>
            <div
              class="help-popover"
              @mouseenter="showGuideHelp = true"
              @mouseleave="showGuideHelp = false"
            >
              <button
                class="help-btn"
                type="button"
                aria-label="查看说明"
                title="查看说明"
                @focus="showGuideHelp = true"
                @blur="showGuideHelp = false"
                aria-haspopup="true"
                :aria-expanded="showGuideHelp ? 'true' : 'false'"
              >
                <!-- 信息说明入口（仅用图标，文案交给 aria-label / title） -->
                <svg class="help-btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    fill="currentColor"
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
                  />
                </svg>
              </button>
              <div v-if="showGuideHelp" class="help-popover-panel" role="tooltip">
                <div class="help-popover-title">常用向导优先报价</div>
                <p class="help-popover-text">
                  平台将优先向您的常用向导推送订单，并提供 20 分钟专属报价窗口；在此期间，订单暂不对外公开，等待常用向导响应。
                </p>
                <p class="help-popover-text help-popover-text--last">
                  20 分钟后若未收到常用向导的有效报价，订单将自动同步推送至平台其他向导，确保您的订单能正常获取报价，不影响整体时效。
                </p>
              </div>
            </div>
          </div>
          <p class="guide-block-hint">
            {{
              hasSelectableGuides
                ? '以下向导可优先报价，点击「去选择向导」进行勾选。'
                : '暂无向导可勾选（库为空或不接本单）。不影响预付发单。'
            }}
          </p>

          <button
            v-if="hasSelectableGuides"
            class="guide-preview"
            type="button"
            @click="openSelectModal"
          >
            <div class="guide-preview-list">
              <div class="guide-preview-item" v-for="guide in previewGuides" :key="guide.id">
                <img :src="guide.avatar" :alt="`${guide.name}头像`" class="guide-preview-avatar" />
                <div class="guide-preview-main">
                  <div class="guide-preview-title">
                    <span class="guide-preview-name">{{ guide.name }}</span>
                    <span class="guide-preview-tag" :class="'V' + guide.level">V{{ guide.level }}</span>
                  </div>
                  <div class="guide-preview-meta">
                    <span class="guide-preview-dot" :class="guide.online ? 'online' : 'offline'"></span>
                    <span class="guide-preview-meta-text">{{ guide.online ? '在线' : '离线' }}</span>
                  </div>
                </div>
                <div class="guide-preview-right">{{ selectedGuideIds.includes(guide.id) ? '已选' : '可选' }}</div>
              </div>
              <div class="preview-mask" aria-hidden="true"></div>
            </div>

            <div class="guide-preview-footer">
              <div class="footer-left">
                <span class="footer-count">共 {{ availableGuides.length }} 个</span>
                <span class="footer-selected">已选 {{ selectedGuideIds.length }} 个</span>
              </div>
              <div class="footer-action">去选择向导 →</div>
            </div>
          </button>

          <div class="merged-submit-section">
            <div class="agreement">
              <label class="checkbox-label">
                <input type="checkbox" class="checkbox" :checked="isAgreementChecked" />
                <span class="checkbox-text">
                  我已阅读并同意
                  <button type="button" class="agreement-doc-link" @click.stop.prevent="showRefundDrawer = true">
                    《退改规则说明》
                  </button>
                  和 <a href="#" class="agreement-doc-link agreement-doc-link--a" @click.prevent>《费用包含说明》</a>
                </span>
              </label>
            </div>
            <button class="submit-btn" :disabled="isSubmitDisabled" type="button">
              预付发单<span class="submit-btn-amount">{{ estimateGrandTotalDisplay }}</span>
            </button>
            <div v-if="isDebugState('form-invalid')" class="debug-msg error">表单校验失败：请先补全必填字段（调试态）</div>
            <div v-if="isDebugState('form-valid')" class="debug-msg success">表单校验通过（调试态）</div>
            <div v-if="isDebugState('success')" class="debug-msg success">提交成功：已创建发单（调试态）</div>
            <div v-if="isDebugState('error')" class="debug-msg error">提交失败：系统繁忙，请重试（调试态）</div>

            <div class="promotion-inline">
              <span class="promotion-icon">💎</span>
              <span class="promotion-text">开通直采通，立享免预付发单</span>
              <span class="promotion-arrow">→</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 选择向导弹窗 -->
    <div v-if="showSelectGuides" class="help-modal" @click.self="closeSelectModal">
      <div class="help-modal-content help-modal-content--select-guide">
        <div class="help-modal-header">
          <h3 class="help-modal-title">选择常用向导（共 {{ availableGuides.length }} 个）</h3>
          <button class="help-modal-close" @click="closeSelectModal">×</button>
        </div>
        <div class="help-modal-body help-modal-body--select-guide">
          <div class="modal-actions">
            <button class="select-all-btn" @click="selectAllGuides">全选</button>
            <button class="clear-all-btn" @click="clearAllGuides">清空</button>
          </div>

          <div class="modal-guide-scroll">
            <div class="modal-guide-list">
              <label
                v-for="guide in availableGuides"
                :key="guide.id"
                class="guide-select-item"
                :class="{
                  selected: selectedGuideIds.includes(guide.id),
                  disabled: isAtMaxSelected && !selectedGuideIds.includes(guide.id)
                }"
              >
                <input
                  type="checkbox"
                  :value="guide.id"
                  v-model="selectedGuideIds"
                  class="guide-checkbox"
                  :disabled="isAtMaxSelected && !selectedGuideIds.includes(guide.id)"
                />
                <img :src="guide.avatar" :alt="guide.name" class="guide-mini-avatar" />
                <div class="guide-mini-info">
                  <span class="guide-mini-name">{{ guide.name }}</span>
                  <span class="guide-mini-tag" :class="'V' + guide.level">V{{ guide.level }}</span>
                </div>
                <span class="guide-select-status">{{ guide.online ? '🟢' : '⚫' }}</span>
              </label>
            </div>
          </div>

          <div class="modal-footer">
            <div class="modal-footer-left">
              已选 {{ selectedGuideIds.length }} / {{ maxSelectable }} 个
              <span v-if="isAtMaxSelected" class="max-tip">已达上限</span>
            </div>
            <button class="submit-btn modal-confirm" @click="closeSelectModal">确认</button>
          </div>
        </div>
      </div>
    </div>

    <RefundRulesDrawer v-model="showRefundDrawer" />

    <!-- 查看说明：改为悬浮提示，不再使用弹窗 -->
  </div>
</template>

<script>
import RefundRulesDrawer from './RefundRulesDrawer.vue'

export default {
  name: 'BookingConfirmPageNewStyle',
  components: {
    RefundRulesDrawer
  },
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
      // 含税前预估底价（演示占位，单位：元）
      estimateBaseAmountYuan: 4576,
      // 开票服务费费率（小数，如 0.02 表示 2%，金额按分向下取整）
      invoiceTaxRate: 0.02,
      needInvoice: true,
      showGuideHelp: false,
      showRefundDrawer: false,
      showSelectGuides: false,
      maxSelectable: 6,
      availableGuides: [
        { id: 1, name: '宋伟', level: 3, avatar: 'https://randomuser.me/api/portraits/men/32.jpg', online: true },
        { id: 2, name: '宋苍', level: 4, avatar: 'https://randomuser.me/api/portraits/men/45.jpg', online: false },
        { id: 3, name: '李明', level: 2, avatar: 'https://randomuser.me/api/portraits/women/44.jpg', online: true },
        { id: 4, name: '张华', level: 3, avatar: 'https://randomuser.me/api/portraits/men/52.jpg', online: true },
        { id: 5, name: '王芳', level: 2, avatar: 'https://randomuser.me/api/portraits/women/28.jpg', online: false },
        { id: 6, name: '林嘉', level: 3, avatar: 'https://randomuser.me/api/portraits/women/12.jpg', online: true },
        { id: 7, name: '赵海', level: 2, avatar: 'https://randomuser.me/api/portraits/men/66.jpg', online: false },
        { id: 8, name: '顾言', level: 4, avatar: 'https://randomuser.me/api/portraits/men/68.jpg', online: true },
        { id: 9, name: '周宁', level: 2, avatar: 'https://randomuser.me/api/portraits/women/65.jpg', online: true },
        { id: 10, name: '许乐', level: 3, avatar: 'https://randomuser.me/api/portraits/men/11.jpg', online: false },
        { id: 11, name: '唐雪', level: 2, avatar: 'https://randomuser.me/api/portraits/women/52.jpg', online: true },
        { id: 12, name: '苏青', level: 3, avatar: 'https://randomuser.me/api/portraits/women/21.jpg', online: false }
      ],
      selectedGuideIds: []
    }
  },
  computed: {
    estimateBaseAmountCents() {
      return Math.round(Number(this.estimateBaseAmountYuan) * 100)
    },
    /** 开票服务费（分）：费率 × 底价分，向下取整，避免浮点用万分比整数计算 */
    invoiceServiceFeeAmountCents() {
      if (!this.needInvoice) {
        return 0
      }
      const bp = Math.round(this.invoiceTaxRate * 10000)
      return Math.floor((this.estimateBaseAmountCents * bp) / 10000)
    },
    estimateGrandTotalCents() {
      return this.estimateBaseAmountCents + this.invoiceServiceFeeAmountCents
    },
    estimateBaseDisplay() {
      return this.formatYuanDisplay(this.estimateBaseAmountYuan)
    },
    estimateInvoiceServiceFeeDisplay() {
      if (!this.needInvoice) {
        return '¥0'
      }
      return this.formatYuanFromCents(this.invoiceServiceFeeAmountCents)
    },
    estimateGrandTotalDisplay() {
      return this.formatYuanFromCents(this.estimateGrandTotalCents)
    },
    hasSelectableGuides() {
      return this.availableGuides.length > 0
    },
    isAtMaxSelected() {
      return this.selectedGuideIds.length >= this.maxSelectable
    },
    previewGuides() {
      return this.availableGuides.slice(0, 4)
    },
    isAgreementChecked() {
      if (this.debugScreenshot && this.isDebugState('checkbox-unchecked')) {
        return false
      }
      return true
    },
    isSubmitDisabled() {
      if (!this.debugScreenshot) {
        return false
      }
      return this.isDebugState('submit-disabled')
    }
  },
  mounted() {
    if (this.debugScreenshot && this.isDebugState('guides-empty')) {
      this.availableGuides = []
    }
    if (this.debugScreenshot && this.isDebugState('modal-open') && this.availableGuides.length > 0) {
      this.showSelectGuides = true
    }
    if (this.debugScreenshot && this.isDebugState('popover-open')) {
      this.showGuideHelp = true
    }
    if (this.debugScreenshot && this.isDebugState('checkbox-checked')) {
      // 调试态下显式保留勾选状态，便于截图稳定复现
    }
  },
  methods: {
    formatYuanFromCents(cents) {
      const n = Number(cents) / 100
      return this.formatYuanDisplay(n)
    },
    /** 格式化为中文金额展示（如 ¥4,576 或 ¥4,667.52） */
    formatYuanDisplay(amountYuan) {
      const num = Number(amountYuan)
      if (!Number.isFinite(num)) {
        return '¥0'
      }
      const hasFraction = Math.abs(num % 1) > 1e-9
      const formatted = hasFraction ? num.toFixed(2) : String(Math.round(num))
      const [intPart, frac] = formatted.split('.')
      const withSep = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
      const body = frac ? `${withSep}.${frac}` : withSep
      return `¥${body}`
    },
    isDebugState(state) {
      return this.debugScreenshot && this.debugStates.includes(state)
    },
    openSelectModal() {
      if (!this.hasSelectableGuides) {
        return
      }
      this.showSelectGuides = true
    },
    closeSelectModal() {
      this.showSelectGuides = false
    },
    selectAllGuides() {
      this.selectedGuideIds = this.availableGuides.slice(0, this.maxSelectable).map(g => g.id)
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
  width: 100%;
  max-width: 1920px;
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
  width: 100%;
  max-width: 1920px;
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

.debug-select-wrap {
  position: relative;
}

.form-select.debug-focus {
  border-color: #722ed1;
  box-shadow: 0 0 0 2px rgba(114, 46, 209, 0.15);
}

.debug-dropdown-panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 25;
  border: 1px solid #722ed1;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  overflow: hidden;
}

.debug-option {
  padding: 10px 12px;
  font-size: 13px;
  color: #333;
}

.debug-option + .debug-option {
  border-top: 1px solid #f0f0f0;
}

.form-input::placeholder,
.form-textarea::placeholder {
  color: #bfbfbf;
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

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
  margin-bottom: 0;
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

/* 常用向导优先报价 + 发单（合一卡片） */
.priority-booking-card {
  border: 1px solid #e8e8e8;
}

/* 标题与说明图标同一行，图标紧跟标题不贴右 */
.guide-block-label-row {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 6px 8px;
  margin-top: 4px;
  margin-bottom: 4px;
}

.guide-block-label {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin: 0;
  line-height: 1.4;
}

.guide-block-hint {
  font-size: 12px;
  color: #8c8c8c;
  line-height: 1.5;
  margin-bottom: 10px;
}

.merged-submit-section {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.priority-header {
  margin-bottom: 8px;
}

.priority-header .card-title {
  margin-bottom: 0;
}

.help-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 1px solid #d9d9d9;
  border-radius: 50%;
  background: #fff;
  color: #8c8c8c;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    background 0.2s ease;
}

.help-btn:hover {
  border-color: #722ed1;
  color: #722ed1;
  background: #f9f0ff;
}

.help-btn-icon {
  width: 15px;
  height: 15px;
  display: block;
  flex-shrink: 0;
}

.help-popover {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.help-popover-panel {
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  width: 320px;
  padding: 12px;
  border-radius: 10px;
  background: #fff;
  border: 1px solid #f0f0f0;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  z-index: 20;
}

.help-popover-panel::before {
  content: '';
  position: absolute;
  right: 16px;
  top: -6px;
  width: 12px;
  height: 12px;
  background: #fff;
  border-left: 1px solid #f0f0f0;
  border-top: 1px solid #f0f0f0;
  transform: rotate(45deg);
}

.help-popover-title {
  font-size: 13px;
  font-weight: 700;
  color: #333;
  margin-bottom: 6px;
}

.help-popover-text {
  font-size: 12px;
  color: #666;
  line-height: 1.6;
  margin: 0 0 10px;
}

.help-popover-text--last {
  margin-bottom: 0;
}

.guide-preview {
  width: 100%;
  border: 1px solid #f0f0f0;
  background: #fafafa;
  border-radius: 10px;
  padding: 12px;
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.guide-preview:hover {
  border-color: #722ed1;
  background: #fff;
}

.guide-preview-list {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  background: #fff;
  border: 1px solid #f0f0f0;
  padding: 6px 10px;
  max-height: calc((32px + 20px) * 3.5 + 12px); /* 3.5 行：头像高度 + 上下 padding(约) */
}

.guide-preview-item {
  display: flex;
  align-items: center;
  gap: 10px;
  height: calc(32px + 20px);
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;
}

.guide-preview-item:last-child {
  border-bottom: none;
}

.guide-preview-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.guide-preview-main {
  flex: 1;
  min-width: 0;
}

.guide-preview-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 2px;
}

.guide-preview-name {
  font-size: 13px;
  font-weight: 600;
  color: #333;
}

.guide-preview-tag {
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 10px;
  color: #fff;
  background: #722ed1;
}

.guide-preview-tag.V4 {
  background: #faad14;
}

.guide-preview-meta {
  display: flex;
  align-items: center;
  gap: 6px;
}

.guide-preview-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.guide-preview-dot.online {
  background: #52c41a;
}

.guide-preview-dot.offline {
  background: #bfbfbf;
}

.guide-preview-meta-text {
  font-size: 12px;
  color: #8c8c8c;
}

.guide-preview-right {
  font-size: 12px;
  color: #8c8c8c;
}

.preview-mask {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 44px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.96) 75%, rgba(255, 255, 255, 1) 100%);
  pointer-events: none;
}

.guide-preview-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 10px;
}

.footer-left {
  display: flex;
  gap: 10px;
  font-size: 12px;
  color: #8c8c8c;
}

.footer-action {
  font-size: 12px;
  color: #722ed1;
  font-weight: 600;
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

.checkbox-text .agreement-doc-link--a {
  text-decoration: underline;
}

.agreement-doc-link {
  color: #1890ff;
  text-decoration: underline;
  cursor: pointer;
}

button.agreement-doc-link {
  border: none;
  background: none;
  padding: 0;
  margin: 0;
  font: inherit;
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

.submit-btn:disabled {
  background: #d9d9d9;
  cursor: not-allowed;
  opacity: 1;
}

.submit-btn-amount {
  margin-left: 8px;
  font-variant-numeric: tabular-nums;
  opacity: 0.95;
}

.debug-msg {
  margin-top: 10px;
  padding: 8px 10px;
  border-radius: 6px;
  font-size: 12px;
}

.debug-msg.success {
  color: #237804;
  background: #f6ffed;
  border: 1px solid #b7eb8f;
}

.debug-msg.error {
  color: #a8071a;
  background: #fff1f0;
  border: 1px solid #ffa39e;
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

/* 弹窗（复用 help-modal 体系） */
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
  width: 520px;
  max-height: 80vh;
  background: #fff;
  border-radius: 12px;
  padding: 24px;
}

/* 选向导弹窗：仅中间列表滚动，顶栏与底部固定 */
.help-modal-content--select-guide {
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
}

.help-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  flex-shrink: 0;
}

.help-modal-title {
  font-size: 16px;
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

.help-modal-body--select-guide {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.modal-actions {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  flex-shrink: 0;
}

.modal-guide-scroll {
  flex: 1;
  min-height: 120px;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-right: 4px;
  margin-right: -4px;
}

.modal-guide-scroll::-webkit-scrollbar {
  width: 6px;
}

.modal-guide-scroll::-webkit-scrollbar-thumb {
  background: #d9d9d9;
  border-radius: 3px;
}

.modal-guide-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.guide-select-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.guide-select-item:hover {
  border-color: #722ed1;
  background: #fafafa;
}

.guide-select-item.selected {
  border-color: #722ed1;
  background: #f8f0ff;
}

.guide-select-item.disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.guide-select-item.disabled:hover {
  border-color: #e8e8e8;
  background: #fff;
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
  font-weight: 600;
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

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-shrink: 0;
  margin-top: 12px;
  padding-top: 14px;
  border-top: 1px solid #f0f0f0;
  background: #fff;
}

.modal-footer-left {
  font-size: 13px;
  color: #666;
}

.max-tip {
  margin-left: 8px;
  font-size: 12px;
  color: #d46b08;
  background: #fff7e6;
  border: 1px solid #ffd591;
  padding: 2px 6px;
  border-radius: 999px;
}

.modal-confirm {
  width: auto;
  padding: 10px 18px;
  font-size: 14px;
}
</style>

