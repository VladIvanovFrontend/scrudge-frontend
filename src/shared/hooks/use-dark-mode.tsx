import {useLocalStorage} from 'usehooks-ts';
import {useCallback, useEffect} from 'react';

export const useDarkMode = () => {
    const [darkMode, setDarkMode] = useLocalStorage('isDark', false);
    const windowQuery = window.matchMedia('(prefers-color-scheme:dark)');

    const darkModeChange = useCallback((event: MediaQueryListEvent) => {
        setDarkMode(event.matches);
    }, []);

    useEffect(() => {
        windowQuery.addEventListener('change', darkModeChange);
        return () => {
            windowQuery.removeEventListener('change', darkModeChange);
        };
    }, [windowQuery, darkModeChange]);

    useEffect(() => {
        setDarkMode(windowQuery.matches);
    }, []);

    return {darkMode, setDarkMode};
};
