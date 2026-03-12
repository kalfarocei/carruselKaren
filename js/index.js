
let gallery = [
    'media/img1.png',
    'media/img2.png',
    'media/img3.png',
]

let imageIndex = 0

let imageInterval

const intervalTime = 3000

const imageRotative = document.getElementById('imagen-rotativa')

// Creamos una función que cambie la imagen actual por la siguiente
 function changeImage() {

  // Cambiamos la opacidad de la imagen rotativa a 0 para que desaparezca suavemente
    imageRotative.style.opacity = '0'

  // Creamos un SetTimeout para esperar 300ms antes de cambiar la imagen
    setTimeout(() => {
      // Incrementamos el índice de la imagen actual
imageIndex++
// Si el índice de la imagen actual es mayor o igual al largo de la array de imágenes:
if (imageIndex >= gallery.length) {
        // Reseteamos el índice de la imagen actual a 0
imageIndex = 0
}
        
        // Cambiamos el src de la imagen rotativa por la siguiente
        imageRotative.src = gallery[imageIndex]

        // Cambiamos la opacidad de la imagen rotativa a 1 para que aparezca suavemente
         imageRotative.style.opacity = '1'
    }, 300)

 }

 // Creamos una función que inicie el intervalo 
function activeInterval() {
    imageInterval = setInterval(()=>{changeImage()}, intervalTime)
// Creamos un intervalo dentro de la variable que creamos vacía para este cometido en el que llame a la función anterior dándole como tiempo la constante que creamos con los milisegundos
}
  

// Creamos una función que detenga el intervalo
function stopInterval() {
      // Detenemos el intervalo con clearInterval
    clearInterval(imageInterval)
}
  
// Añadimos un evento mouseenter a la imagen que ejecute la función que detenga el intervalo
imageRotative.addEventListener('mouseenter', stopInterval)

// Añadimos un evento mouseleave a la imagen que ejecute la función que inicie el intervalo
imageRotative.addEventListener('mouseleave', activeInterval)

// Llamamos a la función que inicia el intervalo para que se inicie al cargar la página
activeInterval()