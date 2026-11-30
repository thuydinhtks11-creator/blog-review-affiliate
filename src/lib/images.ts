export const heroImage = 'https://images.pexels.com/photos/8990725/pexels-photo-8990725.jpeg?auto=compress&cs=tinysrgb&w=600';

export const categoryImages: Record<string, string> = {
  'Face Skincare': 'https://images.pexels.com/photos/3762877/pexels-photo-3762877.jpeg?auto=compress&cs=tinysrgb&w=1600&loading=lazy',
  Body: 'https://images.pexels.com/photos/3762759/pexels-photo-3762759.jpeg?auto=compress&cs=tinysrgb&w=600&loading=lazy',
  Makeup: 'https://images.pexels.com/photos/3762767/pexels-photo-3762767.jpeg?auto=compress&cs=tinysrgb&w=600',
  Nail: 'https://images.pexels.com/photos/15920361/pexels-photo-15920361/free-photo-of-woman-face-and-manicure-on-hands.jpeg?auto=compress&cs=tinysrgb&w=600',
  Lash: 'https://images.pexels.com/photos/3762776/pexels-photo-3762776.jpeg?auto=compress&cs=tinysrgb&w=600&loading=lazy',
};

export const categorySlugImages: Record<string, string> = {
  'face-skincare': categoryImages['Face Skincare'],
  body: categoryImages.Body,
  makeup: categoryImages.Makeup,
  nail: categoryImages.Nail,
  lash: categoryImages.Lash,
};

export const articleImages: Record<string, string> = {
  'face-am-pm-skincare-order': categoryImages['Face Skincare'],
  'how-to-read-skincare-label': 'https://images.pexels.com/photos/8100691/pexels-photo-8100691.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'body-care-routine-after-showering': categoryImages.Body,
  'body-lotion-vs-body-butter-vs-body-oil': 'https://images.pexels.com/photos/27544682/pexels-photo-27544682.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  '10-minute-makeup-routine-beginners': categoryImages.Makeup,
  'small-makeup-bag-essentials': 'https://images.pexels.com/photos/31154612/pexels-photo-31154612.jpeg?auto=compress&cs=tinysrgb&w=1200&loading=lazy',
  'press-on-nails-short-small-nail-beds': 'https://images.pexels.com/photos/6774348/pexels-photo-6774348.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  '5-minute-hand-nail-care-routine': categoryImages.Nail,
  'lash-clusters-beginners': 'https://images.pexels.com/photos/8558545/pexels-photo-8558545.jpeg?cs=tinysrgb&dpr=1&w=500',
  'mascara-straight-downward-lashes': 'https://images.pexels.com/photos/8990728/pexels-photo-8990728.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
};

export const productImages: Record<string, string[]> = {
  'Face Skincare': [categoryImages['Face Skincare'], 'https://images.pexels.com/photos/6417965/pexels-photo-6417965.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', articleImages['how-to-read-skincare-label']],
  Body: [categoryImages.Body, articleImages['body-lotion-vs-body-butter-vs-body-oil'], 'https://images.pexels.com/photos/3764170/pexels-photo-3764170.jpeg?auto=compress&cs=tinysrgb&w=600&loading=lazy'],
  Makeup: [categoryImages.Makeup, heroImage, articleImages['small-makeup-bag-essentials']],
  Nail: [articleImages['press-on-nails-short-small-nail-beds'], categoryImages.Nail, articleImages['press-on-nails-short-small-nail-beds']],
  Lash: [articleImages['lash-clusters-beginners'], articleImages['mascara-straight-downward-lashes'], categoryImages.Lash],
};
