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

            <!-- 常用向导报价进展：hover状态展示对应向导 -->
            <section class="pq-panel" aria-labelledby="pq-heading">
              <div class="pq-panel-head">
                <h3 id="pq-heading" class="pq-title">常用向导报价进展</h3>
                <span class="pq-update" role="status">{{ priorityQuote.lastUpdatedText }}</span>
              </div>

              <div class="pq-stats-hover">
                <div
                  v-for="(stat, key) in priorityQuoteStatsHover"
                  :key="key"
                  class="pq-stat-hover"
                  :class="`pq-stat-hover--${key}`"
                  @mouseenter="hoveredStat = key"
                  @mouseleave="hoveredStat = null"
                >
                  <span class="pq-stat-num">{{ stat.value }}</span>
                  <span class="pq-stat-label">{{ stat.label }}</span>
                  <!-- hover弹出的向导列表 -->
                  <Transition name="fade">
                    <div v-if="hoveredStat === key && stat.guides.length > 0" class="pq-stat-popover">
                      <div
                        v-for="guide in stat.guides"
                        :key="guide.id"
                        class="pq-stat-popover-row"
                      >
                        <img
                          v-if="guide.avatar"
                          :src="guide.avatar"
                          :alt="`${guide.name}头像`"
                          class="pq-guide-avatar"
                        />
                        <div v-else class="pq-guide-avatar pq-guide-avatar--text">{{ guide.name.slice(0, 1) }}</div>
                        <span class="pq-guide-name">{{ guide.name }}</span>
                      </div>
                    </div>
                  </Transition>
                </div>
              </div>
            </section>

          <div class="available-guides">
            <h4 class="section-title">
              {{
                quotedGuidesForSelection.length > 0
                  ? `当前有 ${quotedGuidesForSelection.length} 个向导可选`
                  : '暂无可选报价的向导'
              }}
            </h4>
            <div v-if="quotedGuidesForSelection.length > 0" class="guide-options">
              <article
                v-for="g in quotedGuidesForSelection"
                :key="g.id"
                class="guide-card"
              >
                <!-- 左侧约三成：向导形象竖版 -->
                <div class="guide-card__photo">
                  <img
                    :src="g.avatar"
                    :alt="`${g.name}形象照`"
                    class="guide-card__photo-img"
                  />
                </div>
                <div class="guide-card__main">
                  <div class="guide-card__row-top">
                    <div class="guide-card__col-info">
                      <div class="guide-card__name-row">
                        <h4 class="guide-card__name">{{ g.name }}</h4>
                        <span class="guide-card__lvl" :class="{ 'guide-card__lvl--gold': g.level >= 4 }">
                          <svg class="guide-card__lvl-diamond" viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="currentColor" d="M12 5l5 7-5 7-5-7 5-7z" />
                          </svg>
                          V{{ g.level }}
                        </span>
                      </div>
                      <div class="guide-card__stats">
                        <span class="guide-card__rating">{{ g.rating }}</span>
                        <span class="guide-card__review-line">
                          {{ g.reviewCount }}条点评 · 累计服务{{ g.serviceCount }}次
                        </span>
                      </div>
                      <div class="guide-card__vehicle">
                        <span class="guide-card__veh-label">车辆</span>
                        <span class="guide-card__veh-text">{{ g.carName }}</span>
                      </div>
                    </div>
                    <div v-if="g.vehicleGalleryThumb" class="guide-card__thumb-wrap">
                      <img
                        :src="g.vehicleGalleryThumb"
                        alt="车辆图"
                        class="guide-card__thumb-img"
                      />
                      <span
                        v-if="g.vehicleGalleryExtra > 0"
                        class="guide-card__thumb-more"
                      >+{{ g.vehicleGalleryExtra }}</span>
                    </div>
                  </div>

                  <div class="guide-card__row-bottom">
                    <div class="guide-card__price-wrap">
                      <div class="guide-card__price-cluster">
                        <span v-if="g.showBestPriceTag" class="guide-card__tag-best">价格最优</span>
                        <div class="guide-card__price-main">
                          <span class="guide-card__price-prefix">{{ g.quoteLabel }}</span>
                          <span class="guide-card__price-num">{{ formatGuideQuoteYuan(g) }}</span>
                        </div>
                        <div class="guide-card__price-sub">
                          <span class="guide-card__price-sub-text">
                            含税/费总价 {{ formatGuideTotalWithTax(g) }}
                          </span>
                          <div
                            class="guide-card__fee-hit"
                            @mouseenter="feePopoverGuideId = g.id"
                            @mouseleave="feePopoverGuideId = null"
                          >
                            <button
                              type="button"
                              class="guide-card__fee-icon"
                              aria-label="查看费用明细"
                            >
                              <!-- 信息图标（悬停展开明细） -->
                              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                                <path
                                  fill="currentColor"
                                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
                                />
                              </svg>
                            </button>
                            <div
                              v-show="feePopoverGuideId === g.id"
                              class="guide-card__fee-popover"
                              role="tooltip"
                            >
                              <div class="guide-card__fee-pop-inner">
                                <div class="guide-card__fee-pop-title">费用明细</div>
                                <div class="guide-card__fee-pop-sum">
                                  <span class="guide-card__fee-pop-sum-label">含税/费总价</span>
                                  <span class="guide-card__fee-pop-sum-val">{{ formatGuideTotalWithTax(g) }}</span>
                                </div>
                                <!-- 平台加价构成说明（一行小字） -->
                                <p class="guide-card__fee-pop-note">
                                  <template v-if="bookingNeedInvoice">
                                    总价与向导报价的差额包含<strong>平台发展基金</strong>（支撑平台建设与服务保障）；您在预订中已勾选开票，因此另含<strong>开票相关税/费</strong>。
                                  </template>
                                  <template v-else>
                                    总价与向导报价的差额主要为<strong>平台发展基金</strong>；当前预订未勾选开票，明细中不含开票税/费。
                                  </template>
                                </p>
                                <div class="guide-card__fee-pop-box">
                                  <div class="guide-card__fee-pop-row">
                                    <span>向导报价</span>
                                    <span>{{ formatGuideQuoteYuan(g) }}</span>
                                  </div>
                                  <div class="guide-card__fee-pop-row">
                                    <span>{{ bookingNeedInvoice ? '开票税/费' : '税/费' }}</span>
                                    <span>{{ formatGuideTaxFeeYuan(g) }}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="guide-card__actions">
                      <button type="button" class="guide-card__btn-contact">
                        <svg class="guide-card__btn-ico" viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            fill="currentColor"
                            d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"
                          />
                        </svg>
                        联系TA
                      </button>
                      <button type="button" class="guide-card__btn-select">选择TA</button>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div v-else class="avail-guides-empty">报价未到或暂无向导接单，请稍候刷新。</div>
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
          <div
            class="fee-item fee-item--action"
            role="button"
            tabindex="0"
            @click="showRefundDrawer = true"
            @keydown.enter.prevent="showRefundDrawer = true"
          >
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

    <RefundRulesDrawer v-model="showRefundDrawer" />
  </div>
</template>

<script>
import RefundRulesDrawer from './RefundRulesDrawer.vue'

export default {
  name: 'GuideSelectionPage',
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
      showCancelConfirm: false,
      showRefundDrawer: false,
      /** 悬停哪位向导的费用说明气泡（含税/费拆行） */
      feePopoverGuideId: null,
      /** 与预订页一致：是否勾选开票（演示态，接口接入后可改为订单字段） */
      bookingNeedInvoice: true,
      /** 当前hover的状态类型 */
      hoveredStat: null,
      /**
       * 常用向导进展与下方「可选向导」同源：人数、状态、报价卡均由此列表推导，避免前后不一致
       */
      priorityQuote: {
        lastUpdatedText: '系统更新于 14:32',
        guides: [
          {
            id: 1,
            name: '顾言',
            status: 'unread',
            avatar: 'https://randomuser.me/api/portraits/men/68.jpg'
          },
          {
            id: 2,
            name: '林嘉',
            status: 'read_pending',
            avatar: 'https://randomuser.me/api/portraits/women/12.jpg'
          },
          {
            id: 3,
            name: '赵海',
            status: 'read_pending',
            avatar: 'https://randomuser.me/api/portraits/men/66.jpg'
          },
          {
            id: 4,
            name: '蔡庆昌',
            status: 'quoted',
            level: 2,
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=640&fit=crop',
            rating: '0.0',
            reviewCount: 417,
            serviceCount: 182,
            carName: '丰田舒适7座',
            vehicleGalleryThumb:
              'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=120&h=120&fit=crop',
            vehicleGalleryExtra: 4,
            quoteYuan: 450,
            quoteLabel: '一口价',
            showBestPriceTag: true
          },
          {
            id: 5,
            name: '宋苍',
            status: 'quoted',
            level: 4,
            avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
            rating: '4.9',
            reviewCount: 54,
            serviceCount: 8,
            carName: '宝马豪华5座',
            vehicleGalleryThumb:
              'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=120&h=120&fit=crop',
            vehicleGalleryExtra: 2,
            quoteYuan: 18000,
            quoteLabel: '一口价',
            showBestPriceTag: false
          }
        ]
      },
      statusTextMap: {
        unread: '未读',
        read_pending: '已读未报价',
        quoted: '已报价'
      },
      statusHintMap: {
        unread: '等待向导查看推送',
        read_pending: '已读单，尚未提交报价',
        quoted: '已报价，可在下方比选成交'
      }
    }
  },
  computed: {
    /** 由 guides 推导统计，与列表人数、状态严格一致 */
    priorityQuoteStats() {
      const list = this.priorityQuote.guides
      const n = list.length
      const unread = list.filter(g => g.status === 'unread').length
      return {
        notified: n,
        read: n - unread,
        quoting: list.filter(g => g.status === 'quoted').length
      }
    },
    /** 带向导列表的hover统计 */
    priorityQuoteStatsHover() {
      const list = this.priorityQuote.guides
      const unreadGuides = list.filter(g => g.status === 'unread')
      const readGuides = list.filter(g => g.status === 'read_pending')
      const quotedGuides = list.filter(g => g.status === 'quoted')
      return {
        notified: {
          label: '已推送',
          value: list.length,
          guides: list
        },
        read: {
          label: '已读',
          value: readGuides.length + quotedGuides.length,
          guides: [...readGuides, ...quotedGuides]
        },
        quoting: {
          label: '已报价',
          value: quotedGuides.length,
          guides: quotedGuides
        }
      }
    },
    /** 已出价、可选择的向导（与进展区「已报价」为同一批人） */
    quotedGuidesForSelection() {
      return this.priorityQuote.guides.filter(g => g.status === 'quoted')
    }
  },
  mounted() {
    if (this.debugScreenshot && this.debugStates.includes('modal-open')) {
      this.showCancelConfirm = true
    }
  },
  methods: {
    closeCancelConfirm() {
      this.showCancelConfirm = false
    },
    /** 向导报价（元）转成分，用于税/费计算 */
    guideQuoteCents(g) {
      return Math.round(Number(g.quoteYuan) * 100)
    },
    /** 开票税/费：底价的 2%，按分向下取整（与预订页一致）；未勾选开票时为 0 */
    guideTaxFeeCents(g) {
      if (!this.bookingNeedInvoice) {
        return 0
      }
      const bp = 200
      return Math.floor((this.guideQuoteCents(g) * bp) / 10000)
    },
    formatYuanFromCents(cents) {
      const n = Number(cents) / 100
      const hasFrac = Math.abs(n % 1) > 1e-9
      const formatted = hasFrac ? n.toFixed(2) : String(Math.round(n))
      const [intPart, frac] = formatted.split('.')
      const sep = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
      return `¥${frac ? `${sep}.${frac}` : sep}`
    },
    formatGuideQuoteYuan(g) {
      return this.formatYuanFromCents(this.guideQuoteCents(g))
    },
    formatGuideTaxFeeYuan(g) {
      return this.formatYuanFromCents(this.guideTaxFeeCents(g))
    },
    guideTotalTaxCents(g) {
      return this.guideQuoteCents(g) + this.guideTaxFeeCents(g)
    },
    formatGuideTotalWithTax(g) {
      return this.formatYuanFromCents(this.guideTotalTaxCents(g))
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
  width: 100%;
  max-width: 1920px;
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

/* 常用向导报价进展（hover状态展示对应向导） */
.pq-panel {
  margin: 16px 0 0;
  padding: 14px 16px 14px;
  border-radius: 8px;
  border: 1px solid #f0f0f0;
  background: #fafafa;
}

.pq-panel-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.pq-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.pq-update {
  font-size: 12px;
  color: #bfbfbf;
  flex-shrink: 0;
}

.pq-stats-hover {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.pq-stat-hover {
  position: relative;
  text-align: center;
  padding: 8px 6px;
  border-radius: 6px;
  background: #fff;
  border: 1px solid #eee;
  cursor: default;
  transition:
    border-color 0.2s ease,
    background 0.2s ease;
}

.pq-stat-hover:hover,
.pq-stat-hover--hovered {
  border-color: #d3adf7;
  background: #f9f6ff;
}

.pq-stat-hover--notified:hover {
  border-color: #722ed1;
}

.pq-stat-hover--read:hover {
  border-color: #1677ff;
}

.pq-stat-hover--quoting:hover {
  border-color: #52c41a;
}

.pq-stat-num {
  display: block;
  font-size: 17px;
  font-weight: 600;
  color: #333;
  line-height: 1.2;
}

.pq-stat-label {
  font-size: 12px;
  color: #8c8c8c;
  margin-top: 2px;
  display: block;
}

/* hover弹出的向导列表 */
.pq-stat-popover {
  position: absolute;
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 20;
  min-width: 160px;
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 10px;
  padding: 10px 12px;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.1);
  text-align: left;
}

.pq-stat-popover::before {
  content: '';
  position: absolute;
  top: -7px;
  left: 50%;
  transform: translateX(-50%) rotate(45deg);
  width: 12px;
  height: 12px;
  background: #fff;
  border-left: 1px solid #e8e8e8;
  border-top: 1px solid #e8e8e8;
}

.pq-stat-popover-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
}

.pq-stat-popover-row + .pq-stat-popover-row {
  border-top: 1px solid #f5f5f5;
}

.pq-guide-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.pq-guide-avatar--text {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f0f0;
  color: #666;
  font-size: 12px;
  font-weight: 600;
}

.pq-guide-name {
  font-size: 13px;
  font-weight: 500;
  color: #333;
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-4px);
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

.avail-guides-empty {
  padding: 12px 14px;
  border: 1px dashed #d9d9d9;
  border-radius: 8px;
  background: #fafafa;
  font-size: 13px;
  line-height: 1.55;
  color: #666;
}

/* 可选向导卡片：一行两个 + 左右分栏 + 悬停费用气泡 */
.guide-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.guide-card {
  display: flex;
  gap: 18px;
  align-items: stretch;
  min-width: 0;
  padding: 18px 20px;
  background: #fff;
  border: 1px solid #eaeaea;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.guide-card:hover {
  border-color: #d3adf7;
  box-shadow: 0 8px 28px rgba(114, 46, 209, 0.12);
}

.guide-card__photo {
  flex: 0 0 29%;
  min-width: 120px;
  max-width: 220px;
  border-radius: 12px;
  overflow: hidden;
  background: #f5f5f5;
  align-self: stretch;
}

.guide-card__photo-img {
  width: 100%;
  height: 100%;
  min-height: 200px;
  object-fit: cover;
  display: block;
}

.guide-card__main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.guide-card__row-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
}

.guide-card__col-info {
  flex: 1;
  min-width: 0;
}

.guide-card__name-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 10px;
}

.guide-card__name {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #1a1a1a;
}

.guide-card__lvl {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 10px 2px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: #722ed1;
  background: #f4f0ff;
  border: 1px solid #d3adf7;
}

.guide-card__lvl--gold {
  color: #ad6800;
  background: #fffbe6;
  border-color: #ffe58f;
}

.guide-card__lvl-diamond {
  width: 12px;
  height: 12px;
  flex-shrink: 0;
}

.guide-card__stats {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.guide-card__rating {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  padding: 4px 6px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #597ef7 0%, #722ed1 100%);
}

.guide-card__review-line {
  font-size: 13px;
  color: #8c8c8c;
  text-decoration: underline;
  text-decoration-style: dotted;
  text-underline-offset: 3px;
  cursor: default;
}

.guide-card__vehicle {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.guide-card__veh-label {
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  color: #fff;
  background: #595959;
}

.guide-card__veh-text {
  font-size: 14px;
  color: #262626;
  font-weight: 500;
}

.guide-card__thumb-wrap {
  position: relative;
  flex-shrink: 0;
  width: 76px;
  height: 76px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #f0f0f0;
  background: #fafafa;
}

.guide-card__thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.guide-card__thumb-more {
  position: absolute;
  right: 4px;
  bottom: 4px;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  color: #fff;
  background: rgba(0, 0, 0, 0.58);
}

.guide-card__row-bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.guide-card__price-wrap {
  flex: 1;
  min-width: 160px;
}

.guide-card__price-cluster {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

.guide-card__tag-best {
  font-size: 13px;
  font-weight: 600;
  color: #52c41a;
}

.guide-card__price-main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}

.guide-card__price-prefix {
  font-size: 13px;
  color: #8c8c8c;
}

.guide-card__price-num {
  font-size: 28px;
  font-weight: 700;
  color: #1677ff;
  letter-spacing: -0.02em;
  line-height: 1;
}

.guide-card__price-sub {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.guide-card__price-sub-text {
  font-size: 12px;
  color: #8c8c8c;
}

.guide-card__fee-hit {
  position: relative;
  display: inline-flex;
  align-items: center;
  /* 向左扩一点透明命中区，减少移入气泡时闪断 */
  padding: 6px 0 6px 8px;
  margin: -6px 0 -6px -8px;
}

.guide-card__fee-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: #bfbfbf;
  cursor: help;
  transition:
    color 0.15s ease,
    background 0.15s ease;
}

.guide-card__fee-icon:hover,
.guide-card__fee-hit:hover .guide-card__fee-icon {
  color: #1677ff;
  background: #e6f4ff;
}

.guide-card__fee-popover {
  position: absolute;
  left: auto;
  right: 100%;
  margin-right: 4px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 30;
  width: min(268px, 72vw);
  pointer-events: auto;
  filter: drop-shadow(0 8px 24px rgba(0, 0, 0, 0.12));
}

.guide-card__fee-pop-inner {
  position: relative;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 12px;
  padding: 14px 16px;
}

.guide-card__fee-pop-inner::after {
  content: '';
  position: absolute;
  right: -7px;
  top: 50%;
  transform: translateY(-50%) rotate(45deg);
  width: 12px;
  height: 12px;
  background: #fff;
  border-right: 1px solid #f0f0f0;
  border-top: 1px solid #f0f0f0;
}

.guide-card__fee-pop-title {
  font-size: 15px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 12px;
}

.guide-card__fee-pop-sum {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 12px;
}

.guide-card__fee-pop-sum-label {
  font-size: 13px;
  color: #8c8c8c;
}

.guide-card__fee-pop-sum-val {
  font-size: 22px;
  font-weight: 700;
  color: #262626;
}

.guide-card__fee-pop-note {
  margin: 0 0 12px;
  font-size: 11px;
  line-height: 1.55;
  color: #8c8c8c;
}

.guide-card__fee-pop-note strong {
  font-weight: 600;
  color: #595959;
}

.guide-card__fee-pop-box {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 10px 12px;
}

.guide-card__fee-pop-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: #8c8c8c;
}

.guide-card__fee-pop-row + .guide-card__fee-pop-row {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid #eaeaea;
}

.guide-card__actions {
  display: flex;
  gap: 10px;
  flex-shrink: 0;
}

.guide-card__btn-contact {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid #d9d9d9;
  background: #fff;
  font-size: 14px;
  color: #595959;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}

.guide-card__btn-contact:hover {
  border-color: #722ed1;
  color: #722ed1;
}

.guide-card__btn-ico {
  width: 16px;
  height: 16px;
}

.guide-card__btn-select {
  padding: 8px 20px;
  border-radius: 8px;
  border: 1px solid #91caff;
  background: linear-gradient(180deg, #f5fbff 0%, #eef7ff 100%);
  font-size: 14px;
  font-weight: 600;
  color: #1677ff;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background 0.2s ease;
}

.guide-card__btn-select:hover {
  border-color: #1677ff;
  background: #e6f4ff;
}

@media (max-width: 780px) {
  .guide-options {
    grid-template-columns: 1fr;
  }

  .guide-card {
    flex-direction: column;
  }

  .guide-card__photo {
    flex: none;
    max-width: none;
    width: 100%;
    max-height: 280px;
  }

  .guide-card__fee-popover {
    right: auto;
    left: 0;
    top: calc(100% + 10px);
    transform: none;
  }

  .guide-card__fee-pop-inner::after {
    display: none;
  }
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

.fee-item--action:focus-visible {
  outline: 2px solid #722ed1;
  outline-offset: 2px;
  border-radius: 4px;
}

.fee-item--action:active {
  opacity: 0.85;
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
