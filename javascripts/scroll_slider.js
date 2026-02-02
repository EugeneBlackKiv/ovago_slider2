import './slider_card1.js'
import './slider_card2.js'
import './slider_card3.js'
import './slider_card4.js'
import './slider_card5.js'
import './slider_card6.js'
import './slider_card7.js'
export class ScrollSlider extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.innerHTML = `
      <style>
        .wrapper {
          height: 400vh;

          /* TIMELINE AICI */
          view-timeline-name: --scroll-tl;
          view-timeline-axis: block;
          /*border: 3px solid black;*/
        }

        .sticky {
          padding-top: 120px;
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
        }

        .box {
          padding-top: 84px;
          height: 564px;
          width: 3668px;
          display: flex;
          gap: 32px;
          padding-left: 240px;
          
          --box-width: 3668px;
          transform: translateX(0);

          animation: move linear forwards;
          animation-timeline: --scroll-tl;
          animation-range: contain 0% contain 100%;
        }
        .card {
          height: 564px;
          width: 428px;
          background: linear-gradient(180deg, #ceefff 0%, #f9bfff 100%);
          border-radius: 40px;
        }

        @keyframes move {
          to {
            /*transform: translateX(calc(-100% + 100vw));*/
            transform: translateX(calc(-1 * (var(--box-width) - 100vw)));
          }
        }
        .space {
          height: 48vh;
        }
        .titlul{
          padding-left: 240px;
          color: #0A0D15;
  
          /* Display/LG/Heavy/Default */
          font-family: var(--semantic-font-family-title, Geist);
          font-size: var(--semantic-font-size-display-lg, 56px);
          font-style: normal;
          font-weight: var(--semantic-font-weight-display-heavy, 700);
          line-height: var(--semantic-line-height-display-lg, 64px); /* 114.286% */
          letter-spacing: -1.12px;
        }
        .punct{
          color: #7C8BFD;
  
          /* Display/LG/Heavy/Default */
          font-family: var(--semantic-font-family-title, Geist);
          font-size: var(--semantic-font-size-display-lg, 56px);
          font-style: normal;
          font-weight: var(--semantic-font-weight-display-heavy, 700);
          line-height: var(--semantic-line-height-display-lg, 64px);
          letter-spacing: -1.12px;
        }
      </style>
      <div class="space"></div>
      <div class="titlul">Scroll down</div>
      <div class="space"></div>
      <div class="wrapper">
        <div class="sticky">
        <div class="titlul">Get to know Ovago<span class="punct">.</span></div>
          <div class="box">
            <slider-card1></slider-card1>
            <slider-card2></slider-card2>
            <slider-card3></slider-card3>
            <slider-card4></slider-card4>
            <slider-card5></slider-card5>
            <slider-card6></slider-card6>
            <slider-card7></slider-card7>
          </div>
        </div>
      </div>
      <div class="space"></div>
      <div class="titlul">Scroll up</div>
      <div class="space"></div>
      
    `
  }
}
customElements.define('scroll-slider', ScrollSlider)
