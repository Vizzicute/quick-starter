import { useMemo } from "react";
import { useSession } from "@/hooks/use-session";
import { env } from "@/validators/env.validator";
import { ApiClient } from "@/utils/api.utils";

export const useApi = () => {
  const { data: session } = useSession();

  const token = session?.session?.token;

  return useMemo(
    () =>
      new ApiClient({
        baseUrl: env.NEXT_PUBLIC_API_URL,
        getToken: () => token,
      }),
    [token],
  );
};
