(function(){
 var c=document.getElementById('carousel'); if(!c) return;
 var s=[].slice.call(c.querySelectorAll('.slide')), d=c.querySelector('.dots'), i=0, dots=[];
 function show(n){ i=(n+s.length)%s.length; s.forEach(function(e,k){e.hidden=k!==i}); dots.forEach(function(e,k){e.classList.toggle('on',k===i);e.setAttribute('aria-selected',k===i)}); }
 s.forEach(function(_,k){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-label','Testimonial '+(k+1));b.onclick=function(){show(k)};d.appendChild(b);dots.push(b)});
 c.querySelector('.prev').onclick=function(){show(i-1)}; c.querySelector('.next').onclick=function(){show(i+1)};
 show(0);
})();
