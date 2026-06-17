import React from 'react';
import parse from 'html-react-parser';

const html = `
<section class="section hero">
<div class="container-1440">
<div class="hero-contant-wrapper" style="text-align: center; max-width: 800px; margin: 0 auto; padding: 100px 20px 40px 20px;">
<h1 class="heading-h1">Our Story</h1>
<p class="text-regular" style="margin-top: 24px; font-size: 1.125rem;">We are a passionate team of
              designers, engineers, and strategists. We believe in building digital products that push the boundaries of
              innovation and creativity.</p>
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
<h2 class="section-sub-title" section="title">Who We Are</h2>
</div>
<div class="section-short-text-block" data-w-id="a4406321-e903-2b9a-10df-4e1dce98c082">
<p class="text-regular" section="sub-text">The principles that drive our team and shape our
                          digital experiences.</p>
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
<h2 class="analysis-card-title">Our Mission</h2>
<div class="text-regular">To empower businesses by building seamless, high-performance digital
                            tools that users love.</div>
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
<h2 class="analysis-card-title">Our Vision</h2>
<div class="text-regular">To become the leading digital studio shaping the next generation of
                            the internet, integrating modern frameworks and AI.</div>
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
<h2 class="analysis-card-title">Our Approach</h2>
<div class="text-regular">We blend aesthetic design with robust engineering, ensuring every
                            product is scalable, fast, and beautiful.</div>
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
<h2 class="analysis-card-title">Our Values</h2>
<div class="text-regular">Innovation, transparency, and relentless dedication to quality in
                            every single pixel we deliver.</div>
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
<div class="w-layout-grid" data-scroll="Fade" style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; padding-top: 40px;">
<div class="analysis-card" style="background: white; border: 1px solid #eaeaea; border-radius: 20px; padding: 40px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); opacity: 1 !important; transform: none !important;">
<h2 style="font-size: 1.5rem; font-weight: 600; margin-bottom: 16px; color: #111;">Our Mission</h2>
<p style="font-size: 1.1rem; color: #555; line-height: 1.6; margin: 0;">To empower businesses by
                    building seamless, high-performance digital tools that users love. We aim to bridge the gap between
                    complex engineering and beautiful design.</p>
</div>
<div class="analysis-card" style="background: white; border: 1px solid #eaeaea; border-radius: 20px; padding: 40px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); opacity: 1 !important; transform: none !important;">
<h2 style="font-size: 1.5rem; font-weight: 600; margin-bottom: 16px; color: #111;">Our Vision</h2>
<p style="font-size: 1.1rem; color: #555; line-height: 1.6; margin: 0;">To become the leading digital
                    studio shaping the next generation of the internet, integrating modern frameworks and AI.</p>
</div>
<div class="analysis-card" style="background: white; border: 1px solid #eaeaea; border-radius: 20px; padding: 40px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); opacity: 1 !important; transform: none !important;">
<h2 style="font-size: 1.5rem; font-weight: 600; margin-bottom: 16px; color: #111;">Our Approach</h2>
<p style="font-size: 1.1rem; color: #555; line-height: 1.6; margin: 0;">We blend aesthetic design with
                    robust engineering, ensuring every product is scalable, fast, and beautiful.</p>
</div>
<div class="analysis-card" style="background: white; border: 1px solid #eaeaea; border-radius: 20px; padding: 40px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); opacity: 1 !important; transform: none !important;">
<h2 style="font-size: 1.5rem; font-weight: 600; margin-bottom: 16px; color: #111;">Our Values</h2>
<p style="font-size: 1.1rem; color: #555; line-height: 1.6; margin: 0;">Innovation, transparency, and
                    relentless dedication to quality in every single pixel we deliver.</p>
</div>
</div>
</div>
</div>
</div>
</section>&gt;<section class="section">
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

`;

export default function About() {
  return (
    <>
      {parse(html)}
    </>
  );
}
