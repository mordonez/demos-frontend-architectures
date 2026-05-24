import { useState, useCallback } from "react";
import { UsersModel, INITIAL_USERS } from "./model";

export function useUsersController(initial: UsersModel = INITIAL_USERS) {
  const [data, setData] = useState<UsersModel>(initial);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setData({
        total: initial.total + Math.floor(Math.random() * 50 - 10),
        active: initial.active + Math.floor(Math.random() * 100 - 30),
        new: Math.floor(Math.random() * 100) + 300,
        churn: Math.floor(Math.random() * 15) + 15,
      });
      setRefreshing(false);
    }, 600);
  }, [initial]);

  return { data, refreshing, handleRefresh };
}
