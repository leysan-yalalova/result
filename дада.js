//необходимо сначала создать инпут, в который я буду вводить заголовок
//далее мне надо установить выпадающий список, который должен быть настроен через фетч-запрос

//самое главное сделать фетч-запрос
//сначала делаю обычный гет-запрос на айпи репозитория
//далее настраиваю поиск так, чтоб вводя в инпут буквы, фетч сразу реагировал на мой каждый запрос каждой буквы
//чтоб выводился поиск по фетч каждый раз надо сделать так. лучше наверное через классы, раз

class Сreate {
  constructor() {
    this.input = document.getElementById("inp");
  }

  listener() {
    let idi = 0;
    this.input.addEventListener("input", async (event) => {
      let ul = document.getElementById("ul");

      ul.replaceChildren();

      let funcKeyUp = async () => {
        let val = event.target.value;

        if (val === " ") {
          this.input.value = "";
        } else {
          ul.replaceChildren();

          let fet = await fetch(
            `https://api.github.com/search/repositories?q=${val}&per_page=5`
          );
          let jsonFet = await fet.json();

          if (jsonFet.items) {
            for (let key of jsonFet.items) {
              idi++;
              this.menu(idi, key.name, key.owner.login, key.stargazers_count);
            }
          }
        }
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

      let deb = debounce(funcKeyUp, 400);
      deb();
    });
  }

  menu(id, name, owner, stars) {
    let ul = document.getElementById("ul");

    ul.insertAdjacentHTML(
      "beforeend",
      `<li class="articl-ul-li" id="li${id}">
      ${name}
      </li>`
    );

    let liid = document.getElementById(`li${id}`);

    liid.addEventListener("click", () => {
      while (ul.firstChild) {
        ul.firstChild.remove();
      }
      this.clickOnRepos(id, name, owner, stars);
      this.input.value = "";
    });
  }

  clickOnRepos(id, name, owner, stars) {
    let outputRepos = document.getElementById("outputRepos");
    outputRepos.insertAdjacentHTML(
      "beforeend",
      `<div class="articl-outputRepos-p" id="p${id}">
          <pre class="articl-outputRepos-p-pre">
  Name: ${name}
  Owner: ${owner}
  Stars: ${stars}
          </pre>

          <div class="closeButton" id="but${id}">
          <img src="img/cross1.svg" alt="close1" />
          <img class="img2" src="img/cross2.svg" alt="close2" />
          </div>
        </div>`
    );

    let button = document.getElementById(`but${id}`);
    button.addEventListener("click", () => {
      let p = document.getElementById(`p${id}`);
      p.remove();
    });
  }
}

let create = new Сreate();
create.listener();

//надо сделать так, чтоб я ввела букву, и результат чтоб выводился не сразу, а только после 400 секунд

function throttle() {}

//функция, если была вызвана, жду когда
