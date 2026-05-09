<template>
  <div id="app">
    <!-- 页面导航 -->
    <div class="page-nav">
      <button 
        v-for="page in pages" 
        :key="page.name"
        :class="['nav-btn', { active: currentPage === page.name }]"
        @click="currentPage = page.name"
      >
        {{ page.label }}
      </button>
    </div>

    <!-- 页面内容 -->
    <BookingConfirmPageNewStyle
      v-if="currentPage === 'bookingNewStyle'"
      :debug-screenshot="debugScreenshot"
      :debug-states="debugStates"
    />
    <BookingConfirmPageGuideControlState
      v-if="currentPage === 'bookingGuideControl'"
      :debug-screenshot="debugScreenshot"
      :debug-states="debugStates"
      @go-favorites="currentPage = 'favorites'"
    />
    <MyFavoritesGuidePage
      v-if="currentPage === 'favorites'"
      :debug-screenshot="debugScreenshot"
      :debug-states="debugStates"
    />
    <GuideSelectionPage
      v-if="currentPage === 'guide'"
      :debug-screenshot="debugScreenshot"
      :debug-states="debugStates"
    />
  </div>
</template>

<script>
import BookingConfirmPageNewStyle from './BookingConfirmPageNewStyle.vue'
import BookingConfirmPageGuideControlState from './BookingConfirmPageGuideEmptyState.vue'
import MyFavoritesGuidePage from './GuideLibraryRecommendPage.vue'
import GuideSelectionPage from './GuideSelectionPage.vue'

export default {
  name: 'App',
  components: {
    BookingConfirmPageNewStyle,
    BookingConfirmPageGuideControlState,
    MyFavoritesGuidePage,
    GuideSelectionPage
  },
  data() {
    return {
      currentPage: 'bookingNewStyle',
      debugScreenshot: false,
      debugStates: [],
      pages: [
        { name: 'bookingNewStyle', label: '包车预订确认页（新样式）' },
        { name: 'bookingGuideControl', label: '包车预订确认页（向导控制态）' },
        { name: 'favorites', label: '常用向导库' },
        { name: 'guide', label: '向导响应中-选向导' }
      ]
    }
  },
  created() {
    const params = new URLSearchParams(window.location.search)
    this.debugScreenshot = params.get('debugScreenshot') === '1'
    this.debugStates = (params.get('debugStates') || '')
      .split(',')
      .map(item => item.trim())
      .filter(Boolean)
    const debugPage = params.get('debugPage')
    const pageExists = this.pages.some(page => page.name === debugPage)
    if (this.debugScreenshot && pageExists) {
      this.currentPage = debugPage
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
}

#app {
  min-height: 100vh;
  width: 100%;
  max-width: 100%;
}

.page-nav {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  display: flex;
  gap: 8px;
  background: #fff;
  padding: 8px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
}

.nav-btn {
  padding: 8px 16px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.nav-btn:hover {
  border-color: #722ed1;
  color: #722ed1;
}

.nav-btn.active {
  background: #722ed1;
  border-color: #722ed1;
  color: #fff;
}
</style>
