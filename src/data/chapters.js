export const chapters = [
  {
    id: 1,
    title: '换座位的那一天',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '2 月 — 3 月',
    theme: '新学期，新的一排，新的同桌',
    intro:
      '寒假过完，我长高了一点点，于是座位也换了。第三排靠窗，同桌是一个我几乎没说过话的女孩。同时变的不只是教室：妈妈不去万达上班了，奶奶家里多了一只装满丝带的手工筐。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '初春的教室里，佳宜抱着书包站在第三排靠窗的新座位旁，新同桌许清和抬头对她笑',
    color: '#B98A3E',
    soft: '#FBF0D7'
  },
  {
    id: 2,
    title: '钢琴和作业的晚上',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '3 月 — 4 月',
    theme: '每天二十分钟的琴声',
    intro:
      '一张写着我名字的报名表贴在了钢琴上，上面有三个字：三级。从那天起，家里多了一种声音——节拍器“嗒、嗒、嗒”。妈妈坐在旁边陪写作业，也第一次让我看见，大人算错题的样子。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '客厅的钢琴旁，佳宜坐在琴凳上数拍子，妈妈端着水杯站在一边，台灯照亮琴谱',
    color: '#4F7FA6',
    soft: '#E8F1F8'
  },
  {
    id: 3,
    title: '指尖上的春天',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '4 月 — 5 月',
    theme: '手工筐、春游和一只纸蝴蝶',
    intro:
      '樟树长出新叶子的时候，奶奶的手工活也多了起来。发卡、丝带、一颗滚滚跳跳的珠子，把我的手指也磨巧了。春天里我们去春游、放风筝，我还在母亲节那天给妈妈煮了一碗面。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '春天的窗边，奶奶和佳宜一起在木桌上给发卡打蝴蝶结，篮子里放着彩色的丝带',
    color: '#5F7A57',
    soft: '#EDF2E8'
  },
  {
    id: 4,
    title: '三级考试的那个夏天',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '5 月 — 6 月',
    theme: '六一、梅雨，和一次弹错',
    intro:
      '节拍器忽然不响了，奶奶的一整盒发卡被退了回来，六一的节目单上写着我的名字。梅雨下个不停，考级的日子一天一天走近。那天我真的弹错了一个音——可是我没有停下来。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '夏天考级教室的门口，佳宜抱着琴谱回头看一眼妈妈，走廊尽头的窗子透进亮光',
    color: '#B56C67',
    soft: '#FAE8E5'
  },
  {
    id: 5,
    title: '一年级，再见',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '6 月 — 7 月',
    theme: '把一整个下学期装进书包',
    intro:
      '证书上的名字是我自己的三个字。期末复习、期末考试、最后一次换座位，然后是结业式。放假第一天的早上，家里安安静静的，我把这学期的日记从头翻了一遍。七月十日，暑假里，我过了七岁生日。一年级，真的再见了。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '夏天的傍晚，佳宜把日记本、证书和一只发卡一起放进书包，窗外的樟树沙沙响',
    color: '#5E8B7D',
    soft: '#E9F2EF'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
