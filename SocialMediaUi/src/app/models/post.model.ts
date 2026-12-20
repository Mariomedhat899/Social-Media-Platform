import { User } from './user.model';

export interface Post {
  _id?: string;
  userId: string;
  content: string;
  imageUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
  user?: User;
}
