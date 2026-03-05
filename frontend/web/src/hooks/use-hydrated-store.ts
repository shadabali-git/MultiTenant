
import { useEffect, useState } from "react";

export const useHydratedStore = <T, F>(
  store: (selector: (state: T) => F) => F,
  selector: (state: T) => F
) => {
  const [data, setData] = useState<F>();
  const result = store(selector);

  useEffect(() => {
    setData(result);
  }, [result]);

  return data;
};