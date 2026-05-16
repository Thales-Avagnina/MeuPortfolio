var overlay = document.querySelector('.jl-overlay');
var frameImage = document.querySelector('.jl-gallery-frame-image');
var frameContainer = document.querySelector('.jl-gallery-frame-container');
var galleryImages = document.querySelectorAll('.jl-thumb-box');
var closeGallery = document.querySelectorAll('.jl-toggle-gallery');
var btnNext = document.querySelector('.jl-item-next');
var btnPrev = document.querySelector('.jl-item-prev');
var currCounter = document.querySelector('.jl-current-slider');
var totalCounter = document.querySelector('.jl-total-slider');
var skeletonLoading = document.querySelector('.jl-skeleton-loading');

var postGallery = document.querySelector('.jl-post-gallery');
var postGalleryHeight = postGallery.clientHeight;
postGallery.style.height = (postGalleryHeight - 270) + 'px';

var counterFormatter = function (n) {
    if (n < 10){
        return '0' + n;
    }
     else { 
        return n;

    }
}

totalCounter.innerHTML = counterFormatter(galleryImages.length);

//skeleton loading
const skeletonAnim = function(imagem){
    var myImage = new Image();
    myImage.src = imagem;
    myImage.addEventListener('load', function () {
        skeletonLoading.classList.add('jl-fade-i-out');
        setTimeout(function () {
            skeletonLoading.style.display = 'none';
        }, 2000);
    });
}

//open gallery modal
const getImageSrc = function (){
    for(var i = 0; i < galleryImages.length; i++) {
        galleryImages[i].addEventListener('click', function(){
            var imageSrc = this.querySelector('img').getAttribute('data-src');
            var itemNum = this.querySelector('img').getAttribute('data-item');

            skeletonLoading.style.display = 'flex';

            frameImage.setAttribute('src', imageSrc);
            frameImage.setAttribute('data-index', itemNum);
            currCounter.innerHTML = counterFormatter(itemNum);

            overlay.classList.add('jl-is-open');
            frameContainer.classList.add('jl-is-open');

            skeletonAnim(imageSrc);
            
        });
    }
}

getImageSrc();

for (var c = 0; c < closeGallery.length; c++){
    closeGallery[c].addEventListener('click', function(){
        overlay.classList.remove('jl-is-open');
        frameContainer.classList.remove('jl-is-open');
    });
}

const nextItem = function () {

    // identificar o item atual no frame
    var currItemNum = frameImage.getAttribute('data-index');
    //definimos o numero do proximo item
    var nextItemNum = parseInt(currItemNum) + 1;
    
    //fazemos o loop e identificamos qual item faz match com o numero do proximo item
    for(var n = 0; n < galleryImages.length; n++){
        var item = galleryImages[n].querySelector('img');
        var itemNum = parseInt(item.getAttribute('data-item'));

        skeletonLoading.style.display = 'flex';

        if (itemNum === nextItemNum){
            //Capturamos o data-src
            var nextSrc = item.getAttribute('data-src');
            var nextIndex = item.getAttribute('data-item');
            //passamos o data-src para a tag de img no frame
            frameImage.setAttribute('src', nextSrc);
            frameImage.setAttribute('data-index', nextIndex);

            currCounter.innerHTML = counterFormatter(nextIndex);

            skeletonAnim(nextSrc);
        }
    }

}

const prevItem = function () {

    // identificar o item atual no frame
    var currItemNum = frameImage.getAttribute('data-index');
    //definimos o numero do proximo item
    var prevItemNum = parseInt(currItemNum) - 1;
    
    //fazemos o loop e identificamos qual item faz match com o numero do proximo item
    for(var p = 0; p < galleryImages.length; p++){
        var item = galleryImages[p];
        var itemNum = parseInt(item.getAttribute('data-item'));

        skeletonLoading.style.display = 'flex';

        if (itemNum === prevItemNum){
            //Capturamos o data-src
            var prevSrc = item.getAttribute('data-src');
            var prevIndex = item.getAttribute('data-item');
            //passamos o data-src para a tag de img no frame
            frameImage.setAttribute('src', prevSrc);
            frameImage.setAttribute('data-index', prevIndex);

            currCounter.innerHTML = counterFormatter(prevIndex);

            skeletonAnim(prevSrc);
        }
    }

}

btnNext.addEventListener('click', function() {
    nextItem();
});

btnPrev.addEventListener('click', function() {
    prevItem();
});
