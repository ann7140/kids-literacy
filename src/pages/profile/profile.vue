<template>
  <view class="profile-page">
    <!-- 顶部统计卡片 -->
    <view class="stats-header">
      <view class="stats-card">
        <view class="main-stat">
          <text class="stat-big">{{ progress.learnedChars.length }}</text>
          <text class="stat-unit">个汉字</text>
        </view>
        <text class="stat-desc">累计学习</text>
      </view>
      
      <view class="sub-stats">
        <view class="sub-stat">
          <text class="sub-num">{{ progress.masteredChars.length }}</text>
          <text class="sub-label">已掌握</text>
        </view>
        <view class="sub-stat">
          <text class="sub-num">{{ progress.streakDays }}</text>
          <text class="sub-label">连续天数</text>
        </view>
        <view class="sub-stat">
          <text class="sub-num">{{ progress.totalStudyTime }}</text>
          <text class="sub-label">学习分钟</text>
        </view>
      </view>
    </view>

    <!-- 学习进度 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">学习进度</text>
      </view>
      
      <view class="progress-list">
        <view 
          v-for="category in categories" 
          :key="category.id"
          class="progress-item"
        >
          <view class="progress-info">
            <text class="progress-icon">{{ category.icon }}</text>
            <text class="progress-name">{{ category.name }}</text>
            <text class="progress-count">{{ getCategoryLearned(category.id) }}/{{ getCategoryTotal(category.id) }}</text>
          </view>
          <view class="progress-bar">
            <view 
              class="progress-fill" 
              :style="{ 
                width: getCategoryPercent(category.id) + '%',
                backgroundColor: category.color 
              }"
            ></view>
          </view>
        </view>
      </view>
    </view>

    <!-- 已学汉字展示 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">已学汉字</text>
        <text class="section-count">{{ progress.learnedChars.length }}个</text>
      </view>
      
      <view class="char-grid" v-if="progress.learnedChars.length > 0">
        <view 
          v-for="char in progress.learnedChars.slice(0, showAllChars ? undefined : 20)" 
          :key="char"
          class="char-item"
          :class="{ mastered: progress.masteredChars.includes(char) }"
        >
          <text class="char-text">{{ char }}</text>
          <text class="mastered-badge" v-if="progress.masteredChars.includes(char)">✓</text>
        </view>
      </view>
      
      <view class="empty-state" v-else>
        <text class="empty-icon">📚</text>
        <text class="empty-text">还没有学习记录</text>
        <text class="empty-hint">快去学习汉字吧！</text>
      </view>
      
      <view 
        class="show-more" 
        v-if="progress.learnedChars.length > 20"
        @click="showAllChars = !showAllChars"
      >
        <text>{{ showAllChars ? '收起' : '查看全部' }}</text>
      </view>
    </view>

    <!-- 功能按钮 -->
    <view class="section">
      <view class="menu-list">
        <view class="menu-item" @click="resetProgress">
          <text class="menu-icon">🔄</text>
          <text class="menu-text">重置学习记录</text>
          <text class="menu-arrow">→</text>
        </view>
        <view class="menu-item" @click="showAbout">
          <text class="menu-icon">ℹ️</text>
          <text class="menu-text">关于我们</text>
          <text class="menu-arrow">→</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { characterCategories, characters } from '@/data/characters.js'
import { getProgress, saveProgress } from '@/utils/storage.js'

export default {
  data() {
    return {
      categories: characterCategories,
      progress: {
        learnedChars: [],
        masteredChars: [],
        streakDays: 0,
        totalStudyTime: 0,
      },
      showAllChars: false,
    }
  },
  onShow() {
    this.loadProgress()
  },
  methods: {
    loadProgress() {
      this.progress = getProgress()
    },
    getCategoryTotal(categoryId) {
      return characters[categoryId]?.length || 0
    },
    getCategoryLearned(categoryId) {
      const categoryChars = characters[categoryId]?.map(c => c.char) || []
      return this.progress.learnedChars.filter(c => categoryChars.includes(c)).length
    },
    getCategoryPercent(categoryId) {
      const total = this.getCategoryTotal(categoryId)
      if (total === 0) return 0
      return Math.round((this.getCategoryLearned(categoryId) / total) * 100)
    },
    resetProgress() {
      uni.showModal({
        title: '确认重置',
        content: '确定要重置所有学习记录吗？此操作不可恢复。',
        confirmColor: '#FF6B6B',
        success: (res) => {
          if (res.confirm) {
            const defaultProgress = {
              learnedChars: [],
              masteredChars: [],
              totalStudyTime: 0,
              todayStudyTime: 0,
              lastStudyDate: null,
              streakDays: 0,
              gameScores: {},
              categoryProgress: {},
            }
            saveProgress(defaultProgress)
            this.progress = defaultProgress
            
            uni.showToast({
              title: '已重置',
              icon: 'success'
            })
          }
        }
      })
    },
    showAbout() {
      uni.showModal({
        title: '宝宝识字',
        content: '一款专为儿童设计的趣味识字小程序，通过汉字展示、发音播放和互动游戏，帮助孩子轻松学习汉字。\n\n版本：1.0.0',
        showCancel: false,
        confirmText: '知道了'
      })
    }
  }
}
</script>

<style scoped>
.profile-page {
  min-height: 100vh;
  background: #F5F5F5;
  padding-bottom: 120rpx;
}

.stats-header {
  background: linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%);
  padding: 60rpx 30rpx 40rpx;
  border-radius: 0 0 40rpx 40rpx;
}

.stats-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24rpx;
  padding: 40rpx;
  text-align: center;
  margin-bottom: 30rpx;
}

.main-stat {
  display: flex;
  align-items: baseline;
  justify-content: center;
}

.stat-big {
  font-size: 80rpx;
  font-weight: bold;
  color: #FF6B6B;
}

.stat-unit {
  font-size: 32rpx;
  color: #FF6B6B;
  margin-left: 10rpx;
}

.stat-desc {
  font-size: 28rpx;
  color: #999;
  display: block;
  margin-top: 10rpx;
}

.sub-stats {
  display: flex;
  justify-content: space-around;
}

.sub-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.sub-num {
  font-size: 44rpx;
  font-weight: bold;
  color: #FFF;
}

.sub-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.85);
  margin-top: 6rpx;
}

.section {
  background: #FFF;
  margin: 24rpx;
  border-radius: 24rpx;
  padding: 30rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.section-count {
  font-size: 26rpx;
  color: #999;
}

.progress-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.progress-item {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.progress-info {
  display: flex;
  align-items: center;
}

.progress-icon {
  font-size: 32rpx;
  margin-right: 12rpx;
}

.progress-name {
  font-size: 28rpx;
  color: #333;
  flex: 1;
}

.progress-count {
  font-size: 26rpx;
  color: #999;
}

.progress-bar {
  height: 16rpx;
  background: #F0F0F0;
  border-radius: 8rpx;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 8rpx;
  transition: width 0.3s ease;
}

.char-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.char-item {
  position: relative;
  width: 80rpx;
  height: 80rpx;
  background: #F8F8F8;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.char-item.mastered {
  background: #E8F5E9;
  border: 2rpx solid #4CAF50;
}

.char-text {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  font-family: 'KaiTi', 'STKaiti', serif;
}

.mastered-badge {
  position: absolute;
  top: -8rpx;
  right: -8rpx;
  width: 28rpx;
  height: 28rpx;
  background: #4CAF50;
  border-radius: 50%;
  font-size: 18rpx;
  color: #FFF;
  display: flex;
  align-items: center;
  justify-content: center;
}

.empty-state {
  text-align: center;
  padding: 60rpx 0;
}

.empty-icon {
  font-size: 80rpx;
  display: block;
  margin-bottom: 20rpx;
}

.empty-text {
  font-size: 32rpx;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.empty-hint {
  font-size: 26rpx;
  color: #999;
}

.show-more {
  text-align: center;
  padding: 20rpx 0;
  margin-top: 16rpx;
  border-top: 1rpx solid #F0F0F0;
}

.show-more text {
  font-size: 28rpx;
  color: #FF6B6B;
}

.menu-list {
  display: flex;
  flex-direction: column;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #F5F5F5;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
}

.menu-text {
  flex: 1;
  font-size: 30rpx;
  color: #333;
}

.menu-arrow {
  font-size: 28rpx;
  color: #CCC;
}
</style>
