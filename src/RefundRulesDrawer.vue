<template>
  <!-- 退改规则侧边抽屉（按设计稿 Frame 1171275887 样式还原） -->
  <Teleport to="body">
    <Transition name="refund-drawer">
      <div v-if="modelValue" class="refund-drawer-root" aria-modal="true" role="dialog" aria-labelledby="refund-drawer-title">
        <div class="refund-drawer-mask" @click="close"></div>
        <aside class="refund-drawer-panel">
          <header class="refund-drawer-header">
            <button type="button" class="refund-drawer-back" aria-label="返回" @click="close">
              <span class="refund-drawer-back-icon" aria-hidden="true">‹</span>
              <span class="refund-drawer-back-text">返回</span>
            </button>
            <h2 id="refund-drawer-title" class="refund-drawer-title">退改规则说明</h2>
            <div class="refund-drawer-header-spacer"></div>
          </header>

          <!-- Frame 1171275887：列方向 + padding 20 24 + gap 20 -->
          <div class="rr-frame-root">
            <!-- Frame 1000009413：服务保障声明 -->
            <div class="rr-frame-service">
              <h3 class="rr-service-title">服务保障声明</h3>
              <p class="rr-service-p">
                小云智能致力于构建共赢、公平、彼此信赖的合作生态，为同业商家和目的地服务者的交易、履约提供服务保障，维护双方的合法权益。平台推出"安心订+安心服务"双向保障计划，旨在通过明确的约定，让每一次预订和服务都有据可依，让双方的承诺都有价可循。
              </p>
              <p class="rr-service-p rr-service-p--contract">
                基于文化与旅游部GF-2014-2402出境旅游合同范本，您在使用本服务前，须认真阅读
                <a href="#" class="rr-link" @click.prevent>《旅游代订服务合同》</a>
                并确保理解并接受协议中的全部条款。
              </p>
            </div>

            <!-- 设计稿中 display:none -->
            <div class="rr-frame-holiday rr-frame-holiday--hidden" aria-hidden="true">
              <h3 class="rr-service-title">法定节假日说明</h3>
              <p class="rr-service-p">
                当行程日期涉及法定节假日、目的地重大节日、特殊活动时，行程的取消均会对您与向导带来比往常更多的不必要损失。为同时保障您与向导的权益，在您选择完向导后，无论您或者向导取消此类订单均须承担对被取消方至少15%的补偿。
              </p>
            </div>

            <!-- Frame 1171276366 + 1171276132：双栏 gap 20 -->
            <div class="rr-cards-row">
              <!-- 左：客户「安心订」保障（蓝色卡）-->
              <div class="rr-card rr-card--safe">
                <h3 class="rr-card-title">客户"安心订"保障计划</h3>
                <p class="rr-card-intro">
                  您成功选定向导后，小云智能对客户的保障权益生效。如向导取消订单，平台将优先保障顺利出行。若平台未能安排同等或更高等级的车型和向导服务，平台全额退款并赔付已支付金额的10%-100%。
                </p>
                <div class="rr-table rr-table--blue">
                  <div class="rr-thead rr-thead--blue">
                    <div class="rr-th rr-th--left">行程前天数（当地时间）</div>
                    <div class="rr-th rr-th--right">取消赔付</div>
                  </div>
                  <div
                    v-for="(row, i) in tableRows"
                    :key="'s' + i"
                    class="rr-tr"
                    :class="{
                      'rr-tr--tall': i < 2,
                      'rr-tr--short': i >= 2,
                      'rr-tr--hl-blue': row.highlight
                    }"
                  >
                    <div class="rr-td rr-td--left" :class="{ 'rr-td--hl-blue': row.highlight }">
                      <div class="rr-range">{{ row.range }}</div>
                      <div class="rr-deadline">{{ row.deadline }}</div>
                    </div>
                    <div class="rr-td rr-td--right rr-td--blue-value" :class="{ 'rr-td--hl-blue': row.highlight }">
                      <span class="rr-val-blue">{{ row.guideComp }}</span>
                    </div>
                  </div>
                </div>
                <p class="rr-card-foot">
                  旺季保障条款：行程日期在法定节假日、重大节日的，平台额外增加15%赔付额，总赔付额最高不超过100%。
                </p>
              </div>

              <!-- 右：客户退改条款（暖色卡）-->
              <div class="rr-card rr-card--refund">
                <h3 class="rr-card-title">客户退改条款</h3>
                <div class="rr-refund-intro">
                  <p class="rr-refund-intro-line">未选择向导前，您可以随时无责取消；</p>
                  <p class="rr-refund-intro-line">成功选择向导后，您若取消行程，退改规则如下：</p>
                </div>
                <div class="rr-table rr-table--warm">
                  <div class="rr-thead rr-thead--warm">
                    <div class="rr-th rr-th--left">行程前天数（当地时间）</div>
                    <div class="rr-th rr-th--right">扣除金额</div>
                  </div>
                  <div
                    v-for="(row, i) in tableRows"
                    :key="'r' + i"
                    class="rr-tr"
                    :class="{
                      'rr-tr--tall': i < 2,
                      'rr-tr--short': i >= 2,
                      'rr-tr--hl-warm': row.highlight
                    }"
                  >
                    <div class="rr-td rr-td--left" :class="{ 'rr-td--hl-warm': row.highlight }">
                      <div class="rr-range">{{ row.range }}</div>
                      <div class="rr-deadline">{{ row.deadline }}</div>
                    </div>
                    <div class="rr-td rr-td--right" :class="{ 'rr-td--hl-warm': row.highlight, 'rr-td--grey-border': i >= 2 && !row.highlight }">
                      <span class="rr-val-warm" :class="{ 'rr-val-warm--strong': row.highlight }">{{ row.customerComp }}</span>
                    </div>
                  </div>
                </div>
                <p class="rr-card-foot rr-card-foot--warm">
                  行程日期在法定节假日、重大节日的，行程开始前30天可免费取消；行程开始30天内额外增加15%扣除，总扣除额最高不超过100%。
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<script>
/**
 * 阶梯数据：与业务约定一致（设计稿单元格曾用占位文案，此处保留真实区间与比例）
 */
const ROWS_SHARED = [
  {
    range: '行程开始前7天以上',
    deadline: '2026-05-05 09:00:00 前',
    customerComp: '补偿向导免费',
    guideComp: '向导补偿免费',
    highlight: false
  },
  {
    range: '前5天(不含)-7天(含)',
    deadline: '2026-05-07 09:00:00 前',
    customerComp: '补偿向导15%',
    guideComp: '向导补偿15%',
    highlight: false
  },
  {
    range: '前3天(不含)-5天(含)',
    deadline: '2026-05-09 09:00:00 前',
    customerComp: '补偿向导20%',
    guideComp: '向导补偿20%',
    highlight: false
  },
  {
    range: '前2天(不含)-3天(含)',
    deadline: '2026-05-10 09:00:00 前',
    customerComp: '补偿向导50%',
    guideComp: '向导补偿50%',
    highlight: true
  },
  {
    range: '前2天(含)及行程开始后',
    deadline: '2026-05-10 09:00:00 后',
    customerComp: '补偿向导100%',
    guideComp: '向导补偿100%',
    highlight: false
  }
]

export default {
  name: 'RefundRulesDrawer',
  props: {
    modelValue: {
      type: Boolean,
      default: false
    }
  },
  emits: ['update:modelValue'],
  computed: {
    tableRows() {
      return ROWS_SHARED
    }
  },
  watch: {
    modelValue(open) {
      if (typeof document === 'undefined') {
        return
      }
      document.body.style.overflow = open ? 'hidden' : ''
    }
  },
  beforeUnmount() {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = ''
    }
  },
  methods: {
    close() {
      this.$emit('update:modelValue', false)
    }
  }
}
</script>

<style scoped>
/* 设计变量：与设计稿 CN/PF、功能色对齐 */
.refund-drawer-root {
  position: fixed;
  inset: 0;
  z-index: 2400;
  display: flex;
  justify-content: flex-end;
  font-family: 'PingFang SC', -apple-system, BlinkMacSystemFont, 'Microsoft YaHei', sans-serif;
}

.refund-drawer-mask {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
}

/* 设计稿主内容宽 860 */
.refund-drawer-panel {
  position: relative;
  z-index: 1;
  width: min(860px, 100vw);
  height: 100%;
  background: #fff;
  box-shadow: -8px 0 32px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.refund-drawer-header {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid #f0f0f0;
  background: #fff;
}

.refund-drawer-back {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 6px 8px;
  margin: -6px -8px;
  border: none;
  background: transparent;
  font-size: 15px;
  color: #333;
  cursor: pointer;
}

.refund-drawer-back:hover {
  color: #4e53e0;
}

.refund-drawer-back-icon {
  font-size: 22px;
  font-weight: 300;
  line-height: 1;
}

.refund-drawer-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  color: #262626;
}

.refund-drawer-header-spacer {
  width: 72px;
  flex-shrink: 0;
}

/* Frame 1171275887 */
.rr-frame-root {
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 20px 24px;
  gap: 20px;
  background: #fff;
}

/* 服务保障声明 */
.rr-frame-service {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0;
  gap: 4px;
  width: 100%;
}

.rr-service-title {
  margin: 0;
  width: 100%;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: #262626;
}

.rr-service-p {
  margin: 0;
  width: 100%;
  font-size: 12px;
  font-weight: 300;
  line-height: 18px;
  color: #595959;
}

.rr-service-p--contract {
  letter-spacing: -0.43px;
}

.rr-link {
  color: #1677ff;
  text-decoration: underline;
}

/* display:none（设计稿 Frame 1000009855） */
.rr-frame-holiday--hidden {
  display: none;
}

/* 双栏 */
.rr-cards-row {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  padding: 0;
  gap: 20px;
  width: 100%;
  flex-wrap: wrap;
}

/* 卡片基础：padding 10、gap 12、圆角 12、半边宽约 396 */
.rr-card {
  box-sizing: border-box;
  flex: 1 1 calc(50% - 10px);
  min-width: min(396px, 100%);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 10px;
  gap: 12px;
  border-radius: 12px;
}

.rr-card--safe {
  background: #f7fbff;
  border: 0.5px solid #e3f0fc;
}

.rr-card--refund {
  background: #fffdf7;
  border: 0.5px solid #fcf4e3;
}

.rr-card-title {
  margin: 0;
  width: 100%;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: #262626;
}

.rr-card-intro {
  margin: 0;
  width: 100%;
  font-size: 12px;
  font-weight: 300;
  line-height: 18px;
  color: #595959;
}

.rr-refund-intro {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}

.rr-refund-intro-line {
  margin: 0;
  width: 100%;
  font-size: 12px;
  font-weight: 300;
  line-height: 18px;
  letter-spacing: -0.43px;
  color: #595959;
}

.rr-card-foot {
  margin: 0;
  width: 100%;
  font-size: 12px;
  font-weight: 300;
  line-height: 18px;
  color: #595959;
}

.rr-card-foot--warm {
  letter-spacing: -0.43px;
}

/* —— 表格局部：flex 模拟 Figma 212 + 164 —— */
.rr-table {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  isolation: isolate;
}

.rr-thead {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  width: 100%;
  min-height: 36px;
  border-radius: 8px 8px 0 0;
  overflow: hidden;
}

.rr-thead--blue .rr-th--left {
  flex: 0 0 56.4%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  padding: 9px 12px;
  background: #edf5fc;
  border: 0.5px solid #e3f0fc;
  border-radius: 8px 0 0 0;
  font-size: 12px;
  font-weight: 400;
  line-height: 17px;
  color: #1a1a1a;
}

.rr-thead--blue .rr-th--right {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  padding: 9px 12px;
  background: #edf5fc;
  border: 0.5px solid #e3f0fc;
  border-left: none;
  border-radius: 0 8px 0 0;
  font-size: 12px;
  font-weight: 400;
  line-height: 17px;
  color: #1a1a1a;
}

.rr-thead--warm .rr-th--left {
  flex: 0 0 56.4%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  padding: 9px 12px;
  background: #fcf6ea;
  border: 1px solid #fcf4e3;
  border-radius: 8px 0 0 0;
  font-size: 12px;
  font-weight: 400;
  line-height: 17px;
  color: #1a1a1a;
}

.rr-thead--warm .rr-th--right {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  padding: 9px 12px;
  background: #fcf6ea;
  border: 1px solid #fcf4e3;
  border-left: none;
  border-radius: 0 8px 0 0;
  font-size: 12px;
  font-weight: 400;
  line-height: 17px;
  color: #1a1a1a;
}

.rr-tr {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  width: 100%;
  position: relative;
}

.rr-tr--tall {
  min-height: 76px;
}

.rr-tr--short {
  min-height: 54px;
}

/* 高亮行：蓝卡 */
.rr-tr--hl-blue .rr-td--hl-blue {
  background: rgba(24, 144, 255, 0.05);
  box-shadow: inset 0 0 0 0.5px #1890ff;
}

.rr-tr--hl-blue .rr-val-blue {
  color: #4e53e0;
  font-weight: 500;
}

/* 高亮行：暖卡 */
.rr-tr--hl-warm .rr-td--hl-warm {
  background: rgba(250, 173, 20, 0.05);
  box-shadow: inset 0 0 0 0.5px #faad14;
}

.rr-val-warm--strong {
  color: #ff5400;
  font-weight: 500;
  font-size: 12px;
}

.rr-td {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 10px 12px;
  gap: 4px;
}

.rr-td--left {
  flex: 0 0 56.4%;
  border: 0.5px solid #e3f0fc;
  border-top: none;
}

.rr-table--warm .rr-td--left {
  border-color: #fcf4e3;
}

.rr-td--right {
  flex: 1;
  min-width: 0;
  border: 0.5px solid #e3f0fc;
  border-left: none;
  border-top: none;
  align-items: center;
}

.rr-table--warm .rr-td--right {
  border-color: #fcf4e3;
}

.rr-td--grey-border {
  border-color: #f0f0f0;
}

.rr-table--warm .rr-tr:not(.rr-tr--hl-warm) .rr-td--left {
  border-color: #e1e6ef;
}

/* 末行左下/右下圆角 */
.rr-tr:last-of-type .rr-td--left {
  border-radius: 0 0 0 8px;
}

.rr-tr:last-of-type .rr-td--right {
  border-radius: 0 0 8px 0;
}

.rr-range {
  font-size: 12px;
  font-weight: 300;
  line-height: 16px;
  color: #595959;
}

.rr-deadline {
  font-size: 11px;
  font-weight: 300;
  line-height: 14px;
  color: #595959;
}

.rr-tr--hl-warm .rr-range,
.rr-tr--hl-warm .rr-deadline {
  color: #595959;
}

.rr-tr--hl-warm .rr-range {
  font-weight: 500;
  color: #ff5400;
}

.rr-tr--hl-warm .rr-deadline {
  font-weight: 300;
}

.rr-val-blue {
  font-size: 12px;
  font-weight: 300;
  line-height: 16px;
  color: #595959;
  text-align: center;
}

.rr-tr--hl-blue .rr-val-blue {
  font-weight: 500;
  color: #4e53e0;
}

.rr-val-warm {
  font-size: 12px;
  font-weight: 300;
  line-height: 16px;
  color: #595959;
}

@media (max-width: 640px) {
  .rr-cards-row {
    flex-direction: column;
  }

  .rr-card {
    min-width: 100%;
  }
}

/* 入场动画 */
.refund-drawer-enter-active,
.refund-drawer-leave-active {
  transition-duration: 0.28s;
}

.refund-drawer-enter-active .refund-drawer-mask,
.refund-drawer-leave-active .refund-drawer-mask {
  transition: opacity 0.28s ease;
}

.refund-drawer-enter-from .refund-drawer-mask,
.refund-drawer-leave-to .refund-drawer-mask {
  opacity: 0;
}

.refund-drawer-enter-active .refund-drawer-panel,
.refund-drawer-leave-active .refund-drawer-panel {
  transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
}

.refund-drawer-enter-from .refund-drawer-panel,
.refund-drawer-leave-to .refund-drawer-panel {
  transform: translateX(100%);
}
</style>
