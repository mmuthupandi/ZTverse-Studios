import React from 'react';
import parse from 'html-react-parser';

const html = `
<section class="section hero">
<div class="w-layout-blockcontainer container w-container">
<div class="padding-global padding-none">
<div class="hero-content-wrapper">
<div class="hero-content">
<div class="hero-content-wrap">
<div class="hero-tag-wrapper" data-w-id="8e592f87-8376-caa4-3744-b77038d74356" hero="tag" style="opacity:0">
<div class="section-tag-left">
<div class="text-regular white-500">Next Generation</div>
</div>
<div class="section-tag-right">
<div class="text-regular tomato-500">Digital Studio</div>
<div class="tomato-aro-icon-block"><img alt="" class="tomato-aro-icon v1" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829428_Tomato%20Aro%20Icon.svg" style="-webkit-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)"><img alt="" class="tomato-aro-icon v2" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829428_Tomato%20Aro%20Icon.svg" style="-webkit-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)">
</div>
</div>
</div>
<div class="hero-title-block" data-w-id="6cd1ec3f-11b5-11a0-9df3-3839f673e3d0" style="opacity:0">
<h1 class="hero-title" hero="title">Building Digital Experiences for the Future</h1>
</div>
<div class="hero-short-text-block" data-w-id="066ff9f2-984a-345e-600b-1c5b255495b8" style="opacity:0">
<p class="text-regular" hero="short-text">We help startups, creators, and modern brands build
                      stunning digital products, AI-powered tools, and scalable web experiences.</p>
</div>
<div class="hero-button-group" data-w-id="dbfdf981-ed83-6963-10d2-f8c97ebb64a1" hero="button" style="opacity:0"><a class="primary-button gray-fil-rgb w-inline-block" data-w-id="914a4af2-ae57-34da-ed4d-1a3cb87f374f" href="/contact">
<div class="primary-button-text-block gray-fil-rgb-2">
<div class="text-regular white-500 gray-fil-rgb-4">Explore Projects</div>
<div class="text-regular white-500 gray-fil-rgb-4">Explore Projects</div>
</div>
</a><a class="primary-button w-variant-3b6254d7-a86c-91de-b81c-4767960b4bf1 w-inline-block" data-wf--primary-button--variant="box-shado" href="/contact">
<div class="primary-button-text-block">
<div class="text-regular white-500">Contact Us</div>
<div class="text-regular white-500">Contact Us</div>
</div>
</a></div>
</div>
<div class="hero-form-wrap" data-w-id="88936946-04c6-0d93-6b12-4da90b196904" hero="form" style="opacity:0">
<div class="hero-form-block w-form">
<form class="hero-form" data-name="Email Form 2" data-wf-element-id="90812524-d919-410f-96cd-cece4c4cecac" data-wf-page-id="6a170129f862e8742c82941d" id="email-form-2" method="get" name="email-form-2">
<div class="hero-toggole-wrapper">
<div class="hero-toggle-wrap">
<div class="toggle-tag-flex">
<div class="hero-toggle-tag hide-m"><img alt="" class="toggole-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945e_Field%20Icon%20(3).svg">
<div class="text-regular">AI Website</div>
</div>
<div class="hero-toggle-tag hide-m"><img alt="" class="toggole-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945d_Field%20Icon%20(2).svg">
<div class="text-regular">SaaS Dashboard</div>
</div>
<div class="hero-toggle-tag hide-m"><img alt="" class="toggole-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945c_Field%20Icon%20(1).svg">
<div class="text-regular">Startup Branding</div>
</div>
<div class="hero-toggle-tag hide-m">
<div class="text-regular">Web App</div>
</div>
<div class="hero-toggle-tag hide"><select class="hero-selector w-select" data-name="Field 2" id="field-2" name="field-2">
<option value="">Selected Message</option>
<option value="First">Automate Process</option>
<option value="Second">Knowledge Retrieval</option>
<option value="Third">Natural Search</option>
</select></div>
</div>
<div class="hero-submit-button-block" data-w-id="7ab1d46d-d953-0ec1-0bbb-a9fdcbba429f"><input class="hero-submit-button w-button" data-wait="Please wait..." type="submit" value="Explore Projects"><a class="hero-form-button w-inline-block" href="#" style="background-color:rgb(0,0,0)">
<div class="hero-button-text-block">
<div class="text-regular white-500" style="-webkit-transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)">
                                  Send</div>
<div class="text-regular white-500" style="-webkit-transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0, 0%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)">
                                  Send</div>
</div>
<div class="hero-button-icon-block"><img alt="" class="aro-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945f_Aro%20White.svg" style="-webkit-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)"><img alt="" class="aro-icon absolute" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945f_Aro%20White.svg" style="-webkit-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)">
</div>
</a></div>
</div>
</div><textarea class="message-field w-input" data-name="Field" id="field" maxlength="5000" name="field" placeholder="Describe your idea or project vision…" required=""></textarea>
</form>
<div class="w-form-done">
<div>Thank you! Your submission has been received!</div>
</div>
<div class="w-form-fail">
<div>Oops! Something went wrong while submitting the form.</div>
</div>
</div>
</div>
<div class="hero-short-text-wrap" data-w-id="bd907d3a-d4a7-ada1-0255-c9d9c4a12143" style="opacity:0">
<img alt="" class="hero-media-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829480_SVG.svg">
<div class="text-mini den-gray">No credit card required</div>
</div>
</div><img alt="" class="hero-background-image hide" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829427_Hero%20Background%20(1).png">
</div>
</div>
</div>
</section>
<section class="section">
<div class="w-layout-blockcontainer container w-container">
<div class="padding-global" data-w-id="4654cf26-7965-2453-f188-0c274a64b56c" style="opacity:0">
<div class="brand-logo-stork">
<div class="brand-logo-conent-wrapper">
<div class="brand-logo-flex">
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<section class="section">
<div class="w-layout-blockcontainer container w-container">
<div class="padding-global padding-none-top b">
<div class="banner-image-stork">
<div class="banner-image-wrapper">
<div class="banner-image-wrap">
<div class="banner-wrap" data-w-id="e3729759-3bde-ab30-546b-c2cf379dd693" style="opacity:0"><img alt="" class="banner-image-wrapper" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" src="/images/dashboard_patched.png">
</div>
</div>
</div>
</div>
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
<section class="section" id="Resources">
<div class="w-layout-blockcontainer container w-container">
<div class="padding-global padding-none-bottom">
<div class="grow-content-wrapper bg-none">
<div class="grow-top-section">
<div class="grow-top-text-block">
<div class="grow-tag" data-w-id="675605b4-f27e-65b9-d7e5-6fb57a46830a" section-02="sub-title" style="opacity:0">
<div class="text-small">INNOVATION</div>
</div>
<div class="grow-title-block" data-w-id="8c34acc1-545e-1df0-6c51-77a23f9276ed" style="opacity:0">
<h2 class="grow-title" section-02="title">ZTverse Studios — Build bold digital products.</h2>
</div>
</div>
</div>
<div class="grow-content-wrap">
<div class="tab-block w-tabs" data-current="Tab 1" data-duration-in="600" data-duration-out="200" data-easing="ease">
<div class="tab-menu w-tab-menu"><a class="tab-link-block w-inline-block w-tab-link w--current" data-w-id="fe647990-a936-68ef-9884-dc855bb3c569" data-w-tab="Tab 1" style="opacity:0">
<div class="tab-link-inner">
<div class="tab-link-icon-block">
<div class="tab-link-icon-gray-block"><img alt="Tab Icon" class="tab-link-icon-gray _01" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82943b_Tab%20Link%20Icon%20(2).svg"><img alt="" class="tab-link-icon-gray a" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82947b_Tab%20Link%20Icon%20Color.svg">
</div>
</div>
<div class="text-medium">Components</div>
</div>
</a><a class="tab-link-block w-inline-block w-tab-link" data-w-id="fe647990-a936-68ef-9884-dc855bb3c56c" data-w-tab="Tab 2" style="opacity:0">
<div class="tab-link-inner">
<div class="tab-link-icon-block">
<div class="tab-link-icon-gray-block"><img alt="Tab Icon" class="tab-link-icon-gray _01" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82943c_Tab%20Link%20Icon%20(3).svg"><img alt="" class="tab-link-icon-gray a" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829439_Tab%20Link%20Icon%20(4).svg">
</div>
</div>
<div class="text-medium">Services</div>
</div>
</a><a class="tab-link-block w-inline-block w-tab-link" data-w-id="fe647990-a936-68ef-9884-dc855bb3c56f" data-w-tab="Tab 3" style="opacity:0">
<div class="tab-link-inner">
<div class="tab-link-icon-block">
<div class="tab-link-icon-gray-block"><img alt="" class="tab-link-icon-gray _01" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829438_Tab%20Link%20Icon%20(1).svg"><img alt="Tab Icon" class="tab-link-icon-gray a" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82943a_Tab%20Link%20Icon%20(5).svg">
</div>
</div>
<div class="text-medium">Config</div>
</div>
</a></div>
<div class="tab-content-block w-tab-content">
<div class="tab-content-wrapper w-tab-pane w--tab-active" data-w-tab="Tab 1">
<div class="tab-content-wrap">
<div class="tab-grid">
<div class="tab-card">
<div class="tab-card-item">
<div class="tab-card-top">
<div class="tab-card-content" data-w-id="220c405e-7287-d126-03c8-14fbba7825b9" style="opacity:0">
<div class="tab-card-title-block">
<div class="text-mini">Components</div>
<h2 class="tab-card-title">Integrate modern technologies in a click</h2>
</div>
<div class="text-regular">We combine design systems, scalable engineering, automation,
                                    and AI tools to create future-ready digital experiences.</div>
<div class="text-regular">Scale instantly with infrastructure built for speed,
                                    flexibility, and real-world growth. Whether you’re onboarding your first 100 users
                                    or your next 1 million, our platform adapts in real time — no delays, no performance
                                    drops.</div>
<div class="text-regular">Launch faster, higher demand, and grow without worrying
                                    about technical limits.</div>
</div>
<div class="tab-button-group" data-w-id="cf833b22-7684-fde0-c85a-7f8cd6131af4" style="opacity:0"><a class="primary-button w-variant-6c6bbed0-de19-9830-c2c7-d5eb5215228a w-inline-block" data-wf--primary-button--variant="bg-black-and-shadow" href="/contact">
<div class="primary-button-text-block">
<div class="text-regular white-500">Explore All</div>
<div class="text-regular white-500">Explore All</div>
</div>
</a></div>
</div>
<div class="tab-fil"></div>
<div class="tab-logo-wrapper">
<div class="tab-logo-wrap">
<div class="brand-logo-flex" data-w-id="cbbc764c-04e6-4ad0-b609-c7db302358b2" style="opacity:0">
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
</div>
</div>
</div>
</div>
</div>
<div class="tab-card bg-gray">
<div class="tab-card-bg">
<div class="tab-image-block" data-w-id="f9352862-8a15-2312-f5b5-26906b8d832f" style="opacity:0">
<div class="tab-bg-image-block d" data-w-id="d4fa63c2-a9cb-ddd1-4b36-d50315549da3"><img alt="" class="bg-image max-width" loading="lazy" sizes="100vw" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82947a_Analysis%20Card%20Image%20(3).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82947a_a838a0e34478c387c78b4ac0aefa9416_Analysis%2520Card%2520Image%2520%25283%2529-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82947a_a838a0e34478c387c78b4ac0aefa9416_Analysis%2520Card%2520Image%2520%25283%2529-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82947a_Analysis%20Card%20Image%20(3).png 1040w">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="tab-content-wrapper w-tab-pane" data-w-tab="Tab 2">
<div class="tab-content-wrap">
<div class="tab-grid">
<div class="tab-card" data-w-id="487601a6-f31a-f789-b166-e490f28f1d58" style="opacity:0">
<div class="tab-card-item">
<div class="tab-card-top">
<div class="tab-card-content">
<div class="tab-card-title-block">
<div class="text-mini">Services</div>
<h2 class="tab-card-title">Grow Without limits</h2>
</div>
<div class="text-regular">Deploy and scale without limits with ZTverse Studios'
                                    serverless infrastructure; you cut latency in half and handle millions of users
                                    automatically.</div>
<div class="text-regular">Scale instantly with infrastructure built for speed,
                                    flexibility, and real-world growth. Whether you’re onboarding your first 100 users
                                    or your next 1 million, our platform adapts in real time — no delays, no performance
                                    drops.</div>
<div class="text-regular">Launch faster, handle higher demand, and grow without
                                    worrying about technical limits.</div>
</div>
<div class="tab-button-group"><a class="primary-button w-variant-6c6bbed0-de19-9830-c2c7-d5eb5215228a w-inline-block" data-wf--primary-button--variant="bg-black-and-shadow" href="/contact">
<div class="primary-button-text-block">
<div class="text-regular white-500">Explore All</div>
<div class="text-regular white-500">Explore All</div>
</div>
</a></div>
</div>
<div class="tab-fil"></div>
<div class="tab-logo-wrapper">
<div class="tab-logo-wrap">
<div class="brand-logo-flex" data-w-id="8e7a60e3-9207-5c3a-db2c-d09b98bdae84">
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
</div>
</div>
</div>
</div>
</div>
<div class="tab-card bg-gray" data-w-id="487601a6-f31a-f789-b166-e490f28f1d73" style="opacity:0">
<div class="tab-card-bg">
<div class="tab-image-block">
<div class="tab-bg-image-block"><img alt="" class="bg-image max-width" loading="lazy" sizes="100vw" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829446_Analycic.png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829446_Frame%25201000008044%2520(3)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829446_Frame%25201000008044%2520(3)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829446_Frame%25201000008044%2520(3)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829446_Analycic.png 1600w">
</div>
<div class="analylsis-card-svg-wrap tab-analysis">
<div class="analylsis-card-svg-inner">
<div class="analylsis-card-svg-inner-left"><img alt="" class="surch-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829445_Circkle.svg">
<div class="text-small dem-gray">Project Deployed</div>
</div>
<div class="analylsis-card-svg-inner-right"><img alt="" class="microphone-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829447_Drop%20Down.svg">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="tab-content-wrapper w-tab-pane" data-w-tab="Tab 3">
<div class="tab-content-wrap">
<div class="tab-grid">
<div class="tab-card" data-w-id="5f479f80-6cca-3e5a-ec40-69ccc5c80448" style="opacity:0">
<div class="tab-card-item">
<div class="tab-card-top">
<div class="tab-card-content">
<div class="tab-card-title-block">
<div class="text-mini">Config</div>
<h2 class="tab-card-title">Stay reliable, even at scale.</h2>
</div>
<div class="text-regular">Get full visibility with real-time tracing, insights, and
                                    performance dashboards. Spot issues before customers do, and ensure every agent
                                    delivers results.</div>
<div class="text-regular">Scale instantly with infrastructure built for speed,
                                    flexibility, and real-world growth. Whether you’re onboarding your first 100 users
                                    or your next 1 million, our platform adapts in real time — no delays, no performance
                                    drops.</div>
<div class="text-regular">Launch faster, higher demand, and grow without worrying
                                    about technical limits.</div>
</div>
<div class="tab-button-group"><a class="primary-button w-variant-6c6bbed0-de19-9830-c2c7-d5eb5215228a w-inline-block" data-wf--primary-button--variant="bg-black-and-shadow" href="/contact">
<div class="primary-button-text-block">
<div class="text-regular white-500">Explore All</div>
<div class="text-regular white-500">Explore All</div>
</div>
</a></div>
</div>
<div class="tab-fil"></div>
<div class="tab-logo-wrapper">
<div class="tab-logo-wrap">
<div class="brand-logo-flex" data-w-id="f5c43e28-9175-f643-fbd3-3ce7bf4570e3">
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
</div>
</div>
</div>
</div>
</div>
<div class="tab-card bg-gray" data-w-id="5f479f80-6cca-3e5a-ec40-69ccc5c80463" style="opacity:0">
<div class="tab-card-bg l">
<div class="tab-image-block analylsis-card-svg-inner-right">
<div class="tab-card-flex">
<div class="text-extra-large">Agent Status</div>
<div class="tab-tag">
<div class="text-mini white-600">Error</div>
</div>
</div>
<div class="tab-card-info-block">
<div class="tab-inner-card border">
<div class="tab-icon-block"><img alt="" class="tab-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829477_Danger%20Triangle.svg">
</div>
<div class="tab-card-text-block">
<div class="text-regular">09:32 AM</div>
<div class="text-large">Issue detected in real time</div>
</div>
</div>
<div class="tab-inner-card rotate">
<div class="tab-icon-block success"><img alt="" class="tab-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829476_Tab%20Icon%20(1).svg">
</div>
<div class="tab-card-text-block">
<div class="text-regular">09:33 AM</div>
<div class="text-large">Fixed and tested automatically</div>
</div>
</div>
<div class="tab-inner-card border">
<div class="tab-icon-block error"><img alt="" class="tab-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829475_Tab%20Icon%20(2).svg">
</div>
<div class="tab-card-text-block">
<div class="text-regular">09:34 AM</div>
<div class="text-large">Deployed with confidence</div>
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
</div>
</div>
</div>
</div>
</section>
<section class="section">
<div class="w-layout-blockcontainer container w-container">
<div class="padding-global padding-none-bottom">
<div class="measurable-contant-wrapper">
<div class="measurable-top-section m">
<div class="section-sub-content mide">
<div class="section-02-tag-wrapper mide-2" data-w-id="774587d6-5897-6f13-bcd0-e842fd53aa2b" section-02="sub-title" style="opacity:0">
<div class="section-tag-left mide-3">
<div class="text-regular mide-10 white-500 mide-4">Success</div>
</div>
<div class="section-tag-right mide-5">
<div class="text-regular mide-10 tomato-500 mide-6">Success Metrics</div>
</div>
</div>
<div class="section-sub-title-block mide-7" data-w-id="774587d6-5897-6f13-bcd0-e842fd53aa32" style="opacity:0">
<h2 class="section-sub-title-02 mide-8" section-02="title">Measurable Impact</h2>
</div>
<div class="section-short-text-block mide-9" data-w-id="774587d6-5897-6f13-bcd0-e842fd53aa35" style="opacity:0">
<p class="text-regular-02 mide-10" section-03="sub-text">We focus on performance, scalability, and
                      user-focused digital solutions.</p>
</div>
<div class="s" data-w-id="cde5b9e0-17f7-1910-f93c-6bb513989e83" section-03="button" style="opacity:0">
<a class="primary-button gray-fil-rgb w-inline-block" data-w-id="d9a9452d-276d-d833-bed0-8096581d9979" href="/contact">
<div class="primary-button-text-block gray-fil-rgb-2">
<div class="text-regular white-500 gray-fil-rgb-4">Start Risk Free</div>
<div class="text-regular white-500 gray-fil-rgb-4">Start Risk Free</div>
</div>
</a>
</div>
</div>
</div>
<div class="measurable-section-grid">
<div class="measurable-card">
<div class="measurable-card-item" data-w-id="e127c13d-079a-867c-591a-f44077ff0c07" style="opacity:0">
<div class="measurable-card-icon-block"><img alt="" class="measurable-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829449_Measurable%2002.svg">
</div>
<div class="measurable-card-content">
<div class="measurable-number-block" data-w-id="963f3fac-450d-e72b-9f14-8766bbeb6463">
<div class="measurable-number-row v1" style="-webkit-transform:translate3d(0, -89%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0, -89%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0, -89%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0, -89%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)">
<h1 class="measurable-number-row">4</h1>
<h1 class="measurable-number-row">0</h1>
<h1 class="measurable-number-row">3</h1>
<h1 class="measurable-number-row">4</h1>
<h1 class="measurable-number-row">5</h1>
<h1 class="measurable-number-row">6</h1>
<h1 class="measurable-number-row">7</h1>
<h1 class="measurable-number-row">8</h1>
<h1 class="measurable-number-row">2</h1>
</div>
<div class="measurable-number-row v2">
<h1 class="measurable-number-row">5</h1>
<h1 class="measurable-number-row">2</h1>
<h1 class="measurable-number-row">3</h1>
<h1 class="measurable-number-row">4</h1>
<h1 class="measurable-number-row">5</h1>
<h1 class="measurable-number-row">6</h1>
<h1 class="measurable-number-row">7</h1>
<h1 class="measurable-number-row">8</h1>
<h1 class="measurable-number-row">5</h1>
</div>
<h1 class="measurable-number-row">X</h1>
</div>
<div class="measurable-card-text-block">
<div class="text-regular">Projects Delivered</div>
</div>
</div>
</div>
</div>
<div class="measurable-card">
<div class="measurable-card-item" data-w-id="63deb008-4c34-5a77-a9dc-8352cab8fccc" style="opacity:0">
<div class="measurable-card-icon-block"><img alt="" class="measurable-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944a_Measurable%201.svg">
</div>
<div class="measurable-card-content">
<div class="measurable-number-block" data-w-id="63deb008-4c34-5a77-a9dc-8352cab8fcd0">
<h1 class="measurable-number-row">₹</h1>
<div class="measurable-number-row v1" style="-webkit-transform:translate3d(0, -89%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0, -89%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0, -89%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0, -89%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)">
<h1 class="measurable-number-row">2</h1>
<h1 class="measurable-number-row">2</h1>
<h1 class="measurable-number-row">3</h1>
<h1 class="measurable-number-row">4</h1>
<h1 class="measurable-number-row">5</h1>
<h1 class="measurable-number-row">6</h1>
<h1 class="measurable-number-row">7</h1>
<h1 class="measurable-number-row">8</h1>
<h1 class="measurable-number-row">2</h1>
</div>
<div class="measurable-number-row v2">
<h1 class="measurable-number-row">1</h1>
<h1 class="measurable-number-row">2</h1>
<h1 class="measurable-number-row">3</h1>
<h1 class="measurable-number-row">4</h1>
<h1 class="measurable-number-row">5</h1>
<h1 class="measurable-number-row">6</h1>
<h1 class="measurable-number-row">7</h1>
<h1 class="measurable-number-row">8</h1>
<h1 class="measurable-number-row">4</h1>
</div>
<h1 class="measurable-number-row">+</h1>
</div>
<div class="measurable-card-text-block">
<div class="text-regular">Open Source Tools</div>
</div>
</div>
</div>
</div>
<div class="measurable-card" id="w-node-_0c779904-cf1f-8813-0bcb-320ffddf103d-2c82941d">
<div class="measurable-card-item" data-w-id="0c779904-cf1f-8813-0bcb-320ffddf103e" style="opacity:0">
<div class="measurable-card-icon-block"><img alt="" class="measurable-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829448_Measurable%2003.svg">
</div>
<div class="measurable-card-content">
<div class="measurable-number-block" data-w-id="0c779904-cf1f-8813-0bcb-320ffddf1042">
<div class="measurable-number-row v1" style="-webkit-transform:translate3d(0, -89%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0, -89%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0, -89%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0, -89%, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)">
<h1 class="measurable-number-row black-fil">0</h1>
<h1 class="measurable-number-row black-fil">6</h1>
<h1 class="measurable-number-row black-fil">3</h1>
<h1 class="measurable-number-row black-fil">4</h1>
<h1 class="measurable-number-row black-fil">5</h1>
<h1 class="measurable-number-row black-fil">6</h1>
<h1 class="measurable-number-row black-fil">7</h1>
<h1 class="measurable-number-row black-fil">8</h1>
<h1 class="measurable-number-row black-fil">0</h1>
</div>
<div class="measurable-number-row v2">
<h1 class="measurable-number-row">5</h1>
<h1 class="measurable-number-row">2</h1>
<h1 class="measurable-number-row">3</h1>
<h1 class="measurable-number-row">4</h1>
<h1 class="measurable-number-row">5</h1>
<h1 class="measurable-number-row">6</h1>
<h1 class="measurable-number-row">7</h1>
<h1 class="measurable-number-row">8</h1>
<h1 class="measurable-number-row">5</h1>
</div>
<h1 class="measurable-number-row">X</h1>
</div>
<div class="measurable-card-text-block">
<div class="text-regular">Years Experience</div>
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

export default function Home() {
  return (
    <>
      {parse(html)}
    </>
  );
}
