(function(){
  'use strict';

  var root=document.documentElement;
  root.classList.add('js');
  var themeButton=document.querySelector('.theme-toggle');
  if(themeButton){
    var syncTheme=function(){
      var dark=root.dataset.theme==='dark';
      themeButton.setAttribute('aria-label','Switch to '+(dark?'light':'dark')+' mode');
      themeButton.innerHTML='<span aria-hidden="true">'+(dark?'☼':'◐')+'</span>';
    };
    syncTheme();
    themeButton.addEventListener('click',function(){
      var next=root.dataset.theme==='dark'?'light':'dark';
      root.dataset.theme=next;
      try{localStorage.setItem('sanav-theme',next)}catch(e){}
      syncTheme();
    });
  }

  var menuButton=document.querySelector('.menu-btn');
  var nav=document.querySelector('.nav');
  if(menuButton&&nav){
    menuButton.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded',String(open));
    });
    nav.querySelectorAll('a').forEach(function(link){link.addEventListener('click',function(){nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')})});
  }

  var search=document.querySelector('#course-search');
  var cards=[].slice.call(document.querySelectorAll('[data-course]'));
  var count=document.querySelector('#training-count');
  var empty=document.querySelector('#no-results');
  if(search&&cards.length){
    var filter=function(){
      var query=search.value.trim().toLowerCase();var visible=0;
      cards.forEach(function(card){var match=card.dataset.course.indexOf(query)!==-1;card.hidden=!match;if(match)visible++});
      if(count)count.textContent=visible+' learning path'+(visible===1?'':'s');
      if(empty)empty.hidden=visible!==0;
    };
    search.addEventListener('input',filter);
  }

  var clientGrid=document.querySelector('#client-grid');
  var clientRecords=window.sanavClients||[];
  if(clientGrid&&clientRecords.length){
    clientGrid.className='client-logo-grid';clientGrid.innerHTML='';
    clientRecords.forEach(function(client){
      var link=document.createElement('a');link.className='client-logo';link.href=client.website;link.target='_blank';link.rel='noopener noreferrer';
      var image=document.createElement('img');image.src=client.logo;image.alt=client.name+' logo';image.loading='lazy';
      var label=document.createElement('span');label.textContent=client.name;link.append(image,label);clientGrid.append(link);
    });
  }

  if('IntersectionObserver' in window){
    var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}})},{threshold:.08});
    document.querySelectorAll('.section,.page-intro').forEach(function(section){section.classList.add('reveal');observer.observe(section)});
  }
})();
