import React from 'react';
import parse from 'html-react-parser';

const html = `
<section class="section hero">
<div class="container-1440">
<div class="hero-contant-wrapper" style="text-align: center; max-width: 800px; margin: 0 auto; padding: 100px 20px 40px 20px;">
<h1 class="heading-h1">What We Do</h1>
<p class="text-regular" style="margin-top: 24px; font-size: 1.125rem;">From high-performance websites to
              scalable web applications and AI integrations, we offer end-to-end digital solutions tailored to your
              business.</p>
</div>
</div>
</section>
<section class="section" id="Solutions">
<div class="w-layout-blockcontainer container w-container">
<div class="padding-global">
<div class="analsis-content-wrapper">
<div class="analysis-top-section">
<div class="analysis-left">
<div class="analysis-card-item">
<div class="section-sub-content" data-wf--section-sub-content--variant="base">
<div class="section-tag-wrapper" data-w-id="a4406321-e903-2b9a-10df-4e1dce98c078" section="sub-title">
<div class="section-tag-left">
<div class="text-regular white-500">Studio</div>
</div>
<div class="section-tag-right">
<div class="text-regular tomato-500">Services</div>
</div>
</div>
<div class="section-sub-title-block" data-w-id="a4406321-e903-2b9a-10df-4e1dce98c07f">
<h2 class="section-sub-title" section="title">Design it. Build it. Launch it.</h2>
</div>
<div class="section-short-text-block" data-w-id="a4406321-e903-2b9a-10df-4e1dce98c082">
<p class="text-regular" section="sub-text">We create modern digital experiences that combine
                          strategy, design, development, and AI innovation. </p>
</div>
</div>
</div>
</div>
<div class="analysis-right">
<div class="analysis-card-items" data-w-id="c6f20aa4-272d-2c4c-a11a-5744324bf7d3" style="opacity:0">
<div class="analysis-form-block w-form">
<form class="analysis-form card" data-name="Email Form" data-wf-element-id="ef9a8fdd-02bd-0e10-35e9-39e5526cd575" data-wf-page-id="6a170129f862e8742c82941d" id="email-form" method="get" name="email-form">
<div class="analysis-form"><input class="analysis-toggle-field w-input" data-name="Search" id="Search" maxlength="256" name="Search" placeholder="Search" required="" type="text"><input class="submit-button w-button" data-wait="Please wait..." type="submit" value="Launch Project"><img alt="" class="search-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942a_search.svg">
</div>
<div class="analysis-toggle-field selector"><select class="select-field w-select" data-name="Field 3" id="field-3" name="field-3">
<option value="">Select Agent</option>
<option value="First">Analysis</option>
<option value="Second">Content</option>
<option value="Third">Engineering</option>
<option value="Four">HR</option>
<option value="Five">Marketing</option>
</select></div>
</form>
<div class="success-message w-form-done">
<div class="text-regular">Thank you! Your submission has been received!</div>
</div>
<div class="error-message w-form-fail">
<div class="text-regular white-500">Oops! Something went wrong while submitting the form.</div>
</div>
</div>
<div class="analysis-tag-wrapper">
<div class="analysis-tag-wrap">
<div class="text-regular dem-gray-500">Ready to Build</div>
</div>
<div class="analysis-tag-wrap">
<div class="text-regular dem-gray-500">Client Portal</div>
</div>
<div class="analysis-tag-wrap">
<div class="text-regular dem-gray-500">AI Automation</div>
</div>
<div class="analysis-tag-wrap">
<div class="text-regular dem-gray-500">Design System</div>
</div>
<div class="analysis-tag-wrap">
<div class="text-regular dem-gray-500">Deployment</div>
</div>
</div>
<div class="analysis-bottom">
<div class="analysis-dropdwn-block w-dropdown" data-delay="0" data-hover="false" data-w-id="848a815b-95d5-0983-fe60-6dba79657be6">
<div class="analysis-toggle-block w-dropdown-toggle">
<div class="icon w-icon-dropdown-toggle" style="-webkit-transform:translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(null) rotateZ(0deg) skew(0, 0);-moz-transform:translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(null) rotateZ(0deg) skew(0, 0);-ms-transform:translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(null) rotateZ(0deg) skew(0, 0);transform:translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(null) rotateZ(0deg) skew(0, 0);transform-style:preserve-3d">
</div>
</div>
<nav class="analysis-dropdown-list-wrapper w-dropdown-list" style="height:0px">
<div class="analysis-dropdown-list-wrap">
<div class="analysis-tag-wrap">
<div class="text-regular dem-gray-500">Deployment</div>
</div>
<div class="analysis-tag-wrap">
<div class="text-regular dem-gray-500">AI Automation</div>
</div>
<div class="analysis-tag-wrap">
<div class="text-regular dem-gray-500">Client Portal</div>
</div>
</div>
</nav>
</div>
</div>
</div>
</div>
</div>
<div class="analysis-section-grid hide-in-desk">
<div class="analysis-card" id="w-node-e7c38f6c-6db8-564f-4bb8-1edbe8ead69e-2c82941d">
<div class="analysis-item">
<div class="analysis-card-top">
<div class="analylsis-card-svg-wrapper">
<div class="analylsis-card-svg-block"><img alt="" class="analylsis-card-svg" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942d_Analysis%20Card%20Img%20(3).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942d_Analysis%2520Card%2520Img%2520(3)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942d_Analysis%2520Card%2520Img%2520(3)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942d_Analysis%2520Card%2520Img%2520(3)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942d_Analysis%20Card%20Img%20(3).png 2000w">
</div>
<div class="analylsis-card-svg-block"><img alt="" class="analylsis-card-svg" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829431_Frame%201000008024%20(3).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829431_Frame%25201000008024%2520(3)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829431_Frame%25201000008024%2520(3)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829431_Frame%25201000008024%2520(3)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829431_Frame%25201000008024%2520(3)-p-1600.png 1600w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829431_Frame%201000008024%20(3).png 2000w">
</div>
<div class="analylsis-card-svg-block"><img alt="" class="analylsis-card-svg" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942c_Analysis%20Card%20Img%20(1).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942c_Analysis%2520Card%2520Img%2520(1)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942c_Analysis%2520Card%2520Img%2520(1)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942c_Analysis%2520Card%2520Img%2520(1)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942c_Analysis%20Card%20Img%20(1).png 2000w">
</div>
</div>
</div>
<div class="analysis-card-bottom">
<div class="analysis-card-info-block">
<div class="analysis-card-text-block">
<h2 class="analysis-card-title">Website Development</h2>
<div class="text-regular">High-performance websites optimized for speed, SEO, and conversions.
                          </div>
</div>
<div class="analysis-card-flex">
<div class="analysis-card-left">
<div class="analysis-tag-wrap">
<div class="text-regular black-500">Build Now</div>
</div><a class="button-link-block black-500" href="#">Details</a>
</div>
<div class="analysis-card-right">
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829433_Analysis%20Card%20Icon%20(2).svg">
</div>
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829432_Analysis%20Card%20Icon%20(1).svg">
</div>
</div>
</div>
</div>
</div>
</div>
<div class="analysis-card-fil"></div>
</div>
<div class="analysis-card" id="w-node-e0b61bd4-2e44-8446-5c46-7509256c1682-2c82941d">
<div class="analysis-item">
<div class="analysis-card-top">
<div class="analylsis-card-svg-wrapper"><img alt="" class="analylsis-card-svg" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942e_Analysis%20Card%20Img%20(4).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942e_Analysis%2520Card%2520Img%2520(4)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942e_Analysis%2520Card%2520Img%2520(4)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942e_Analysis%2520Card%2520Img%2520(4)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942e_Analysis%2520Card%2520Img%2520(4)-p-1600.png 1600w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942e_Analysis%20Card%20Img%20(4).png 2368w">
</div>
</div>
<div class="analysis-card-bottom">
<div class="analysis-card-info-block">
<div class="analysis-card-text-block">
<h2 class="analysis-card-title">Web Applications</h2>
<div class="text-regular">Scalable full-stack applications built using modern technologies.
                          </div>
</div>
<div class="analysis-card-flex">
<div class="analysis-card-left">
<div class="analysis-tag-wrap v1">
<div class="text-regular black-500">Build Now</div>
</div><a class="button-link-block black-500" href="#">Details</a>
</div>
<div class="analysis-card-right">
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829433_Analysis%20Card%20Icon%20(2).svg">
</div>
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829432_Analysis%20Card%20Icon%20(1).svg">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="analysis-card" id="w-node-_31f0f4ac-b19c-0b24-d659-c29bad888a16-2c82941d">
<div class="analysis-item">
<div class="analysis-card-top">
<div class="analylsis-card-svg-wrapper">
<div class="analylsis-card-svg-wrap analysis">
<div class="analylsis-card-svg-inner">
<div class="analylsis-card-svg-inner-left"><img alt="" class="surch-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942a_search.svg">
<div class="text-small dem-gray">What AI solutions are you looking for?</div>
</div>
<div class="analylsis-card-svg-inner-right"><img alt="" class="microphone-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829437_Microphone.svg">
</div>
</div>
</div>
<div class="analylsis-card-svg-block border-radius"><img alt="" class="analylsis-card-svg" loading="lazy" sizes="100vw" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829435_Analysis%20Card%20Image%20(2)%20(1)%20(1).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829435_eaabf3fcb0a7cfe7bd84f103a1cee209_Analysis%2520Card%2520Image%2520%25282%2529%2520%25281%2529%2520%25281%2529-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829435_eaabf3fcb0a7cfe7bd84f103a1cee209_Analysis%2520Card%2520Image%2520%25282%2529%2520%25281%2529%2520%25281%2529-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829435_Analysis%20Card%20Image%20(2)%20(1)%20(1).png 1010w">
</div>
</div>
</div>
<div class="analysis-card-bottom">
<div class="analysis-card-info-block">
<div class="analysis-card-text-block">
<h2 class="analysis-card-title">UI/UX Design</h2>
<div class="text-regular">Beautiful user experiences with clean interfaces and intuitive
                            interactions.</div>
</div>
<div class="analysis-card-flex">
<div class="analysis-card-left">
<div class="analysis-tag-wrap">
<div class="text-regular black-500">Build Now</div>
</div><a class="button-link-block black-500" href="#">Details</a>
</div>
<div class="analysis-card-right">
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829433_Analysis%20Card%20Icon%20(2).svg">
</div>
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829432_Analysis%20Card%20Icon%20(1).svg">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="analysis-card" id="w-node-_126e1746-d94c-486d-bb97-d191ecbf620b-2c82941d">
<div class="analysis-item">
<div class="analysis-card-top">
<div class="analylsis-card-svg-wrapper"><img alt="" class="analylsis-card-svg" loading="lazy" sizes="100vw" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829436_Analysis%20Card%20Image%20(1)%20(1).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829436_Analysis%2520Card%2520Image%2520(1)%2520(1)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829436_Analysis%2520Card%2520Image%2520(1)%2520(1)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829436_Analysis%2520Card%2520Image%2520(1)%2520(1)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829436_Analysis%2520Card%2520Image%2520(1)%2520(1)-p-1600.png 1600w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829436_Analysis%20Card%20Image%20(1)%20(1).png 2288w">
</div>
</div>
<div class="analysis-card-bottom">
<div class="analysis-card-info-block">
<div class="analysis-card-text-block">
<h2 class="analysis-card-title">AI Integrations</h2>
<div class="text-regular">Automation and AI-powered workflows for smarter businesses. </div>
</div>
<div class="analysis-card-flex">
<div class="analysis-card-left">
<div class="analysis-tag-wrap">
<div class="text-regular black-500">Build Now</div>
</div><a class="button-link-block black-500" href="#">Details</a>
</div>
<div class="analysis-card-right">
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829433_Analysis%20Card%20Icon%20(2).svg">
</div>
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829432_Analysis%20Card%20Icon%20(1).svg">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="analysis-flex" data-scroll="Fade">
<div class="analysis-card">
<div class="analysis-item" data-w-id="535d46ca-20d7-a632-637d-13b039d5d0dd" style="opacity:0">
<div class="analysis-card-top">
<div class="analylsis-card-svg-wrapper">
<div class="analylsis-card-svg-block" data-w-id="535d46ca-20d7-a632-637d-13b039d5d0e0"><img alt="" class="analylsis-card-svg" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942d_Analysis%20Card%20Img%20(3).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942d_Analysis%2520Card%2520Img%2520(3)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942d_Analysis%2520Card%2520Img%2520(3)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942d_Analysis%2520Card%2520Img%2520(3)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942d_Analysis%20Card%20Img%20(3).png 2000w">
</div>
<div class="analylsis-card-svg-block m" data-w-id="535d46ca-20d7-a632-637d-13b039d5d0e2"><img alt="" class="analylsis-card-svg" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829431_Frame%201000008024%20(3).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829431_Frame%25201000008024%2520(3)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829431_Frame%25201000008024%2520(3)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829431_Frame%25201000008024%2520(3)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829431_Frame%25201000008024%2520(3)-p-1600.png 1600w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829431_Frame%201000008024%20(3).png 2000w">
</div>
<div class="analylsis-card-svg-block" data-w-id="535d46ca-20d7-a632-637d-13b039d5d0e4"><img alt="" class="analylsis-card-svg" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942c_Analysis%20Card%20Img%20(1).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942c_Analysis%2520Card%2520Img%2520(1)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942c_Analysis%2520Card%2520Img%2520(1)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942c_Analysis%2520Card%2520Img%2520(1)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942c_Analysis%20Card%20Img%20(1).png 2000w">
</div>
</div>
</div>
<div class="analysis-card-bottom">
<div class="analysis-card-info-block">
<div class="analysis-card-text-block">
<h2 class="analysis-card-title">Website Development</h2>
<div class="text-regular">High-performance websites optimized for speed, SEO, and conversions.
                          </div>
</div>
<div class="analysis-card-flex">
<div class="analysis-card-left">
<div class="analysis-tag-wrap" data-w-id="535d46ca-20d7-a632-637d-13b039d5d0ef">
<div class="text-regular black-500" style="color:rgb(0,0,0)">Build Now</div>
</div><a class="success-button w-inline-block" data-w-id="764099a3-64c9-46f7-02db-5bae284c47f9" href="#">
<div class="success-button-text-block">
<div class="text-regular black-500">Details</div>
<div class="button-fil" style="width:0%"></div>
</div>
</a>
</div>
<div class="analysis-card-right">
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829433_Analysis%20Card%20Icon%20(2).svg">
</div>
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829432_Analysis%20Card%20Icon%20(1).svg">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="analysis-card-fil"></div>
<div class="analysis-card">
<div class="analysis-item" data-w-id="5484deef-4711-47bc-0820-105b0afbf7ca" style="opacity:0">
<div class="analysis-card-top">
<div class="analylsis-card-svg-wrapper" data-w-id="5484deef-4711-47bc-0820-105b0afbf7cc"><img alt="" class="analylsis-card-svg" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942e_Analysis%20Card%20Img%20(4).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942e_Analysis%2520Card%2520Img%2520(4)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942e_Analysis%2520Card%2520Img%2520(4)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942e_Analysis%2520Card%2520Img%2520(4)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942e_Analysis%2520Card%2520Img%2520(4)-p-1600.png 1600w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942e_Analysis%20Card%20Img%20(4).png 2368w">
</div>
</div>
<div class="analysis-card-bottom">
<div class="analysis-card-info-block">
<div class="analysis-card-text-block">
<h2 class="analysis-card-title">Web Applications</h2>
<div class="text-regular">Scalable full-stack applications built using modern technologies.
                          </div>
</div>
<div class="analysis-card-flex">
<div class="analysis-card-left">
<div class="analysis-tag-wrap" data-w-id="5484deef-4711-47bc-0820-105b0afbf7d7">
<div class="text-regular black-500" style="color:rgb(0,0,0)">Build Now</div>
</div><a class="success-button w-inline-block" data-w-id="e01d5f2d-9f2a-9ebf-fb89-915e34203b45" href="#">
<div class="success-button-text-block">
<div class="text-regular black-500">Details</div>
<div class="button-fil" style="width:0%"></div>
</div>
</a>
</div>
<div class="analysis-card-right">
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829433_Analysis%20Card%20Icon%20(2).svg">
</div>
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829432_Analysis%20Card%20Icon%20(1).svg">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="analysis-flex">
<div class="analysis-card b">
<div class="analysis-item" data-w-id="41ba2a2b-4d1d-84ac-b426-fffdb885f0e6" style="opacity:0">
<div class="analysis-card-top">
<div class="analylsis-card-svg-wrapper">
<div class="analylsis-card-svg-inner" data-w-id="41ba2a2b-4d1d-84ac-b426-fffdb885f0ea">
<div class="analylsis-card-svg-inner-left"><img alt="" class="surch-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82942a_search.svg">
<div class="text-small dem-gray">What AI solutions are you looking for?</div>
</div>
<div class="analylsis-card-svg-inner-right"><img alt="" class="microphone-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829437_Microphone.svg">
</div>
</div>
<div class="analylsis-card-svg-block border-radius" data-w-id="41ba2a2b-4d1d-84ac-b426-fffdb885f0f1"><img alt="" class="analylsis-card-svg" loading="lazy" sizes="100vw" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829435_Analysis%20Card%20Image%20(2)%20(1)%20(1).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829435_eaabf3fcb0a7cfe7bd84f103a1cee209_Analysis%2520Card%2520Image%2520%25282%2529%2520%25281%2529%2520%25281%2529-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829435_eaabf3fcb0a7cfe7bd84f103a1cee209_Analysis%2520Card%2520Image%2520%25282%2529%2520%25281%2529%2520%25281%2529-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829435_Analysis%20Card%20Image%20(2)%20(1)%20(1).png 1010w">
</div>
</div>
</div>
<div class="analysis-card-bottom">
<div class="analysis-card-info-block">
<div class="analysis-card-text-block">
<h2 class="analysis-card-title">UI/UX Design</h2>
<div class="text-regular">Beautiful user experiences with clean interfaces and intuitive
                            interactions.</div>
</div>
<div class="analysis-card-flex">
<div class="analysis-card-left">
<div class="analysis-tag-wrap" data-w-id="41ba2a2b-4d1d-84ac-b426-fffdb885f0fc">
<div class="text-regular black-500" style="color:rgb(0,0,0)">Build Now</div>
</div><a class="success-button w-inline-block" data-w-id="ece41b5b-cae8-a2e8-e803-96ae5177f01d" href="#">
<div class="success-button-text-block">
<div class="text-regular black-500">Details</div>
<div class="button-fil" style="width:0%"></div>
</div>
</a>
</div>
<div class="analysis-card-right">
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829433_Analysis%20Card%20Icon%20(2).svg">
</div>
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829432_Analysis%20Card%20Icon%20(1).svg">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="analysis-card-fil"></div>
<div class="analysis-card b">
<div class="analysis-item" data-w-id="756b0cd0-ffda-0a60-4df5-b3102c3d7325" style="opacity:0">
<div class="analysis-card-top">
<div class="analylsis-card-svg-wrapper" data-w-id="756b0cd0-ffda-0a60-4df5-b3102c3d7327"><img alt="" class="analylsis-card-svg radius-12" loading="lazy" sizes="100vw" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829436_Analysis%20Card%20Image%20(1)%20(1).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829436_Analysis%2520Card%2520Image%2520(1)%2520(1)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829436_Analysis%2520Card%2520Image%2520(1)%2520(1)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829436_Analysis%2520Card%2520Image%2520(1)%2520(1)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829436_Analysis%2520Card%2520Image%2520(1)%2520(1)-p-1600.png 1600w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829436_Analysis%20Card%20Image%20(1)%20(1).png 2288w">
</div>
</div>
<div class="analysis-card-bottom">
<div class="analysis-card-info-block">
<div class="analysis-card-text-block">
<h2 class="analysis-card-title">AI Integrations</h2>
<div class="text-regular">Automation and AI-powered workflows for smarter businesses. </div>
</div>
<div class="analysis-card-flex">
<div class="analysis-card-left">
<div class="analysis-tag-wrap" data-w-id="756b0cd0-ffda-0a60-4df5-b3102c3d7332">
<div class="text-regular black-500" style="color:rgb(0,0,0)">Build Now</div>
</div><a class="success-button w-inline-block" data-w-id="d21248e8-b108-4e5d-c283-3366f72b84e5" href="#">
<div class="success-button-text-block">
<div class="text-regular black-500">Details</div>
<div class="button-fil" style="width:0%"></div>
</div>
</a>
</div>
<div class="analysis-card-right">
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829433_Analysis%20Card%20Icon%20(2).svg">
</div>
<div class="analysis-card-icon-block"><img alt="" class="analysis-card-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829432_Analysis%20Card%20Icon%20(1).svg">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<section class="section hero" id="Contact">
<div class="w-layout-blockcontainer container w-container">
<div class="padding-global">
<div class="contact-fil"></div>
<div class="footer-content-wrapper">
<div class="footer-content">
<div class="hero-tag-wrapper" data-w-id="0dbcc27e-386b-097e-0820-b9dcd654a7e1" hero="tag" style="opacity:0">
<div class="section-tag-left">
<div class="text-regular white-500">Next Generation</div>
</div>
<div class="section-tag-right">
<div class="text-regular tomato-500">Digital Studio</div>
<div class="tomato-aro-icon-block"><img alt="" class="tomato-aro-icon v1" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829428_Tomato%20Aro%20Icon.svg" style="-webkit-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)"><img alt="" class="tomato-aro-icon v2" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829428_Tomato%20Aro%20Icon.svg" style="-webkit-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)">
</div>
</div>
</div>
<div class="footer-title-block" data-w-id="a548a049-41e3-c024-ba30-2ac1811dfc8f" style="opacity:0">
<h1 class="hero-title" section="title">Let’s turn your ideas into unforgettable digital experiences
                  </h1>
</div>
<div class="footer-short-text-block" data-w-id="a548a049-41e3-c024-ba30-2ac1811dfc92" style="opacity:0">
<p class="text-regular mx" section="short-text">Book a discovery call and let’s build something
                    exceptional together.</p>
</div>
<div class="footer-hero-button-block" data-w-id="a548a049-41e3-c024-ba30-2ac1811dfc97" section="sub-title" style="opacity:0"><a class="primary-button w-variant-3b6254d7-a86c-91de-b81c-4767960b4bf1 w-inline-block" data-wf--primary-button--variant="box-shado" href="/contact">
<div class="primary-button-text-block">
<div class="text-regular white-500">Start Project</div>
<div class="text-regular white-500">Start Project</div>
</div>
</a></div>
</div><img alt="" class="footer-background-image" loading="lazy" sizes="100vw" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Bottom%20Bg.png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-1600.png 1600w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-2000.png 2000w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Bottom%20Bg.png 5464w">
</div>
<div class="contact-fil"></div>
</div>
</div>
</section>

`;

export default function Services() {
  return (
    <>
      {parse(html)}
    </>
  );
}
