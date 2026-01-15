<template>
  <view class="home-page">
    <!-- 顶部欢迎区域 -->
    <view class="header">
      <view class="header-bg"></view>
      <view class="welcome-section">
        <text class="welcome-text">欢迎来到</text>
        <text class="app-title">宝宝识字乐园</text>
        <text class="subtitle">小学常用汉字 · 由简到难</text>
      </view>
    </view>

    <!-- 今日学习统计 -->
    <view class="stats-card">
      <view class="stat-item">
        <text class="stat-number">{{ progress.learnedChars.length }}</text>
        <text class="stat-label">已学汉字</text>
      </view>
      <view class="stat-divider"></view>
      <view class="stat-item">
        <text class="stat-number">{{ totalChars }}</text>
        <text class="stat-label">汉字总数</text>
      </view>
      <view class="stat-divider"></view>
      <view class="stat-item">
        <text class="stat-number">{{ progress.masteredChars.length }}</text>
        <text class="stat-label">已掌握</text>
      </view>
    </view>

    <!-- 分类学习入口 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">选择学习内容</text>
        <text class="section-sub">{{ categories.length }}个分类</text>
      </view>
      <view class="category-grid">
        <view 
          v-for="category in categories" 
          :key="category.id"
          class="category-card"
          :style="{ backgroundColor: category.color }"
          @click="goToLearn(category.id)"
        >
          <text class="category-icon">{{ category.icon }}</text>
          <text class="category-name">{{ category.name }}</text>
          <text class="category-count">{{ getCharCount(category.id) }}字</text>
        </view>
      </view>
    </view>

    <!-- 快速入口 -->
    <view class="section">
      <view class="section-title">快速开始</view>
      <view class="quick-actions">
        <view class="action-btn learn-btn" @click="startRandomLearn">
          <text class="action-icon">📚</text>
          <text class="action-text">随机学习</text>
        </view>
        <view class="action-btn game-btn" @click="goToGame">
          <text class="action-icon">🎮</text>
          <text class="action-text">开始游戏</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { characterCategories, characters, getStatistics } from '@/data/characters.js'
import { getProgress } from '@/utils/storage.js'

export default {
  data() {
    return {
      categories: characterCategories,
      totalChars: 0,
      progress: {
        learnedChars: [],
        masteredChars: [],
        streakDays: 0,
      }
    }
  },
  onShow() {
    this.loadProgress()
    this.loadStats()
  },
  methods: {
    loadProgress() {
      this.progress = getProgress()
    },
    loadStats() {
      const stats = getStatistics()
      this.totalChars = stats.total
    },
    getCharCount(categoryId) {
      return characters[categoryId]?.length || 0
    },
    goToLearn(categoryId) {
      uni.navigateTo({
        url: `/pages/learn/learn?category=${categoryId}`
      })
    },
    startRandomLearn() {
      const categoryIds = Object.keys(characters)
      const randomCategory = categoryIds[Math.floor(Math.random() * categoryIds.length)]
      this.goToLearn(randomCategory)
    },
    goToGame() {
      uni.switchTab({
        url: '/pages/game/game'
      })
    }
  }
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF9E6 0%, #FFFFFF 100%);
  padding-bottom: 120rpx;
}

.header {
  position: relative;
  padding: 100rpx 40rpx 50rpx;
  overflow: hidden;
}

.header-bg {
  position: absolute;
  top: -100rpx;
  left: -50rpx;
  right: -50rpx;
  height: 380rpx;
  background: linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%);
  border-radius: 0 0 50% 50%;
  transform: scaleX(1.5);
}

.welcome-section {
  position: relative;
  z-index: 1;
  text-align: center;
}

.welcome-text {
  display: block;
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 8rpx;
}

.app-title {
  display: block;
  font-size: 52rpx;
  font-weight: bold;
  color: #FFFFFF;
  text-shadow: 2rpx 2rpx 4rpx rgba(0, 0, 0, 0.1);
}

.subtitle {
  display: block;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.85);
  margin-top: 12rpx;
}

.stats-card {
  display: flex;
  justify-content: space-around;
  align-items: center;
  margin: -30rpx 30rpx 20rpx;
  padding: 32rpx 20rpx;
  background: #FFFFFF;
  border-radius: 24rpx;
  box-shadow: 0 8rpx 30rpx rgba(255, 107, 107, 0.15);
  position: relative;
  z-index: 2;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.stat-number {
  font-size: 44rpx;
  font-weight: bold;
  color: #FF6B6B;
}

.stat-label {
  font-size: 22rpx;
  color: #999;
  margin-top: 6rpx;
}

.stat-divider {
  width: 2rpx;
  height: 50rpx;
  background: #EEE;
}

.section {
  padding: 24rpx 30rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.section-sub {
  font-size: 24rpx;
  color: #999;
}

.section-header .section-title {
  margin-bottom: 0;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16rpx;
}

.category-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24rpx 8rpx;
  border-radius: 16rpx;
  transition: transform 0.2s;
}

.category-card:active {
  transform: scale(0.95);
}

.category-icon {
  font-size: 40rpx;
  margin-bottom: 8rpx;
}

.category-name {
  font-size: 24rpx;
  font-weight: bold;
  color: #FFF;
  margin-bottom: 4rpx;
}

.category-count {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.85);
}

.quick-actions {
  display: flex;
  gap: 20rpx;
}

.action-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32rpx 20rpx;
  border-radius: 20rpx;
  transition: transform 0.2s;
}

.action-btn:active {
  transform: scale(0.95);
}

.learn-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.game-btn {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.action-icon {
  font-size: 48rpx;
  margin-bottom: 12rpx;
}

.action-text {
  font-size: 28rpx;
  font-weight: bold;
  color: #FFF;
}
</style>
