export const prefectureLevels = [
  { id: 'prefecture-s1', title: '北海道・東北', description: '北海道・東北の 都道府県と 県庁所在地を おぼえよう', unit: 'prefecture', regions: ['北海道', '東北'] },
  { id: 'prefecture-s2', title: '関東', description: '関東の 都道府県と 県庁所在地を おぼえよう', unit: 'prefecture', regions: ['関東'] },
  { id: 'prefecture-s3', title: '中部', description: '中部の 都道府県と 県庁所在地を おぼえよう', unit: 'prefecture', regions: ['中部'] },
  { id: 'prefecture-s4', title: '近畿', description: '近畿の 都道府県と 県庁所在地を おぼえよう', unit: 'prefecture', regions: ['近畿'] },
  { id: 'prefecture-s5', title: '中国・四国', description: '中国・四国の 都道府県と 県庁所在地を おぼえよう', unit: 'prefecture', regions: ['中国', '四国'] },
  { id: 'prefecture-s6', title: '九州・沖縄', description: '九州・沖縄の 都道府県と 県庁所在地を おぼえよう', unit: 'prefecture', regions: ['九州・沖縄'] },
] as const

export type PrefectureLevel = typeof prefectureLevels[number]
