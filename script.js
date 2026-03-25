function moveRandomEl(elm) {
    elm.style.position = "absolute";
    elm.style.top = Math.floor(Math.random() * 90 + 5) + "%";
    elm.style.left = Math.floor(Math.random() * 90 + 5) + "%";
}

const moveRandomEl = document.querySelector("#move-random");

moveRandom.addEventlistener("mouseenter", function (e) {
    moveRandomEl(e.target);
});

const noBtn = document.getElementById('noBtn');

noBtn.addEventListener('click', () => {
    // បង្កើតលេខចៃដន្យសម្រាប់ទីតាំងឆ្វេង (X) និង លើ (Y)
    const x = Math.floor(Math.random() * (window.innerWidth - noBtn.offsetWidth));
    const y = Math.floor(Math.random() * (window.innerHeight - noBtn.offsetHeight));

    // កំណត់ទីតាំងថ្មីឱ្យប៊ូតុង
    noBtn.style.position = 'absolute'; // ត្រូវតែមាន position absolute ទើបរត់បាន
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
});