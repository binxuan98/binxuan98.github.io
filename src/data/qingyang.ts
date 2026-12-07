export const qingyangComputeScale = '40.55万P';
export const qingyangIntelligentShare = '99%';

export const qingyangMetrics = [
  { value: qingyangComputeScale, label: '庆阳集群智算规模' },
  { value: qingyangIntelligentShare, label: '集群智算占比' },
  { value: '1,004户', label: '累计注册落地数字企业' },
  { value: '78个', label: '算力网“结对子”城市' }
];

export const qingyangIndustryMetrics = [
  { value: '9个', label: '已签约吉瓦级数据中心' },
  { value: '50亿元', label: '数字经济产业引导基金' },
  { value: '1亿元', label: '“词元券”政策规模' },
  { value: '0.398元', label: '绿电聚合企业到户电价（每度）' },
  { value: '12座', label: '全市已建成数据中心', date: { iso: '2026-11-20', text: '11月20日' } },
  { value: '超11万架', label: '全市标准机架', date: { iso: '2026-11-20', text: '11月20日' } }
];

export const qingyangInvestmentMetrics = [
  { value: '303亿元', label: '园区落地数字产业链企业累计完成投资', period: '2026年11月5日披露' },
  { value: '+11.3%', label: '全市固定资产投资同比', period: '2026年前三季度' }
];

export const qingyangTimeline = [
  { month: '2024年底', value: '5.1万P', label: '2024年底算力规模' },
  { month: '2025年底', value: '11.4万P', label: '2025年底智算规模' },
  { month: '2026.12.06', value: qingyangComputeScale, label: '2026年12月6日大会公布的智算规模' }
];

export const qingyangHubNodes = [
  { name: '庆阳', subtitle: `甘肃枢纽 · ${qingyangComputeScale}`, lon: 107.64, lat: 35.73, provinces: ['甘肃省'], color: '#f3d98a', cardX: -3.95, cardZ: 2.85, isCore: true },
  { name: '中卫', subtitle: '宁夏枢纽', lon: 105.19, lat: 37.51, provinces: ['宁夏回族自治区'], color: '#4eeaff', cardX: -4.2, cardZ: 1.55 },
  { name: '和林格尔', subtitle: '内蒙古枢纽', lon: 111.82, lat: 40.38, provinces: ['内蒙古自治区'], color: '#72f29a', cardX: -1.8, cardZ: 3.6 },
  { name: '张家口', subtitle: '京津冀枢纽', lon: 114.88, lat: 40.82, provinces: ['河北省'], color: '#a8c7ff', cardX: 1.4, cardZ: 3.55 },
  { name: '长三角', subtitle: '一体化示范区', lon: 120.75, lat: 31.1, provinces: ['上海市', '江苏省', '浙江省'], color: '#55e6ff', cardX: 4.85, cardZ: 1.25 },
  { name: '芜湖', subtitle: '长三角枢纽', lon: 118.43, lat: 31.35, provinces: ['安徽省'], color: '#ffc95a', cardX: 4.8, cardZ: 0.28 },
  { name: '韶关', subtitle: '粤港澳枢纽', lon: 113.59, lat: 24.8, provinces: ['广东省'], color: '#5af0c0', cardX: 4.6, cardZ: -2.65 },
  { name: '贵安', subtitle: '贵州枢纽', lon: 106.63, lat: 26.41, provinces: ['贵州省'], color: '#56d4ff', cardX: -0.9, cardZ: -3.6 },
  { name: '重庆', subtitle: '成渝枢纽', lon: 106.55, lat: 29.56, provinces: ['重庆市'], color: '#ffcc8a', cardX: 1.3, cardZ: -3.55 },
  { name: '天府', subtitle: '成渝枢纽', lon: 104.06, lat: 30.57, provinces: ['四川省'], color: '#8ca5ff', cardX: -3.35, cardZ: -3.2 }
];

export const qingyangStory = {
  badge: '中国算谷·智慧庆阳'
};
