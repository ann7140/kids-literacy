// 音频播放工具

let innerAudioContext = null

// 播放汉字发音（使用微信TTS或预置音频）
export function playCharacterSound(char, pinyin) {
  // 使用微信小程序的文字转语音API或第三方TTS
  // 这里提供一个基础实现，实际使用时可以接入TTS服务
  
  if (innerAudioContext) {
    innerAudioContext.stop()
    innerAudioContext.destroy()
  }
  
  innerAudioContext = uni.createInnerAudioContext()
  
  // 可以使用有道、百度等TTS服务的API
  // 示例：使用本地音频文件
  // innerAudioContext.src = `/static/audio/${char}.mp3`
  
  // 临时方案：使用系统TTS（仅部分平台支持）
  // #ifdef MP-WEIXIN
  const plugin = requirePlugin('WechatSI')
  if (plugin && plugin.textToSpeech) {
    plugin.textToSpeech({
      lang: 'zh_CN',
      content: char,
      success: () => console.log('播放成功'),
      fail: (err) => console.log('播放失败', err)
    })
  }
  // #endif
  
  // H5或其他平台的备用方案
  // #ifdef H5
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(char)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.8
    window.speechSynthesis.speak(utterance)
  }
  // #endif
}

// 播放音效
export function playSound(type) {
  const soundMap = {
    correct: '/static/audio/correct.mp3',
    wrong: '/static/audio/wrong.mp3',
    complete: '/static/audio/complete.mp3',
    click: '/static/audio/click.mp3',
  }
  
  if (soundMap[type]) {
    const audio = uni.createInnerAudioContext()
    audio.src = soundMap[type]
    audio.play()
    audio.onEnded(() => audio.destroy())
  }
}

// 停止所有音频
export function stopAllAudio() {
  if (innerAudioContext) {
    innerAudioContext.stop()
    innerAudioContext.destroy()
    innerAudioContext = null
  }
}
