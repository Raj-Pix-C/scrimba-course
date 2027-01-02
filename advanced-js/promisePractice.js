async function preloadImg(imgUrl, imgDesc){
    const promise = new Promise((resolve, reject) => {
        const myImg = new Image(1000)
        myImg.src = imgUrl
        myImg.alt = imgDesc

        myImg.addEventListener('load', ()=> resolve(myImg))
        myImg.addEventListener('error', ()=> reject(new Error("Image preloading failed.")))
    })

    return promise
}

const bodyEl = document.getElementById('body')
// console.log(bodyEl)

try {
    const response = await preloadImg(
        'https://scrimba.ams3.cdn.digitaloceanspaces.com/assets/courses/gadvancedjs/scenic1.jpg',
        'a scenic ai-generated image'
    )
    console.log(response);
    bodyEl.appendChild(response)
    
} catch (error) {
    console.error(error);
}