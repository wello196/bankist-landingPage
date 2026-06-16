'use strict';

///////////////////////////////////////

//Declarations
const modal = document.querySelector('.modal');
const showModal=document.querySelectorAll('.btn--show-modal');
const closeModal=document.querySelector('.btn--close-modal');
const overlay=document.querySelector('.overlay')
const allSection=document.querySelectorAll('.section')
const allButtons=document.getElementsByTagName('button');
const header=document.querySelector('.header')
const btnScrollTo=document.querySelector('.btn--scroll-to')
const section1=document.querySelector('#section--1')
const navBarLinks=document.querySelector('.nav__links')
const navBarLink=document.querySelectorAll('.nav__link')
const nav=document.querySelector('.nav')
const tabContainer=document.querySelector('.operations__tab-container');
const tabs=document.querySelectorAll('.operations__tab')
const operations=document.querySelectorAll('.operations__content')

// Modal window
function close(){
  modal.classList.add('hidden');
  overlay.classList.add('hidden')
}
for(let i of showModal)
{
  i.addEventListener('click',function(e){
    e.preventDefault()
    modal.classList.remove('hidden')
  overlay.classList.remove('hidden')
  })
}

closeModal.addEventListener('click',close)
overlay.addEventListener('click',close)

document.addEventListener('keydown',function(e){
  if(e.key==='Escape')return close()
})



//page navigation
navBarLinks.addEventListener('click',function(e){
  e.preventDefault();
  const id=e.target.getAttribute('href')
  document.querySelector(id).scrollIntoView({behavior:'smooth'})
})

//menu fade animation
navBarLinks.addEventListener('mouseover',function(e){
  const hover=e.target.closest('.nav__link')
  if(!hover)return
  navBarLink.forEach(v=>v.style.opacity=0.5)
  hover.style.opacity=1;
})



//button scrolling
btnScrollTo.addEventListener('click',function(){
  section1.scrollIntoView({behavior:'smooth'})
})




//create and delete cookies
const message=document.createElement('div');
message.classList.add('cookie-message');
message.innerHTML='We use cookied for improved functionality and analytics. <button class="btn btn--close-cookie">Got it!</button>'


header.prepend(message);
const cookieButton=document.querySelector('.btn--close-cookie')
cookieButton.addEventListener('click',function(){
  message.remove();
})


//styles for cookie
message.style.backgroundColor='#37383d';
message.style.width='120%'

message.style.height=Number.parseInt(getComputedStyle(message).height,10)+40+'px'
console.log(getComputedStyle(nav).height);




//tabbed component
tabContainer.addEventListener('click',function(e){
  const clicked=e.target.closest('.operations__tab')
  if(!clicked)return
  tabs.forEach(v=>v.classList.remove('operations__tab--active'))
  operations.forEach(v=>v.classList.remove('operations__content--active'))
  clicked.classList.add('operations__tab--active')
  document.querySelector(`.operations__content--${clicked.dataset.tab}`).classList.add('operations__content--active')
})



// sticky menu
// window.addEventListener('scroll',function(){
//   console.log(this.window.scrollY)
//  })


//sticky menu using observer API
const stickyMenu=function(entries){
  const [entry]=entries;
  if(!entry.isIntersecting)nav.classList.add('sticky');
  else nav.classList.remove('sticky');
  
}
const menuObserver=new IntersectionObserver(stickyMenu,{
  root:null,
  threshold:0,
  rootMargin:`-${getComputedStyle(nav).height}`
})
menuObserver.observe(header)



//animating sections
const revealSections=function(entries,observer){
  entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    entry.target.classList.remove('section--hidden')
    observer.unobserve(entry.target)
  })
}

const sectionObserver=new IntersectionObserver(revealSections,{
  root:null,
  threshold:0.15
})
allSection.forEach((v,i)=>{
  sectionObserver.observe(v)
  v.classList.add('section--hidden')
})




//lazy loading images
const imageLoading=function(entries,observer){
  entries.forEach(entry=>{
    entry.target.src=entry.target.dataset.src;
    entry.target.addEventListener('load',function(){
      entry.target.classList.remove('lazy-img')
    })
  })
}
const loadedImages=document.querySelectorAll('img[data-src]')
console.log(loadedImages)
const imageObserver=new IntersectionObserver(imageLoading,{
  root:null,
  threshold:0,

})

loadedImages.forEach(v=>imageObserver.observe(v));




//slider
const slider=document.querySelector('.slider')
const slides=document.querySelectorAll('.slide')
const btnLeft=document.querySelector('.slider__btn--left')
const btnRight=document.querySelector('.slider__btn--right')

slides.forEach((s,i)=>s.style.transform=`translateX(${100*i}%)`)
let curSlide=0;
const maxSlide=slides.length-1
const nexSlide=function(){
   maxSlide===curSlide?curSlide=0:curSlide++;
  slides.forEach((s,i)=>s.style.transform=`translateX(${100*(i-curSlide)}%)`)
}
const prevSlide=function(){
   curSlide===0?curSlide=maxSlide:curSlide--;
  slides.forEach((s,i)=>s.style.transform=`translateX(${100*(i-curSlide)}%)`)
}
btnRight.addEventListener('click',nexSlide)
btnLeft.addEventListener('click',prevSlide)

document.addEventListener('keydown',function(e){
  
  if(e.key==='ArrowRight')nexSlide();
  if(e.key==='ArrowLeft')prevSlide();
})




//make sure you want close the tab
window.addEventListener('beforeunload',function(e){
  e.preventDefault();
})




