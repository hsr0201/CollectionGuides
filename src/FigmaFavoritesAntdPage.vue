<template>
  <div class="favorites-page">
    <a-layout-header class="header">
      <div class="header-inner">
        <div class="header-left">
          <div class="logo">小云智能</div>
          <a-menu mode="horizontal" :selected-keys="['charter']" :items="topMenus" />
        </div>
        <div class="header-right">
          <span class="header-text">我的余额：￥12,232</span>
          <a-typography-link>我的订单</a-typography-link>
          <a-avatar size="small">U</a-avatar>
        </div>
      </div>
    </a-layout-header>

    <div class="content-wrap">
      <aside class="side-menu">
        <a-menu
          mode="inline"
          :selected-keys="['favorites']"
          :items="sideMenus"
        />
      </aside>

      <main class="main-panel">
        <h2 class="page-title">我的收藏</h2>

        <div class="tab-filter">
          <a-space wrap>
            <a-tag
              v-for="item in categoryTabs"
              :key="item"
              :color="activeTab === item ? 'processing' : 'default'"
              class="tab-tag"
              @click="activeTab = item"
            >
              {{ item }}
            </a-tag>
          </a-space>
        </div>

        <a-card class="recommend-card" title="推荐向导">
          <a-empty description="暂无可推荐向导" />
        </a-card>

        <a-card class="collection-card" title="收藏向导">
          <div class="guide-grid">
            <a-card v-for="guide in guides" :key="guide.id" size="small" class="guide-item">
              <div class="guide-row">
                <img :src="guide.avatar" :alt="guide.name" class="guide-avatar" />
                <div class="guide-main">
                  <div class="guide-name-row">
                    <span class="guide-name">{{ guide.name }}</span>
                    <a-tag color="gold">V4 超赞向导</a-tag>
                  </div>
                  <div class="guide-meta">{{ guide.meta }}</div>
                  <div class="guide-score">
                    <strong>4.8</strong>
                    <span>分</span>
                    <span class="guide-score-text">超棒 | 68位客人打分</span>
                  </div>
                  <div class="guide-desc">
                    真的会收藏你特别的让人舒服，真的会收藏你特别的让人舒服...
                  </div>
                </div>
                <a-button type="text" class="heart">♡</a-button>
              </div>
            </a-card>
          </div>
        </a-card>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('向导')

const topMenus = [
  { key: 'home', label: '首页' },
  { key: 'charter', label: '全球包车' },
  { key: 'pickup', label: '接送机' },
  { key: 'hotel', label: '酒店' },
  { key: 'tour', label: '当地小团' },
  { key: 'ticket', label: '全球机票' },
  { key: 'magic', label: '定制魔方' }
]

const sideMenus = [
  { key: 'magicOrder', label: '定制魔方' },
  { key: 'reuse', label: '用车采买' },
  { key: 'hotel', label: '酒店' },
  { key: 'history', label: '历史订单' },
  { key: 'my', label: '事我' },
  { key: 'coupon', label: '优惠券' },
  { key: 'favorites', label: '我的收藏' },
  { key: 'quote', label: '预算信息' },
  { key: 'account', label: '个人中心' },
  { key: 'merchant', label: '商户信息' }
]

const categoryTabs = ['全部', '景点', '美食', '住宿', '购物', '网红打卡点', '向导']

const guides = [
  {
    id: 1,
    name: '李林',
    meta: '东京生活2年 · 女士 · 30岁',
    avatar: 'https://www.figma.com/api/mcp/asset/9f8aa4fc-0ab2-40f8-9b26-ac7240b3ef12'
  },
  {
    id: 2,
    name: '杨凯',
    meta: '东京生活2年 · 女士 · 30岁',
    avatar: 'https://www.figma.com/api/mcp/asset/2b4f4dd1-0b7e-4905-8cce-9e9cafbf9173'
  },
  {
    id: 3,
    name: '易洋千玺',
    meta: '东京生活2年 · 女士 · 30岁',
    avatar: 'https://www.figma.com/api/mcp/asset/400243ea-a6e5-4923-aa30-cb671eaa41ba'
  },
  {
    id: 4,
    name: '王珊珊',
    meta: '东京生活2年 · 女士 · 30岁',
    avatar: 'https://www.figma.com/api/mcp/asset/e73e0723-55bb-4205-9020-0322790e1307'
  },
  {
    id: 5,
    name: '杨凯',
    meta: '东京生活2年 · 女士 · 30岁',
    avatar: 'https://www.figma.com/api/mcp/asset/d459e97a-b056-49d6-8c43-f97642f6bf90'
  },
  {
    id: 6,
    name: '杨凯',
    meta: '东京生活2年 · 女士 · 30岁',
    avatar: 'https://www.figma.com/api/mcp/asset/9f8aa4fc-0ab2-40f8-9b26-ac7240b3ef12'
  }
]
</script>

<style scoped>
.favorites-page {
  min-height: 100vh;
  background: #f5f7f8;
}

.header {
  background: #fff;
  border-bottom: 1px solid #e5e6eb;
  padding-inline: 0;
}

.header-inner {
  width: 1240px;
  height: 54px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 18px;
}

.logo {
  color: #1d2129;
  font-weight: 600;
  font-size: 16px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.header-text {
  color: #1d2129;
  font-size: 12px;
}

.content-wrap {
  width: 1240px;
  margin: 24px auto 0;
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 16px;
}

.side-menu {
  background: #fff;
  border: 1px solid #e5e6eb;
  border-radius: 8px;
  padding: 8px 0;
  height: fit-content;
}

.main-panel {
  background: transparent;
}

.page-title {
  margin: 0 0 16px;
  color: #1a1a1a;
  font-size: 20px;
  font-weight: 500;
}

.tab-filter {
  margin-bottom: 12px;
}

.tab-tag {
  cursor: pointer;
  border-radius: 6px;
  padding-inline: 12px;
  height: 30px;
  line-height: 28px;
}

.recommend-card,
.collection-card {
  border-radius: 8px;
  border: 1px solid #e5e6eb;
  margin-bottom: 12px;
}

.guide-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.guide-item {
  border-radius: 8px;
  border: 1px solid #e5e6eb;
}

.guide-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.guide-avatar {
  width: 72px;
  height: 96px;
  border-radius: 8px;
  object-fit: cover;
}

.guide-main {
  flex: 1;
  min-width: 0;
}

.guide-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.guide-name {
  color: #1a1a1a;
  font-size: 16px;
  font-weight: 500;
}

.guide-meta {
  font-size: 12px;
  color: #999;
  margin-bottom: 6px;
}

.guide-score {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 6px;
}

.guide-score strong {
  font-size: 20px;
  color: #1a1a1a;
  line-height: 1;
}

.guide-score span {
  font-size: 12px;
  color: #75798a;
}

.guide-score-text {
  margin-left: 6px;
}

.guide-desc {
  font-size: 10px;
  color: #999;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.heart {
  color: #999;
  padding: 0;
}
</style>
