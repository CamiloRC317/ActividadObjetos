const resultados = document.querySelector("#resultados");
const buscarform = document.querySelector("#buscarform");
const seleccionar = document.querySelector("#seleccionar");
const contador = document.querySelector("#contador");
class Objeto {
    constructor(nombre,categoria){
        this.nombre=nombre,
        this.categoria=categoria
    }
}
let objeto1 = new Objeto("audifono","tecnologia");
let objeto2 = new Objeto("telefono","tecnologia");
let objeto3 = new Objeto("computadora","tecnologia");
let objeto4 = new Objeto("tablet","tecnologia");
let objeto5 = new Objeto("lavadora","hogar");
let objeto6 = new Objeto("cocina","hogar");
let objeto7 = new Objeto("mesa","hogar");
let objeto8 = new Objeto("cama","hogar");
let objeto9 = new Objeto("camisa","ropa");
let objeto10 = new Objeto("pantalon","ropa");
let objeto11 = new Objeto("calsonsillo","ropa");
let objeto12 = new Objeto("zapatos","ropa");

const arrayObjetos = [
    objeto1,
    objeto2,
    objeto3,
    objeto4,
    objeto5,
    objeto6,
    objeto7,
    objeto8,
    objeto9,
    objeto10,
    objeto11,
    objeto12
]
const arrayObjetos2 = [];
let cantidad=0;
arrayObjetos.forEach(objeto =>{
    cantidad++;
    contador.textContent=cantidad +" "+"Resultados";
    resultados.innerHTML+=
    `<div class="productoCategoria">
          <p>${objeto.nombre}</p>
          <p>${objeto.categoria}</p>
        </div>`
})

buscarform.addEventListener("keydown",(e)=>{
   /*Bueno muchachos se las debo 😭😭😭😭*/
})

seleccionar.addEventListener("change",()=>{
    cantidad=0;
    contador.textContent=cantidad +" "+"Resultados";
    resultados.innerHTML=
    `<div></div>`;
    arrayObjetos.forEach(objeto =>{
        if(seleccionar.value==objeto.categoria){
            cantidad++;
            contador.textContent=cantidad +" "+"Resultados";
            resultados.innerHTML+=
            `<div class="productoCategoria">
                <p>${objeto.nombre}</p>
                <p>${objeto.categoria}</p>
                </div>`

        }
        else if(seleccionar.value=="todas"){
            cantidad++;
            contador.textContent=cantidad +" "+"Resultados";
            resultados.innerHTML+=
            `<div class="productoCategoria">
                <p>${objeto.nombre}</p>
                <p>${objeto.categoria}</p>
                </div>`
        }
})
})