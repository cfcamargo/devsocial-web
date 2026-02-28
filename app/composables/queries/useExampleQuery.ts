import { useQuery } from "@tanstack/vue-query";
import { $api } from "~/utils/api";

export interface User {
  id: number;
  name: string;
  email: string;
}

export function useExampleUsers() {
  return useQuery({
    queryKey: ["users-example"],
    queryFn: () => $api<User[]>("https://jsonplaceholder.typicode.com/users"),
  });
}
