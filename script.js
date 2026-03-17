async function fetchGIFs() {
    const searchTerm = document.getElementById('search').value;
    const response = await fetch(`https://api.giphy.com/v1/gifs/search?api_key=YOUR_API_KEY&q=${searchTerm}&limit=10`);
    const data = await response.json();
    const gifContainer = document.getElementById('gif-container');
    gifContainer.innerHTML = '';
    data.data.forEach(gif => {
        const img = document.createElement('img');
        img.src = gif.images.fixed_height.url;
        img.classList.add('gif');
        gifContainer.appendChild(img);
    });
}