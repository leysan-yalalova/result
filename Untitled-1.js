//вспомним дебаунс:
//запускается функция, которая запускает счетчик 2 секунды. И если эту функцию вызвали еще раз через 1 секунду, то счетчик запускается
//заново на 2 секунды

let func = function () {
  console.log("Пиривет");
};

function debounce(func, delay) {
  let id = 0;

  return function fn(...arg) {
    clearTimeout(id);
    id = setTimeout(() => {
      func.apply(this, arg);
      id = 0;
    }, delay);
  };
}

let deb = debounce(func, 2000);
deb();

setTimeout(() => {
  deb();
}, 1000);

//вызываю функцию, запускается таймер 2 секунды.
