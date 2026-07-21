const seasonData = {
  spring: {
    title: 'Весна',
    description:
      'Весна — це час, коли природа прокидається, дерева розпускаються, а небо стає яснішим.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1ZUN45-6UnabECl6WCiSas2QqEs_ySzYuh7sJZY1pxw&s=10'
  },
  summer: {
    title: 'Літо',
    description:
      'Літо — пора теплих днів, сонячного світла та відпочинку на свіжому повітрі.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWbrFBar0GILVbiKDJIr3J4bGj4dqpZ5dLSlJpiL1Tjg&s=10'
  },
  autumn: {
    title: 'Осінь',
    description:
      'Осінь приносить золоті кольори, прохолоду й спокійні ранки з ароматом листя.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUVmECg8ZW3sUftvcSHJpBvYw2cvYns033Co5IgskG9Q&s=10'
  },
  winter: {
    title: 'Зима',
    description:
      'Зима — це час снігу, спокою й казкових вулиць, укритих білим покривом.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStR1yeN-ZyFyiL6-XbujSrHOG5E9--ddkafouLvOSNAA&s=10'
  }
};

const titleEl = document.getElementById('seasonTitle');
const descriptionEl = document.getElementById('seasonDescription');
const imageEl = document.getElementById('seasonImage');
const buttons = document.querySelectorAll('.season-btn');

function setSeason(season) {
  const data = seasonData[season];
  document.body.className = season;
  titleEl.textContent = data.title;
  descriptionEl.textContent = data.description;
  imageEl.src = data.image;
  imageEl.alt = data.title;

  buttons.forEach((button) => {
    button.classList.toggle('active', button.dataset.season === season);
  });
}

buttons.forEach((button) => {
  button.addEventListener('click', () => setSeason(button.dataset.season));
});

setSeason('summer');
