export const site = {
  title: '佳宜时光',
  english: "Joye's Golden Times",
  tagline: '记录一个普通女孩不普通的成长。',
  description:
    '原创中文儿童校园成长故事系列。六岁女孩于佳宜的一年级下学期：换座位、认识新朋友许清和、妈妈辞掉商场的工作回家做饭辅导作业、奶奶从邻居那儿拿来的发卡手工活，还有为了钢琴三级每天的二十分钟琴声。',
  semester: '一年级下学期',
  semesterCode: 'G1-S2',
  storyCount: 35,
  chapterCount: 5,
  friendCount: 5,
  baseUrl: 'https://zideer.github.io/joye-g1s2',
  repoName: 'joye-g1s2',
  ageRange: '6—8 岁 · 亲子共读 / 独立阅读',
  theme: '换一个座位，多一个朋友；练一百次，长大一点点。',
  motto: '一年级下学期，我坐到了第三排靠窗。'
};

const gradeNames = ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级'];

const published = { 'G1-S1': 49, 'G1-S2': 35 };

export const seriesPlan = gradeNames.flatMap((grade, index) =>
  ['S1', 'S2'].map((half, halfIndex) => {
    const code = `G${index + 1}-${half}`;
    const count = published[code] ?? null;
    return {
      code,
      grade,
      semester: `${grade}${halfIndex === 0 ? '上' : '下'}学期`,
      status: count ? 'done' : 'planned',
      stories: count,
      note: count ? '已发布' : '规划中',
      countLabel: count ? `${count} 篇` : null
    };
  })
);
