const inputFilmNode = document.getElementById('input-film');
const addBtn = document.getElementById('add-btn');
const movieList = document.getElementById('movie-list');

let filmMassive = [];

const getValue = () => {
    const inputFilmValue = {
        name: inputFilmNode.value,
        status: 'not',
    };
    filmMassive.push(inputFilmValue);
    return inputFilmValue;
};

const render = (inputFilmValue) => {
    const newElement = document.createElement('li');

    if (inputFilmValue.status === 'not') {
        newElement.innerHTML = `<button class="list-btn">
                            <div class="circle"></div>
                        </button>
                        <div class="list-flex"> 
                            <p class="film-name">${inputFilmValue.name}</p>
                            <button class="close-btn"></button>
                        </div>`;
    } else {
        newElement.classList.add('opacity');
        newElement.innerHTML = `<button class="list-btn">
                        <div class="circle circle-purple"></div>
                    </button>
                    <div class="list-flex"> 
                        <p class="film-name film-name-through">${inputFilmValue.name}</p>
                        <button class="close-btn"></button>
                    </div>`;
    }

    movieList.appendChild(newElement);
};

const saveStorage = () => {
    const filmMassiveString = JSON.stringify(filmMassive);
    localStorage.setItem('film', filmMassiveString);
};

const getStorage = () => {
    const inputFilmValueFromStorageString = localStorage.getItem('film');
    return JSON.parse(inputFilmValueFromStorageString);
};

const renderInit = (inputFilmValueFromStorage) => {
    if (!inputFilmValueFromStorage) return;

    inputFilmValueFromStorage.forEach(element => {
        filmMassive.push(element);
        render(element);
    });
};

const changeClassList = (event) => {
    const movieBtn = event.target.closest('.list-btn');
    if (!movieBtn) return null;

    let li = movieBtn.closest('li');

    movieBtn.querySelector('.circle').classList.toggle('circle-purple');
    li.querySelector('.film-name').classList.toggle('film-name-through');
    li.classList.toggle('opacity');

    return li;
};

const changeStatus = (li) => {
    if (!li) return;

    let itemMovieName = li.querySelector('.film-name').textContent;
    const item = filmMassive.find(el => el.name === itemMovieName);

    if (item) {
        if (item.status === 'not') {
            item.status = 'done';
        } else {
            item.status = 'not';
        }
    }
};

const removeHTML = (event) => {
    const resetBtn = event.target.closest('.close-btn');
    if (!resetBtn) return null;

    let li = resetBtn.closest('li');
    li.remove();

    return li;
};

const removeItemInMassive = (li) => {
    if (!li) return;

    let itemMovieName = li.querySelector('.film-name').textContent;
    const itemIndex = filmMassive.findIndex(el => el.name === itemMovieName);

    if (itemIndex !== -1) {
        filmMassive.splice(itemIndex, 1);
    }
};

const clickAddBtn = () => {
    const inputFilmValue = getValue();
    saveStorage();
    render(inputFilmValue);
    inputFilmNode.value = '';
};

const init = () => {
    const storageData = getStorage();
    renderInit(storageData);
};

init();

movieList.addEventListener('click', (event) => {
    if (event.target.closest('.list-btn')) {
        const li = changeClassList(event);
        changeStatus(li);
        saveStorage();
    }

    if (event.target.closest('.close-btn')) {
        const li = removeHTML(event);
        removeItemInMassive(li);
        saveStorage();
    }
});

addBtn.addEventListener('click', clickAddBtn);