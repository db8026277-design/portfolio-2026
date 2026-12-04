// 金埭村 · 数字村民 (闽南侨乡版) — character data
//
// All 8 villagers render from a single transparent sprite sheet (characters2/group.png),
// using bbox coords below. CharImg in `home.jsx` / `detail.jsx` reads { sprite, bbox }.

const SPRITE = {
  src: 'characters2/group.png',
  w: 2391,
  h: 1638
};
const makeAudio = id => ({
  signature: null,
  lines: [1, 2, 3, 4, 5].map(n => `audio/${id}/${n}.mp3`)
});
const makeGallery = (id, plaza) => [{
  src: `gallery/${id}/1.jpg`,
  label: `${plaza} · 清晨`,
  meta: 'SCENE 01 · MORNING'
}, {
  src: `gallery/${id}/2.jpg`,
  label: `${plaza} · 雨后`,
  meta: 'SCENE 02 · AFTER RAIN'
}, {
  src: `gallery/${id}/3.jpg`,
  label: `${plaza} · 黄昏`,
  meta: 'SCENE 03 · DUSK'
}];
const MEMORY_OBJECTS = {
  qiaoxing: [{
    item: '侨批',
    title: '从海上回来的信',
    text: '纸很薄，路却很远。每一道折痕都像一条回村的水路。',
    motif: 'letter'
  }, {
    item: '相片',
    title: '箱底的脸',
    text: '照片被反复摸亮，像有人一直在等他认出来。',
    motif: 'photo'
  }, {
    item: '山路',
    title: '回家的脚印',
    text: '山路不说话，只把远行的人一点点送回村口。',
    motif: 'path'
  }, {
    item: '门牌',
    title: '一户不能少',
    text: '他记得每一户的门牌，也记得每封信该停在哪里。',
    motif: 'plaque'
  }, {
    item: '木箱',
    title: '南洋木箱',
    text: '箱子里装着信、糖、照片，也装着没说出口的想念。',
    motif: 'crate'
  }],
  cuocuo: [{
    item: '燕尾脊',
    title: '屋顶翘起的尾巴',
    text: '它替一座老厝把风雨挑开，也把家族的影子托高。',
    motif: 'roof'
  }, {
    item: '瓦片',
    title: '三百年的瓦',
    text: '每片瓦都压着一段雨声，落下来之前先护住屋里的人。',
    motif: 'tile'
  }, {
    item: '屋灯',
    title: '一直亮着的灯',
    text: '灯不问谁回来，只把门口照得暖一点。',
    motif: 'lamp'
  }, {
    item: '门槛',
    title: '等人的一进院',
    text: '门槛被脚步磨亮，远行的人跨过去就算到家。',
    motif: 'threshold'
  }, {
    item: '雨水',
    title: '绕屋檐一圈',
    text: '雨水顺着屋脊走，绕过厅堂，留下老厝的呼吸。',
    motif: 'rain'
  }],
  fanxiao: [{
    item: '彩瓷',
    title: '漂洋过海的颜色',
    text: '一小块彩瓷，让番仔楼记住了远方的光。',
    motif: 'tile'
  }, {
    item: '石头',
    title: '被海风洗过',
    text: '石头沉默，却把海路、码头和家书都压在身上。',
    motif: 'stone'
  }, {
    item: '窗格',
    title: '不敢直看的窗',
    text: '她把话藏在窗格后面，风一吹才轻轻露出来。',
    motif: 'window'
  }, {
    item: '墙字',
    title: '墙上的家书',
    text: '字迹在墙上慢慢旧了，意思却还在。',
    motif: 'script'
  }, {
    item: '柱头',
    title: '异乡样式',
    text: '柱头学了远方的样子，站在村里守着一家人的归处。',
    motif: 'column'
  }],
  qingrong: [{
    item: '茶壶',
    title: '再泡一壶',
    text: '水一直是滚的，像他不说出口的照顾。',
    motif: 'tea'
  }, {
    item: '石凳',
    title: '留给愿意坐的人',
    text: '凳子干干净净，等一个愿意慢下来的人。',
    motif: 'bench'
  }, {
    item: '树根',
    title: '钻进三户院子',
    text: '根须不分墙界，只把村口几户人家连在一起。',
    motif: 'root'
  }, {
    item: '风声',
    title: '摇一摇才说话',
    text: '风来时，叶子替他说出很轻的一句。',
    motif: 'wind'
  }, {
    item: '听众',
    title: '话留给愿意听的人',
    text: '他说得少，但每一句都像在树荫里放了很久。',
    motif: 'echo'
  }],
  aoxiaozhi: [{
    item: '屋脊',
    title: '最高的视角',
    text: '站在屋顶，古厝的线条会变成一张风的地图。',
    motif: 'roof'
  }, {
    item: '花生糖',
    title: '晒太阳的小馋嘴',
    text: '甜味从口袋里漏出来，屋檐下也变得热闹。',
    motif: 'candy'
  }, {
    item: '排水口',
    title: '雨天的嘴巴',
    text: '雨水从他嘴里走，老厝就少受一点潮。',
    motif: 'water'
  }, {
    item: '阳光',
    title: '午后醒来的石头',
    text: '太阳一照，石头也会有一点小脾气。',
    motif: 'sun'
  }, {
    item: '燕尾脊',
    title: '教你看屋顶',
    text: '他把屋顶当游乐场，也把古厝的形状讲给你听。',
    motif: 'ridge'
  }],
  jiaozhi: [{
    item: '凉板凳',
    title: '先坐下再说',
    text: '事情不急，坐稳了，日头也会慢一点。',
    motif: 'bench'
  }, {
    item: '香蕉叶',
    title: '一勺一勺过日子',
    text: '叶子很大，正好替午后留一片阴凉。',
    motif: 'leaf'
  }, {
    item: '木牌',
    title: '今天写着 COZY',
    text: '牌子每周换一次，生活也可以慢慢换气。',
    motif: 'sign'
  }, {
    item: '茶杯',
    title: '有茶，有凳，就好',
    text: '不必把一天装满，留一点空给风。',
    motif: 'tea'
  }, {
    item: '明天',
    title: '明天再说',
    text: '他说这句话时，像把焦虑放到了树影外面。',
    motif: 'tomorrow'
  }],
  xiaoman: [{
    item: '果篮',
    title: '少一个人都不行',
    text: '果篮要大家一起抬，甜味才算完整。',
    motif: 'basket'
  }, {
    item: '账本',
    title: '靠得住的名字',
    text: '她把答应过的事写下，也把大家照看好。',
    motif: 'ledger'
  }, {
    item: '红苹果',
    title: '把日子过红',
    text: '果子熟了，像一个用力长出来的好消息。',
    motif: 'apple'
  }, {
    item: '雨靴',
    title: '雨天也要出门',
    text: '泥路不挡路，果园的事总有人去做。',
    motif: 'boots'
  }, {
    item: '铃铛',
    title: '走路叮当响',
    text: '她一来，后山就像有人把灯打开。',
    motif: 'bell'
  }],
  xiaonuo: [{
    item: '小铜勺',
    title: '舀一勺甜的',
    text: '她不急着讲道理，先把甜递过来。',
    motif: 'spoon'
  }, {
    item: '橘皮',
    title: '晒出来的香气',
    text: '橘皮在阳光下慢慢卷起，像一封软软的安慰。',
    motif: 'peel'
  }, {
    item: '糖罐',
    title: '大家好好的',
    text: '罐子一打开，吵闹也会轻一点。',
    motif: 'jar'
  }, {
    item: '桥头',
    title: '先陪你坐着',
    text: '桥头有风，适合把不开心慢慢吹散。',
    motif: 'bridge'
  }, {
    item: '和事帖',
    title: '去说和说和',
    text: '她把人和人的缝隙，轻轻往回合。',
    motif: 'note'
  }]
};
const VILLAGERS = [{
  id: 'qiaoxing',
  no: '01',
  name: '侨星星',
  pinyin: 'Qiáo Xīngxīng',
  epithet: '小水客',
  plaza: '侨批馆 · 老码头',
  role: '善良 · 热血 · 纯真 · 勇敢',
  accent: '#D7A24C',
  accentInk: '#5A3A12',
  paper: '#F6E9CA',
  src: window.CHAR_IMAGES.qiaoxing,
  bbox: [1040, 720, 1545, 1530],
  // distinct TTS voice profile per character
  voice: {
    rate: 1.05,
    pitch: 1.25
  },
  audio: makeAudio('qiaoxing'),
  gallery: makeGallery('qiaoxing', '侨批馆 · 老码头'),
  bio: '十二岁那年跟着叔叔下南洋。每年农历七月，背着木箱回村，箱里是侨批、相片、和阿母写的信。他记得每一户的门牌号，也记得风浪。',
  signature: '侨批送到了！里头有阿母的相片。',
  lines: ['侨批送到了！里头有阿母的相片。', '下南洋我没怕过，怕的是回来没人认得我。', '金山银山，不如自家这碗咸饭。', '我从厦门港来，要去往新加坡。', '阿水叔啊——我把信带回来了。']
}, {
  id: 'cuocuo',
  no: '02',
  name: '厝厝',
  pinyin: 'Cuò Cuò',
  epithet: '小古厝',
  plaza: '老厝院 · 燕尾脊',
  role: '憨厚 · 有力量 · 仗义 · 责任感',
  accent: '#7892A6',
  accentInk: '#2A3C4F',
  paper: '#E7EDF3',
  src: window.CHAR_IMAGES.cuocuo,
  bbox: [180, 110, 1110, 1180],
  voice: {
    rate: 0.82,
    pitch: 0.75
  },
  audio: makeAudio('cuocuo'),
  gallery: makeGallery('cuocuo', '老厝院 · 燕尾脊'),
  bio: '本是村东头一进三落的老厝，住过六代人。雨太大那夜，他从瓦顶上下来了，背着燕尾脊，慢吞吞地走过石板路。',
  signature: '燕尾翘翘——三百年的瓦片，一片没掉。',
  lines: ['燕尾翘翘——三百年的瓦片，一片没掉。', '进屋避一阵风吧。', '屋里的灯，一直亮着。', '我守一进院子——等远行的人。', '雨水从屋檐落下，绕一圈，不进堂。']
}, {
  id: 'fanxiao',
  no: '03',
  name: '番小囝',
  pinyin: 'Fān Xiǎo Niǎ',
  epithet: '小番仔楼',
  plaza: '南洋番仔楼',
  role: '爱美 · 安静 · 坚强 · 玻璃心',
  accent: '#9AA8C0',
  accentInk: '#2F3F5C',
  paper: '#E4E9F2',
  src: window.CHAR_IMAGES.fanxiao,
  bbox: [1430, 990, 1995, 1510],
  voice: {
    rate: 0.92,
    pitch: 1.35
  },
  audio: makeAudio('fanxiao'),
  gallery: makeGallery('fanxiao', '南洋番仔楼'),
  bio: '阿公在新加坡发了财，回村盖了一栋。瓷砖来自厦门，彩玻璃来自槟城，柱头是意大利样式。她比谁都精致，但谁碰一下她都心疼。',
  signature: '南洋彩瓷……请轻一点儿。',
  lines: ['南洋彩瓷……请轻一点儿。', '我身上每块石头，都漂洋过海。', '别盯着我看，我会脸红。', '我话不多，但你说的每句都记下了。', '墙上的字，是阿公写的——百年家书。']
}, {
  id: 'qingrong',
  no: '04',
  name: '青榕',
  pinyin: 'Qīng Róng',
  epithet: '大榕树',
  plaza: '榕树下 · 老茶亭',
  role: '外冷内热 · 沉默守护 · 偏执匠人',
  accent: '#5E7D5A',
  accentInk: '#1F3320',
  paper: '#DDE6D7',
  src: window.CHAR_IMAGES.qingrong,
  bbox: [1535, 30, 2335, 1535],
  voice: {
    rate: 0.78,
    pitch: 0.7
  },
  audio: makeAudio('qingrong'),
  gallery: makeGallery('qingrong', '榕树下 · 老茶亭'),
  bio: '村口那棵大榕树，根须钻进了三户人家的院子。他不爱讲话，但泡茶的水永远是滚的，凳子永远是干的。',
  signature: '茶凉了——再泡一壶。',
  lines: ['茶凉了——再泡一壶。', '……嗯。坐。', '百年的根须，长在井底。', '风一来，我就摇——这是我说话的方式。', '话，留给愿意听的人。']
}, {
  id: 'aoxiaozhi',
  no: '05',
  name: '鳌小只',
  pinyin: 'Áo Xiǎo Zhī',
  epithet: '小滴水兽',
  plaza: '古厝屋顶 · 滴水兽',
  role: '开朗 · 贪吃 · 爱晒太阳',
  accent: '#E2A638',
  accentInk: '#5C3A0E',
  paper: '#F6E1AC',
  src: window.CHAR_IMAGES.aoxiaozhi,
  bbox: [685, 1170, 1045, 1515],
  voice: {
    rate: 1.25,
    pitch: 1.55
  },
  audio: makeAudio('aoxiaozhi'),
  gallery: makeGallery('aoxiaozhi', '古厝屋顶 · 滴水兽'),
  bio: '蹲在屋脊角上，本是个石头。一道午后雷把他劈醒了。从此屋檐上多了一个会笑的小鳌——下雨他帮忙排水，晴天他翻肚皮晒太阳。',
  signature: '嘿嘿——今天太阳真好！',
  lines: ['嘿嘿——今天太阳真好！', '屋顶最高处！风景一流！', '肚子饿——谁带了花生糖？', '下雨我帮忙——水从我嘴里流走！', '上来啊！我教你看燕尾脊！']
}, {
  id: 'jiaozhi',
  no: '06',
  name: '蕉止',
  pinyin: 'Jiāo Zhǐ',
  epithet: '小香蕉',
  plaza: '香蕉林 · 凉板凳',
  role: '躺平 · 看淡一切 · 注重生活',
  accent: '#D8B73A',
  accentInk: '#534015',
  paper: '#F4E6A8',
  src: window.CHAR_IMAGES.jiaozhi,
  bbox: [2030, 935, 2391, 1515],
  voice: {
    rate: 0.72,
    pitch: 0.95
  },
  audio: makeAudio('jiaozhi'),
  gallery: makeGallery('jiaozhi', '香蕉林 · 凉板凳'),
  bio: '蕉林深处一颗发懒的香蕉。胸前的牌子今天写 COZY，明天写 NICE，每周换一次。他相信日子是一勺一勺过的，不能用碗装。',
  signature: '急什么。日头还长。',
  lines: ['急什么。日头还长。', '活到这把岁数，悠着点。', '你说啥？没听清——不过没事。', '茶有了，板凳有了，挺好。', '明天的事，明天再说。']
}, {
  id: 'xiaoman',
  no: '07',
  name: '小满',
  pinyin: 'Xiǎo Mǎn',
  epithet: '小苹果',
  plaza: '后山苹果园',
  role: '活力 · 可靠 · 正能量 · 领袖气质',
  accent: '#C7383A',
  accentInk: '#4A1416',
  paper: '#F2D4D3',
  src: window.CHAR_IMAGES.xiaoman,
  bbox: [415, 1220, 685, 1505],
  voice: {
    rate: 1.08,
    pitch: 1.15
  },
  audio: makeAudio('xiaoman'),
  gallery: makeGallery('xiaoman', '后山苹果园'),
  bio: '果园里最先熟的那一颗，背着 100% 的牌子走起路来铿铿响。她说，靠得住，三个字就够。',
  signature: '走！上山摘果，少一个人都不行。',
  lines: ['走！上山摘果，少一个人都不行。', '答应了的事——靠得住。', '把日子过成红彤彤的，才像样。', '管账的是我，别糊弄。', '雨天也得出门——果子怕烂。']
}, {
  id: 'xiaonuo',
  no: '08',
  name: '小糯',
  pinyin: 'Xiǎo Nuò',
  epithet: '小橘子',
  plaza: '桥头橘园',
  role: '乐于助人 · 共情 · 团队黏合剂',
  accent: '#E97A2A',
  accentInk: '#5C2B0A',
  paper: '#F8DCBE',
  src: window.CHAR_IMAGES.xiaonuo,
  bbox: [140, 1170, 425, 1510],
  voice: {
    rate: 1.0,
    pitch: 1.2
  },
  audio: makeAudio('xiaonuo'),
  gallery: makeGallery('xiaonuo', '桥头橘园'),
  bio: '橘园里软糯的那一颗，总是揣着一把小铜勺。谁不开心了，她就掀开盖子，舀一勺甜出来。',
  signature: '你不开心吗？尝一勺甜的。',
  lines: ['你不开心吗？尝一勺甜的。', '大家好好的，比什么都强。', '别吵啦——我去说和说和。', '桔皮泡水可以晒——我教你。', '我帮不上很多，但能陪你坐着。']
}];
VILLAGERS.forEach(v => {
  v.memories = MEMORY_OBJECTS[v.id] || [];
});
window.SPRITE = SPRITE;
window.VILLAGERS = VILLAGERS;