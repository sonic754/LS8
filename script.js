// let savol = prompt("son kiriting men uni juft tog'ligini topib beraman")
// if(savol % 2){
//     alert("bu tog' son")
// }
// else if(savol / 2){
//     alert("bu juft son")
// }
// else{
//     alert('bu son emas yoki siz son kiritmadiz')}


let sonbir = +prompt("birinchi son kiriting")
let sonikki = +prompt("ikkinchi son kiriting")
let sonuch = +prompt("uchinchi son kiriting")
let der = alert("bu dastur 3 son qatiy nazar ortanchasini topib beraman")
if ((sonbir > sonikki && sonbir < sonuch) || (sonbir < sonikki && sonbir > sonuch)) {
    alert(sonbir);
}
else if ((sonikki > sonbir && sonikki < sonuch) || (sonikki < sonbir && sonikki > sonuch)) {
    alert(sonikki);
}
else if(sonuch > sonbir && sonuch < sonikki || (sonuch < sonbir && sonuch > sonikki)){
    alert(sonuch)
}



























    else{
alert("siz son kiritinmadiz")
    }