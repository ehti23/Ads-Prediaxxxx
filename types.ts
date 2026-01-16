
export enum TaskCategory {
  SPIN = 'Spin & Earn',
  YOUTUBE = 'YouTube',
  FACEBOOK = 'Facebook',
  INSTAGRAM = 'Instagram',
  TIKTOK = 'TikTok',
  WEBSITE = 'Website Visit',
  APP = 'App Engagement'
}

export enum TransactionType {
  EARN = 'Earn',
  WITHDRAW = 'Withdraw',
  DEPOSIT = 'Deposit',
  REFERRAL = 'Referral'
}

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  reward: number;
  instructions: string;
  link?: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  date: string;
  status: 'pending' | 'completed' | 'failed';
  method?: string;
}

export interface User {
  name: string;
  email: string;
  coins: number;
  referralCode: string;
  referralCount: number;
  teamEarnings: number;
  joinDate: string;
}
