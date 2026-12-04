import { useEffect, useState } from "react";

const baseUrl = process.env.PUBLIC_URL || "";

// public/data 아래의 JSON 을 불러온다. 예: useJson("/data/research.json")
export const useJson = (path) => {
  const [state, setState] = useState({ data: null, loading: true, error: false });

  useEffect(() => {
    let alive = true;
    fetch(`${baseUrl}${path}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data) => {
        if (alive) setState({ data, loading: false, error: false });
      })
      .catch(() => {
        if (alive) setState({ data: null, loading: false, error: true });
      });
    return () => {
      alive = false;
    };
  }, [path]);

  return state;
};
