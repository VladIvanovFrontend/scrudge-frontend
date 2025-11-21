export const YearSelectOptions = Array.from({length: 10}, (_, index) => ({
    value: new Date().getFullYear() - index,
    label: new Date().getFullYear() - index,
}));
