/*...........................toggle icon navber .............................*/

let menuIcon = document.querySelector('#menu-icon');
let navber = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navber.classList.toggle('active')
}

/*...........................scrool section active .............................*/

let sections = document.querySelector('sections');
let navlinks = document.querySelector('header nav a');

window.onscroll = () => {
    sections.forEach (sec =>{
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.getAttribute('id');

        if(top >- offset && top < offset + height) {
            navlinks.forEach.apply(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            }) 

        }
    })
    /*...........................sticky navber .............................*/
 
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    /*...........................remove toggle icon and navbar .............................*/

    menuIcon.classList.remove('fa-xmark');
    navber.classList.remove('active');

};

/*........................... scroll reveal .............................*/
ScrollReveal({ 
    distance: '80px',
    duration: 2000,
    delay: 200,
});

ScrollReveal().reveal('.home-content, heading', { origin: top });
ScrollReveal().reveal('.home-img, .service-container, .portfolio-box, contact form', { origin: 'buttom' });
ScrollReveal().reveal('.home-content h1 .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });

/*........................... typed js .............................*/

const typed = new Typed('.multiple-text', {
    strings: ['Frontend Developer', 'Web Designer', 'Graphics Dsigner','Office Automation'],
    typeSpeed: 70,
    backSpeed:70,
    backDelay:1000,
    loop: true,
});