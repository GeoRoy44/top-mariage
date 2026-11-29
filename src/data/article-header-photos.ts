// Photos d'en-tête des articles sans clé `image`, partagées par ArticleIllustration et ArticleJsonLd.
const photos = [
  {
    src: 'https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/f7707e71-937b-5e84-b0a2-9d3f3b8f1e86/ff65e6a8-7fa7-5800-a68d-40c87b06ce82.jpg',
    source: 'https://www.pexels.com/photo/set-table-for-a-wedding-reception-12846017/',
    credit: 'Jonathan Borba / Pexels',
    description: 'table de réception en extérieur, avec fleurs et verres',
    width: 4000,
    height: 2667,
  },
  {
    src: 'https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/14fbecab-7929-5903-aebf-cc3fef77cdbd/ff65e6a8-7fa7-5800-a68d-40c87b06ce82.jpg',
    source: 'https://www.pexels.com/photo/decoration-of-wedding-table-19870041/',
    credit: 'Pexels',
    description: 'table ronde dressée avec une nappe blanche et un centre de table fleuri',
    width: 1200,
    height: 627,
  },
  {
    src: 'https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/13c64ee6-93d1-5d1b-aeff-16c9d392ecf7/ff65e6a8-7fa7-5800-a68d-40c87b06ce82.jpg',
    source: 'https://www.pexels.com/photo/elegant-wedding-reception-table-setting-29040997/',
    credit: 'Pexels',
    description: 'salle de réception avec tables rondes, serviettes bleues et compositions florales',
    width: 6016,
    height: 4016,
  },
];

export function getArticleHeaderPhoto(slug: string) {
  const index = /decoration|traiteur|vin/.test(slug) ? 1 : /lieux|wedding-planner/.test(slug) ? 2 : 0;
  return photos[index];
}
