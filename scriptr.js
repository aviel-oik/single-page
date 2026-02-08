const newsLink = document.querySelector('#news-link');
const oneOneLink = document.querySelector('#one-one-link');
const createStoryLink = document.querySelector('#create-story-link');

const news = document.querySelector('.news');
const topStory = document.querySelectorAll('.top-story');
const oneOne = document.querySelector('.one-one');
const createStory = document.querySelector('.create-story');

document.addEventListener('DOMContentLoaded', () => {
    news.style.display = 'grid';
    oneOne.style.display = 'none';
    createStory.style.display = 'none';

    for (let i = 0; i < topStory.length; i++) {
        const div = document.createElement('div');
        topStory[i].appendChild(div);
        const img = document.createElement('img');
        img.src = `https://picsum.photos/250/150?random=${i}`;
        div.appendChild(img);
        const h2 = document.createElement('h2');
        h2.textContent = `Top Story ${i + 1}`;
        div.appendChild(h2);
        const p = document.createElement('p');
        p.textContent = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.';
        div.appendChild(p);
        div.className = 'top-article';
        img.style.width = '100%';

        topStory[i].addEventListener('click', () => {
            while (oneOne.firstChild) {
                oneOne.removeChild(oneOne.firstChild);
            }

            news.style.display = 'none';
            oneOne.style.display = 'grid';
            createStory.style.display = 'none';

            const oneOneTitle = document.createElement('h1');
            oneOneTitle.textContent = `Top Story ${i + 1}`;
            oneOneTitle.id = 'title-news';
            oneOne.appendChild(oneOneTitle);
            const oneOneImg = document.createElement('img');
            oneOneImg.src = topStory[i].querySelector('img').src;
            oneOne.appendChild(oneOneImg);
            const oneOneP = document.createElement('p');
            oneOneP.textContent = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.';
            oneOne.appendChild(oneOneP);

            oneOne.className = 'one-one';

        });
    }
});

newsLink.addEventListener('click', () => {
    news.style.display = 'grid';
    oneOne.style.display = 'none';
    createStory.style.display = 'none';
});

oneOneLink.addEventListener('click', () => {
    news.style.display = 'none';
    oneOne.style.display = 'block';
    createStory.style.display = 'none';
});

createStoryLink.addEventListener('click', () => {
    news.style.display = 'none';
    oneOne.style.display = 'none';
    createStory.style.display = 'block';
});

