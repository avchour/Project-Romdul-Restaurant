// Save data to LocalStorage
export function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Get data from LocalStorage
export function getData(key) {
    const data = localStorage.getItem(key);

    return data ? JSON.parse(data) : [];
}

// Remove data from LocalStorage
export function removeData(key) {
    localStorage.removeItem(key);
}

// Generate unique ID
export function generateID() {
    return Date.now().toString();
}
