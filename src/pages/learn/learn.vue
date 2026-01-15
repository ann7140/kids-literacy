<template>
  <view class="learn-page">
    <!-- 顶部进度条 -->
    <view class="progress-bar">
      <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
      <text class="progress-text">{{ currentIndex + 1 }} / {{ charList.length }}</text>
    </view>

    <!-- 汉字卡片 -->
    <view class="card-container" v-if="currentChar">
      <view class="char-card" :class="{ flipped: isFlipped }" @click="flipCard">
        <!-- 正面：汉字 -->
        <view class="card-front">
          <text class="char-display">{{ currentChar.char }}</text>
          <view class="play-btn" @click.stop="playSound">
            <text class="play-icon">🔊</text>
          </view>
        </view>
        <!-- 背面：详情 -->
        <view class="card-back">
          <text class="pinyin">{{ currentChar.pinyin }}</text>
          <text class="char-small">{{ currentChar.char }}</text>
          <text class="meaning">{{ currentChar.meaning }}</text>
          <view class="char-info">
            <text class="info-item">笔画：{{ currentChar.strokes }}</text>
            <text class="info-item" v-if="currentChar.emoji">{{ currentChar.emoji }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部操作按钮 -->
    <view class="actions">
      <view class="action-row">
        <button class="btn btn-prev" :disabled="currentIndex === 0" @click="prevChar">
          上一个
        </button>
        <button class="btn btn-sound" @click="playSound">
          <text>🔊 听发音</text>
        </button>
        <button class="btn btn-next" @click="nextChar">
          {{ currentIndex === charList.length - 1 ? '完成' : '下一个' }}
        </button>
      </view>
      
      <view class="master-row">
        <button 
          class="btn btn-master" 
          :class="{ mastered: isMastered }"
          @click="toggleMaster"
        >
          {{ isMastered ? '✓ 已掌握' : '标记为已掌握' }}
        </button>
      </view>
    </view>

    <!-- 完成弹窗 -->
    <view class="complete-modal" v-if="showComplete">
      <view class="modal-content">
        <text class="modal-icon">🎉</text>
        <text class="modal-title">学习完成！</text>
        <text class="modal-text">本次学习了 {{ charList.length }} 个汉字</text>
        <view class="modal-stats">
          <view class="modal-stat">
            <text class="stat-num">{{ masteredCount }}</text>
            <text class="stat-label">已掌握</text>
          </view>
          <view class="modal-stat">
            <text class="stat-num">{{ charList.length - masteredCount }}</text>
            <text class="stat-label">需复习</text>
          </view>
        </view>
        <button class="btn btn-primary" @click="goBack">返回首页</button>
        <button class="btn btn-secondary" @click="restartLearn">再学一遍</button>
      </view>
    </view>
  </view>
</template>

<script>
import { characters, characterCategories } from '@/data/characters.js'
import { getProgress, markAsLearned, markAsMastered } from '@/utils/storage.js'

export default {
  data() {
    return {
      categoryId: '',
      categoryName: '',
      charList: [],
      currentIndex: 0,
      isFlipped: false,
      showComplete: false,
      masteredChars: [],
    }
  },
  computed: {
    currentChar() {
      return this.charList[this.currentIndex] || null
    },
    progressPercent() {
      if (this.charList.length === 0) return 0
      return ((this.currentIndex + 1) / this.charList.length) * 100
    },
    isMastered() {
      return this.currentChar && this.masteredChars.includes(this.currentChar.char)
    },
    masteredCount() {
      return this.charList.filter(c => this.masteredChars.includes(c.char)).length
    }
  },
  onLoad(options) {
    this.categoryId = options.category || 'numbers'
    this.loadCategory()
    this.loadProgress()
  },
  methods: {
    loadCategory() {
      const category = characterCategories.find(c => c.id === this.categoryId)
      this.categoryName = category?.name || '学习'
      this.charList = characters[this.categoryId] || []
      
      uni.setNavigationBarTitle({
        title: `学习${this.categoryName}`
      })
    },
    loadProgress() {
      const progress = getProgress()
      this.masteredChars = progress.masteredChars || []
    },
    flipCard() {
      this.isFlipped = !this.isFlipped
    },
    playSound() {
      if (!this.currentChar) return
      
      // 使用微信同声传译插件或 Web Speech API
      // #ifdef H5
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(this.currentChar.char)
        utterance.lang = 'zh-CN'
        utterance.rate = 0.7
        window.speechSynthesis.speak(utterance)
      }
      // #endif
      
      // #ifdef MP-WEIXIN
      // 微信小程序可以使用同声传译插件
      uni.showToast({
        title: this.currentChar.pinyin,
        icon: 'none'
      })
      // #endif
    },
    prevChar() {
      if (this.currentIndex > 0) {
        this.currentIndex--
        this.isFlipped = false
        this.markCurrentAsLearned()
      }
    },
    nextChar() {
      this.markCurrentAsLearned()
      
      if (this.currentIndex < this.charList.length - 1) {
        this.currentIndex++
        this.isFlipped = false
      } else {
        this.showComplete = true
      }
    },
    markCurrentAsLearned() {
      if (this.currentChar) {
        markAsLearned(this.currentChar.char)
      }
    },
    toggleMaster() {
      if (!this.currentChar) return
      
      const char = this.currentChar.char
      if (this.masteredChars.includes(char)) {
        this.masteredChars = this.masteredChars.filter(c => c !== char)
      } else {
        this.masteredChars.push(char)
        markAsMastered(char)
        
        uni.showToast({
          title: '太棒了！',
          icon: 'success'
        })
      }
    },
    goBack() {
      uni.switchTab({
        url: '/pages/index/index'
      })
    },
    restartLearn() {
      this.currentIndex = 0
      this.isFlipped = false
      this.showComplete = false
    }
  }
}
</script>

<style scoped>
.learn-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF9E6 0%, #FFE4E4 100%);
  padding: 30rpx;
  box-sizing: border-box;
}

.progress-bar {
  position: relative;
  height: 40rpx;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 20rpx;
  overflow: hidden;
  margin-bottom: 40rpx;
}

.progress-fill {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  background: linear-gradient(90deg, #FF6B6B, #FFE66D);
  border-radius: 20rpx;
  transition: width 0.3s ease;
}

.progress-text {
  position: absolute;
  width: 100%;
  text-align: center;
  line-height: 40rpx;
  font-size: 24rpx;
  color: #666;
  font-weight: bold;
}

.card-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 600rpx;
  perspective: 1000px;
  margin-bottom: 40rpx;
}

.char-card {
  width: 500rpx;
  height: 550rpx;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.6s;
}

.char-card.flipped {
  transform: rotateY(180deg);
}

.card-front,
.card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 32rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 16rpx 60rpx rgba(255, 107, 107, 0.2);
}

.card-front {
  background: #FFFFFF;
}

.card-back {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transform: rotateY(180deg);
}

.char-display {
  font-size: 200rpx;
  font-weight: bold;
  color: #333;
  font-family: 'KaiTi', 'STKaiti', serif;
}

.play-btn {
  position: absolute;
  bottom: 40rpx;
  right: 40rpx;
  width: 80rpx;
  height: 80rpx;
  background: #FF6B6B;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-icon {
  font-size: 40rpx;
}

.pinyin {
  font-size: 48rpx;
  color: #FFF;
  margin-bottom: 20rpx;
}

.char-small {
  font-size: 120rpx;
  color: #FFF;
  font-weight: bold;
  font-family: 'KaiTi', 'STKaiti', serif;
  margin-bottom: 20rpx;
}

.meaning {
  font-size: 36rpx;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 30rpx;
}

.char-info {
  display: flex;
  gap: 30rpx;
}

.info-item {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
  background: rgba(255, 255, 255, 0.2);
  padding: 10rpx 24rpx;
  border-radius: 20rpx;
}

.actions {
  padding: 20rpx 0;
}

.action-row {
  display: flex;
  gap: 20rpx;
  margin-bottom: 20rpx;
}

.master-row {
  display: flex;
}

.btn {
  flex: 1;
  height: 88rpx;
  border-radius: 44rpx;
  font-size: 30rpx;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
}

.btn-prev {
  background: #EEE;
  color: #666;
}

.btn-prev[disabled] {
  opacity: 0.5;
}

.btn-sound {
  background: #4ECDC4;
  color: #FFF;
}

.btn-next {
  background: linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%);
  color: #FFF;
}

.btn-master {
  background: #FFF;
  border: 3rpx solid #FF6B6B;
  color: #FF6B6B;
}

.btn-master.mastered {
  background: #FF6B6B;
  color: #FFF;
}

.complete-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.modal-content {
  width: 600rpx;
  background: #FFF;
  border-radius: 32rpx;
  padding: 60rpx 40rpx;
  text-align: center;
}

.modal-icon {
  font-size: 100rpx;
  display: block;
  margin-bottom: 20rpx;
}

.modal-title {
  font-size: 44rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 16rpx;
}

.modal-text {
  font-size: 28rpx;
  color: #666;
  display: block;
  margin-bottom: 30rpx;
}

.modal-stats {
  display: flex;
  justify-content: center;
  gap: 60rpx;
  margin-bottom: 40rpx;
}

.modal-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-num {
  font-size: 56rpx;
  font-weight: bold;
  color: #FF6B6B;
}

.stat-label {
  font-size: 26rpx;
  color: #999;
}

.btn-primary {
  background: linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%);
  color: #FFF;
  margin-bottom: 20rpx;
}

.btn-secondary {
  background: #F5F5F5;
  color: #666;
}
</style>
