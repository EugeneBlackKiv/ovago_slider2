export class SliderCard1 extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.innerHTML = `
      <style>
        .card_container {
          display: flex;
          width: 364px;
          height: 484px;
          padding: 40px 32px;
          flex-direction: column;
          justify-content: flex-start;
          align-items: center;
          gap: 64px;

          border-radius: 40px;
          background: var(--bg-primary, #fff);

          /* shadow/card */
          box-shadow:
            0 0 2px 0 rgba(23, 29, 46, 0.04),
            0 1px 3px 0 rgba(23, 29, 46, 0.12);
          cursor: pointer;
          transition: 0.3s transform cubic-bezier(0.3, 0, 0, 1);
        }
        .card_container:hover {
          transform: translateY(-16px);
        }
        .protection_text_container {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          gap: 16px;
          align-self: stretch;
        }
        .category {
          color: var(--content-tertiary, #555b6d);
          font-family: 'IBM Plex Mono';
          font-size: 16px;
          font-style: normal;
          font-weight: 500;
          line-height: 100%; /* 16px */
          text-transform: uppercase;
        }
        .protection_title {
          color: var(--content-primary, #171d2e);

          /* Display/XS/Heavy/Default */
          font-family: var(--semantic-font-family-title, Geist);
          font-size: var(--semantic-font-size-display-xs, 32px);
          font-style: normal;
          font-weight: var(--semantic-font-weight-display-heavy, 700);
          line-height: var(--semantic-line-height-display-xs, 40px); /* 125% */
          letter-spacing: -0.64px;
        }
        .protection_subtitle {
          color: var(--content-tertiary, #555b6d);

          /* Title/MD/Normal/Default */
          font-family: var(--semantic-font-family-title, Geist);
          font-size: var(--semantic-font-size-title-md, 20px);
          font-style: normal;
          font-weight: var(--semantic-font-weight-title-normal, 400);
          line-height: var(--semantic-line-height-title-md, 24px); /* 120% */
          letter-spacing: -0.4px;
        }
        .imagine {
          width: 100%;
          height: 268px;
          position: relative;
        }
        .destinations_image_container {
          display: inline-flex;
          padding: 5.208px 5.208px 26.038px 5.208px;
          align-items: center;

          border-radius: 26.038px;
          background: #fff;

          /* shadow/card */
          box-shadow:
            0 0 2px 0 rgba(23, 29, 46, 0.04),
            0 1px 3px 0 rgba(23, 29, 46, 0.12);
        }
        @keyframes animatie_imag1 {
          0% {
            transform: translateX(0) rotate(0deg);
          }
          20% {
            transform: translateX(0) rotate(0deg);
          }
          80% {
            transform: translateX(100px) rotate(10deg);
          }
          100% {
            transform: translateX(100px) rotate(10deg);
          }
        }
        .position_image {
          position: absolute;
          top: 60px;
          left: 42px;
          z-index: 2;
          animation: animatie_imag1 3s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate;
        }
        
        @keyframes animatie_imag2 {
          0% {
            transform: translateX(0) rotate(10deg);
          }
          20% {
            transform: translateX(0) rotate(10deg);
          }
          80% {
            transform: translateX(-140px) rotate(-20deg);
          }
          100% {
            transform: translateX(-140px) rotate(-20deg);
          }
        }
        .position_image2 {
          position: absolute;
          top: 12px;
          right: 8px;
          transform: rotate(10deg);
          animation: animatie_imag2 3s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate;
        }
        .destinations_image {
          width: 176.327px;
          height: 176.327px;
          aspect-ratio: 176.33/176.33;

          border-radius: 20.831px;
        }
        .image1 {
          background: url(./images/destinations_image.webp) lightgray 50% /
            cover no-repeat;
        }
        .image2 {
          background: url(./images/destinations_image2.webp) lightgray 50% /
            cover no-repeat;
        }
        .tooltip {
          display: inline-flex;
          padding: 3.906px 10.415px;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 3.708px;

          border-radius: 65.096px;
          background: var(--bg-primary, #fff);
          box-shadow:
            0 0 1.15px 0 rgba(23, 29, 46, 0.04),
            0 2.301px 4.601px 0 rgba(23, 29, 46, 0.12);
        }
        
        @keyframes animatie_tooltip1 {
          0% {
            transform: translateX(0);
          }
          20% {
            transform: translateX(0);
          }
          80% {
            transform: translateX(-20px);
          }
          100% {
            transform: translateX(-20px);
          }
        }
        .tooltip_position1 {
          position: absolute;
          top: 73px;
          left: 23px;
          z-index: 3;
          animation: animatie_tooltip1 3s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate;
        }

        .tooltip_position2 {
          position: absolute;
          top: 101px;
          left: -18px;
          z-index: 3;
        }
        @keyframes animatie_tooltip3 {
          0% {
            transform: translateX(0) translateY(0);
          }
          20% {
            transform: translateX(0) translateY(0);
          }
          80% {
            transform: translateX(20px) translateY(-12px);
          }
          100% {
            transform: translateX(20px) translateY(-12px);
          }
        }
        .tooltip_position3 {
          position: absolute;
          top: 191px;
          left: -3px;
          z-index: 3;
          animation: animatie_tooltip3 3s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate;
        }
        @keyframes animatie_tooltip4 {
          0% {
            transform: translateY(0);
          }
          20% {
            transform: translateY(0);
          }
          80% {
            transform: translateY(24px);
          }
          100% {
            transform: translateY(24px);
          }
        }
        .tooltip_position4 {
          position: absolute;
          top: 78px;
          right: -12px;
          z-index: 3;
          animation: animatie_tooltip4 3s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate;
        }
        @keyframes animatie_tooltip5 {
          0% {
            transform: translateX(0) translateY(0);
          }
          20% {
            transform: translateX(0) translateY(0);
          }
          80% {
            transform: translateX(-20px) translateY(48px);
          }
          100% {
            transform: translateX(-20px) translateY(48px);
          }
        }
        .tooltip_position5 {
          position: absolute;
          top: 134px;
          right: -18px;
          z-index: 3;
          animation: animatie_tooltip5 3s cubic-bezier(0.8, 0, 0.2, 1) infinite alternate;
        }
        .tooltip_content {
          display: flex;
          max-width: 185.393px;
          justify-content: center;
          align-items: center;
          gap: 2.604px;
        }
        .cont_icon {
          color: var(--content-primary, #171d2e);
          font-family: var(--semantic-font-family-body, Geist);
          font-size: 9.113px;
          font-style: normal;
          font-weight: var(--semantic-font-weight-body-medium, 500);
          line-height: 11.717px; /* 128.571% */
        }
        .cont_text {
          color: var(--content-primary, #171d2e);
          font-family: 'IBM Plex Mono';
          font-size: 9.113px;
          font-style: normal;
          font-weight: var(--semantic-font-weight-body-medium, 500);
          line-height: 11.717px; /* 128.571% */
          text-transform: uppercase;
        }
      </style>
      <div class="card_container">
        <div class="protection_text_container">
          <div class="category">Destinations</div>
          <div class="protection_title">
            Beach or <br />
            mountains?
          </div>
          <div class="protection_subtitle">
            Wherever you're going, we'll get you there
          </div>
        </div>
        <div class="imagine">
          <div class="destinations_image_container position_image">
            <div class="destinations_image image1"></div>
          </div>
          <div class="destinations_image_container position_image2">
            <div class="destinations_image image2"></div>
          </div>
          <div class="tooltip tooltip_position1">
            <div class="tooltip_content">
              <div class="cont_icon">🙍‍♀️</div>
              <div class="cont_text">Family</div>
            </div>
          </div>
          <div class="tooltip tooltip_position2">
            <div class="tooltip_content">
              <div class="cont_icon">🧭️</div>
              <div class="cont_text">Adventure</div>
            </div>
          </div>
          <div class="tooltip tooltip_position3">
            <div class="tooltip_content">
              <div class="cont_icon">🏝</div>
              <div class="cont_text">Leisure</div>
            </div>
          </div>
          <div class="tooltip tooltip_position4">
            <div class="tooltip_content">
              <div class="cont_icon">🏛</div>
              <div class="cont_text">Culture</div>
            </div>
          </div>
          <div class="tooltip tooltip_position5">
            <div class="tooltip_content">
              <div class="cont_icon">❤️</div>
              <div class="cont_text">Romantic</div>
            </div>
          </div>
        </div>
      </div>
    `
  }
}
customElements.define('slider-card1', SliderCard1)
