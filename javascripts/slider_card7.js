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
        .scale_position {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
        }
        .gradient_right {
          position: absolute;
          top: 0;
          right: 0;
          width: 136px;
          height: 244px;
          background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0) 1.94%,
            rgba(255, 255, 255, 0.9) 66.57%,
            #fff 90.83%
          );
          z-index: 10;
        }
        .gradient_left {
          position: absolute;
          top: 0;
          left: 0;
          width: 136px;
          height: 244px;
          background: linear-gradient(
            -90deg,
            rgba(255, 255, 255, 0) 1.94%,
            rgba(255, 255, 255, 0.9) 66.57%,
            #fff 90.83%
          );
          z-index: 10;
        }
        .chart_labels {
          display: flex;
          width: 1284px;
          padding-top: 1px;
          align-items: center;
          border-top: 1px solid #000;
        }
        .mo {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          flex: 1 0 0;
        }
        .wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          align-self: stretch;
        }
        .label {
          width: 100%;
          color: var(--content-secondary, #3a3e4a);
          text-align: center;
          font-family: Geist;
          font-size: 11.344px;
          font-style: normal;
          font-weight: 400;
          line-height: 13.613px; /* 120% */
        }
        @keyframes animatie_graph1 {
          0% {
            transform: translateX(0);
          }
          20% {
            transform: translateX(0);
          }
          80% {
            transform: translateX(-856px);
          }
          100% {
            transform: translateX(-856px);
          }
        }
        .chart {
          display: flex;
          flex-direction: column;
          position: absolute;
          left: 0;
          bottom: 8px;
          animation: animatie_graph1 6s cubic-bezier(0.8, 0, 0.2, 1) infinite;
        }
        .line_position{
          position: absolute;
          bottom: 32px;
          left: 70px;
          z-index: 10;
        }
        @keyframes animatie_point1 {
          0% {
            transform: translateY(0);
          }
          20% {
            transform: translateY(0);
          }
          37% {
            transform: translateY(-5px);
          }
          40% {
            transform: translateY(5px);
          }
          42% {
            transform: translateY(-35px);
          }
          45% {
            transform: translateY(-48px);
          }
          46% {
            transform: translateY(-40px);
          }
          47% {
            transform: translateY(-40px);
          }
          52% {
            transform: translateY(-48px);
          }
          55% {
            transform: translateY(5px);
          }
          60% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(0);
          }
        }
        .point_position{
          position: absolute;
          bottom: 77px;
          left: 63px;
          z-index: 11;
          animation: animatie_point1 6s cubic-bezier(0.8, 0, 0.2, 1) infinite;
        }
      </style>
      <div class="card_container">
        <div class="protection_text_container">
          <div class="category">price insights</div>
          <div class="protection_title">
            See when to book. <br />
            Save every time
          </div>
          <div class="protection_subtitle">
            Our data shows the best moment <br />
            to grab the lowest fare
          </div>
        </div>
        <div class="imagine">
          <svg
            class="scale_position"
            width="272"
            height="74"
            viewBox="0 0 272 74"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_3496_14548)">
              <rect
                y="40.8359"
                width="90.7554"
                height="5.67221"
                rx="2.83611"
                fill="#40A0A0"
              />
              <rect
                x="95.293"
                y="40.8359"
                width="80.4818"
                height="5.67221"
                rx="2.83611"
                fill="#F38516"
              />
              <rect
                x="180.312"
                y="40.8359"
                width="90.7554"
                height="5.67221"
                rx="2.83611"
                fill="#EB556B"
              />
            </g>
            <rect
              x="31.6172"
              width="27.1511"
              height="26.0755"
              rx="6.16949"
              fill="#40A0A0"
            />
            <path
              d="M44.717 18.7884V6.43398H45.772V18.7884H44.717ZM45.3555 17.7334C44.5874 17.7334 43.9211 17.5946 43.3566 17.317C42.7921 17.0301 42.3433 16.6368 42.0101 16.137C41.6862 15.6373 41.4965 15.0589 41.441 14.4019L42.9541 14.3186C43.0096 14.7628 43.1392 15.1422 43.3427 15.4569C43.5463 15.7622 43.8147 15.9982 44.1479 16.1648C44.4903 16.3221 44.9021 16.4008 45.3833 16.4008C45.7997 16.4008 46.156 16.3499 46.4522 16.2481C46.7483 16.137 46.9704 15.9797 47.1185 15.7761C47.2758 15.5725 47.3545 15.318 47.3545 15.0127C47.3545 14.735 47.2897 14.4944 47.1601 14.2908C47.0306 14.078 46.7807 13.8836 46.4105 13.7078C46.0404 13.5227 45.499 13.3469 44.7864 13.1803C44.0183 12.9952 43.4029 12.787 42.9402 12.5557C42.4775 12.3243 42.1443 12.042 41.9407 11.7089C41.7464 11.3665 41.6492 10.9408 41.6492 10.4318C41.6492 9.88581 41.7834 9.40459 42.0518 8.98815C42.3202 8.56245 42.6996 8.23393 43.1901 8.00257C43.6898 7.76196 44.2867 7.64165 44.9807 7.64165C45.7211 7.64165 46.3504 7.77584 46.8686 8.04421C47.3961 8.31259 47.8125 8.68276 48.1179 9.15472C48.4233 9.62669 48.613 10.1681 48.6871 10.7788L47.174 10.8621C47.1277 10.5012 47.0121 10.1773 46.827 9.89043C46.6511 9.60355 46.4059 9.38145 46.0913 9.22413C45.7766 9.05755 45.3972 8.97426 44.953 8.97426C44.3977 8.97426 43.9582 9.10382 43.6343 9.36294C43.3104 9.62206 43.1484 9.96447 43.1484 10.3902C43.1484 10.6678 43.2132 10.8991 43.3427 11.0842C43.4816 11.2693 43.7175 11.4313 44.0507 11.5701C44.3931 11.7089 44.8789 11.8523 45.5082 12.0004C46.3411 12.1947 47.0028 12.4307 47.4933 12.7083C47.9837 12.9767 48.3354 13.296 48.5483 13.6662C48.7611 14.0363 48.8675 14.4574 48.8675 14.9294C48.8675 15.5031 48.7195 16.0029 48.4233 16.4286C48.1272 16.845 47.7154 17.1689 47.1879 17.4002C46.6604 17.6224 46.0496 17.7334 45.3555 17.7334Z"
              fill="white"
            />
            <path
              d="M45.9801 24.9922L40.3079 24.9922L45.9801 29.53L51.6523 24.9922L45.9801 24.9922Z"
              fill="#40A0A0"
            />
            <defs>
              <clipPath id="clip0_3496_14548">
                <rect
                  y="40.8359"
                  width="271.068"
                  height="5.67221"
                  rx="2.83611"
                  fill="white"
                />
              </clipPath>
            </defs>
          </svg>
          <svg class="point_position" xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
            <circle cx="8.05746" cy="8.05746" r="6.92237" fill="white" stroke="#171D2E" stroke-width="2.26888"/>
          </svg>
          <svg
          class="line_position"
            width="2"
            height="109"
            viewBox="0 0 2 109"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line
              x1="0.567221"
              y1="-2.4794e-08"
              x2="0.567226"
              y2="109.006"
              stroke="#171D2E"
              stroke-width="1.13444"
              stroke-dasharray="3.33 3.33"
            />
          </svg>
          <div class="gradient_right"></div>
          <div class="chart">
            <svg
              width="1287"
              height="112"
              viewBox="0 0 1287 112"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1238.44 17.0232L1264.02 21.7771L1285.13 2.57593V111.859H1.13477V56.0066L21.2842 61.5085L48.6455 46.4978L82.3438 58.6697L108.339 54.1042L131.485 48.4001L159.504 60.7605L186.305 27.4822H215.542L239.907 0.859131L272.799 18.9246L293.509 13.2195L326.401 15.1208L353.202 0.859131L382.439 17.0232L408.022 21.7771L429.135 2.57593L450.247 21.7771L475.83 17.0232L505.067 0.859131L531.868 15.1208L564.761 13.2195L585.471 18.9246L618.362 0.859131L642.728 27.4822H671.965L698.766 60.7605L726.784 48.4001L749.931 54.1042L775.926 58.6697L809.624 46.4978L836.985 61.5085L857.135 56.0066L877.284 61.5085L904.646 46.4978L938.344 58.6697L964.339 54.1042L987.485 48.4001L1015.5 60.7605L1042.3 27.4822H1071.54L1095.91 0.859131L1128.8 18.9246L1149.51 13.2195L1182.4 15.1208L1209.2 0.859131L1238.44 17.0232Z"
                fill="#EAF7F7"
              />
              <path
                d="M1285.13 2.57593L1264.76 21.1089C1264.29 21.5299 1263.66 21.71 1263.05 21.5957L1238.76 17.0824C1238.55 17.0432 1238.34 16.9702 1238.16 16.8664L1210.15 1.38405C1209.56 1.05664 1208.84 1.05089 1208.24 1.36878L1182.9 14.8574C1182.57 15.0297 1182.21 15.1097 1181.84 15.0885L1149.84 13.2385C1149.62 13.2259 1149.4 13.249 1149.19 13.307L1129.58 18.709C1129.08 18.8472 1128.54 18.7844 1128.09 18.5338L1097.28 1.61561C1096.48 1.17161 1095.47 1.33797 1094.85 2.01833L1072.14 26.8324C1071.76 27.2464 1071.22 27.4822 1070.66 27.4822H1043.26C1042.66 27.4822 1042.08 27.7563 1041.7 28.2277L1016.47 59.5662C1015.9 60.2707 1014.93 60.5067 1014.1 60.1415L988.109 48.6753C987.705 48.4969 987.253 48.4575 986.823 48.5633L964.339 54.1042L938.868 58.5776C938.525 58.6379 938.171 58.6073 937.843 58.4888L905.495 46.8046C904.955 46.6096 904.357 46.656 903.854 46.9322L877.993 61.1197C877.538 61.3691 877.005 61.4322 876.504 61.2956L857.662 56.1504C857.317 56.0563 856.953 56.0563 856.608 56.1504L837.765 61.2956C837.265 61.4322 836.731 61.3691 836.277 61.1197L810.416 46.9322C809.912 46.656 809.315 46.6096 808.775 46.8046L776.427 58.4888C776.098 58.6073 775.745 58.6379 775.401 58.5776L749.931 54.1042L727.446 48.5633C727.017 48.4575 726.565 48.4969 726.16 48.6753L700.169 60.1415C699.341 60.5067 698.371 60.2707 697.804 59.5662L672.565 28.2277C672.186 27.7563 671.613 27.4822 671.008 27.4822H643.608C643.047 27.4822 642.512 27.2464 642.133 26.8324L619.423 2.01833C618.801 1.33797 617.793 1.17161 616.985 1.61561L586.182 18.5338C585.726 18.7844 585.19 18.8472 584.688 18.709L565.078 13.307C564.868 13.249 564.65 13.2259 564.432 13.2385L532.428 15.0885C532.062 15.1097 531.697 15.0297 531.373 14.8574L506.025 1.36878C505.428 1.05089 504.71 1.05664 504.118 1.38405L476.114 16.8664C475.926 16.9702 475.722 17.0432 475.511 17.0824L451.223 21.5957C450.608 21.71 449.975 21.5299 449.512 21.1089L430.48 3.79977C429.717 3.1059 428.552 3.1059 427.789 3.79977L408.757 21.1089C408.294 21.5299 407.661 21.71 407.046 21.5957L382.758 17.0824C382.547 17.0432 382.344 16.9702 382.156 16.8664L354.152 1.38405C353.559 1.05664 352.842 1.05089 352.244 1.36878L326.896 14.8574C326.573 15.0297 326.208 15.1097 325.841 15.0885L293.838 13.2385C293.62 13.2259 293.401 13.249 293.191 13.307L273.581 18.709C273.08 18.8472 272.544 18.7844 272.087 18.5338L241.285 1.61561C240.476 1.17161 239.469 1.33797 238.846 2.01833L216.137 26.8324C215.758 27.2464 215.222 27.4822 214.661 27.4822H187.262C186.657 27.4822 186.084 27.7563 185.704 28.2277L160.466 59.5662C159.898 60.2707 158.929 60.5067 158.101 60.1415L132.109 48.6753C131.705 48.4969 131.253 48.4575 130.823 48.5633L108.339 54.1042L82.8683 58.5776C82.5246 58.6379 82.1711 58.6073 81.8429 58.4888L49.495 46.8046C48.9549 46.6096 48.3571 46.656 47.8536 46.9322L21.993 61.1197C21.5383 61.3691 21.0045 61.4322 20.5042 61.2956L1.13477 56.0066"
                stroke="#86D3D3"
                stroke-width="2.26888"
                stroke-linecap="round"
              />
            </svg>
            <div class="chart_labels">
              <div class="mo">
                <div class="wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1"
                    height="6"
                    viewBox="0 0 1 6"
                    fill="none"
                  >
                    <path
                      d="M0.340332 0.340332V5.16361"
                      stroke="#73798C"
                      stroke-width="0.680665"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <div class="label">Jan 22</div>
              </div>
              <div class="mo">
                <div class="wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1"
                    height="6"
                    viewBox="0 0 1 6"
                    fill="none"
                  >
                    <path
                      d="M0.340332 0.340332V5.16361"
                      stroke="#73798C"
                      stroke-width="0.680665"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <div class="label">Feb 22</div>
              </div>
              <div class="mo">
                <div class="wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1"
                    height="6"
                    viewBox="0 0 1 6"
                    fill="none"
                  >
                    <path
                      d="M0.340332 0.340332V5.16361"
                      stroke="#73798C"
                      stroke-width="0.680665"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <div class="label">Mar 22</div>
              </div>
              <div class="mo">
                <div class="wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1"
                    height="6"
                    viewBox="0 0 1 6"
                    fill="none"
                  >
                    <path
                      d="M0.340332 0.340332V5.16361"
                      stroke="#73798C"
                      stroke-width="0.680665"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <div class="label">Apr 22</div>
              </div>
              <div class="mo">
                <div class="wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1"
                    height="6"
                    viewBox="0 0 1 6"
                    fill="none"
                  >
                    <path
                      d="M0.340332 0.340332V5.16361"
                      stroke="#73798C"
                      stroke-width="0.680665"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <div class="label">May 22</div>
              </div>
              <div class="mo">
                <div class="wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1"
                    height="6"
                    viewBox="0 0 1 6"
                    fill="none"
                  >
                    <path
                      d="M0.340332 0.340332V5.16361"
                      stroke="#73798C"
                      stroke-width="0.680665"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <div class="label">Jun 22</div>
              </div>
              <div class="mo">
                <div class="wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1"
                    height="6"
                    viewBox="0 0 1 6"
                    fill="none"
                  >
                    <path
                      d="M0.340332 0.340332V5.16361"
                      stroke="#73798C"
                      stroke-width="0.680665"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <div class="label">Jul 22</div>
              </div>
              <div class="mo">
                <div class="wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1"
                    height="6"
                    viewBox="0 0 1 6"
                    fill="none"
                  >
                    <path
                      d="M0.340332 0.340332V5.16361"
                      stroke="#73798C"
                      stroke-width="0.680665"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <div class="label">Aug 22</div>
              </div>
              <div class="mo">
                <div class="wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1"
                    height="6"
                    viewBox="0 0 1 6"
                    fill="none"
                  >
                    <path
                      d="M0.340332 0.340332V5.16361"
                      stroke="#73798C"
                      stroke-width="0.680665"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <div class="label">Jan 22</div>
              </div>
              <div class="mo">
                <div class="wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1"
                    height="6"
                    viewBox="0 0 1 6"
                    fill="none"
                  >
                    <path
                      d="M0.340332 0.340332V5.16361"
                      stroke="#73798C"
                      stroke-width="0.680665"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <div class="label">Feb 22</div>
              </div>
              <div class="mo">
                <div class="wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1"
                    height="6"
                    viewBox="0 0 1 6"
                    fill="none"
                  >
                    <path
                      d="M0.340332 0.340332V5.16361"
                      stroke="#73798C"
                      stroke-width="0.680665"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <div class="label">Mar 22</div>
              </div>
              <div class="mo">
                <div class="wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1"
                    height="6"
                    viewBox="0 0 1 6"
                    fill="none"
                  >
                    <path
                      d="M0.340332 0.340332V5.16361"
                      stroke="#73798C"
                      stroke-width="0.680665"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
                <div class="label">Apr 22</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `

export class SliderCard7 extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.append(template.content.cloneNode(true))
  }
}
customElements.define('slider-card7', SliderCard7)
