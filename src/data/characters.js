// 汉字学习数据 - 小学常用汉字
// 难度分级：1-一年级 2-二年级 3-三年级 4-四年级 5-五年级 6-六年级

export const characterCategories = [
  { id: 'numbers', name: '数字量词', icon: '🔢', color: '#FF6B6B' },
  { id: 'nature', name: '自然天气', icon: '🌤️', color: '#4ECDC4' },
  { id: 'animals', name: '动物世界', icon: '🐻', color: '#95E1D3' },
  { id: 'plants', name: '植物花草', icon: '🌸', color: '#88D8B0' },
  { id: 'body', name: '身体部位', icon: '👋', color: '#F38181' },
  { id: 'family', name: '家庭人物', icon: '👨‍👩‍👧', color: '#AA96DA' },
  { id: 'food', name: '食物饮品', icon: '🍎', color: '#FCE38A' },
  { id: 'colors', name: '颜色形状', icon: '🎨', color: '#DDA0DD' },
  { id: 'actions', name: '动作行为', icon: '🏃', color: '#87CEEB' },
  { id: 'time', name: '时间方位', icon: '🕐', color: '#F0E68C' },
  { id: 'school', name: '学校学习', icon: '📚', color: '#98D8C8' },
  { id: 'objects', name: '日常用品', icon: '🏠', color: '#FFB6C1' },
]

export const characters = {
  // 数字量词 - 40个
  numbers: [
    // 一年级 - 基础数字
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
    // 一年级 - 量词
    { char: '个', pinyin: 'gè', meaning: '量词', level: 1, strokes: 3 },
    { char: '只', pinyin: 'zhī', meaning: '量词(动物)', level: 1, strokes: 5 },
    { char: '本', pinyin: 'běn', meaning: '量词(书)', level: 1, strokes: 5 },
    { char: '双', pinyin: 'shuāng', meaning: '一对', level: 1, strokes: 4 },
    // 二年级
    { char: '百', pinyin: 'bǎi', meaning: '一百', level: 2, strokes: 6 },
    { char: '千', pinyin: 'qiān', meaning: '一千', level: 2, strokes: 3 },
    { char: '万', pinyin: 'wàn', meaning: '一万', level: 2, strokes: 3 },
    { char: '半', pinyin: 'bàn', meaning: '一半', level: 2, strokes: 5 },
    { char: '两', pinyin: 'liǎng', meaning: '两个', level: 2, strokes: 7 },
    { char: '几', pinyin: 'jǐ', meaning: '几个', level: 2, strokes: 2 },
    { char: '多', pinyin: 'duō', meaning: '很多', level: 2, strokes: 6 },
    { char: '少', pinyin: 'shǎo', meaning: '很少', level: 2, strokes: 4 },
    { char: '第', pinyin: 'dì', meaning: '第几', level: 2, strokes: 11 },
    { char: '次', pinyin: 'cì', meaning: '次数', level: 2, strokes: 6 },
    // 三年级
    { char: '亿', pinyin: 'yì', meaning: '一亿', level: 3, strokes: 3 },
    { char: '零', pinyin: 'líng', meaning: '零', level: 3, strokes: 13 },
    { char: '双', pinyin: 'shuāng', meaning: '双数', level: 3, strokes: 4 },
    { char: '单', pinyin: 'dān', meaning: '单数', level: 3, strokes: 8 },
    { char: '整', pinyin: 'zhěng', meaning: '整数', level: 3, strokes: 16 },
    { char: '数', pinyin: 'shù', meaning: '数字', level: 3, strokes: 13 },
    // 四年级
    { char: '倍', pinyin: 'bèi', meaning: '倍数', level: 4, strokes: 10 },
    { char: '余', pinyin: 'yú', meaning: '剩余', level: 4, strokes: 7 },
    { char: '组', pinyin: 'zǔ', meaning: '组合', level: 4, strokes: 8 },
    { char: '排', pinyin: 'pái', meaning: '排列', level: 4, strokes: 11 },
  ],

  // 自然天气 - 50个
  nature: [
    // 一年级 - 基础自然
    { char: '日', pinyin: 'rì', meaning: '太阳', level: 1, strokes: 4, emoji: '☀️' },
    { char: '月', pinyin: 'yuè', meaning: '月亮', level: 1, strokes: 4, emoji: '🌙' },
    { char: '水', pinyin: 'shuǐ', meaning: '水', level: 1, strokes: 4, emoji: '💧' },
    { char: '火', pinyin: 'huǒ', meaning: '火', level: 1, strokes: 4, emoji: '🔥' },
    { char: '山', pinyin: 'shān', meaning: '山', level: 1, strokes: 3, emoji: '⛰️' },
    { char: '石', pinyin: 'shí', meaning: '石头', level: 1, strokes: 5, emoji: '🪨' },
    { char: '土', pinyin: 'tǔ', meaning: '泥土', level: 1, strokes: 3 },
    { char: '田', pinyin: 'tián', meaning: '田地', level: 1, strokes: 5 },
    { char: '天', pinyin: 'tiān', meaning: '天空', level: 1, strokes: 4, emoji: '🌤️' },
    { char: '云', pinyin: 'yún', meaning: '云朵', level: 1, strokes: 4, emoji: '☁️' },
    { char: '雨', pinyin: 'yǔ', meaning: '下雨', level: 1, strokes: 8, emoji: '🌧️' },
    { char: '风', pinyin: 'fēng', meaning: '风', level: 1, strokes: 4, emoji: '💨' },
    { char: '星', pinyin: 'xīng', meaning: '星星', level: 1, strokes: 9, emoji: '⭐' },
    // 二年级
    { char: '河', pinyin: 'hé', meaning: '河流', level: 2, strokes: 8, emoji: '🏞️' },
    { char: '海', pinyin: 'hǎi', meaning: '大海', level: 2, strokes: 10, emoji: '🌊' },
    { char: '雪', pinyin: 'xuě', meaning: '雪', level: 2, strokes: 11, emoji: '❄️' },
    { char: '冰', pinyin: 'bīng', meaning: '冰', level: 2, strokes: 6, emoji: '🧊' },
    { char: '春', pinyin: 'chūn', meaning: '春天', level: 2, strokes: 9, emoji: '🌸' },
    { char: '夏', pinyin: 'xià', meaning: '夏天', level: 2, strokes: 10, emoji: '☀️' },
    { char: '秋', pinyin: 'qiū', meaning: '秋天', level: 2, strokes: 9, emoji: '🍂' },
    { char: '冬', pinyin: 'dōng', meaning: '冬天', level: 2, strokes: 5, emoji: '⛄' },
    { char: '阳', pinyin: 'yáng', meaning: '太阳', level: 2, strokes: 6, emoji: '☀️' },
    { char: '光', pinyin: 'guāng', meaning: '光芒', level: 2, strokes: 6, emoji: '✨' },
    { char: '电', pinyin: 'diàn', meaning: '闪电', level: 2, strokes: 5, emoji: '⚡' },
    { char: '雷', pinyin: 'léi', meaning: '雷声', level: 2, strokes: 13, emoji: '⛈️' },
    // 三年级
    { char: '湖', pinyin: 'hú', meaning: '湖泊', level: 3, strokes: 12 },
    { char: '江', pinyin: 'jiāng', meaning: '江河', level: 3, strokes: 6 },
    { char: '洋', pinyin: 'yáng', meaning: '海洋', level: 3, strokes: 9 },
    { char: '岛', pinyin: 'dǎo', meaning: '岛屿', level: 3, strokes: 7, emoji: '🏝️' },
    { char: '沙', pinyin: 'shā', meaning: '沙子', level: 3, strokes: 7 },
    { char: '波', pinyin: 'bō', meaning: '波浪', level: 3, strokes: 8, emoji: '🌊' },
    { char: '晴', pinyin: 'qíng', meaning: '晴天', level: 3, strokes: 12, emoji: '☀️' },
    { char: '阴', pinyin: 'yīn', meaning: '阴天', level: 3, strokes: 6, emoji: '☁️' },
    { char: '雾', pinyin: 'wù', meaning: '大雾', level: 3, strokes: 13, emoji: '🌫️' },
    // 四年级
    { char: '霜', pinyin: 'shuāng', meaning: '霜', level: 4, strokes: 17 },
    { char: '露', pinyin: 'lù', meaning: '露水', level: 4, strokes: 21 },
    { char: '虹', pinyin: 'hóng', meaning: '彩虹', level: 4, strokes: 9, emoji: '🌈' },
    { char: '泉', pinyin: 'quán', meaning: '泉水', level: 4, strokes: 9 },
    { char: '溪', pinyin: 'xī', meaning: '小溪', level: 4, strokes: 13 },
    { char: '峰', pinyin: 'fēng', meaning: '山峰', level: 4, strokes: 10 },
    { char: '谷', pinyin: 'gǔ', meaning: '山谷', level: 4, strokes: 7 },
    { char: '崖', pinyin: 'yá', meaning: '悬崖', level: 4, strokes: 11 },
  ],

  // 动物世界 - 60个
  animals: [
    // 一年级 - 常见动物
    { char: '牛', pinyin: 'niú', meaning: '牛', level: 1, strokes: 4, emoji: '🐄' },
    { char: '羊', pinyin: 'yáng', meaning: '羊', level: 1, strokes: 6, emoji: '🐑' },
    { char: '马', pinyin: 'mǎ', meaning: '马', level: 1, strokes: 3, emoji: '🐎' },
    { char: '鸟', pinyin: 'niǎo', meaning: '小鸟', level: 1, strokes: 5, emoji: '🐦' },
    { char: '鱼', pinyin: 'yú', meaning: '鱼', level: 1, strokes: 8, emoji: '🐟' },
    { char: '虫', pinyin: 'chóng', meaning: '虫子', level: 1, strokes: 6, emoji: '🐛' },
    { char: '贝', pinyin: 'bèi', meaning: '贝壳', level: 1, strokes: 4, emoji: '🐚' },
    // 二年级
    { char: '狗', pinyin: 'gǒu', meaning: '小狗', level: 2, strokes: 8, emoji: '🐕' },
    { char: '猫', pinyin: 'māo', meaning: '小猫', level: 2, strokes: 11, emoji: '🐱' },
    { char: '鸡', pinyin: 'jī', meaning: '小鸡', level: 2, strokes: 7, emoji: '🐔' },
    { char: '鸭', pinyin: 'yā', meaning: '鸭子', level: 2, strokes: 10, emoji: '🦆' },
    { char: '猪', pinyin: 'zhū', meaning: '小猪', level: 2, strokes: 11, emoji: '🐷' },
    { char: '兔', pinyin: 'tù', meaning: '兔子', level: 2, strokes: 8, emoji: '🐰' },
    { char: '蛇', pinyin: 'shé', meaning: '蛇', level: 2, strokes: 11, emoji: '🐍' },
    { char: '龙', pinyin: 'lóng', meaning: '龙', level: 2, strokes: 5, emoji: '🐲' },
    { char: '虎', pinyin: 'hǔ', meaning: '老虎', level: 2, strokes: 8, emoji: '🐯' },
    { char: '熊', pinyin: 'xióng', meaning: '熊', level: 2, strokes: 14, emoji: '🐻' },
    { char: '象', pinyin: 'xiàng', meaning: '大象', level: 2, strokes: 11, emoji: '🐘' },
    { char: '鹿', pinyin: 'lù', meaning: '小鹿', level: 2, strokes: 11, emoji: '🦌' },
    // 三年级
    { char: '狼', pinyin: 'láng', meaning: '狼', level: 3, strokes: 10, emoji: '🐺' },
    { char: '狐', pinyin: 'hú', meaning: '狐狸', level: 3, strokes: 8, emoji: '🦊' },
    { char: '猴', pinyin: 'hóu', meaning: '猴子', level: 3, strokes: 12, emoji: '🐵' },
    { char: '蜂', pinyin: 'fēng', meaning: '蜜蜂', level: 3, strokes: 13, emoji: '🐝' },
    { char: '蝴', pinyin: 'hú', meaning: '蝴蝶', level: 3, strokes: 15, emoji: '🦋' },
    { char: '蝶', pinyin: 'dié', meaning: '蝴蝶', level: 3, strokes: 15, emoji: '🦋' },
    { char: '蚂', pinyin: 'mǎ', meaning: '蚂蚁', level: 3, strokes: 9, emoji: '🐜' },
    { char: '蚁', pinyin: 'yǐ', meaning: '蚂蚁', level: 3, strokes: 9, emoji: '🐜' },
    { char: '鹅', pinyin: 'é', meaning: '鹅', level: 3, strokes: 12, emoji: '🦢' },
    { char: '蛙', pinyin: 'wā', meaning: '青蛙', level: 3, strokes: 12, emoji: '🐸' },
    { char: '龟', pinyin: 'guī', meaning: '乌龟', level: 3, strokes: 7, emoji: '🐢' },
    // 四年级
    { char: '鲸', pinyin: 'jīng', meaning: '鲸鱼', level: 4, strokes: 16, emoji: '🐋' },
    { char: '鲨', pinyin: 'shā', meaning: '鲨鱼', level: 4, strokes: 15, emoji: '🦈' },
    { char: '蟹', pinyin: 'xiè', meaning: '螃蟹', level: 4, strokes: 19, emoji: '🦀' },
    { char: '虾', pinyin: 'xiā', meaning: '虾', level: 4, strokes: 9, emoji: '🦐' },
    { char: '豹', pinyin: 'bào', meaning: '豹子', level: 4, strokes: 10, emoji: '🐆' },
    { char: '狮', pinyin: 'shī', meaning: '狮子', level: 4, strokes: 9, emoji: '🦁' },
    { char: '鹰', pinyin: 'yīng', meaning: '老鹰', level: 4, strokes: 18, emoji: '🦅' },
    { char: '雀', pinyin: 'què', meaning: '麻雀', level: 4, strokes: 11, emoji: '🐦' },
    { char: '燕', pinyin: 'yàn', meaning: '燕子', level: 4, strokes: 16, emoji: '🐦' },
    // 五年级
    { char: '蜻', pinyin: 'qīng', meaning: '蜻蜓', level: 5, strokes: 14 },
    { char: '蜓', pinyin: 'tíng', meaning: '蜻蜓', level: 5, strokes: 12 },
    { char: '蟋', pinyin: 'xī', meaning: '蟋蟀', level: 5, strokes: 17 },
    { char: '蟀', pinyin: 'shuài', meaning: '蟋蟀', level: 5, strokes: 17 },
    { char: '萤', pinyin: 'yíng', meaning: '萤火虫', level: 5, strokes: 11 },
    { char: '蝉', pinyin: 'chán', meaning: '蝉', level: 5, strokes: 14 },
  ],

  // 植物花草 - 40个
  plants: [
    // 一年级
    { char: '木', pinyin: 'mù', meaning: '树木', level: 1, strokes: 4, emoji: '🌲' },
    { char: '禾', pinyin: 'hé', meaning: '禾苗', level: 1, strokes: 5, emoji: '🌾' },
    { char: '竹', pinyin: 'zhú', meaning: '竹子', level: 1, strokes: 6, emoji: '🎋' },
    { char: '草', pinyin: 'cǎo', meaning: '草', level: 1, strokes: 9, emoji: '🌿' },
    { char: '花', pinyin: 'huā', meaning: '花朵', level: 1, strokes: 7, emoji: '🌸' },
    { char: '叶', pinyin: 'yè', meaning: '树叶', level: 1, strokes: 5, emoji: '🍃' },
    // 二年级
    { char: '树', pinyin: 'shù', meaning: '大树', level: 2, strokes: 9, emoji: '🌳' },
    { char: '林', pinyin: 'lín', meaning: '树林', level: 2, strokes: 8, emoji: '🌲' },
    { char: '森', pinyin: 'sēn', meaning: '森林', level: 2, strokes: 12, emoji: '🌲' },
    { char: '苗', pinyin: 'miáo', meaning: '幼苗', level: 2, strokes: 8, emoji: '🌱' },
    { char: '芽', pinyin: 'yá', meaning: '发芽', level: 2, strokes: 7, emoji: '🌱' },
    { char: '根', pinyin: 'gēn', meaning: '树根', level: 2, strokes: 10 },
    { char: '茎', pinyin: 'jīng', meaning: '茎', level: 2, strokes: 8 },
    { char: '果', pinyin: 'guǒ', meaning: '果实', level: 2, strokes: 8, emoji: '🍎' },
    { char: '种', pinyin: 'zhǒng', meaning: '种子', level: 2, strokes: 9, emoji: '🌰' },
    // 三年级
    { char: '桃', pinyin: 'táo', meaning: '桃子', level: 3, strokes: 10, emoji: '🍑' },
    { char: '梨', pinyin: 'lí', meaning: '梨子', level: 3, strokes: 11, emoji: '🍐' },
    { char: '苹', pinyin: 'píng', meaning: '苹果', level: 3, strokes: 8, emoji: '🍎' },
    { char: '莲', pinyin: 'lián', meaning: '莲花', level: 3, strokes: 10 },
    { char: '荷', pinyin: 'hé', meaning: '荷花', level: 3, strokes: 10 },
    { char: '兰', pinyin: 'lán', meaning: '兰花', level: 3, strokes: 5 },
    { char: '菊', pinyin: 'jú', meaning: '菊花', level: 3, strokes: 11, emoji: '🌼' },
    { char: '梅', pinyin: 'méi', meaning: '梅花', level: 3, strokes: 11 },
    { char: '松', pinyin: 'sōng', meaning: '松树', level: 3, strokes: 8, emoji: '🌲' },
    { char: '柳', pinyin: 'liǔ', meaning: '柳树', level: 3, strokes: 9 },
    // 四年级
    { char: '橘', pinyin: 'jú', meaning: '橘子', level: 4, strokes: 16, emoji: '🍊' },
    { char: '葡', pinyin: 'pú', meaning: '葡萄', level: 4, strokes: 12, emoji: '🍇' },
    { char: '萄', pinyin: 'táo', meaning: '葡萄', level: 4, strokes: 11, emoji: '🍇' },
    { char: '蕉', pinyin: 'jiāo', meaning: '香蕉', level: 4, strokes: 15, emoji: '🍌' },
    { char: '枫', pinyin: 'fēng', meaning: '枫树', level: 4, strokes: 8, emoji: '🍁' },
    { char: '柏', pinyin: 'bǎi', meaning: '柏树', level: 4, strokes: 9 },
    { char: '藤', pinyin: 'téng', meaning: '藤蔓', level: 4, strokes: 18 },
    { char: '瓜', pinyin: 'guā', meaning: '瓜', level: 4, strokes: 5, emoji: '🍈' },
  ],

  // 身体部位 - 35个
  body: [
    // 一年级
    { char: '口', pinyin: 'kǒu', meaning: '嘴巴', level: 1, strokes: 3, emoji: '👄' },
    { char: '手', pinyin: 'shǒu', meaning: '手', level: 1, strokes: 4, emoji: '✋' },
    { char: '足', pinyin: 'zú', meaning: '脚', level: 1, strokes: 7, emoji: '🦶' },
    { char: '目', pinyin: 'mù', meaning: '眼睛', level: 1, strokes: 5, emoji: '👁️' },
    { char: '耳', pinyin: 'ěr', meaning: '耳朵', level: 1, strokes: 6, emoji: '👂' },
    { char: '头', pinyin: 'tóu', meaning: '头', level: 1, strokes: 5 },
    { char: '心', pinyin: 'xīn', meaning: '心脏', level: 1, strokes: 4, emoji: '❤️' },
    // 二年级
    { char: '牙', pinyin: 'yá', meaning: '牙齿', level: 2, strokes: 4, emoji: '🦷' },
    { char: '舌', pinyin: 'shé', meaning: '舌头', level: 2, strokes: 6, emoji: '👅' },
    { char: '鼻', pinyin: 'bí', meaning: '鼻子', level: 2, strokes: 14, emoji: '👃' },
    { char: '眼', pinyin: 'yǎn', meaning: '眼睛', level: 2, strokes: 11, emoji: '👁️' },
    { char: '脸', pinyin: 'liǎn', meaning: '脸', level: 2, strokes: 11 },
    { char: '嘴', pinyin: 'zuǐ', meaning: '嘴巴', level: 2, strokes: 16, emoji: '👄' },
    { char: '脚', pinyin: 'jiǎo', meaning: '脚', level: 2, strokes: 11, emoji: '🦶' },
    { char: '腿', pinyin: 'tuǐ', meaning: '腿', level: 2, strokes: 13, emoji: '🦵' },
    { char: '肚', pinyin: 'dù', meaning: '肚子', level: 2, strokes: 7 },
    { char: '背', pinyin: 'bèi', meaning: '后背', level: 2, strokes: 9 },
    // 三年级
    { char: '胸', pinyin: 'xiōng', meaning: '胸', level: 3, strokes: 10 },
    { char: '腰', pinyin: 'yāo', meaning: '腰', level: 3, strokes: 13 },
    { char: '臂', pinyin: 'bì', meaning: '手臂', level: 3, strokes: 17, emoji: '💪' },
    { char: '肩', pinyin: 'jiān', meaning: '肩膀', level: 3, strokes: 8 },
    { char: '膝', pinyin: 'xī', meaning: '膝盖', level: 3, strokes: 15 },
    { char: '掌', pinyin: 'zhǎng', meaning: '手掌', level: 3, strokes: 12 },
    { char: '指', pinyin: 'zhǐ', meaning: '手指', level: 3, strokes: 9, emoji: '👆' },
    { char: '拳', pinyin: 'quán', meaning: '拳头', level: 3, strokes: 10, emoji: '✊' },
    // 四年级
    { char: '骨', pinyin: 'gǔ', meaning: '骨头', level: 4, strokes: 9, emoji: '🦴' },
    { char: '肌', pinyin: 'jī', meaning: '肌肉', level: 4, strokes: 6 },
    { char: '肤', pinyin: 'fū', meaning: '皮肤', level: 4, strokes: 8 },
    { char: '脑', pinyin: 'nǎo', meaning: '大脑', level: 4, strokes: 10, emoji: '🧠' },
    { char: '肺', pinyin: 'fèi', meaning: '肺', level: 4, strokes: 8 },
    { char: '肝', pinyin: 'gān', meaning: '肝脏', level: 4, strokes: 7 },
  ],

  // 家庭人物 - 45个
  family: [
    // 一年级
    { char: '人', pinyin: 'rén', meaning: '人', level: 1, strokes: 2, emoji: '🧑' },
    { char: '大', pinyin: 'dà', meaning: '大', level: 1, strokes: 3 },
    { char: '小', pinyin: 'xiǎo', meaning: '小', level: 1, strokes: 3 },
    { char: '女', pinyin: 'nǚ', meaning: '女', level: 1, strokes: 3, emoji: '👧' },
    { char: '子', pinyin: 'zǐ', meaning: '孩子', level: 1, strokes: 3, emoji: '👶' },
    // 二年级
    { char: '爸', pinyin: 'bà', meaning: '爸爸', level: 2, strokes: 8, emoji: '👨' },
    { char: '妈', pinyin: 'mā', meaning: '妈妈', level: 2, strokes: 6, emoji: '👩' },
    { char: '爷', pinyin: 'yé', meaning: '爷爷', level: 2, strokes: 6, emoji: '👴' },
    { char: '奶', pinyin: 'nǎi', meaning: '奶奶', level: 2, strokes: 5, emoji: '👵' },
    { char: '哥', pinyin: 'gē', meaning: '哥哥', level: 2, strokes: 10, emoji: '👦' },
    { char: '姐', pinyin: 'jiě', meaning: '姐姐', level: 2, strokes: 8, emoji: '👧' },
    { char: '弟', pinyin: 'dì', meaning: '弟弟', level: 2, strokes: 7, emoji: '👦' },
    { char: '妹', pinyin: 'mèi', meaning: '妹妹', level: 2, strokes: 8, emoji: '👧' },
    { char: '男', pinyin: 'nán', meaning: '男', level: 2, strokes: 7, emoji: '👦' },
    { char: '家', pinyin: 'jiā', meaning: '家', level: 2, strokes: 10, emoji: '🏠' },
    // 三年级
    { char: '父', pinyin: 'fù', meaning: '父亲', level: 3, strokes: 4 },
    { char: '母', pinyin: 'mǔ', meaning: '母亲', level: 3, strokes: 5 },
    { char: '兄', pinyin: 'xiōng', meaning: '兄长', level: 3, strokes: 5 },
    { char: '叔', pinyin: 'shū', meaning: '叔叔', level: 3, strokes: 8 },
    { char: '姑', pinyin: 'gū', meaning: '姑姑', level: 3, strokes: 8 },
    { char: '舅', pinyin: 'jiù', meaning: '舅舅', level: 3, strokes: 13 },
    { char: '婶', pinyin: 'shěn', meaning: '婶婶', level: 3, strokes: 11 },
    { char: '侄', pinyin: 'zhí', meaning: '侄子', level: 3, strokes: 8 },
    { char: '孙', pinyin: 'sūn', meaning: '孙子', level: 3, strokes: 6 },
    { char: '夫', pinyin: 'fū', meaning: '丈夫', level: 3, strokes: 4 },
    { char: '妻', pinyin: 'qī', meaning: '妻子', level: 3, strokes: 8 },
    // 四年级
    { char: '祖', pinyin: 'zǔ', meaning: '祖先', level: 4, strokes: 9 },
    { char: '宗', pinyin: 'zōng', meaning: '宗族', level: 4, strokes: 8 },
    { char: '亲', pinyin: 'qīn', meaning: '亲人', level: 4, strokes: 9 },
    { char: '戚', pinyin: 'qī', meaning: '亲戚', level: 4, strokes: 11 },
    { char: '婴', pinyin: 'yīng', meaning: '婴儿', level: 4, strokes: 11, emoji: '👶' },
    { char: '童', pinyin: 'tóng', meaning: '儿童', level: 4, strokes: 12, emoji: '🧒' },
    { char: '少', pinyin: 'shào', meaning: '少年', level: 4, strokes: 4 },
    { char: '青', pinyin: 'qīng', meaning: '青年', level: 4, strokes: 8 },
    { char: '老', pinyin: 'lǎo', meaning: '老人', level: 4, strokes: 6, emoji: '🧓' },
  ],

  // 食物饮品 - 45个
  food: [
    // 一年级
    { char: '米', pinyin: 'mǐ', meaning: '大米', level: 1, strokes: 6, emoji: '🍚' },
    { char: '饭', pinyin: 'fàn', meaning: '米饭', level: 1, strokes: 7, emoji: '🍚' },
    // 二年级
    { char: '菜', pinyin: 'cài', meaning: '蔬菜', level: 2, strokes: 11, emoji: '🥬' },
    { char: '肉', pinyin: 'ròu', meaning: '肉', level: 2, strokes: 6, emoji: '🥩' },
    { char: '蛋', pinyin: 'dàn', meaning: '鸡蛋', level: 2, strokes: 11, emoji: '🥚' },
    { char: '奶', pinyin: 'nǎi', meaning: '牛奶', level: 2, strokes: 5, emoji: '🥛' },
    { char: '糖', pinyin: 'táng', meaning: '糖', level: 2, strokes: 16, emoji: '🍬' },
    { char: '盐', pinyin: 'yán', meaning: '盐', level: 2, strokes: 10, emoji: '🧂' },
    { char: '油', pinyin: 'yóu', meaning: '油', level: 2, strokes: 8 },
    { char: '茶', pinyin: 'chá', meaning: '茶', level: 2, strokes: 9, emoji: '🍵' },
    { char: '汤', pinyin: 'tāng', meaning: '汤', level: 2, strokes: 6, emoji: '🍲' },
    { char: '饼', pinyin: 'bǐng', meaning: '饼', level: 2, strokes: 9 },
    { char: '面', pinyin: 'miàn', meaning: '面条', level: 2, strokes: 9, emoji: '🍜' },
    { char: '包', pinyin: 'bāo', meaning: '面包', level: 2, strokes: 5, emoji: '🍞' },
    // 三年级
    { char: '鸡', pinyin: 'jī', meaning: '鸡肉', level: 3, strokes: 7, emoji: '🍗' },
    { char: '鸭', pinyin: 'yā', meaning: '鸭肉', level: 3, strokes: 10 },
    { char: '鱼', pinyin: 'yú', meaning: '鱼肉', level: 3, strokes: 8, emoji: '🐟' },
    { char: '虾', pinyin: 'xiā', meaning: '虾', level: 3, strokes: 9, emoji: '🦐' },
    { char: '豆', pinyin: 'dòu', meaning: '豆子', level: 3, strokes: 7, emoji: '🫘' },
    { char: '瓜', pinyin: 'guā', meaning: '瓜', level: 3, strokes: 5, emoji: '🍈' },
    { char: '粥', pinyin: 'zhōu', meaning: '粥', level: 3, strokes: 12 },
    { char: '粉', pinyin: 'fěn', meaning: '粉', level: 3, strokes: 10 },
    { char: '酱', pinyin: 'jiàng', meaning: '酱', level: 3, strokes: 13 },
    { char: '醋', pinyin: 'cù', meaning: '醋', level: 3, strokes: 15 },
    // 四年级
    { char: '饺', pinyin: 'jiǎo', meaning: '饺子', level: 4, strokes: 9, emoji: '🥟' },
    { char: '馒', pinyin: 'mán', meaning: '馒头', level: 4, strokes: 14 },
    { char: '饼', pinyin: 'bǐng', meaning: '烙饼', level: 4, strokes: 9 },
    { char: '糕', pinyin: 'gāo', meaning: '蛋糕', level: 4, strokes: 16, emoji: '🎂' },
    { char: '饮', pinyin: 'yǐn', meaning: '饮料', level: 4, strokes: 7, emoji: '🥤' },
    { char: '酒', pinyin: 'jiǔ', meaning: '酒', level: 4, strokes: 10, emoji: '🍶' },
    { char: '咖', pinyin: 'kā', meaning: '咖啡', level: 4, strokes: 8, emoji: '☕' },
    { char: '啡', pinyin: 'fēi', meaning: '咖啡', level: 4, strokes: 11, emoji: '☕' },
    // 五年级
    { char: '烤', pinyin: 'kǎo', meaning: '烤', level: 5, strokes: 10 },
    { char: '炸', pinyin: 'zhá', meaning: '油炸', level: 5, strokes: 9 },
    { char: '蒸', pinyin: 'zhēng', meaning: '蒸', level: 5, strokes: 13 },
    { char: '煮', pinyin: 'zhǔ', meaning: '煮', level: 5, strokes: 12 },
    { char: '炒', pinyin: 'chǎo', meaning: '炒', level: 5, strokes: 8 },
  ],

  // 颜色形状 - 35个
  colors: [
    // 一年级
    { char: '红', pinyin: 'hóng', meaning: '红色', level: 1, strokes: 6, emoji: '🔴' },
    { char: '黄', pinyin: 'huáng', meaning: '黄色', level: 1, strokes: 11, emoji: '🟡' },
    { char: '蓝', pinyin: 'lán', meaning: '蓝色', level: 1, strokes: 13, emoji: '🔵' },
    { char: '绿', pinyin: 'lǜ', meaning: '绿色', level: 1, strokes: 11, emoji: '🟢' },
    { char: '白', pinyin: 'bái', meaning: '白色', level: 1, strokes: 5, emoji: '⚪' },
    { char: '黑', pinyin: 'hēi', meaning: '黑色', level: 1, strokes: 12, emoji: '⚫' },
    // 二年级
    { char: '紫', pinyin: 'zǐ', meaning: '紫色', level: 2, strokes: 12, emoji: '🟣' },
    { char: '橙', pinyin: 'chéng', meaning: '橙色', level: 2, strokes: 16, emoji: '🟠' },
    { char: '粉', pinyin: 'fěn', meaning: '粉色', level: 2, strokes: 10 },
    { char: '灰', pinyin: 'huī', meaning: '灰色', level: 2, strokes: 6 },
    { char: '金', pinyin: 'jīn', meaning: '金色', level: 2, strokes: 8 },
    { char: '银', pinyin: 'yín', meaning: '银色', level: 2, strokes: 11 },
    { char: '色', pinyin: 'sè', meaning: '颜色', level: 2, strokes: 6, emoji: '🎨' },
    // 三年级 - 形状
    { char: '圆', pinyin: 'yuán', meaning: '圆形', level: 3, strokes: 10, emoji: '⭕' },
    { char: '方', pinyin: 'fāng', meaning: '方形', level: 3, strokes: 4, emoji: '⬜' },
    { char: '角', pinyin: 'jiǎo', meaning: '角', level: 3, strokes: 7, emoji: '📐' },
    { char: '边', pinyin: 'biān', meaning: '边', level: 3, strokes: 5 },
    { char: '线', pinyin: 'xiàn', meaning: '线', level: 3, strokes: 8 },
    { char: '点', pinyin: 'diǎn', meaning: '点', level: 3, strokes: 9 },
    { char: '面', pinyin: 'miàn', meaning: '平面', level: 3, strokes: 9 },
    // 四年级
    { char: '形', pinyin: 'xíng', meaning: '形状', level: 4, strokes: 7 },
    { char: '状', pinyin: 'zhuàng', meaning: '形状', level: 4, strokes: 7 },
    { char: '弯', pinyin: 'wān', meaning: '弯曲', level: 4, strokes: 9 },
    { char: '直', pinyin: 'zhí', meaning: '直的', level: 4, strokes: 8 },
    { char: '平', pinyin: 'píng', meaning: '平的', level: 4, strokes: 5 },
    { char: '斜', pinyin: 'xié', meaning: '斜的', level: 4, strokes: 11 },
    { char: '宽', pinyin: 'kuān', meaning: '宽', level: 4, strokes: 10 },
    { char: '窄', pinyin: 'zhǎi', meaning: '窄', level: 4, strokes: 10 },
    { char: '厚', pinyin: 'hòu', meaning: '厚', level: 4, strokes: 9 },
    { char: '薄', pinyin: 'báo', meaning: '薄', level: 4, strokes: 16 },
  ],

  // 动作行为 - 50个
  actions: [
    // 一年级
    { char: '走', pinyin: 'zǒu', meaning: '走路', level: 1, strokes: 7, emoji: '🚶' },
    { char: '跑', pinyin: 'pǎo', meaning: '跑步', level: 1, strokes: 12, emoji: '🏃' },
    { char: '跳', pinyin: 'tiào', meaning: '跳跃', level: 1, strokes: 13 },
    { char: '打', pinyin: 'dǎ', meaning: '打', level: 1, strokes: 5 },
    { char: '看', pinyin: 'kàn', meaning: '看', level: 1, strokes: 9, emoji: '👀' },
    { char: '听', pinyin: 'tīng', meaning: '听', level: 1, strokes: 7, emoji: '👂' },
    { char: '说', pinyin: 'shuō', meaning: '说话', level: 1, strokes: 9, emoji: '🗣️' },
    { char: '吃', pinyin: 'chī', meaning: '吃', level: 1, strokes: 6, emoji: '🍽️' },
    { char: '喝', pinyin: 'hē', meaning: '喝', level: 1, strokes: 12 },
    // 二年级
    { char: '读', pinyin: 'dú', meaning: '读书', level: 2, strokes: 10, emoji: '📖' },
    { char: '写', pinyin: 'xiě', meaning: '写字', level: 2, strokes: 5, emoji: '✍️' },
    { char: '画', pinyin: 'huà', meaning: '画画', level: 2, strokes: 8, emoji: '🎨' },
    { char: '唱', pinyin: 'chàng', meaning: '唱歌', level: 2, strokes: 11, emoji: '🎤' },
    { char: '笑', pinyin: 'xiào', meaning: '笑', level: 2, strokes: 10, emoji: '😄' },
    { char: '哭', pinyin: 'kū', meaning: '哭', level: 2, strokes: 10, emoji: '😢' },
    { char: '坐', pinyin: 'zuò', meaning: '坐', level: 2, strokes: 7, emoji: '🧘' },
    { char: '站', pinyin: 'zhàn', meaning: '站', level: 2, strokes: 10, emoji: '🧍' },
    { char: '睡', pinyin: 'shuì', meaning: '睡觉', level: 2, strokes: 13, emoji: '😴' },
    { char: '起', pinyin: 'qǐ', meaning: '起床', level: 2, strokes: 10 },
    { char: '拿', pinyin: 'ná', meaning: '拿', level: 2, strokes: 10 },
    { char: '放', pinyin: 'fàng', meaning: '放下', level: 2, strokes: 8 },
    { char: '开', pinyin: 'kāi', meaning: '打开', level: 2, strokes: 4 },
    { char: '关', pinyin: 'guān', meaning: '关闭', level: 2, strokes: 6 },
    // 三年级
    { char: '游', pinyin: 'yóu', meaning: '游泳', level: 3, strokes: 12, emoji: '🏊' },
    { char: '飞', pinyin: 'fēi', meaning: '飞', level: 3, strokes: 3, emoji: '🕊️' },
    { char: '爬', pinyin: 'pá', meaning: '爬', level: 3, strokes: 8, emoji: '🧗' },
    { char: '踢', pinyin: 'tī', meaning: '踢', level: 3, strokes: 15, emoji: '⚽' },
    { char: '拍', pinyin: 'pāi', meaning: '拍', level: 3, strokes: 8 },
    { char: '推', pinyin: 'tuī', meaning: '推', level: 3, strokes: 11 },
    { char: '拉', pinyin: 'lā', meaning: '拉', level: 3, strokes: 8 },
    { char: '抱', pinyin: 'bào', meaning: '抱', level: 3, strokes: 8, emoji: '🤗' },
    { char: '摸', pinyin: 'mō', meaning: '摸', level: 3, strokes: 13 },
    { char: '捉', pinyin: 'zhuō', meaning: '捉', level: 3, strokes: 10 },
    { char: '扔', pinyin: 'rēng', meaning: '扔', level: 3, strokes: 5 },
    { char: '接', pinyin: 'jiē', meaning: '接', level: 3, strokes: 11 },
    // 四年级
    { char: '搬', pinyin: 'bān', meaning: '搬', level: 4, strokes: 13 },
    { char: '抬', pinyin: 'tái', meaning: '抬', level: 4, strokes: 8 },
    { char: '举', pinyin: 'jǔ', meaning: '举', level: 4, strokes: 9 },
    { char: '挥', pinyin: 'huī', meaning: '挥', level: 4, strokes: 9 },
    { char: '敲', pinyin: 'qiāo', meaning: '敲', level: 4, strokes: 14 },
    { char: '砍', pinyin: 'kǎn', meaning: '砍', level: 4, strokes: 9 },
    { char: '挖', pinyin: 'wā', meaning: '挖', level: 4, strokes: 9 },
    { char: '插', pinyin: 'chā', meaning: '插', level: 4, strokes: 12 },
    // 五年级
    { char: '躺', pinyin: 'tǎng', meaning: '躺', level: 5, strokes: 15 },
    { char: '蹲', pinyin: 'dūn', meaning: '蹲', level: 5, strokes: 19 },
    { char: '跪', pinyin: 'guì', meaning: '跪', level: 5, strokes: 13 },
    { char: '趴', pinyin: 'pā', meaning: '趴', level: 5, strokes: 9 },
  ],

  // 时间方位 - 45个
  time: [
    // 一年级
    { char: '上', pinyin: 'shàng', meaning: '上面', level: 1, strokes: 3, emoji: '⬆️' },
    { char: '下', pinyin: 'xià', meaning: '下面', level: 1, strokes: 3, emoji: '⬇️' },
    { char: '左', pinyin: 'zuǒ', meaning: '左边', level: 1, strokes: 5, emoji: '⬅️' },
    { char: '右', pinyin: 'yòu', meaning: '右边', level: 1, strokes: 5, emoji: '➡️' },
    { char: '前', pinyin: 'qián', meaning: '前面', level: 1, strokes: 9 },
    { char: '后', pinyin: 'hòu', meaning: '后面', level: 1, strokes: 6 },
    { char: '中', pinyin: 'zhōng', meaning: '中间', level: 1, strokes: 4 },
    { char: '里', pinyin: 'lǐ', meaning: '里面', level: 1, strokes: 7 },
    { char: '外', pinyin: 'wài', meaning: '外面', level: 1, strokes: 5 },
    // 二年级 - 时间
    { char: '早', pinyin: 'zǎo', meaning: '早上', level: 2, strokes: 6, emoji: '🌅' },
    { char: '晚', pinyin: 'wǎn', meaning: '晚上', level: 2, strokes: 11, emoji: '🌙' },
    { char: '午', pinyin: 'wǔ', meaning: '中午', level: 2, strokes: 4, emoji: '☀️' },
    { char: '今', pinyin: 'jīn', meaning: '今天', level: 2, strokes: 4 },
    { char: '明', pinyin: 'míng', meaning: '明天', level: 2, strokes: 8 },
    { char: '昨', pinyin: 'zuó', meaning: '昨天', level: 2, strokes: 9 },
    { char: '年', pinyin: 'nián', meaning: '年', level: 2, strokes: 6, emoji: '📅' },
    { char: '月', pinyin: 'yuè', meaning: '月份', level: 2, strokes: 4 },
    { char: '日', pinyin: 'rì', meaning: '日期', level: 2, strokes: 4 },
    { char: '时', pinyin: 'shí', meaning: '时间', level: 2, strokes: 7, emoji: '🕐' },
    { char: '分', pinyin: 'fēn', meaning: '分钟', level: 2, strokes: 4 },
    { char: '秒', pinyin: 'miǎo', meaning: '秒', level: 2, strokes: 9 },
    // 三年级
    { char: '东', pinyin: 'dōng', meaning: '东方', level: 3, strokes: 5 },
    { char: '西', pinyin: 'xī', meaning: '西方', level: 3, strokes: 6 },
    { char: '南', pinyin: 'nán', meaning: '南方', level: 3, strokes: 9 },
    { char: '北', pinyin: 'běi', meaning: '北方', level: 3, strokes: 5 },
    { char: '周', pinyin: 'zhōu', meaning: '周围', level: 3, strokes: 8 },
    { char: '旁', pinyin: 'páng', meaning: '旁边', level: 3, strokes: 10 },
    { char: '近', pinyin: 'jìn', meaning: '近', level: 3, strokes: 7 },
    { char: '远', pinyin: 'yuǎn', meaning: '远', level: 3, strokes: 7 },
    { char: '高', pinyin: 'gāo', meaning: '高', level: 3, strokes: 10 },
    { char: '低', pinyin: 'dī', meaning: '低', level: 3, strokes: 7 },
    { char: '深', pinyin: 'shēn', meaning: '深', level: 3, strokes: 11 },
    { char: '浅', pinyin: 'qiǎn', meaning: '浅', level: 3, strokes: 8 },
    // 四年级
    { char: '刻', pinyin: 'kè', meaning: '刻钟', level: 4, strokes: 8 },
    { char: '期', pinyin: 'qī', meaning: '星期', level: 4, strokes: 12 },
    { char: '季', pinyin: 'jì', meaning: '季节', level: 4, strokes: 8 },
    { char: '代', pinyin: 'dài', meaning: '时代', level: 4, strokes: 5 },
    { char: '古', pinyin: 'gǔ', meaning: '古代', level: 4, strokes: 5 },
    { char: '今', pinyin: 'jīn', meaning: '现今', level: 4, strokes: 4 },
    { char: '永', pinyin: 'yǒng', meaning: '永远', level: 4, strokes: 5 },
    { char: '久', pinyin: 'jiǔ', meaning: '长久', level: 4, strokes: 3 },
    { char: '暂', pinyin: 'zàn', meaning: '暂时', level: 4, strokes: 12 },
  ],

  // 学校学习 - 40个
  school: [
    // 一年级
    { char: '书', pinyin: 'shū', meaning: '书', level: 1, strokes: 4, emoji: '📖' },
    { char: '本', pinyin: 'běn', meaning: '本子', level: 1, strokes: 5, emoji: '📕' },
    { char: '笔', pinyin: 'bǐ', meaning: '笔', level: 1, strokes: 10, emoji: '✏️' },
    { char: '字', pinyin: 'zì', meaning: '字', level: 1, strokes: 6 },
    { char: '学', pinyin: 'xué', meaning: '学习', level: 1, strokes: 8, emoji: '📚' },
    // 二年级
    { char: '校', pinyin: 'xiào', meaning: '学校', level: 2, strokes: 10, emoji: '🏫' },
    { char: '班', pinyin: 'bān', meaning: '班级', level: 2, strokes: 10 },
    { char: '课', pinyin: 'kè', meaning: '上课', level: 2, strokes: 10 },
    { char: '题', pinyin: 'tí', meaning: '题目', level: 2, strokes: 15 },
    { char: '问', pinyin: 'wèn', meaning: '问题', level: 2, strokes: 6, emoji: '❓' },
    { char: '答', pinyin: 'dá', meaning: '回答', level: 2, strokes: 12 },
    { char: '对', pinyin: 'duì', meaning: '正确', level: 2, strokes: 5, emoji: '✅' },
    { char: '错', pinyin: 'cuò', meaning: '错误', level: 2, strokes: 13, emoji: '❌' },
    { char: '考', pinyin: 'kǎo', meaning: '考试', level: 2, strokes: 6 },
    { char: '试', pinyin: 'shì', meaning: '考试', level: 2, strokes: 8 },
    // 三年级
    { char: '师', pinyin: 'shī', meaning: '老师', level: 3, strokes: 6, emoji: '👨‍🏫' },
    { char: '教', pinyin: 'jiāo', meaning: '教', level: 3, strokes: 11 },
    { char: '育', pinyin: 'yù', meaning: '教育', level: 3, strokes: 8 },
    { char: '算', pinyin: 'suàn', meaning: '计算', level: 3, strokes: 14 },
    { char: '语', pinyin: 'yǔ', meaning: '语文', level: 3, strokes: 9 },
    { char: '文', pinyin: 'wén', meaning: '文字', level: 3, strokes: 4 },
    { char: '数', pinyin: 'shù', meaning: '数学', level: 3, strokes: 13 },
    { char: '英', pinyin: 'yīng', meaning: '英语', level: 3, strokes: 8 },
    { char: '音', pinyin: 'yīn', meaning: '音乐', level: 3, strokes: 9, emoji: '🎵' },
    { char: '乐', pinyin: 'yuè', meaning: '音乐', level: 3, strokes: 5, emoji: '🎶' },
    { char: '美', pinyin: 'měi', meaning: '美术', level: 3, strokes: 9, emoji: '🎨' },
    { char: '术', pinyin: 'shù', meaning: '技术', level: 3, strokes: 5 },
    { char: '体', pinyin: 'tǐ', meaning: '体育', level: 3, strokes: 7, emoji: '⚽' },
    // 四年级
    { char: '科', pinyin: 'kē', meaning: '科学', level: 4, strokes: 9, emoji: '🔬' },
    { char: '历', pinyin: 'lì', meaning: '历史', level: 4, strokes: 4 },
    { char: '史', pinyin: 'shǐ', meaning: '历史', level: 4, strokes: 5 },
    { char: '地', pinyin: 'dì', meaning: '地理', level: 4, strokes: 6, emoji: '🌍' },
    { char: '理', pinyin: 'lǐ', meaning: '道理', level: 4, strokes: 11 },
    { char: '化', pinyin: 'huà', meaning: '化学', level: 4, strokes: 4 },
    { char: '物', pinyin: 'wù', meaning: '物理', level: 4, strokes: 8 },
    { char: '生', pinyin: 'shēng', meaning: '生物', level: 4, strokes: 5 },
    { char: '政', pinyin: 'zhèng', meaning: '政治', level: 4, strokes: 9 },
    { char: '治', pinyin: 'zhì', meaning: '政治', level: 4, strokes: 8 },
  ],

  // 日常用品 - 45个
  objects: [
    // 一年级
    { char: '门', pinyin: 'mén', meaning: '门', level: 1, strokes: 3, emoji: '🚪' },
    { char: '窗', pinyin: 'chuāng', meaning: '窗户', level: 1, strokes: 12, emoji: '🪟' },
    { char: '床', pinyin: 'chuáng', meaning: '床', level: 1, strokes: 7, emoji: '🛏️' },
    { char: '桌', pinyin: 'zhuō', meaning: '桌子', level: 1, strokes: 10 },
    { char: '椅', pinyin: 'yǐ', meaning: '椅子', level: 1, strokes: 12, emoji: '🪑' },
    // 二年级
    { char: '灯', pinyin: 'dēng', meaning: '灯', level: 2, strokes: 6, emoji: '💡' },
    { char: '车', pinyin: 'chē', meaning: '车', level: 2, strokes: 4, emoji: '🚗' },
    { char: '船', pinyin: 'chuán', meaning: '船', level: 2, strokes: 11, emoji: '🚢' },
    { char: '伞', pinyin: 'sǎn', meaning: '伞', level: 2, strokes: 6, emoji: '☂️' },
    { char: '包', pinyin: 'bāo', meaning: '书包', level: 2, strokes: 5, emoji: '🎒' },
    { char: '衣', pinyin: 'yī', meaning: '衣服', level: 2, strokes: 6, emoji: '👕' },
    { char: '裤', pinyin: 'kù', meaning: '裤子', level: 2, strokes: 12, emoji: '👖' },
    { char: '鞋', pinyin: 'xié', meaning: '鞋子', level: 2, strokes: 15, emoji: '👟' },
    { char: '帽', pinyin: 'mào', meaning: '帽子', level: 2, strokes: 12, emoji: '🧢' },
    { char: '碗', pinyin: 'wǎn', meaning: '碗', level: 2, strokes: 13, emoji: '🥣' },
    { char: '筷', pinyin: 'kuài', meaning: '筷子', level: 2, strokes: 13, emoji: '🥢' },
    { char: '杯', pinyin: 'bēi', meaning: '杯子', level: 2, strokes: 8, emoji: '🥛' },
    { char: '盘', pinyin: 'pán', meaning: '盘子', level: 2, strokes: 11 },
    // 三年级
    { char: '钟', pinyin: 'zhōng', meaning: '钟', level: 3, strokes: 9, emoji: '🕐' },
    { char: '表', pinyin: 'biǎo', meaning: '手表', level: 3, strokes: 8, emoji: '⌚' },
    { char: '镜', pinyin: 'jìng', meaning: '镜子', level: 3, strokes: 16, emoji: '🪞' },
    { char: '刀', pinyin: 'dāo', meaning: '刀', level: 3, strokes: 2, emoji: '🔪' },
    { char: '剪', pinyin: 'jiǎn', meaning: '剪刀', level: 3, strokes: 11, emoji: '✂️' },
    { char: '锁', pinyin: 'suǒ', meaning: '锁', level: 3, strokes: 12, emoji: '🔒' },
    { char: '钥', pinyin: 'yào', meaning: '钥匙', level: 3, strokes: 9, emoji: '🔑' },
    { char: '匙', pinyin: 'shi', meaning: '钥匙', level: 3, strokes: 11, emoji: '🔑' },
    { char: '扇', pinyin: 'shàn', meaning: '扇子', level: 3, strokes: 10 },
    { char: '梯', pinyin: 'tī', meaning: '梯子', level: 3, strokes: 11 },
    // 四年级
    { char: '琴', pinyin: 'qín', meaning: '钢琴', level: 4, strokes: 12, emoji: '🎹' },
    { char: '棋', pinyin: 'qí', meaning: '棋', level: 4, strokes: 12, emoji: '♟️' },
    { char: '球', pinyin: 'qiú', meaning: '球', level: 4, strokes: 11, emoji: '⚽' },
    { char: '绳', pinyin: 'shéng', meaning: '绳子', level: 4, strokes: 11 },
    { char: '网', pinyin: 'wǎng', meaning: '网', level: 4, strokes: 6 },
    { char: '袋', pinyin: 'dài', meaning: '袋子', level: 4, strokes: 11, emoji: '👜' },
    { char: '箱', pinyin: 'xiāng', meaning: '箱子', level: 4, strokes: 15, emoji: '📦' },
    { char: '柜', pinyin: 'guì', meaning: '柜子', level: 4, strokes: 8 },
    { char: '架', pinyin: 'jià', meaning: '架子', level: 4, strokes: 9 },
    // 五年级
    { char: '器', pinyin: 'qì', meaning: '器具', level: 5, strokes: 16 },
    { char: '械', pinyin: 'xiè', meaning: '机械', level: 5, strokes: 11 },
    { char: '仪', pinyin: 'yí', meaning: '仪器', level: 5, strokes: 5 },
    { char: '具', pinyin: 'jù', meaning: '工具', level: 5, strokes: 8 },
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

// 获取分类信息
export function getCategoryById(id) {
  return characterCategories.find(c => c.id === id)
}

// 获取汉字总数统计
export function getStatistics() {
  const all = getAllCharacters()
  const byLevel = {}
  const byCategory = {}
  
  all.forEach(char => {
    byLevel[char.level] = (byLevel[char.level] || 0) + 1
    byCategory[char.category] = (byCategory[char.category] || 0) + 1
  })
  
  return {
    total: all.length,
    byLevel,
    byCategory,
  }
}
