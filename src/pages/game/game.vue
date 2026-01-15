<template>
  <view class="game-page">
    <!-- 游戏选择界面 -->
    <view class="game-select" v-if="!currentGame">
      <view class="page-header">
        <text class="page-title">识字游戏</text>
        <text class="page-subtitle">边玩边学，轻松记忆</text>
      </view>
      
      <view class="game-list">
        <view class="game-card" @click="startGame('match')">
          <view class="game-icon-wrap" style="background: linear-gradient(135deg, #FF6B6B, #FFE66D)">
            <text class="game-icon">🎯</text>
          </view>
          <view class="game-info">
            <text class="game-name">看字选图</text>
            <text class="game-desc">看汉字，选择对应的图片</text>
          </view>
          <text class="game-arrow">→</text>
        </view>
        
        <view class="game-card" @click="startGame('listen')">
          <view class="game-icon-wrap" style="background: linear-gradient(135deg, #4ECDC4, #44A8B3)">
            <text class="game-icon">👂</text>
          </view>
          <view class="game-info">
            <text class="game-name">听音选字</text>
            <text class="game-desc">听发音，选择正确的汉字</text>
          </view>
          <text class="game-arrow">→</text>
        </view>
        
        <view class="game-card" @click="startGame('pinyin')">
          <view class="game-icon-wrap" style="background: linear-gradient(135deg, #667eea, #764ba2)">
            <text class="game-icon">📝</text>
          </view>
          <view class="game-info">
            <text class="game-name">拼音连连看</text>
            <text class="game-desc">将汉字与拼音正确配对</text>
          </view>
          <text class="game-arrow">→</text>
        </view>
      </view>
      
      <!-- 最高分记录 -->
      <view class="high-scores">
        <text class="scores-title">最高分记录</text>
        <view class="score-row">
          <text class="score-game">🎯 看字选图</text>
          <text class="score-value">{{ highScores.match || 0 }} 分</text>
        </view>
        <view class="score-row">
          <text class="score-game">👂 听音选字</text>
          <text class="score-value">{{ highScores.listen || 0 }} 分</text>
        </view>
        <view class="score-row">
          <text class="score-game">📝 拼音连连看</text>
          <text class="score-value">{{ highScores.pinyin || 0 }} 分</text>
        </view>
      </view>
    </view>

    <!-- 看字选图游戏 -->
    <view class="game-play" v-if="currentGame === 'match'">
      <view class="game-header">
        <text class="game-score">得分: {{ score }}</text>
        <text class="game-round">第 {{ round }}/10 题</text>
        <view class="quit-btn" @click="quitGame">✕</view>
      </view>
      
      <view class="question-area">
        <text class="question-char">{{ questionChar?.char }}</text>
        <text class="question-hint">选择对应的图片</text>
      </view>
      
      <view class="options-grid">
        <view 
          v-for="(option, index) in options" 
          :key="index"
          class="option-card"
          :class="{ 
            correct: showResult && option.char === questionChar?.char,
            wrong: showResult && selectedOption === index && option.char !== questionChar?.char
          }"
          @click="selectOption(index)"
        >
          <text class="option-emoji">{{ option.emoji || '❓' }}</text>
          <text class="option-meaning">{{ option.meaning }}</text>
        </view>
      </view>
    </view>

    <!-- 听音选字游戏 -->
    <view class="game-play" v-if="currentGame === 'listen'">
      <view class="game-header">
        <text class="game-score">得分: {{ score }}</text>
        <text class="game-round">第 {{ round }}/10 题</text>
        <view class="quit-btn" @click="quitGame">✕</view>
      </view>
      
      <view class="question-area">
        <view class="sound-btn" @click="playQuestion">
          <text class="sound-icon">🔊</text>
          <text class="sound-text">点击播放</text>
        </view>
        <text class="question-hint">听发音，选择正确的汉字</text>
      </view>
      
      <view class="options-grid char-options">
        <view 
          v-for="(option, index) in options" 
          :key="index"
          class="option-card char-option"
          :class="{ 
            correct: showResult && option.char === questionChar?.char,
            wrong: showResult && selectedOption === index && option.char !== questionChar?.char
          }"
          @click="selectOption(index)"
        >
          <text class="option-char">{{ option.char }}</text>
        </view>
      </view>
    </view>

    <!-- 拼音连连看游戏 -->
    <view class="game-play" v-if="currentGame === 'pinyin'">
      <view class="game-header">
        <text class="game-score">得分: {{ score }}</text>
        <text class="game-round">已配对 {{ matchedPairs }}/{{ totalPairs }}</text>
        <view class="quit-btn" @click="quitGame">✕</view>
      </view>
      
      <view class="pinyin-game">
        <view class="pinyin-column">
          <text class="column-title">汉字</text>
          <view 
            v-for="(item, index) in charColumn" 
            :key="'char-'+index"
            class="pinyin-item"
            :class="{ 
              selected: selectedChar === index,
              matched: item.matched
            }"
            @click="selectChar(index)"
          >
            <text class="item-text">{{ item.char }}</text>
          </view>
        </view>
        
        <view class="pinyin-column">
          <text class="column-title">拼音</text>
          <view 
            v-for="(item, index) in pinyinColumn" 
            :key="'pinyin-'+index"
            class="pinyin-item"
            :class="{ 
              selected: selectedPinyin === index,
              matched: item.matched
            }"
            @click="selectPinyin(index)"
          >
            <text class="item-text">{{ item.pinyin }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 游戏结束弹窗 -->
    <view class="result-modal" v-if="showGameResult">
      <view class="result-content">
        <text class="result-icon">{{ score >= 80 ? '🏆' : score >= 60 ? '⭐' : '💪' }}</text>
        <text class="result-title">游戏结束</text>
        <text class="result-score">得分: {{ score }}</text>
        <text class="result-msg">{{ getResultMessage() }}</text>
        <button class="btn btn-primary" @click="restartGame">再玩一次</button>
        <button class="btn btn-secondary" @click="quitGame">返回</button>
      </view>
    </view>
  </view>
</template>

<script>
import { getAllCharacters } from '@/data/characters.js'
import { getProgress, updateGameScore } from '@/utils/storage.js'

export default {
  data() {
    return {
      currentGame: null,
      allChars: [],
      score: 0,
      round: 1,
      questionChar: null,
      options: [],
      selectedOption: null,
      showResult: false,
      showGameResult: false,
      highScores: {},
      // 拼音连连看专用
      charColumn: [],
      pinyinColumn: [],
      selectedChar: null,
      selectedPinyin: null,
      matchedPairs: 0,
      totalPairs: 5,
    }
  },
  onShow() {
    this.loadHighScores()
    this.loadChars()
  },
  methods: {
    loadHighScores() {
      const progress = getProgress()
      this.highScores = progress.gameScores || {}
    },
    loadChars() {
      this.allChars = getAllCharacters().filter(c => c.emoji)
    },
    startGame(type) {
      this.currentGame = type
      this.score = 0
      this.round = 1
      this.showGameResult = false
      
      if (type === 'pinyin') {
        this.initPinyinGame()
      } else {
        this.generateQuestion()
      }
    },
    generateQuestion() {
      const available = [...this.allChars]
      const shuffled = available.sort(() => Math.random() - 0.5)
      
      this.questionChar = shuffled[0]
      
      // 生成4个选项，包含正确答案
      const wrongOptions = shuffled.slice(1, 4)
      this.options = [this.questionChar, ...wrongOptions].sort(() => Math.random() - 0.5)
      
      this.selectedOption = null
      this.showResult = false
    },
    selectOption(index) {
      if (this.showResult) return
      
      this.selectedOption = index
      this.showResult = true
      
      const isCorrect = this.options[index].char === this.questionChar.char
      
      if (isCorrect) {
        this.score += 10
        uni.showToast({ title: '答对了！', icon: 'success', duration: 800 })
      } else {
        uni.showToast({ title: '再想想~', icon: 'none', duration: 800 })
      }
      
      setTimeout(() => {
        if (this.round >= 10) {
          this.endGame()
        } else {
          this.round++
          this.generateQuestion()
        }
      }, 1000)
    },
    playQuestion() {
      if (!this.questionChar) return
      
      // #ifdef H5
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(this.questionChar.char)
        utterance.lang = 'zh-CN'
        utterance.rate = 0.7
        window.speechSynthesis.speak(utterance)
      }
      // #endif
      
      // #ifdef MP-WEIXIN
      uni.showToast({ title: '播放中...', icon: 'none' })
      // #endif
    },
    // 拼音连连看
    initPinyinGame() {
      const shuffled = [...this.allChars].sort(() => Math.random() - 0.5).slice(0, this.totalPairs)
      
      this.charColumn = shuffled.map(c => ({ char: c.char, pinyin: c.pinyin, matched: false }))
        .sort(() => Math.random() - 0.5)
      
      this.pinyinColumn = shuffled.map(c => ({ char: c.char, pinyin: c.pinyin, matched: false }))
        .sort(() => Math.random() - 0.5)
      
      this.selectedChar = null
      this.selectedPinyin = null
      this.matchedPairs = 0
      this.score = 0
    },
    selectChar(index) {
      if (this.charColumn[index].matched) return
      this.selectedChar = index
      this.checkPinyinMatch()
    },
    selectPinyin(index) {
      if (this.pinyinColumn[index].matched) return
      this.selectedPinyin = index
      this.checkPinyinMatch()
    },
    checkPinyinMatch() {
      if (this.selectedChar === null || this.selectedPinyin === null) return
      
      const charItem = this.charColumn[this.selectedChar]
      const pinyinItem = this.pinyinColumn[this.selectedPinyin]
      
      if (charItem.char === pinyinItem.char) {
        charItem.matched = true
        pinyinItem.matched = true
        this.matchedPairs++
        this.score += 20
        
        uni.showToast({ title: '配对成功！', icon: 'success', duration: 500 })
        
        if (this.matchedPairs >= this.totalPairs) {
          setTimeout(() => this.endGame(), 800)
        }
      } else {
        uni.showToast({ title: '不匹配', icon: 'none', duration: 500 })
      }
      
      this.selectedChar = null
      this.selectedPinyin = null
    },
    endGame() {
      this.showGameResult = true
      updateGameScore(this.currentGame, this.score)
      this.loadHighScores()
    },
    restartGame() {
      this.startGame(this.currentGame)
    },
    quitGame() {
      this.currentGame = null
      this.showGameResult = false
    },
    getResultMessage() {
      if (this.score >= 100) return '太厉害了！满分！'
      if (this.score >= 80) return '非常棒！继续保持！'
      if (this.score >= 60) return '不错哦！再接再厉！'
      return '加油！多练习就会更好！'
    }
  }
}
</script>

<style scoped>
.game-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF9E6 0%, #FFE4E4 100%);
}

.game-select {
  padding: 40rpx 30rpx;
  padding-bottom: 120rpx;
}

.page-header {
  text-align: center;
  margin-bottom: 50rpx;
}

.page-title {
  font-size: 48rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.page-subtitle {
  font-size: 28rpx;
  color: #999;
  display: block;
  margin-top: 12rpx;
}

.game-list {
  margin-bottom: 50rpx;
}

.game-card {
  display: flex;
  align-items: center;
  background: #FFF;
  border-radius: 24rpx;
  padding: 30rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.game-card:active {
  transform: scale(0.98);
}

.game-icon-wrap {
  width: 100rpx;
  height: 100rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
}

.game-icon {
  font-size: 48rpx;
}

.game-info {
  flex: 1;
}

.game-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.game-desc {
  font-size: 26rpx;
  color: #999;
  display: block;
  margin-top: 8rpx;
}

.game-arrow {
  font-size: 36rpx;
  color: #CCC;
}

.high-scores {
  background: #FFF;
  border-radius: 24rpx;
  padding: 30rpx;
}

.scores-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 20rpx;
}

.score-row {
  display: flex;
  justify-content: space-between;
  padding: 16rpx 0;
  border-bottom: 1rpx solid #F5F5F5;
}

.score-row:last-child {
  border-bottom: none;
}

.score-game {
  font-size: 28rpx;
  color: #666;
}

.score-value {
  font-size: 28rpx;
  font-weight: bold;
  color: #FF6B6B;
}

/* 游戏进行中 */
.game-play {
  padding: 30rpx;
  min-height: 100vh;
}

.game-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40rpx;
}

.game-score,
.game-round {
  font-size: 30rpx;
  font-weight: bold;
  color: #FF6B6B;
}

.quit-btn {
  width: 60rpx;
  height: 60rpx;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  color: #666;
}

.question-area {
  text-align: center;
  margin-bottom: 60rpx;
}

.question-char {
  font-size: 160rpx;
  font-weight: bold;
  color: #333;
  display: block;
  font-family: 'KaiTi', 'STKaiti', serif;
}

.question-hint {
  font-size: 28rpx;
  color: #999;
  display: block;
  margin-top: 20rpx;
}

.sound-btn {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(135deg, #4ECDC4, #44A8B3);
  padding: 40rpx 80rpx;
  border-radius: 24rpx;
  margin-bottom: 20rpx;
}

.sound-icon {
  font-size: 80rpx;
}

.sound-text {
  font-size: 28rpx;
  color: #FFF;
  margin-top: 10rpx;
}

.options-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24rpx;
}

.option-card {
  background: #FFF;
  border-radius: 24rpx;
  padding: 40rpx 20rpx;
  text-align: center;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
  border: 4rpx solid transparent;
  transition: all 0.3s;
}

.option-card:active {
  transform: scale(0.95);
}

.option-card.correct {
  border-color: #4CAF50;
  background: #E8F5E9;
}

.option-card.wrong {
  border-color: #F44336;
  background: #FFEBEE;
}

.option-emoji {
  font-size: 64rpx;
  display: block;
  margin-bottom: 16rpx;
}

.option-meaning {
  font-size: 28rpx;
  color: #666;
}

.char-options .option-card {
  padding: 50rpx 20rpx;
}

.option-char {
  font-size: 80rpx;
  font-weight: bold;
  color: #333;
  font-family: 'KaiTi', 'STKaiti', serif;
}

/* 拼音连连看 */
.pinyin-game {
  display: flex;
  justify-content: space-around;
  padding-top: 40rpx;
}

.pinyin-column {
  width: 45%;
}

.column-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #666;
  text-align: center;
  display: block;
  margin-bottom: 24rpx;
}

.pinyin-item {
  background: #FFF;
  border-radius: 16rpx;
  padding: 30rpx;
  text-align: center;
  margin-bottom: 20rpx;
  border: 4rpx solid transparent;
  transition: all 0.2s;
}

.pinyin-item.selected {
  border-color: #FF6B6B;
  background: #FFF0F0;
}

.pinyin-item.matched {
  background: #E8F5E9;
  border-color: #4CAF50;
  opacity: 0.6;
}

.item-text {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

/* 结果弹窗 */
.result-modal {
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

.result-content {
  width: 560rpx;
  background: #FFF;
  border-radius: 32rpx;
  padding: 60rpx 40rpx;
  text-align: center;
}

.result-icon {
  font-size: 100rpx;
  display: block;
  margin-bottom: 20rpx;
}

.result-title {
  font-size: 40rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.result-score {
  font-size: 56rpx;
  font-weight: bold;
  color: #FF6B6B;
  display: block;
  margin: 20rpx 0;
}

.result-msg {
  font-size: 28rpx;
  color: #666;
  display: block;
  margin-bottom: 40rpx;
}

.btn {
  width: 100%;
  height: 88rpx;
  border-radius: 44rpx;
  font-size: 32rpx;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  margin-bottom: 20rpx;
}

.btn-primary {
  background: linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%);
  color: #FFF;
}

.btn-secondary {
  background: #F5F5F5;
  color: #666;
}
</style>
