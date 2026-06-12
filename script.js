// JavaScript
console.log('Hello world!');

const pagetop = document.getElementById('js-pagetop');

window.addEventListener('scroll', function() {
    // 現在のスクロール量が 300px を超えたら show クラスをつける
    if (window.scrollY > 300) {
        pagetop.classList.add('show');
    } else {
        pagetop.classList.remove('show');
    }
});

pagetop.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});