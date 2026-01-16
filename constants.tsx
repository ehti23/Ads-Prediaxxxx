
import { Task, TaskCategory } from './types';

export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Watch Ads Predia Introduction',
    category: TaskCategory.YOUTUBE,
    reward: 50,
    instructions: 'Watch the full video, like, and subscribe. Submit a screenshot of the end screen.',
    link: 'https://youtube.com'
  },
  {
    id: '2',
    title: 'Like Ads Predia Official Page',
    category: TaskCategory.FACEBOOK,
    reward: 30,
    instructions: 'Visit our Facebook page and follow it. Take a screenshot showing you are following.',
    link: 'https://facebook.com'
  },
  {
    id: '3',
    title: 'Visit Tech Blog Article',
    category: TaskCategory.WEBSITE,
    reward: 20,
    instructions: 'Spend 2 minutes reading the article. Click one ad and submit the landing page URL.',
    link: 'https://google.com'
  },
  {
    id: '4',
    title: 'Follow Instagram Profile',
    category: TaskCategory.INSTAGRAM,
    reward: 25,
    instructions: 'Follow the account and like the latest 3 posts.',
    link: 'https://instagram.com'
  }
];

export const COIN_CONVERSION_RATE = 1000; // 1000 coins = $1 (Placeholder)
