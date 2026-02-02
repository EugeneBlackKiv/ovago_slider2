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
      display: flex;
      padding: 56px 22px 22.96px 22px;
      justify-content: center;
      align-items: center;
      flex: 1 0 0;
      align-self: stretch;
    }
    .calendar_container {
      display: flex;
      width: 100%;
      flex-direction: column;
      align-items: flex-start;
      gap: 7.584px;
      flex-shrink: 0;
    }
    .calendar_header {
      position: relative;
      display: flex;
      width: 100%;
      height: 40px;
      align-items: center;
      justify-content: center;

      color: var(--content-primary, #171d2e);
      text-align: center;
      font-family: Geist;
      font-size: 15.168px;
      font-style: normal;
      font-weight: 500;
      line-height: 18.959px; /* 125% */
    }
    .calendar_day_week {
      display: flex;
      flex-direction: row;
      width: 100%;
      align-items: flex-start;
    }
    .day_week {
      height: 15.168px;
      justify-content: center;
      flex: 1 0 0;

      color: var(--content-tertiary, #555b6d);
      text-align: center;
      font-family: Geist;
      font-size: 12.324px;
      font-style: normal;
      font-weight: 400;
      line-height: 15.168px; /* 123.077% */
    }
    .calendar_month {
      display: flex;
      width: 318.519px;
      min-width: 265.433px;
      flex-direction: column;
      align-items: flex-start;
      gap: 3.792px;
    }
    .calendar_row {
      display: flex;
      align-items: center;
      gap: 8.349px;
    }
    .calendar_day {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 37.9px;
      width: 37.9px;
      gap: 7.584px;

      border-radius: 104.364px;

      text-align: center;
      font-family: Geist;
      font-size: 13.272px;
      font-style: normal;
      font-weight: 500;
      line-height: 17.064px; /* 128.571% */
    }
    .calendar_day_text {
      color: #000;
      z-index: 3;
    }
    .animatie {
      height: 37.9px;
      width: 37.9px;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: #fff;
      opacity: 0;
      border-radius: 50%;
    }
    .arow {
      position: absolute;
      top: 0;
      right: 0;
    }
  </style>
  <div class="card_container">
    <div class="protection_text_container">
      <div class="category">Savings</div>
      <div class="protection_title">Cheapest day to fly</div>
      <div class="protection_subtitle">
        Our smart calendar finds the sweet spot — so you always fly for less
      </div>
    </div>
    <div class="imagine">
      <div class="calendar_container">
        <div class="calendar_header">
          December 2026
          <svg
            class="arow"
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M17.9582 13.8098C18.2359 13.5321 18.6861 13.5321 18.9637 13.8098L23.9812 18.8273C23.9889 18.835 23.9966 18.8427 24.0043 18.8504C24.1419 18.9879 24.2906 19.1365 24.3992 19.2788C24.5265 19.4456 24.6635 19.6843 24.6635 20.0004C24.6635 20.3165 24.5265 20.5552 24.3992 20.7219C24.2906 20.8643 24.1419 21.0129 24.0043 21.1504C23.9966 21.1581 23.9889 21.1658 23.9812 21.1734L18.9637 26.191C18.6861 26.4686 18.2359 26.4686 17.9582 26.191C17.6806 25.9133 17.6806 25.4632 17.9582 25.1855L22.9758 20.168C23.0422 20.1016 23.096 20.0477 23.1418 20.0004C23.096 19.9531 23.0422 19.8992 22.9758 19.8328L17.9582 14.8153C17.6806 14.5376 17.6806 14.0875 17.9582 13.8098Z"
              fill="#3A3E4A"
            />
          </svg>
        </div>
        <div class="calendar_day_week">
          <div class="day_week">Su</div>
          <div class="day_week">Mo</div>
          <div class="day_week">Tu</div>
          <div class="day_week">We</div>
          <div class="day_week">Th</div>
          <div class="day_week">Fr</div>
          <div class="day_week">Sa</div>
        </div>
        <div class="calendar_month">
          <div class="calendar_row">
            <div id="a1" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">1</div>
            </div>
            <div id="a2" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">2</div>
            </div>
            <div id="a3" class="calendar_day">
              <div class="animatie  "></div>
              <div class="calendar_day_text">3</div>
            </div>
            <div class="calendar_day">4</div>
            <div class="calendar_day">5</div>
            <div class="calendar_day">6</div>
            <div class="calendar_day">7</div>
          </div>
          <div class="calendar_row">
            <div id="a8" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">8</div>
            </div>
            <div id="a9" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">9</div>
            </div>
            <div id="a10" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">10</div>
            </div>
            <div id="a11" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">11</div>
            </div>
            <div id="a12" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">12</div>
            </div>
            <div id="a13" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">13</div>
            </div>
            <div id="a14" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">14</div>
            </div>
          </div>
          <div class="calendar_row">
            <div class="calendar_day">15</div>
            <div class="calendar_day">16</div>
            <div class="calendar_day">17</div>
            <div id="a18" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">18</div>
            </div>
            <div id="a19" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">19</div>
            </div>
            <div id="a20" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">20</div>
            </div>
            <div id="a21" class="calendar_day">
              <div class="animatie"></div>
              <div class="calendar_day_text">21</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
`

export class SliderCard5 extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.append(template.content.cloneNode(true))
  }
  connectedCallback() {
    this.applyStaggeredAnimation()
  }

  applyStaggeredAnimation() {
    // selectăm toate zilele animate din calendar
    // Creez masivul cu obiecte
    const dateAnim = [
      {
        id: 1,
        color: 'red',
      },
      {
        id: 2,
        color: 'orange',
      },
      {
        id: 3,
        color: 'orange',
      },
      {
        id: 8,
        color: 'red',
      },
      {
        id: 9,
        color: 'orange',
      },
      {
        id: 11,
        color: 'orange',
      },
      {
        id: 12,
        color: 'red',
      },
      {
        id: 13,
        color: 'red',
      },
      {
        id: 14,
        color: 'red',
      },
      {
        id: 18,
        color: 'red',
      },
      {
        id: 19,
        color: 'orange',
      },
      {
        id: 20,
        color: 'orange',
      },
      {
        id: 21,
        color: 'orange',
      },
      {
        id: 10,
        color: 'green',
      },
    ]
    for (let i = 0; i < dateAnim.length; i++) {
      const dataCalendar = this.shadowRoot.getElementById(`a${dateAnim[i].id}`)
      const cerc = dataCalendar.querySelector('.animatie')
      const text = dataCalendar.querySelector('.calendar_day_text')

      console.log(dateAnim[i].id, dateAnim[i].color, cerc, text)

      // variabile pentru controlul animatiei
      const delayMain = 90 // ms

      const appear = 180 // ms
      const stay = 3000 // ms
      const disappear = 180 // ms
      const pause = 3000

      const total = appear + stay + disappear + pause

      const appearEnd = appear / total
      const stayEnd = (appear + stay) / total
      const disappearEnd = (appear + stay + disappear) / total
      console.log(appearEnd, stayEnd)

      if (dateAnim[i].color === 'red') {
        cerc.animate(
          [
            {
              transform: 'translate(-50%, -50%) scale(1.4)',
              opacity: 0,
              background: '#EB556B',
              easing: 'cubic-bezier(.62,0,1,.62)',
              offset: 0,
            },
            {
              transform: 'translate(-50%, -50%) scale(1)',
              opacity: 1,
              background: '#EB556B',
              offset: appearEnd,
            },
            {
              transform: 'translate(-50%, -50%) scale(1)',
              opacity: 1,
              background: '#EB556B',
              easing: 'cubic-bezier(.62,0,1,.62)',
              offset: stayEnd,
            },
            {
              transform: 'translate(-50%, -50%) scale(0.6)',
              opacity: 0,
              background: '#EB556B',
              offset: disappearEnd,
            },
            {
              transform: 'translate(-50%, -50%) scale(0.6)',
              opacity: 0,
              background: '#EB556B',
              offset: 1,
            },
          ],
          {
            delay: i * delayMain,
            duration: total,
            fill: 'forwards',
            iterations: Infinity,
          }
        )
        text.animate(
          [
            {
              color: '#000',
              offset: 0,
            },
            {
              color: '#fff',
              offset: appearEnd,
            },
            {
              color: '#fff',
              offset: stayEnd,
            },
            {
              color: '#000',
              offset: disappearEnd,
            },
            {
              color: '#000',
              offset: 1,
            },
          ],
          {
            delay: i * delayMain,
            duration: total,
            fill: 'forwards',
            iterations: Infinity,
          }
        )
      } else if (dateAnim[i].color === 'orange') {
        cerc.animate(
          [
            {
              transform: 'translate(-50%, -50%) scale(1.4)',
              opacity: 0,
              background: '#F9850F',
              offset: 0,
            },
            {
              transform: 'translate(-50%, -50%) scale(1)',
              opacity: 1,
              background: '#F9850F',
              offset: appearEnd,
            },
            {
              transform: 'translate(-50%, -50%) scale(1)',
              opacity: 1,
              background: '#F9850F',
              offset: stayEnd,
            },
            {
              transform: 'translate(-50%, -50%) scale(0.6)',
              opacity: 0,
              background: '#F9850F',
              offset: disappearEnd,
            },
            {
              transform: 'translate(-50%, -50%) scale(0.6)',
              opacity: 0,
              background: '#F9850F',
              offset: 1,
            },
          ],
          {
            delay: i * delayMain,
            duration: total,
            fill: 'forwards',
            iterations: Infinity,
          }
        )
        text.animate(
          [
            {
              color: '#000',
              offset: 0,
            },
            {
              color: '#fff',
              offset: appearEnd,
            },
            {
              color: '#fff',
              offset: stayEnd,
            },
            {
              color: '#000',
              offset: disappearEnd,
            },
            {
              color: '#000',
              offset: 1,
            },
          ],
          {
            delay: i * delayMain,
            duration: total,
            fill: 'forwards',
            iterations: Infinity,
          }
        )
      } else if (dateAnim[i].color === 'green') {
        //#40A0A0
        cerc.animate(
          [
            {
              transform: 'translate(-50%, -50%) scale(2.2)',
              opacity: 0,
              background: '#40A0A0',
              offset: 0,
            },
            {
              transform: 'translate(-50%, -50%) scale(1)',
              opacity: 1,
              background: '#40A0A0',
              offset: appearEnd,
            },
            {
              transform: 'translate(-50%, -50%) scale(1)',
              opacity: 1,
              background: '#40A0A0',
              offset: stayEnd,
            },
            {
              transform: 'translate(-50%, -50%) scale(0.6)',
              opacity: 0,
              background: '#40A0A0',
              offset: disappearEnd,
            },
            {
              transform: 'translate(-50%, -50%) scale(0.6)',
              opacity: 0,
              background: '#40A0A0',
              offset: 1,
            },
          ],
          {
            delay: i * (delayMain * 1.7),
            duration: total,
            fill: 'forwards',
            iterations: Infinity,
          }
        )
        text.animate(
          [
            {
              color: '#000',
              offset: 0,
            },
            {
              color: '#fff',
              offset: appearEnd,
            },
            {
              color: '#fff',
              offset: stayEnd,
            },
            {
              color: '#000',
              offset: disappearEnd,
            },
            {
              color: '#000',
              offset: 1,
            },
          ],
          {
            delay: i * (delayMain * 1.7),
            duration: total,
            fill: 'forwards',
            iterations: Infinity,
          }
        )
      }
    }
  }
}
customElements.define('slider-card5', SliderCard5)
