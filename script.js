let current = 1,
 playPauseBool = true, interval;

const changeSlides = () => {
    const slideList = document.querySelectorAll('.slide')
    const slides = Array.from(slideList);

    if(current > slides.length){
        current = 1;
    }

    if (current < 1) {
        current = slides.length;
    }

    slides.forEach(slide => {
        slide.classList.toggle('active', slide.classList.contains(`slide-${current}`));
    });
}

const playPause = () => {
    if(playPauseBool){
        interval = setInterval(() =>{
        current++;
        changeSlides()
    }, 3000)

        playPauseBool = false
    } else{
        clearInterval(interval)
        playPauseBool = true
    }
    document.querySelector('.slideshow-wrapper').classList.toggle('is-paused', playPauseBool);
    changePlayPause();
}

const changePlayPause = () => {
    const icon = document.querySelector('.play-pause i');

    if (icon.classList.contains('fa-play')) {
        icon.classList.replace('fa-play', 'fa-pause');
    }else{
        icon.classList.replace('fa-pause', 'fa-play');
    }
}
document.querySelector('.play-pause').addEventListener('click', () => {
    playPause()
})

document.querySelector('.right-arrow').addEventListener('click', () => {
    if (!playPauseBool) {
        playPause();
    }

    current++;
    changeSlides();
});

document.querySelector('.left-arrow').addEventListener('click', () => {
    if (!playPauseBool) {
        playPause();
    }

    current--;
    changeSlides();
});

changeSlides();
playPause();
