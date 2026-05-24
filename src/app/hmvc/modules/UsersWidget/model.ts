// Model — pure TypeScript, no React

export interface UsersModel {
  total: number;
  active: number;
  new: number;
  churn: number;
}

export const INITIAL_USERS: UsersModel = {
  total: 12847,
  active: 9231,
  new: 347,
  churn: 23,
};
