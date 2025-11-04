export type Video = {
  id: string;
  title: string;
  url: string;
  duration?: number;
};

// Demo data: supports YouTube & MP4
export const videos: Video[] = [
  {
    id: 'intro-seo',
    title: 'What is SEO and How Does it Work?',
    url: 'https://www.youtube.com/watch?v=R-XxAk8-OXY',
  },
  {
    id: 'NextJS',
    title: 'Learn NextJS in 7 Minutes',
    url: 'https://www.youtube.com/watch?v=xnOwOBYaA3w'
  },
  {
    id: 'JS',
    title: 'JavaScript in 100 Seconds',
    url: 'https://www.youtube.com/watch?v=DHjqpvDnNGE'
  },
];
