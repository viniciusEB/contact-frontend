import { Group } from './group';

export interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  birthday: string;
  notes: string;
  group: Group;   
}
