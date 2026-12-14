const hubble = 'https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/';
export const nebulae = [
  { sign: 'Tau', name: '蟹狀星雲', english: 'Crab Nebula', id: 'M1', ra: 83.633, dec: 22.014, ly: 6500,
    description: '超新星遺跡。爆炸後向外擴張的氣體形成絲狀結構。', file: 'crab-hubble.jpg',
    page: hubble + 'hubble-messier-catalog/messier-1/', credit: 'NASA, ESA, J. Hester and A. Loll (Arizona State University)' },
  { sign: 'Sgr', name: '礁湖星雲', english: 'Lagoon Nebula', id: 'M8', ra: 270.95, dec: -24.383, ly: 5200,
    description: '恆星形成區。這張照片呈現星雲局部，明亮氣體之間可見深色塵雲。', file: 'lagoon-hubble.jpg',
    page: hubble + 'hubble-messier-catalog/messier-8/', credit: 'NASA, ESA, M. Mutchler (STScI). Processing: Gladys Kober (NASA/Catholic University of America)' },
  { sign: 'Aqr', name: '螺旋星雲', english: 'Helix Nebula', id: 'NGC 7293', ra: 337.41, dec: -20.84, ly: 650,
    description: '行星狀星雲。中心恆星在演化晚期拋出的氣體形成明亮的環。', file: 'helix-hubble.jpg',
    page: hubble + 'hubble-caldwell-catalog/caldwell-63/', credit: 'NASA, NOAO, ESA, the Hubble Helix Nebula Team, M. Meixner (STScI), and T.A. Rector (NRAO)' },
];
