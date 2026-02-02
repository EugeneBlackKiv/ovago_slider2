const template = document.createElement('template')
template.innerHTML = `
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
      width: 426px;
      height: 268px;
      position: relative;
      overflow-x: clip;
      box-shadow: -16px 0 16px 0 #fff inset;
      border: 1px solid #fff;
    }
    .margine_transparenta {
      position: absolute;
      top: 0;
      right: -1px;
      width: 35px;
      height: 268px;
      background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, #fff 100%);
      z-index: 10;
    }
    .margine_transparenta2 {
      position: absolute;
      top: 0;
      left: -1px;
      width: 35px;
      height: 268px;
      background: linear-gradient(-90deg, rgba(255, 255, 255, 0) 0%, #fff 100%);
      z-index: 10;
    }
    .graph_position {
      position: absolute;
      top: 91px;
      left: 0px;
    }
    .increase {
      display: flex;
      width: 34.309px;
      height: 34.309px;
      justify-content: center;
      align-items: center;
      aspect-ratio: 1/1;

      border-radius: 107.216px;
      border: 2.144px solid #eb556b;
      background:
        radial-gradient(
          50% 50% at 50% 50%,
          rgba(255, 255, 255, 0.23) 0%,
          rgba(235, 85, 107, 0.23) 100%
        ),
        #fff;
      position: absolute;
      top: 74px;
      left: 156px;
    }
    .drop {
      display: flex;
      width: 34.309px;
      height: 34.309px;
      justify-content: center;
      align-items: center;
      aspect-ratio: 1/1;
      border-radius: 107.216px;
      border: 2.144px solid #5cd144;
      background:
        radial-gradient(
          50% 50% at 50% 50%,
          rgba(255, 255, 255, 0.23) 0%,
          rgba(34, 216, 120, 0.23) 100%
        ),
        #fff;
      position: absolute;
      top: 166px;
      left: 277px;
    }
    .waite {
      display: flex;
      width: 34.309px;
      height: 34.309px;
      justify-content: center;
      align-items: center;
      aspect-ratio: 1/1;

      border-radius: 107.216px;
      border: 2.144px solid #86d3d3;
      background:
        radial-gradient(
          50% 50% at 50% 50%,
          rgba(255, 255, 255, 0.23) 0%,
          rgba(134, 211, 211, 0.23) 100%
        ),
        rgba(255, 255, 255, 1);
      position: absolute;
      top: 116px;
      left: 32px;
      z-index: 20;
    }
    .detali {
      display: inline-flex;
      padding: 8px 12px;
      justify-content: center;
      align-items: center;

      border-radius: 12px;
      background: var(--bg-primary, #fff);

      /* shadow/card */
      box-shadow:
        0 0 2px 0 rgba(23, 29, 46, 0.04),
        0 1px 3px 0 rgba(23, 29, 46, 0.12);

      color: var(--content-secondary, #3a3e4a);
      text-align: center;

      /* Body/XXS/Normal/Default */
      font-family: var(--semantic-font-family-body, Geist);
      font-size: var(--semantic-font-size-body-xxs, 10px);
      font-style: normal;
      font-weight: var(--semantic-font-weight-body-normal, 400);
      line-height: var(--semantic-line-height-body-xxs, 12px); /* 120% */
    }
    .datali_positie1 {
      position: absolute;
      top: 17px;
      left: 98px;
    }
    .datali_positie2 {
      position: absolute;
      top: 215px;
      left: 224px;
    }
  </style>
  <div class="card_container">
    <div class="protection_text_container">
      <div class="category">Protection</div>
      <div class="protection_title">
        Lock the price. <br />
        Fly later.
      </div>
      <div class="protection_subtitle">Plan ahead without pressure</div>
    </div>
    <div class="imagine">
      <svg
        class="graph_position"
        xmlns="http://www.w3.org/2000/svg"
        width="1074"
        height="98"
        viewBox="0 0 1074 98"
        fill="none"
      >
        <path
          d="M1.60815 46.8232H86.2675C106.438 46.8232 116.729 33.1212 122.9 27.0295C134.876 15.2056 148.113 1.6085 170.175 1.60822C194.202 1.60791 208.829 4.06274 235.099 50.6771C258.422 92.0606 275.441 95.6082 298.133 95.6082C320.825 95.6082 325.868 92.0611 344.778 74.3253C376.56 44.5171 391.158 46.8232 429.608 46.8232V46.8282L445.687 46.6082C467.544 46.6082 478.695 32.9714 485.381 26.9086C498.359 15.141 512.702 1.6085 536.608 1.60822C560.514 1.6085 574.857 15.141 587.835 26.9086C594.521 32.9714 605.672 46.6082 627.529 46.6082L643.608 46.8282V46.8232H728.268C748.438 46.8232 758.729 33.1212 764.9 27.0295C776.876 15.2056 790.113 1.6085 812.175 1.60822C836.202 1.60791 850.829 4.06274 877.099 50.6771C900.422 92.0606 917.441 95.6082 940.133 95.6082C962.825 95.6082 967.868 92.0611 986.778 74.3253C1018.56 44.5171 1033.16 46.8232 1071.61 46.8232"
          stroke="url(#paint0_linear_2174_106486)"
          stroke-width="3.21648"
          stroke-linecap="round"
        />
        <defs>
          <linearGradient
            id="paint0_linear_2174_106486"
            x1="413.354"
            y1="1.60822"
            x2="413.354"
            y2="95.1612"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#FC6881" />
            <stop offset="0.150616" stop-color="#F682AC" />
            <stop offset="0.302668" stop-color="#A8A4F2" />
            <stop offset="0.44603" stop-color="#84D5D1" />
            <stop offset="0.702345" stop-color="#8AD5D7" />
            <stop offset="0.845708" stop-color="#ADC92F" />
            <stop offset="1" stop-color="#01D95A" />
          </linearGradient>
        </defs>
      </svg>
      <div class="waite">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
        >
          <path
            d="M10.7227 14.7401V12.9531"
            stroke="#86D3D3"
            stroke-width="2.14432"
            stroke-linecap="round"
          />
          <path
            d="M3.8135 16.835C4.01442 18.3273 5.25048 19.4964 6.75466 19.5656C8.02035 19.6238 9.30608 19.6541 10.722 19.6541C12.1378 19.6541 13.4236 19.6238 14.6893 19.5656C16.1934 19.4965 17.4295 18.3273 17.6304 16.835C17.7615 15.8611 17.8697 14.863 17.8697 13.8466C17.8697 12.8302 17.7615 11.8321 17.6304 10.8582C17.4295 9.36588 16.1934 8.19675 14.6893 8.1276C13.4236 8.06941 12.1378 8.03906 10.722 8.03906C9.30608 8.03906 8.02035 8.06941 6.75465 8.1276C5.25048 8.19675 4.01442 9.36588 3.8135 10.8582C3.68237 11.8321 3.57422 12.8302 3.57422 13.8466C3.57422 14.863 3.68237 15.8611 3.8135 16.835Z"
            stroke="#86D3D3"
            stroke-width="2.14432"
          />
          <path
            d="M6.69922 8.03943V5.80576C6.69922 3.58524 8.4993 1.78516 10.7198 1.78516C12.9403 1.78516 14.7404 3.58524 14.7404 5.80576V8.03943"
            stroke="#86D3D3"
            stroke-width="2.14432"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
      <div class="increase">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
        >
          <path
            d="M16.709 8.79492C17.0544 9.14035 17.0544 9.70047 16.709 10.0459C16.3635 10.391 15.8033 10.3912 15.458 10.0459L11.6074 6.19531L11.6074 18.0928C11.6074 18.5811 11.212 18.9773 10.7236 18.9775C10.2351 18.9775 9.83887 18.5813 9.83887 18.0928L9.83887 6.19434L5.9873 10.0459C5.64185 10.391 5.08164 10.3912 4.73633 10.0459C4.39104 9.70058 4.39126 9.14037 4.73633 8.79492L9.4873 4.04394C9.61411 3.91704 9.7652 3.76518 9.91309 3.65234C10.0891 3.51811 10.3592 3.35948 10.7227 3.35937C11.0864 3.35937 11.3571 3.51804 11.5332 3.65234C11.6071 3.70875 11.6819 3.77498 11.7539 3.84277L11.959 4.04395L16.709 8.79492Z"
            fill="#EB556B"
          />
          <path
            d="M16.709 8.79492C17.0544 9.14035 17.0544 9.70047 16.709 10.0459C16.3635 10.391 15.8033 10.3912 15.458 10.0459L11.6074 6.19531L11.6074 18.0928C11.6074 18.5811 11.212 18.9773 10.7236 18.9775C10.2351 18.9775 9.83887 18.5813 9.83887 18.0928L9.83887 6.19434L5.9873 10.0459C5.64185 10.391 5.08164 10.3912 4.73633 10.0459C4.39104 9.70058 4.39126 9.14037 4.73633 8.79492L9.4873 4.04394C9.61411 3.91704 9.7652 3.76518 9.91309 3.65234C10.0891 3.51811 10.3592 3.35948 10.7227 3.35937C11.0864 3.35937 11.3571 3.51804 11.5332 3.65234C11.6071 3.70875 11.6819 3.77498 11.7539 3.84277L11.959 4.04395L16.709 8.79492Z"
            stroke="black"
            stroke-width="0.428864"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M16.709 8.79492C17.0544 9.14035 17.0544 9.70047 16.709 10.0459C16.3635 10.391 15.8033 10.3912 15.458 10.0459L11.6074 6.19531L11.6074 18.0928C11.6074 18.5811 11.212 18.9773 10.7236 18.9775C10.2351 18.9775 9.83887 18.5813 9.83887 18.0928L9.83887 6.19434L5.9873 10.0459C5.64185 10.391 5.08164 10.3912 4.73633 10.0459C4.39104 9.70058 4.39126 9.14037 4.73633 8.79492L9.4873 4.04394C9.61411 3.91704 9.7652 3.76518 9.91309 3.65234C10.0891 3.51811 10.3592 3.35948 10.7227 3.35937C11.0864 3.35937 11.3571 3.51804 11.5332 3.65234C11.6071 3.70875 11.6819 3.77498 11.7539 3.84277L11.959 4.04395L16.709 8.79492Z"
            stroke="#EB556B"
            stroke-width="0.428864"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
      <div class="drop">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
        >
          <path
            d="M16.709 12.6483C17.0544 12.3029 17.0544 11.7427 16.709 11.3973C16.3635 11.0522 15.8033 11.052 15.458 11.3973L11.6074 15.2479L11.6074 3.35044C11.6074 2.86207 11.212 2.46591 10.7236 2.46567C10.2351 2.46566 9.83887 2.86192 9.83887 3.35044L9.83887 15.2489L5.9873 11.3973C5.64185 11.0522 5.08164 11.052 4.73633 11.3973C4.39104 11.7426 4.39126 12.3028 4.73633 12.6483L9.4873 17.3993C9.61411 17.5262 9.7652 17.678 9.91309 17.7909C10.0891 17.9251 10.3592 18.0837 10.7227 18.0838C11.0864 18.0838 11.3571 17.9252 11.5332 17.7909C11.6071 17.7345 11.6819 17.6682 11.7539 17.6004L11.959 17.3993L16.709 12.6483Z"
            fill="#5BD144"
          />
          <path
            d="M16.709 12.6483C17.0544 12.3029 17.0544 11.7427 16.709 11.3973C16.3635 11.0522 15.8033 11.052 15.458 11.3973L11.6074 15.2479L11.6074 3.35044C11.6074 2.86207 11.212 2.46591 10.7236 2.46567C10.2351 2.46566 9.83887 2.86192 9.83887 3.35044L9.83887 15.2489L5.9873 11.3973C5.64185 11.0522 5.08164 11.052 4.73633 11.3973C4.39104 11.7426 4.39126 12.3028 4.73633 12.6483L9.4873 17.3993C9.61411 17.5262 9.7652 17.678 9.91309 17.7909C10.0891 17.9251 10.3592 18.0837 10.7227 18.0838C11.0864 18.0838 11.3571 17.9252 11.5332 17.7909C11.6071 17.7345 11.6819 17.6682 11.7539 17.6004L11.959 17.3993L16.709 12.6483Z"
            stroke="black"
            stroke-width="0.428864"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M16.709 12.6483C17.0544 12.3029 17.0544 11.7427 16.709 11.3973C16.3635 11.0522 15.8033 11.052 15.458 11.3973L11.6074 15.2479L11.6074 3.35044C11.6074 2.86207 11.212 2.46591 10.7236 2.46567C10.2351 2.46566 9.83887 2.86192 9.83887 3.35044L9.83887 15.2489L5.9873 11.3973C5.64185 11.0522 5.08164 11.052 4.73633 11.3973C4.39104 11.7426 4.39126 12.3028 4.73633 12.6483L9.4873 17.3993C9.61411 17.5262 9.7652 17.678 9.91309 17.7909C10.0891 17.9251 10.3592 18.0837 10.7227 18.0838C11.0864 18.0838 11.3571 17.9252 11.5332 17.7909C11.6071 17.7345 11.6819 17.6682 11.7539 17.6004L11.959 17.3993L16.709 12.6483Z"
            stroke="#5BD144"
            stroke-width="0.428864"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
      <div class="margine_transparenta"></div>
      <div class="margine_transparenta2"></div>
      <div class="detali datali_positie1">
        if the price increase, you pay <br />
        price you lock
      </div>
      <div class="detali datali_positie2">
        if the price drops, you pay <br />
        new, lower price
      </div>
    </div>
  </div>
`

export class SliderCard3 extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.append(template.content.cloneNode(true))
  }
  connectedCallback() {
    this.applyStaggeredAnimation()
  }

  applyStaggeredAnimation() {
    const graphAnimate = this.shadowRoot.querySelector('.graph_position')
    graphAnimate.animate(
      [
        { transform: 'translateX(0)', offset: 0 },
        {
          transform: 'translateX(0)',
          offset: 0.2,
          easing: 'cubic-bezier(0.8,0,0.2,1)',
        },
        {
          transform: 'translateX(-642px)',
          offset: 0.8,
        },
        { transform: 'translateX(-642px)', offset: 1 },
      ],
      {
        duration: 3000,
        iterations: Infinity,
      }
    )

    const increaseAnimate = this.shadowRoot.querySelector('.increase')

    increaseAnimate.animate(
      [
        { transform: 'scale(1) translateX(0)', opacity: 1, offset: 0 },
        {
          transform: 'scale(1) translateX(0)',
          opacity: 1,
          offset: 0.2,
          easing: 'cubic-bezier(.75,0,1,0.6)',
        },
        {
          transform: 'scale(0.6) translateX(-124px)',
          opacity: 0,
          offset: 0.4,
        },
        {
          transform: 'scale(1.8) translateX(0)',
          opacity: 0,
          offset: 0.61,
          easing: 'cubic-bezier(0.8,0,0.2,1)',
        },
        { transform: 'scale(1) translateX(0)', opacity: 1, offset: 1 },
      ],
      {
        duration: 3000,
        iterations: Infinity,
      }
    )

    const dropAnimate = this.shadowRoot.querySelector('.drop')

    dropAnimate.animate(
      [
        { transform: 'scale(1) translateX(0)', opacity: 1, offset: 0 },
        {
          transform: 'scale(1) translateX(0)',
          opacity: 1,
          offset: 0.2,
          easing: 'cubic-bezier(.75,0,1,0.6)',
        },
        {
          transform: 'scale(0.6) translateX(-124px)',
          opacity: 0,
          offset: 0.4,
        },
        {
          transform: 'scale(1.8) translateX(0)',
          opacity: 0,
          offset: 0.81,
          easing: 'cubic-bezier(0.8,0,0.2,1)',
        },
        { transform: 'scale(1) translateX(0)', opacity: 1, offset: 1 },
      ],
      {
        duration: 3000,
        iterations: Infinity,
      }
    )

    const waiteAnimate = this.shadowRoot.querySelector('.waite')

    waiteAnimate.animate(
      [
        { transform: 'scale(1) translateX(0)', opacity: 1, offset: 0 },
        {
          transform: 'scale(1) translateX(0)',
          opacity: 1,
          offset: 0.2,
          easing: 'cubic-bezier(.75,0,1,0.6)',
        },
        {
          transform: 'scale(0.6) translateX(-124px)',
          opacity: 0,
          offset: 0.4,
        },
        {
          transform: 'scale(1.8) translateX(0)',
          opacity: 0,
          offset: 0.71,
          easing: 'cubic-bezier(0.8,0,0.2,1)',
        },
        { transform: 'scale(1) translateX(0)', opacity: 1, offset: 1 },
      ],
      {
        duration: 3000,
        iterations: Infinity,
      }
    )

    const datali1_Animate = this.shadowRoot.querySelector('.datali_positie1')

    datali1_Animate.animate(
      [
        { transform: 'scale(1) translateX(0)', opacity: 1, offset: 0 },
        {
          transform: 'scale(1) translateX(0)',
          opacity: 1,
          offset: 0.2,
          easing: 'cubic-bezier(.75,0,1,0.6)',
        },
        {
          transform: 'scale(0.6) translateX(-124px)',
          opacity: 0,
          offset: 0.4,
        },
        {
          transform: 'scale(0.6) translateX(0)',
          opacity: 0,
          offset: 0.71,
          easing: 'cubic-bezier(0.5,0,0.5,1)',
        },
        {
          transform: 'scale(1.1) translateX(0)',
          opacity: 1,
          offset: 0.85,
          easing: 'cubic-bezier(0.5,0,0.5,1)',
        },
        { transform: 'scale(1) translateX(0)', opacity: 1, offset: 1 },
      ],
      {
        duration: 3000,
        iterations: Infinity,
      }
    )

    const datali2_Animate = this.shadowRoot.querySelector('.datali_positie2')

    datali2_Animate.animate(
      [
        { transform: 'scale(1) translateX(0)', opacity: 1, offset: 0 },
        {
          transform: 'scale(1) translateX(0)',
          opacity: 1,
          offset: 0.2,
          easing: 'cubic-bezier(.75,0,1,0.6)',
        },
        {
          transform: 'scale(0.6) translateX(-124px)',
          opacity: 0,
          offset: 0.4,
        },
        {
          transform: 'scale(0.6) translateX(0)',
          opacity: 0,
          offset: 0.91,
          easing: 'cubic-bezier(0.5,0,0.5,1)',
        },
        {
          transform: 'scale(1.1) translateX(0)',
          opacity: 1,
          offset: 0.95,
          easing: 'cubic-bezier(0.5,0,0.5,1)',
        },
        { transform: 'scale(1) translateX(0)', opacity: 1, offset: 1 },
      ],
      {
        duration: 3000,
        iterations: Infinity,
      }
    )
  }
}
customElements.define('slider-card3', SliderCard3)
