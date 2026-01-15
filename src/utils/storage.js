// 学习进度存储工具

const STORAGE_KEY = 'kids_literacy_progress'

// 获取学习进度
export function getProgress() {
  try {
    const data = uni.getStorageSync(STORAGE_KEY)
    return data ? JSON.parse(data) : getDefaultProgress()
  } catch (e) {
    return getDefaultProgress()
  }
}

// 保存学习进度
export function saveProgress(progress) {
  try {
    uni.setStorageSync(STORAGE_KEY, JSON.stringify(progress))
  } catch (e) {
    console.error('保存进度失败', e)
  }
}

// 默认进度数据
function getDefaultProgress() {
  return {
    learnedChars: [],      // 已学习的汉字列表
    masteredChars: [],     // 已掌握的汉字列表
    totalStudyTime: 0,     // 总学习时长（分钟）
    todayStudyTime: 0,     // 今日学习时长
    lastStudyDate: null,   // 上次学习日期
    streakDays: 0,         // 连续学习天数
    gameScores: {          // 游戏得分记录
      match: 0,
      listen: 0,
    },
    categoryProgress: {},  // 各分类学习进度
  }
}

// 标记汉字为已学习
export function markAsLearned(char) {
  const progress = getProgress()
  if (!progress.learnedChars.includes(char)) {
    progress.learnedChars.push(char)
    saveProgress(progress)
  }
  return progress
}

// 标记汉字为已掌握
export function markAsMastered(char) {
  const progress = getProgress()
  if (!progress.masteredChars.includes(char)) {
    progress.masteredChars.push(char)
  }
  if (!progress.learnedChars.includes(char)) {
    progress.learnedChars.push(char)
  }
  saveProgress(progress)
  return progress
}

// 更新学习时长
export function updateStudyTime(minutes) {
  const progress = getProgress()
  const today = new Date().toDateString()
  
  if (progress.lastStudyDate !== today) {
    // 新的一天
    if (progress.lastStudyDate === new Date(Date.now() - 86400000).toDateString()) {
      progress.streakDays += 1
    } else {
      progress.streakDays = 1
    }
    progress.todayStudyTime = minutes
  } else {
    progress.todayStudyTime += minutes
  }
  
  progress.totalStudyTime += minutes
  progress.lastStudyDate = today
  saveProgress(progress)
  return progress
}

// 更新游戏得分
export function updateGameScore(gameType, score) {
  const progress = getProgress()
  if (!progress.gameScores[gameType] || score > progress.gameScores[gameType]) {
    progress.gameScores[gameType] = score
    saveProgress(progress)
  }
  return progress
}

// 获取分类学习进度百分比
export function getCategoryProgress(categoryId, totalChars) {
  const progress = getProgress()
  const learned = progress.categoryProgress[categoryId] || 0
  return Math.round((learned / totalChars) * 100)
}
