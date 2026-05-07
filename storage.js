// LocalStorage Management
const Storage = {
    save: (key, data) => localStorage.setItem(`superpresell_${key}`, JSON.stringify(data)),
    load: (key) => JSON.parse(localStorage.getItem(`superpresell_${key}`)),
    clear: (key) => localStorage.removeItem(`superpresell_${key}`)
};
