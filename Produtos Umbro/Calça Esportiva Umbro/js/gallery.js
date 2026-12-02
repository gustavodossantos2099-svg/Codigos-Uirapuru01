
const PH = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">' +
  '<rect width="400" height="400" fill="#ececf0"/>' +
  '<text x="200" y="205" text-anchor="middle" font-family="sans-serif" fill="#888">' +
  'Sem imagem</text></svg>'
);

const Gallery = {
  idx: 0,

 
  items() {
    const color = productData.colors?.[state.color];
    const images = color?.images || [];
    const videos = productData.videos || [];

    return [
      ...images.map(src => ({ type: "image", src })),
      ...videos.map(src => ({ type: "video", src }))
    ];
  },

 
  media(item, big = false) {
    if (item.type === "video") {
      return h("video", {
        src: item.src,
        controls: big,
        muted: !big,
        preload: "metadata",
        playsinline: true,
        "aria-label": "Vídeo do produto"
      });
    }

    const color = productData.colors?.[state.color];

    return h("img", {
      src: item.src,
      alt: productData.name + (color ? " - " + color.name : ""),
      loading: big ? "eager" : "lazy",
      onerror: ev => {
        ev.target.onerror = null;
        ev.target.src = PH;
      }
    });
  },

  
  render() {
    const items = this.items();
    const grid = $("#gGrid");
    const thumbs = $("#thumbs");

    grid.replaceChildren(
      ...items.slice(0, 4).map((item, index) =>
        h("figure", {
          tabindex: 0,
          role: "button",
          "aria-label": "Ampliar imagem " + (index + 1),

          onclick: () => this.open(index),

          onkeydown: event => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              this.open(index);
            }
          }
        }, this.media(item))
      )
    );

    thumbs.replaceChildren(
      ...items.map((item, index) =>
        h("button", {
          type: "button",
          "aria-label": "Ver mídia " + (index + 1),
          onclick: () => this.open(index)
        },
          item.type === "video"
            ? h("span", {}, "▶")
            : this.media(item)
        )
      )
    );

    $("#moreImgs").hidden = items.length === 0;
    $(".gallery").hidden = items.length === 0;
  },

  
  all() {
    const items = this.items();

    const content = h("div", {
      class: "all"
    },
      ...items.map((item, index) =>
        h("button", {
          type: "button",
          "aria-label": "Ampliar " + (index + 1),
          onclick: () => this.open(index)
        }, this.media(item))
      )
    );

    openModal("Todas as imagens", content, "big");
  },

 
  open(index) {
    const items = this.items();

    if (!items.length) return;

    this.idx = index;

    let zoom = false;
    let touchStart = null;

    const stage = h("div", { class: "lb-stage" });
    const counter = h("p", {
      class: "lb-count",
      "aria-live": "polite"
    });

    
    const show = () => {
      const item = items[this.idx];
      const element = this.media(item, true);

      zoom = false;

      if (item.type === "image") {
        element.addEventListener("click", () => {
          zoom = !zoom;
          element.classList.toggle("zoom", zoom);
        });
      }

      stage.replaceChildren(element);

      counter.textContent =
        `${this.idx + 1} / ${items.length}`;
    };

   
    const go = direction => {
      this.idx =
        (this.idx + direction + items.length) % items.length;

      show();
    };

   
    const viewer = h("div", {
      class: "lb",

      ontouchstart: event => {
        touchStart = event.touches[0].clientX;
      },

      ontouchend: event => {
        if (touchStart === null) return;

        const distance =
          event.changedTouches[0].clientX - touchStart;

        if (Math.abs(distance) > 50) {
          go(distance < 0 ? 1 : -1);
        }

        touchStart = null;
      }
    },

      items.length > 1
        ? h("button", {
            class: "nav-btn p",
            "aria-label": "Anterior",
            onclick: () => go(-1)
          }, "‹")
        : "",

      stage,

      items.length > 1
        ? h("button", {
            class: "nav-btn n",
            "aria-label": "Próxima",
            onclick: () => go(1)
          }, "›")
        : ""
    );

    const content = h("div", {}, viewer, counter);

    show();

    openModal(productData.name, content, "big");

    window.lbKey = go;
  }
};


const renderGallery = () => Gallery.render();
