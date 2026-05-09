<template>
  <div class="booking-confirm-page">
    <header class="header">
      <div class="header-left">
        <div class="logo">
          <span class="logo-icon">☁️</span>
          <span class="logo-text">小云智能</span>
        </div>
        <nav class="nav-menu">
          <a href="#" class="nav-item active">全球包车</a>
          <a href="#" class="nav-item">接送机</a>
          <a href="#" class="nav-item">酒店</a>
          <a href="#" class="nav-item">当地小团</a>
        </nav>
      </div>
      <div class="header-right">
        <span class="balance">我的余额：¥0</span>
        <a href="#" class="my-orders">我的订单</a>
      </div>
    </header>

    <div class="steps-container">
      <div class="steps">
        <div class="step-item completed"><div class="step-number">1</div><div class="step-title">编辑行程</div></div>
        <div class="step-line completed"></div>
        <div class="step-item completed"><div class="step-number">2</div><div class="step-title">选车选服务</div></div>
        <div class="step-line completed"></div>
        <div class="step-item active"><div class="step-number">3</div><div class="step-title">支付预估价</div></div>
        <div class="step-line"></div>
        <div class="step-item"><div class="step-number">4</div><div class="step-title">选向导</div></div>
      </div>
    </div>

    <div class="page-title-section">
      <h1 class="page-title">支付预估价，开始选向导</h1>
      <p class="page-subtitle">可先完善行程信息，再按需设置“常用向导优先报价”</p>
    </div>

    <div class="main-content">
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
          <label class="checkbox-label-merge">
            <input v-model="needInvoice" type="checkbox" class="checkbox-merge" />
            <span class="merge-agreement-line">需要开具发票（含开票服务费）</span>
          </label>
        </div>
      </div>

      <div class="right-content">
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

        <div class="card priority-submit-merged-card">
          <h3 class="card-title">发单</h3>

          <p class="guide-block-label">常用向导优先报价</p>

          <!-- 说明文案收入信息图标悬浮层 -->
          <div class="empty-select-state">
            <div class="empty-icon">👥</div>
            <div class="empty-title-row">
              <span class="empty-title">暂无可选常用向导</span>
              <div
                class="empty-help-wrap"
                @mouseenter="showEmptyGuideHelp = true"
                @mouseleave="showEmptyGuideHelp = false"
              >
                <button
                  type="button"
                  class="empty-help-btn"
                  aria-label="查看说明"
                  title="查看说明"
                  :aria-expanded="showEmptyGuideHelp ? 'true' : 'false'"
                  @focus="showEmptyGuideHelp = true"
                  @blur="showEmptyGuideHelp = false"
                >
                  <svg class="empty-help-btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      fill="currentColor"
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
                    />
                  </svg>
                </button>
                <div v-if="showEmptyGuideHelp" class="empty-help-panel" role="tooltip">
                  常用向导库无向导，或暂无向导可接本单时会出现此提示。不影响您继续发单。
                </div>
              </div>
            </div>
            <button type="button" class="primary-outline-btn" @click="goFavorites">去常用向导库</button>
          </div>

          <div class="merged-submit-section">
            <div class="agreement">
              <label class="checkbox-label-merge">
                <input type="checkbox" class="checkbox-merge" checked />
                <span class="merge-agreement-line">
                  我已阅读并同意
                  <button type="button" class="merge-doc-link" @click.stop="showRefundDrawer = true">
                    《退改规则说明》
                  </button>
                  与《费用包含说明》
                </span>
              </label>
            </div>
            <button class="submit-btn" type="button">
              预付发单<span class="submit-btn-amount">{{ estimateGrandTotalDisplay }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
    <RefundRulesDrawer v-model="showRefundDrawer" />
  </div>
</template>

<script>
import RefundRulesDrawer from './RefundRulesDrawer.vue'

export default {
  name: 'BookingConfirmPageGuideEmptyState',
  components: {
    RefundRulesDrawer
  },
  data() {
    return {
      // 含税前预估底价（演示占位，单位：元）
      estimateBaseAmountYuan: 4576,
      invoiceTaxRate: 0.02,
      needInvoice: true,
      showEmptyGuideHelp: false,
      showRefundDrawer: false
    }
  },
  computed: {
    estimateBaseAmountCents() {
      return Math.round(Number(this.estimateBaseAmountYuan) * 100)
    },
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
    }
  },
  methods: {
    formatYuanFromCents(cents) {
      return this.formatYuanDisplay(Number(cents) / 100)
    },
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
    goFavorites() {
      this.$emit('go-favorites')
    }
  }
}
</script>

<style scoped>
* { margin: 0; padding: 0; box-sizing: border-box; }
.booking-confirm-page { min-height: 100vh; background: #f5f5f5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; }
.header { display: flex; justify-content: space-between; align-items: center; padding: 0 40px; height: 60px; background: #fff; border-bottom: 1px solid #e8e8e8; }
.header-left { display: flex; align-items: center; gap: 32px; }
.logo { display: flex; align-items: center; gap: 8px; }
.logo-text { font-size: 18px; font-weight: 600; color: #333; }
.nav-menu { display: flex; gap: 20px; }
.nav-item { font-size: 14px; color: #666; text-decoration: none; }
.nav-item.active { color: #1890ff; }
.header-right { display: flex; gap: 16px; font-size: 14px; }
.my-orders { color: #666; text-decoration: none; }

.steps-container { background: #fff; padding: 20px 0; border-bottom: 1px solid #e8e8e8; }
.steps { display: flex; align-items: center; justify-content: center; }
.step-item { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.step-number { width: 32px; height: 32px; border-radius: 50%; background: #f0f0f0; color: #999; display: flex; align-items: center; justify-content: center; }
.step-item.completed .step-number { background: #1890ff; color: #fff; }
.step-item.active .step-number { background: #722ed1; color: #fff; }
.step-title { font-size: 13px; color: #666; }
.step-line { width: 76px; height: 2px; background: #e8e8e8; margin: 0 12px 22px; }
.step-line.completed { background: #1890ff; }

.page-title-section { text-align: center; padding: 28px 0 18px; }
.page-title { font-size: 20px; color: #333; margin-bottom: 8px; }
.page-subtitle { font-size: 13px; color: #8c8c8c; }

.main-content { width: 100%; max-width: 1920px; margin: 0 auto; padding: 0 40px 40px; display: flex; gap: 24px; }
.left-content { flex: 1; display: flex; flex-direction: column; gap: 16px; }
.right-content { width: 360px; display: flex; flex-direction: column; gap: 16px; }
.card { background: #fff; border: 1px solid #e8e8e8; border-radius: 10px; padding: 18px; }
.card-title { font-size: 15px; color: #333; margin-bottom: 10px; }
.card-subtitle { font-size: 12px; color: #8c8c8c; line-height: 1.6; margin-bottom: 10px; }

.trip-header { margin-bottom: 16px; }
.trip-title { font-size: 18px; color: #333; margin-bottom: 6px; }
.trip-date { font-size: 13px; color: #8c8c8c; }
.trip-detail {
  background-color: #f6ffed;
  border: 1px solid #b7eb8f;
  border-radius: 6px;
  padding: 16px;
  margin-bottom: 16px;
}
.car-type { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.car-name { font-size: 16px; font-weight: 600; color: #333; }
.car-date { font-size: 13px; color: #666; }
.car-tag {
  font-size: 12px;
  color: #52c41a;
  background-color: #f6ffed;
  border: 1px solid #b7eb8f;
  padding: 2px 8px;
  border-radius: 4px;
}
.car-capacity { font-size: 13px; color: #666; margin-bottom: 4px; }
.service-type { font-size: 13px; color: #333; }
.trip-notice { display: flex; flex-direction: column; gap: 8px; }
.notice-item { font-size: 13px; color: #666; display: flex; align-items: center; gap: 6px; }
.notice-icon { color: #1890ff; font-size: 14px; }
.notice-icon.warning { color: #faad14; }

.form-row { display: flex; gap: 16px; }
.form-item { flex: 1; }
.form-label { display: block; font-size: 13px; color: #666; margin-bottom: 8px; }
.form-input,
.form-select,
.form-textarea {
  width: 100%;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  padding: 10px 12px;
  background: #fafafa;
  color: #666;
  font-size: 14px;
}
.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #1890ff;
}
.form-textarea { resize: vertical; min-height: 80px; }
.contact-info {
  margin-top: 12px;
  padding: 12px;
  background-color: #fafafa;
  border-radius: 6px;
}
.contact-name { font-size: 14px; font-weight: 500; color: #333; margin-bottom: 8px; }
.contact-phone { display: flex; align-items: center; gap: 12px; }
.phone-code {
  font-size: 13px;
  color: #666;
  padding: 4px 8px;
  background-color: #fff;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
}
.phone-number { font-size: 14px; color: #333; }

.price-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #666;
  padding: 10px 0;
}
.price-item.total { padding-top: 14px; }
.price-label { color: #666; }
.price-value { color: #333; font-weight: 500; }
.price-value.total-price { font-size: 20px; color: #722ed1; font-weight: 600; }
.price-divider { height: 1px; background-color: #f0f0f0; }
.price-sub-item { padding: 8px 0 8px 16px; margin-bottom: 8px; }
.sub-item-detail { display: flex; justify-content: space-between; margin-bottom: 4px; }
.sub-name { font-size: 13px; color: #666; }
.sub-price { font-size: 13px; color: #999; }
.sub-item-date { font-size: 12px; color: #999; }

.guide-block-label {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin-top: 4px;
  margin-bottom: 4px;
}
.merged-submit-section {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.empty-select-state {
  border: 1px dashed #d9d9d9;
  border-radius: 10px;
  padding: 16px 18px;
  background: #fafafa;
  text-align: center;
}
.empty-icon { font-size: 28px; margin-bottom: 8px; text-align: center; }

.empty-title-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.empty-title {
  font-size: 14px;
  color: #333;
  font-weight: 600;
  line-height: 1.45;
  margin: 0;
}

.empty-help-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.empty-help-btn {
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

.empty-help-btn:hover {
  border-color: #722ed1;
  color: #722ed1;
  background: #f9f0ff;
}

.empty-help-btn:focus-visible {
  outline: 2px solid #722ed1;
  outline-offset: 2px;
}

.empty-help-btn-icon {
  width: 15px;
  height: 15px;
  display: block;
}

.empty-help-panel {
  position: absolute;
  left: 50%;
  top: calc(100% + 8px);
  transform: translateX(-50%);
  z-index: 20;
  width: 248px;
  padding: 10px 12px;
  border-radius: 8px;
  background: #fff;
  border: 1px solid #f0f0f0;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
  font-size: 12px;
  line-height: 1.55;
  color: #595959;
  text-align: left;
}

.empty-help-panel::before {
  content: '';
  position: absolute;
  left: 50%;
  top: -5px;
  width: 10px;
  height: 10px;
  margin-left: -5px;
  background: #fff;
  border-left: 1px solid #f0f0f0;
  border-top: 1px solid #f0f0f0;
  transform: rotate(45deg);
}

.primary-outline-btn {
  display: block;
  width: 100%;
  max-width: 280px;
  margin: 0 auto;
  margin-top: 4px;
  border: 1px solid #722ed1;
  color: #722ed1;
  background: #fff;
  border-radius: 8px;
  padding: 8px 12px;
  cursor: pointer;
  font-size: 13px;
}
.primary-outline-btn:hover {
  background: #722ed1;
  color: #fff;
}

.agreement { background: #fafafa; border: 1px solid #f0f0f0; border-radius: 8px; font-size: 12px; color: #666; padding: 10px 12px; margin-bottom: 0; }
.checkbox-label-merge {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
  margin: 0;
}
.checkbox-merge {
  margin-top: 2px;
  flex-shrink: 0;
}
.merge-agreement-line {
  line-height: 1.55;
}
.merge-doc-link {
  border: none;
  background: none;
  padding: 0;
  margin: 0;
  color: #1890ff;
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
}
.merge-doc-link:hover {
  color: #40a9ff;
}

.submit-btn { width: 100%; padding: 12px; border: 0; border-radius: 8px; background: linear-gradient(135deg, #722ed1 0%, #531dab 100%); color: #fff; cursor: pointer; margin-top: 12px; }
.submit-btn-amount {
  margin-left: 8px;
  font-variant-numeric: tabular-nums;
  opacity: 0.95;
}
</style>

