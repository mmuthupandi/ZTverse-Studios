import React from 'react';
import parse from 'html-react-parser';

const html = `
<section class="section w">
<div class="w-layout-blockcontainer container padding-0 container-padding-0 w-container">
<div class="padding-global padding-none">
<div class="style-guide-content-wrapper">
<div class="style-guide-top-section">
<div class="section-sub-content center">
<div class="hero-tag-wrapper" data-w-id="85611070-7c24-af71-08bb-8f4da1778f40" hero="tag" style="opacity:0">
<div class="section-tag-left">
<div class="text-regular white-500">Introducing</div>
</div>
<div class="section-tag-right">
<div class="text-regular tomato-500">Lamatic 3</div>
<div class="tomato-aro-icon-block"><img alt="" class="tomato-aro-icon v1" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829428_Tomato%20Aro%20Icon.svg" style="-webkit-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)"><img alt="" class="tomato-aro-icon v2" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829428_Tomato%20Aro%20Icon.svg" style="-webkit-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)">
</div>
</div>
</div>
<div class="section-sub-title-block" data-w-id="22bddfec-2594-19e6-81af-8a55c2a64b0b" style="opacity:0">
<h1 class="section-sub-title" hero="Title">Style Guide Flow</h1>
</div>
<div class="section-short-text-block" data-w-id="22bddfec-2594-19e6-81af-8a55c2a64b0e" style="opacity:0">
<p class="text-regular" hero="Short-Text">Instructions for using the basic template sections and
                      tags are provided within the template’s default style. </p>
</div>
</div>
</div>
<div class="style-guide-content-wrap">
<div class="style-guide-color-block">
<div class="color-text" data-w-id="c728f5b3-193d-e508-f798-4bd16deca6e5" style="opacity:0">Colors
                  </div>
<div class="style-guide-color-grid">
<div class="style-guide-color-card" data-w-id="ef48694b-c246-d6fc-effb-0d994a60c8ed" style="opacity:0">
<div class="style-guide-flex">
<div class="color-bg-block"></div>
<div class="color-code-block">
<div class="text-regular black-500">Primary</div>
<div class="text-regular black-500">#F33736</div>
</div>
</div>
</div>
<div class="style-guide-color-card" data-w-id="19b02d0e-98da-59f8-58af-348e8a883b9f" style="opacity:0">
<div class="style-guide-flex">
<div class="color-bg-block secondary"></div>
<div class="color-code-block">
<div class="text-regular black-500">Secondary</div>
<div class="text-regular black-500">#376CFB</div>
</div>
</div>
</div>
<div class="style-guide-color-card" data-w-id="eb33f51b-3f63-12c3-0332-28748cbc0fc3" style="opacity:0">
<div class="style-guide-flex">
<div class="background-color-block">
<div class="color-bg-block background"></div>
</div>
<div class="color-code-block">
<div class="text-regular black-500">Background</div>
<div class="text-regular black-500">#E3E3E3</div>
</div>
</div>
</div>
<div class="style-guide-color-card" data-w-id="878c37f0-618c-86d7-73c6-e02e45ab3953" style="opacity:0">
<div class="style-guide-flex">
<div class="background-color-block">
<div class="color-bg-block fog-round"></div>
</div>
<div class="color-code-block">
<div class="text-regular black-500">Fog round</div>
<div class="text-regular black-500">#FFFFFF</div>
</div>
</div>
</div>
<div class="style-guide-color-card" data-w-id="8b6aecbc-646d-075e-3768-0e86a19f82c3" style="opacity:0">
<div class="style-guide-flex">
<div class="color-bg-block successful"></div>
<div class="color-code-block">
<div class="text-regular black-500">Successful</div>
<div class="text-regular black-500">#12B615</div>
</div>
</div>
</div>
<div class="style-guide-color-card" data-w-id="919a75cc-6ee3-f837-a4be-997b831b6157" style="opacity:0">
<div class="style-guide-flex">
<div class="color-bg-block error"></div>
<div class="color-code-block">
<div class="text-regular black-500">Error</div>
<div class="text-regular black-500">#FF2726</div>
</div>
</div>
</div>
</div>
</div>
<div class="style-guide-typography-wrapper">
<div class="style-guide-typography-block flex" data-w-id="8bdbc04d-a7ab-9bdb-06f1-fb481832224b" style="opacity:0">
<div class="typography-text">Heading</div>
<div class="typography-tag">
<div class="text-large"><span class="text-large weight-400">Fonts Name</span> : Inter Tight</div>
</div>
</div>
<div class="style-guide-typography-block v2">
<div class="typography-grid">
<div class="typography-card max-width">
<div class="typography-card-item">
<div class="typography-flex v1" data-w-id="612deca9-ddfa-ebd8-eac9-d16c1301aefe" style="opacity:0"><img alt="" class="typography-font-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829463_Typography%20Font%20Icon.svg">
<div class="typography-number-text">1234567890</div>
</div>
<div class="typography-flex v2" data-w-id="ecc3fd5c-9518-65bd-4cec-cac8e3a01d4c" style="opacity:0">
<div class="typography-number-text">!@#₹%^&amp;*()_+</div>
<div class="text-regular">We use a clean and modern type system to ensure readability across
                              all devices. Headings are bold and expressive, while body text remains simple and highly
                              legible.</div>
</div>
</div>
</div>
<div class="typography-card">
<div class="typography-card-item">
<div class="typography-item-flex">
<div class="typography-inner-card" data-w-id="33e493cb-39ab-d5cb-3871-4a7c60014d4a" style="opacity:0">
<div class="typography-tag-block">
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Name</span>
                                    : Heading - 1</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Size</span>
                                    :56px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Line
                                      Height</span> : 60px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Letter
                                      Spacing</span> : -1.6px</div>
</div>
</div>
<h1>Heading - 01</h1>
</div>
<div class="typography-inner-card" data-w-id="1ae49949-cde6-509b-0571-3375d93cb06f" style="opacity:0">
<div class="typography-tag-block">
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Name</span>
                                    : Heading -2</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Size</span>
                                    :46px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Line
                                      Height</span> : 60px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Letter
                                      Spacing</span> : -1.6px</div>
</div>
</div>
<h2>Heading - 02</h2>
</div>
<div class="typography-inner-card" data-w-id="af2a8bd6-d366-0ce2-ab8d-345bdbb3627b" style="opacity:0">
<div class="typography-tag-block">
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Name</span>
                                    : Heading -3</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Size</span>
                                    :40px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Line
                                      Height</span> :50px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Letter
                                      Spacing</span> : -1.6px</div>
</div>
</div>
<h3>Heading - 03</h3>
</div>
<div class="typography-inner-card" data-w-id="0f459272-f5f0-c93f-2e3e-4e78f29a5829" style="opacity:0">
<div class="typography-tag-block">
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Name</span>
                                    : Heading -4</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Size</span>
                                    :32px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Line
                                      Height</span> :40px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Letter
                                      Spacing</span> : -1px</div>
</div>
</div>
<h4>Heading - 04</h4>
</div>
<div class="typography-inner-card" data-w-id="255935a9-23fc-b5a9-279a-9c8b3f719049" style="opacity:0">
<div class="typography-tag-block">
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Name</span>
                                    : Heading -5</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Size</span>
                                    :26px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Line
                                      Height</span> :30px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Letter
                                      Spacing</span> : 0.5px</div>
</div>
</div>
<h5>Heading - 05</h5>
</div>
<div class="typography-inner-card" data-w-id="291be1db-0cfc-1f74-9eeb-16f0c370c0dd" style="opacity:0">
<div class="typography-tag-block">
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Name</span>
                                    : Heading -6</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Size</span>
                                    :20px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Line
                                      Height</span> : 24px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Letter
                                      Spacing</span> : 0px</div>
</div>
</div>
<h6>Heading - 06</h6>
</div>
<div class="typography-inner-card" data-w-id="f3229b1d-2655-31b0-ad71-05281394758a" style="opacity:0">
<div class="typography-tag-block">
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Name</span>
                                    :Paragraph-1</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Size</span>
                                    :18px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Line
                                      Height</span> : 24px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Letter
                                      Spacing</span> : 0px</div>
</div>
</div>
<h6>Paragraph - 01</h6>
</div>
<div class="typography-inner-card" data-w-id="fdcb0ca5-9a5a-ebd0-c068-dbd81e2d87d7" style="opacity:0">
<div class="typography-tag-block">
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Name</span>
                                    :Paragraph-2</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Size</span>
                                    :16px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Line
                                      Height</span> : 24px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Letter
                                      Spacing</span> : 0px</div>
</div>
</div>
<h6>Paragraph - 02</h6>
</div>
<div class="typography-inner-card" data-w-id="73483f05-4299-d998-d415-5e5a76e80dcc" style="opacity:0">
<div class="typography-tag-block">
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Name</span>
                                    :Paragraph-3</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Size</span>
                                    :14px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Line
                                      Height</span> : 24px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Letter
                                      Spacing</span> : 0px</div>
</div>
</div>
<h6>Paragraph - 03</h6>
</div>
<div class="typography-inner-card" data-w-id="b8cbaaf1-6bcc-fa52-d68a-17acfeff7428" style="opacity:0">
<div class="typography-tag-block">
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Name</span>
                                    :Paragraph-4</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Size</span>
                                    :12px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Line
                                      Height</span> : 24px</div>
</div>
<div class="typography-tag">
<div class="text-regular black-500"><span class="text-regular font-normal">Letter
                                      Spacing</span> : 0px</div>
</div>
</div>
<h6>Paragraph - 04</h6>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="style-guide-button-wrap">
<div class="style-guide-button-block t" data-w-id="c5155126-2cfd-4813-f3fa-4631eccf3275" style="opacity:0">
<div class="style-guide-button-text">Buttons</div>
</div>
<div class="style-guide-button-block v2">
<div class="button-flex" data-w-id="16576fcd-3a4f-da77-37a6-8b7539cea90a" style="opacity:0"><a class="primary-button w-variant-3b6254d7-a86c-91de-b81c-4767960b4bf1 w-inline-block" data-wf--primary-button--variant="box-shado" href="/contact">
<div class="primary-button-text-block">
<div class="text-regular white-500">Start Risk Free</div>
<div class="text-regular white-500">Start Risk Free</div>
</div>
</a><a class="primary-button gray-fil-rgb w-inline-block" data-w-id="1257ec10-4465-36af-744a-f031c3c53334" href="#">
<div class="primary-button-text-block gray-fil-rgb-2">
<div class="text-regular white-500 gray-fil-rgb-4">Talk to Sales</div>
<div class="text-regular white-500 gray-fil-rgb-4">Talk to Sales</div>
</div>
</a><a class="primary-button w-variant-6c6bbed0-de19-9830-c2c7-d5eb5215228a w-inline-block" data-wf--primary-button--variant="bg-black-and-shadow" href="#">
<div class="primary-button-text-block">
<div class="text-regular white-500">Talk to Sales</div>
<div class="text-regular white-500">Talk to Sales</div>
</div>
</a>
<div class="style-guide-button-icon"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829433_Analysis%20Card%20Icon%20(2).svg">
</div>
</div>
</div>
</div>
<div class="style-guide-icon-block-wrap">
<div class="style-guide-icon-block v1" data-w-id="20f4b1e9-6743-9b11-b287-928e6183e4a1" style="opacity:0">
<div class="style-guide-icon-text">Social Media Icon</div>
</div>
<div class="style-guide-icon-block v2">
<div class="style-guide-media-block" data-w-id="1be9297e-d710-5059-25ed-5c9b8cda5529" style="opacity:0"><a class="social-media-link-block w-inline-block" href="#"><img alt="" class="social-media-iocn" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829425_Social%20Media%20Icon%20(2).svg">
<div class="n">This is some text inside of a div block.</div>
</a><a class="social-media-link-block w-inline-block" href="#"><img alt="" class="social-media-iocn" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829424_Social%20Media%20Icon%20(3).svg">
<div class="n">This is some text inside of a div block.</div>
</a><a class="social-media-link-block w-inline-block" href="#"><img alt="" class="social-media-iocn" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829426_Social%20Media%20Icon%20(4).svg">
<div class="n">This is some text inside of a div block.</div>
</a><a class="social-media-link-block w-inline-block" href="#"><img alt="" class="social-media-iocn" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829423_Social%20Media%20Icon%20(1).svg">
<div class="n">This is some text inside of a div block.</div>
</a><a class="social-media-link-block w-inline-block" href="#"><img alt="" class="social-media-iocn" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829422_Social%20Media%20Icon.svg">
<div class="n">This is some text inside of a div block.</div>
</a></div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<div class="section-divider"></div>

`;

export default function StyleGuide() {
  return (
    <>
      {parse(html)}
    </>
  );
}
