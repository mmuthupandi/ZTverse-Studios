import React from 'react';
import parse from 'html-react-parser';

const html = `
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
<h1 class="hero-title" section="title">Get in Touch with ZTverse
                  </h1>
</div>
<div class="footer-short-text-block" data-w-id="a548a049-41e3-c024-ba30-2ac1811dfc92" style="opacity:0">
<p class="text-regular mx" section="short-text">Book a discovery call and let’s build something
                    exceptional together.</p>
</div>
<div style="max-width: 1000px; width: 100%; margin: 40px auto; background: white; padding: 60px; border-radius: 24px; box-shadow: 0 10px 40px rgba(0,0,0,0.08); text-align: left; border: 1px solid rgba(0,0,0,0.05); position: relative; z-index: 10;">
<form data-name="Contact Form" id="contact-form" name="contact-form">
<div style="margin-bottom: 24px;">
<label style="display:block; margin-bottom: 8px; font-weight: 500; color: #333;">Name</label>
<input placeholder="Your Name" required="" style="width: 100%; padding: 14px 16px; border: 1px solid #e0e0e0; border-radius: 12px; font-size: 1rem; outline: none; transition: border-color 0.2s;" type="text">
</div>
<div style="margin-bottom: 24px;">
<label style="display:block; margin-bottom: 8px; font-weight: 500; color: #333;">Email
                        Address</label>
<input placeholder="you@company.com" required="" style="width: 100%; padding: 14px 16px; border: 1px solid #e0e0e0; border-radius: 12px; font-size: 1rem; outline: none; transition: border-color 0.2s;" type="email">
</div>
<div style="margin-bottom: 32px;">
<label style="display:block; margin-bottom: 8px; font-weight: 500; color: #333;">Project
                        Details</label>
<textarea placeholder="Tell us about what you want to build..." required="" rows="4" style="width: 100%; padding: 14px 16px; border: 1px solid #e0e0e0; border-radius: 12px; font-size: 1rem; font-family: inherit; outline: none; transition: border-color 0.2s; resize: vertical;"></textarea>
</div>
<button onmouseout="this.style.background='#ef4444'; this.style.transform='scale(1)';" onmouseover="this.style.background='#dc2626'; this.style.transform='scale(1.02)';" style="background: #ef4444; color: white; border: none; padding: 16px 32px; border-radius: 100px; font-size: 1.125rem; font-weight: 600; width: 100%; cursor: pointer; transition: transform 0.2s, background 0.2s;" type="submit">Submit Request</button>
</form>
<div id="form-success-message" style="display: none; padding: 40px; text-align: center; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 16px; margin-top: 20px;">
<h3 style="color: #166534; font-size: 1.5rem; margin-bottom: 12px; font-weight: 600;">Success!</h3>
<p style="color: #15803d; font-size: 1.1rem; margin: 0;">We have received your details and will
                      contact you very soon to discuss your project.</p>
</div>
<script>
                    document.getElementById('contact-form').addEventListener('submit', function (e) {
                      e.preventDefault();
                      this.style.display = 'none';
                      document.getElementById('form-success-message').style.display = 'block';
                    });
                  </script>
</div>
</div><img alt="" class="footer-background-image" loading="lazy" sizes="100vw" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Bottom%20Bg.png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-1600.png 1600w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-2000.png 2000w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Bottom%20Bg.png 5464w">
</div>
<div class="contact-fil"></div>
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

`;

export default function Contact() {
  return (
    <>
      {parse(html)}
    </>
  );
}
