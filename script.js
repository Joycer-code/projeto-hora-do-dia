function carregar () {
var msg = window.document.getElementById('msg')
var img = window.document.getElementById('imagem')
var data = new Date()
//var hora = data.getHours()
var hora = 10
msg.innerHTML = `Agora são ${hora} horas `
if (hora>=0 && hora <12) {
    //BOM DIA
    img.src = "fotos JS/manhafoto.png"
    document.body.style.background = '#ffa9f9'
} else if (hora >= 12 && hora <18) {
    //BOA TARDE
    img.src = "fotos JS/tardefoto.png"
    document.body.style.background = '#ffbd59'
} else {
    //BOA NOITE
    img.src = "fotos JS/noitefoto.png"
    document.body.style.background = '#330e59'
}
}