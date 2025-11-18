export function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

export function getColorByName(name) {
    const colors = {
        green: '#2ecc71',
        red: '#e74c3c',
        blue: '#2d93d6',
        black: '#000000ff'
    };
    return colors[name] || '#000'; 
}