
const carouselList = [
    document.getElementById('slideBox1'),
    document.getElementById('slideBox2'),
    document.getElementById('slideBox3')
];

function createCarousel(container) {
    const imgWrapper = container.querySelector('.img-group');
    const imgTotal = imgWrapper.children.length;
    const singleWidth = container.clientWidth;

    let currentIndex = 0;
    let isForward = true;
    let playTimer = null;
    let directionTimer = null;

    function moveSlide() {
        if (isForward) {
            currentIndex++;
            if (currentIndex >= imgTotal) {
                currentIndex = 0;
            }
        } else {
            currentIndex--;
            if (currentIndex < 0) {
                currentIndex = imgTotal - 1;
            }
        }
        imgWrapper.style.transform = `translateX(${-currentIndex * singleWidth}px)`;
    }

    function autoPlay() {
        playTimer = setInterval(moveSlide, 2500);
    }

    function changeDirection() {
        isForward = !isForward;
    }

    container.addEventListener('mouseenter', () => {
        clearInterval(playTimer);
    });
    container.addEventListener('mouseleave', () => {
        autoPlay();
    });

    autoPlay();
    directionTimer = setInterval(changeDirection, 30000);
}

carouselList.forEach(item => {
    createCarousel(item);
});