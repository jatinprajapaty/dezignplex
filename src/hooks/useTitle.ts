import { useEffect } from 'react';
const BASE = 'World-Class Design That Converts and Scales';
export function useTitle(title?: string) {
  useEffect(() => { document.title = title ? `${title} | Dezignplex` : BASE; }, [title]);
}
