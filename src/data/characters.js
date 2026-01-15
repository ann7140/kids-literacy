// 汉字学习数据
// 按难度分级：1-简单 2-中等 3-较难

export const characterCategories = [
  { id: 'numbers', name: '数字', icon: '🔢', color: '#FF6B6B' },
  { id: 'animals', name: '动物', icon: '🐻', color: '#4ECDC4' },
  { id: 'nature', name: '自然', icon: '🌳', color: '#95E1D3' },
  { id: 'body', name: '身体', icon: '👋', color: '#F38181' },
  { id: 'family', name: '家庭', icon: '👨‍👩‍👧', color: '#AA96DA' },
  { id: 'food', name: '食物', icon: '🍎', color: '#FCE38A' },
]

export const characters = {
  numbers: [
    { char: '一', pinyin: 'yī', meaning: '数字1', level: 1, strokes: 1 },
    { char: '二', pinyin: 'èr', meaning: '数字2', level: 1, strokes: 2 },
    { char: '三', pinyin: 'sān', meaning: '数字3', level: 1, strokes: 3 },
    { char: '四', pinyin: 'sì', meaning: '数字4', level: 1, strokes: 5 },
    { char: '五', pinyin: 'wǔ', meaning: '数字5', level: 1, strokes: 4 },
    { char: '六', pinyin: 'liù', meaning: '数字6', level: 1, strokes: 4 },
    { char: '七', pinyin: 'qī', meaning: '数字7', level: 1, strokes: 2 },
    { char: '八', pinyin: 'bā', meaning: '数字8', level: 1, strokes: 2 },
    { char: '九', pinyin: 'jiǔ', meaning: '数字9', level: 1, strokes: 2 },
    { char: '十', pinyin: 'shí', meaning: '数字10', level: 1, strokes: 2 },
  ],
  animals: [
    { char: '狗', pinyin: 'gǒu', meaning: '小狗', level: 2, strokes: 8, emoji: '🐕' },
    { char: '猫', pinyin: 'māo', meaning: '小猫', level: 2, strokes: 11, emoji: '🐱' },
    { char: '鸟', pinyin: 'niǎo', meaning: '小鸟', level: 1, strokes: 5, emoji: '🐦' },
    { char: '鱼', pinyin: 'yú', meaning: '鱼儿', level: 1, strokes: 8, emoji: '🐟' },
    { char: '牛', pinyin: 'niú', meaning: '牛', level: 1, strokes: 4, emoji: '🐄' },
    { char: '羊', pinyin: 'yáng', meaning: '羊', level: 1, strokes: 6, emoji: '🐑' },
    { char: '马', pinyin: 'mǎ', meaning: '马', level: 1, strokes: 3, emoji: '🐎' },
    { char: '虫', pinyin: 'chóng', meaning: '虫子', level: 1, strokes: 6, emoji: '🐛' },
  ],
  nature: [
    { char: '日', pinyin: 'rì', meaning: '太阳', level: 1, strokes: 4, emoji: '☀️' },
    { char: '月', pinyin: 'yuè', meaning: '月亮', level: 1, strokes: 4, emoji: '🌙' },
    { char: '水', pinyin: 'shuǐ', meaning: '水', level: 1, strokes: 4, emoji: '💧' },
    { char: '火', pinyin: 'huǒ', meaning: '火', level: 1, strokes: 4, emoji: '🔥' },
    { char: '山', pinyin: 'shān', meaning: '山', level: 1, strokes: 3, emoji: '⛰️' },
    { char: '石', pinyin: 'shí', meaning: '石头', level: 1, strokes: 5, emoji: '🪨' },
    { char: '土', pinyin: 'tǔ', meaning: '泥土', level: 1, strokes: 3, emoji: '🟤' },
    { char: '木', pinyin: 'mù', meaning: '树木', level: 1, strokes: 4, emoji: '🌲' },
    { char: '花', pinyin: 'huā', meaning: '花朵', level: 1, strokes: 7, emoji: '🌸' },
    { char: '草', pinyin: 'cǎo', meaning: '草', level: 1, strokes: 9, emoji: '🌿' },
  ],
  body: [
    { char: '口', pinyin: 'kǒu', meaning: '嘴巴', level: 1, strokes: 3, emoji: '👄' },
    { char: '手', pinyin: 'shǒu', meaning: '手', level: 1, strokes: 4, emoji: '✋' },
    { char: '足', pinyin: 'zú', meaning: '脚', level: 1, strokes: 7, emoji: '🦶' },
    { char: '目', pinyin: 'mù', meaning: '眼睛', level: 1, strokes: 5, emoji: '👁️' },
    { char: '耳', pinyin: 'ěr', meaning: '耳朵', level: 1, strokes: 6, emoji: '👂' },
    { char: '头', pinyin: 'tóu', meaning: '头', level: 1, strokes: 5, emoji: '🗣️' },
  ],
  family: [
    { char: '人', pinyin: 'rén', meaning: '人', level: 1, strokes: 2, emoji: '🧑' },
    { char: '大', pinyin: 'dà', meaning: '大', level: 1, strokes: 3 },
    { char: '小', pinyin: 'xiǎo', meaning: '小', level: 1, strokes: 3 },
    { char: '男', pinyin: 'nán', meaning: '男孩', level: 2, strokes: 7, emoji: '👦' },
    { char: '女', pinyin: 'nǚ', meaning: '女孩', level: 1, strokes: 3, emoji: '👧' },
    { char: '爸', pinyin: 'bà', meaning: '爸爸', level: 2, strokes: 8, emoji: '👨' },
    { char: '妈', pinyin: 'mā', meaning: '妈妈', level: 2, strokes: 6, emoji: '👩' },
  ],
  food: [
    { char: '米', pinyin: 'mǐ', meaning: '米饭', level: 1, strokes: 6, emoji: '🍚' },
    { char: '果', pinyin: 'guǒ', meaning: '水果', level: 1, strokes: 8, emoji: '🍎' },
    { char: '菜', pinyin: 'cài', meaning: '蔬菜', level: 2, strokes: 11, emoji: '🥬' },
    { char: '肉', pinyin: 'ròu', meaning: '肉', level: 2, strokes: 6, emoji: '🥩' },
    { char: '蛋', pinyin: 'dàn', meaning: '鸡蛋', level: 2, strokes: 11, emoji: '🥚' },
    { char: '奶', pinyin: 'nǎi', meaning: '牛奶', level: 2, strokes: 5, emoji: '🥛' },
  ],
}

// 获取所有汉字的平铺列表
export function getAllCharacters() {
  const all = []
  Object.keys(characters).forEach(category => {
    characters[category].forEach(char => {
      all.push({ ...char, category })
    })
  })
  return all
}

// 根据难度获取汉字
export function getCharactersByLevel(level) {
  return getAllCharacters().filter(c => c.level === level)
}
