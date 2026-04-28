<template>
  <div class="page">
    <a-layout-header class="top-header">
      <div class="header-inner">
        <div class="left">
          <div class="brand">小云智能</div>
          <a-menu mode="horizontal" :items="topMenus" :selected-keys="['charter']" />
        </div>
        <div class="right">
          <span class="muted">我的余额：¥0</span>
          <a-typography-link>我的订单</a-typography-link>
        </div>
      </div>
    </a-layout-header>

    <div class="step-wrap">
      <a-steps :current="2" :items="stepItems" />
    </div>

    <section class="title-wrap">
      <h1>支付预估价，开始选向导</h1>
      <p>预计 4 小时完成报价，多退少补，未选到满意向导可免费取消</p>
    </section>

    <main class="content">
      <section class="left-col">
        <a-card title="东京出发3日全天包车" class="panel">
          <template #extra>
            <span class="muted">2026-04-30 出发</span>
          </template>
          <a-alert message="舒适7座 | 04/30-05/02 | 含保险 · 中文司机" type="success" show-icon />
          <a-typography-paragraph class="tip">可乘坐6人 · 2件24寸行李</a-typography-paragraph>
          <a-typography-paragraph class="tip">当地华人向导及服务</a-typography-paragraph>
        </a-card>

        <a-card title="出行信息" class="panel">
          <a-form layout="vertical">
            <a-row :gutter="16">
              <a-col :span="12">
                <a-form-item label="出行人信息">
                  <a-input value="您未添加出行人信息" readonly />
                </a-form-item>
              </a-col>
              <a-col :span="12">
                <a-form-item label="行李数">
                  <a-input value="您未添加行李数" readonly />
                </a-form-item>
              </a-col>
            </a-row>
            <a-form-item label="行程联系人">
              <a-select
                v-model:value="selectedContact"
                placeholder="请选择客户"
                :options="contactOptions"
                style="width: 100%"
              />
            </a-form-item>
            <a-form-item label="内部团号（非必填）">
              <a-input v-model:value="groupNo" placeholder="非必填，仅用于内部对账" />
            </a-form-item>
            <a-form-item label="给向导留言">
              <a-textarea
                v-model:value="remark"
                :rows="3"
                placeholder="建议您将行程其它需求、对向导诉求描述在此"
              />
            </a-form-item>
          </a-form>
        </a-card>
      </section>

      <aside class="right-col">
        <a-card title="费用明细" class="panel sticky">
          <div class="line"><span>预估费用总额</span><strong>{{ estimateTotal }}</strong></div>
          <div class="line"><span>预估用车金额</span><strong>{{ estimateTotal }}</strong></div>
          <div class="sub-line">舒适7座 · 04/30-05/02 | 含保险 · 中文司机</div>
          <div class="line"><span>税/费</span><strong>0元</strong></div>
          <a-divider />
          <div class="line total"><span>合计</span><strong>{{ estimateTotal }}</strong></div>
        </a-card>

        <a-card title="发单" class="panel">
          <a-typography-title :level="5" class="block-title">常用向导优先报价</a-typography-title>
          <a-empty description="还没有可优先报价的向导" />
          <a-button type="link" class="go-library">去常用向导库</a-button>

          <div class="agreement">
            <a-checkbox v-model:checked="agree">我已阅读并同意《退改规则说明》与《费用包含说明》</a-checkbox>
          </div>
          <a-button type="primary" size="large" block :disabled="!agree">
            预付发单 {{ estimateTotal }}
          </a-button>
        </a-card>
      </aside>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const estimateTotal = '¥4576'
const agree = ref(true)
const selectedContact = ref(undefined)
const groupNo = ref('')
const remark = ref('')

const topMenus = [
  { key: 'home', label: '首页' },
  { key: 'charter', label: '全球包车' },
  { key: 'airport', label: '接送机' },
  { key: 'hotel', label: '酒店' },
  { key: 'tour', label: '当地小团' }
]

const stepItems = [
  { title: '编辑行程' },
  { title: '选车选服务' },
  { title: '支付预估价' },
  { title: '选向导' }
]

const contactOptions = [
  { value: '侯思睿', label: '侯思睿（中国大陆 +86 15688328887）' },
  { value: '王欣', label: '王欣（中国大陆 +86 18812345678）' }
]
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f5f7fb;
}

.top-header {
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  padding-inline: 0;
}

.header-inner {
  max-width: 1240px;
  margin: 0 auto;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand {
  font-size: 18px;
  font-weight: 700;
}

.muted {
  color: #8c8c8c;
}

.step-wrap,
.title-wrap,
.content {
  max-width: 1240px;
  margin: 0 auto;
}

.step-wrap {
  background: #fff;
  padding: 24px 24px 10px;
}

.title-wrap {
  text-align: center;
  padding: 26px 16px 18px;
}

.title-wrap h1 {
  margin-bottom: 8px;
  font-size: 28px;
}

.title-wrap p {
  margin: 0;
  color: #8c8c8c;
}

.content {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 16px;
  padding: 0 16px 24px;
}

.panel {
  border-radius: 12px;
}

.left-col,
.right-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sticky {
  position: sticky;
  top: 16px;
}

.line {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.sub-line {
  margin-bottom: 10px;
  color: #8c8c8c;
  font-size: 12px;
}

.total {
  font-size: 18px;
}

.block-title {
  margin-top: 0;
}

.go-library {
  margin-bottom: 10px;
  padding-left: 0;
}

.agreement {
  margin: 12px 0;
  padding: 10px;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  background: #fafafa;
}

.tip {
  margin-top: 8px;
  margin-bottom: 0;
}
</style>
