// Wilcox Custom Builders' own project photography (hosted on their Squarespace CDN)
const B = (u: string, w = 1500) => `${u}?format=${w}w`;
export const IMG = [
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/49ab7b93-67d7-4958-96c6-f15eef343299/151+Cedar+Dr-35.jpg', w: 2600, h: 1733 }, // 0
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/0884445a-a024-4bf0-9ad7-3aa21904172a/151+Cedar+Dr-3.jpg', w: 2600, h: 1950 }, // 1
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/5487392f-49c1-44ab-96e1-5450746c0466/151+Cedar+Dr-38.jpg', w: 1795, h: 2600 }, // 2
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/c6e30e2b-809e-447b-ace5-11a827495c7d/200+N+Gaylord-1.jpg', w: 2500, h: 1667 }, // 3
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/3cf4184b-a6bc-4cac-8675-f504de57cbcf/200+N+Gaylord-21.jpg', w: 2500, h: 1667 }, // 4
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1761052840070-HATER5S4CYP3L0MRD5LU/692+Vasquez+Rd-1.jpg', w: 2600, h: 1733 }, // 5
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760796573059-TTIA65FEZOTGG7S7DT7A/692+Vasquez+Rd-3.jpg', w: 2600, h: 1733 }, // 6
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1761052911512-93J9488MR2HBRAE1TQ9A/1615+Pioneer+Trail+-100.jpg', w: 2400, h: 1600 }, // 7
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760797664292-2CG7U2OAFTYZCNU53YMY/1615+Pioneer+Trail-6.jpg', w: 2400, h: 1600 }, // 8
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1761052951940-Z930CB9VU4T2A1GD0GXH/3363+S+Newcombe-5.jpg', w: 2400, h: 1350 }, // 9
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760796971799-S2TSRX6F8EZ6MI4ZZKJC/3363+S+Newcombe-21.jpg', w: 2400, h: 1600 }, // 10
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1761052871204-S5GS3K2V3HQEHIFQZLK5/2390+Pioneer+Trail-4.jpg', w: 2600, h: 1463 }, // 11
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760796401883-DLA1ZQA5N07ST7EFU98I/2390+Pioneer+Trail-14.jpg', w: 2600, h: 1733 }, // 12
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1761053025382-AYJI72NBPJFO062RXG5A/110+Cedar+Dr-8.jpg', w: 2400, h: 1600 }, // 13
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760796273959-HQWZ2BBFUWVB0D1EUB24/110+Cedar+Dr-24.jpg', w: 2400, h: 1600 }, // 14
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760803397496-YP0Y6G7ADEUQ3104EUTM/110+Cedar+Dr-56.jpg', w: 2400, h: 1600 }, // 15
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1761053091967-9T5PHR8R1DAMRSWVIGXT/117+Cedar+Dr-21.jpg', w: 2400, h: 1800 }, // 16
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760796199722-40KSIWXOZ8RW9EXZUQAJ/117+Cedar+Dr-35.jpg', w: 2400, h: 1600 }, // 17
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1761053172074-SKVJ01FEI3MF1SUDU7ZP/7+Churchill+Dr-2.jpg', w: 2800, h: 1867 }, // 18
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760795913592-D87J9DWC5WH7X5YGPB27/7+Churchill+Dr-17.jpg', w: 2800, h: 1867 }, // 19
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1761053216074-EGVZW971KJXD6UP3XETM/5401+E+6th+Ave-30.jpg', w: 2800, h: 1866 }, // 20
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760795586347-VCJ0V1YZCBZHFBD2YKK6/5401+E+6th+Ave-25.jpg', w: 1866, h: 2800 }, // 21
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760795668525-CHLTV45Q8DZYYDGWF5YY/Studio-2.jpg', w: 2800, h: 1867 }, // 22
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760795837892-X54JI9NG4I8O2REURGN7/141+S+Clermont-8.jpg', w: 2800, h: 1863 }, // 23
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760797719176-L18BCGKU803QVPJHGUEU/5401+E+6th+Ave-21.jpg', w: 2800, h: 1866 }, // 24
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1761053239072-FO5ARS9D9QTMNLBQ8PON/6+Polo+Club+Lane+1.jpg', w: 2600, h: 1733 }, // 25
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760797763337-0BXII76H3JGRB2MP9MQ6/Polo+Club-19.jpg', w: 3000, h: 2000 }, // 26
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760797763541-XHLF183K2H89LJHL21JG/Polo+Club-9+%281%29.jpg', w: 3000, h: 2000 }, // 27
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1761053270493-EK4GCZUXE07CQC614104/3200+Ohio+Way+1.jpg', w: 1280, h: 855 }, // 28
  { src: 'https://images.squarespace-cdn.com/content/v1/5a62570f7131a5af17465e52/1760801391693-5NSD0XFWXM4LU8BHXK48/3200+Ohio+Way+8.jpg', w: 1280, h: 855 }, // 29
];
export const img = (i: number, w = 1500) => B(IMG[i].src, w);
export const imgRatio = (i: number) => IMG[i].w / IMG[i].h;