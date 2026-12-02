(function(){
  var b=document.querySelector('.mrx-menu-btn'),d=document.getElementById('mrx-drawer');
  if(b&&d){b.addEventListener('click',function(){var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');document.body.style.overflow=o?'hidden':'';});}
  // Booking / enquiry forms that hand off to WhatsApp (the site has no booking backend)
  document.addEventListener('submit',function(ev){
      var f=ev.target;if(!f||!f.matches||!f.matches('form[data-mrx-wa]'))return;
      ev.preventDefault();
      var ok=true,msg=f.querySelector('.mrx-msg');
      f.querySelectorAll('[data-req]').forEach(function(inp){
        var fld=inp.closest('.mrx-field'),err=fld&&fld.querySelector('.mrx-err'),v=(inp.value||'').trim(),m='';
        if(!v)m='This field is required.';
        else if(inp.type==='tel'&&!/^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/.test(v))m='Enter a valid 10-digit Indian mobile number.';
        else if(inp.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))m='Enter a valid email address.';
        if(fld)fld.classList.toggle('bad',!!m); if(err)err.textContent=m; if(m)ok=false;
      });
      if(!ok){if(msg){msg.className='mrx-msg err';msg.textContent='Please fix the highlighted fields.';}return;}
      var lines=[f.getAttribute('data-mrx-wa')];
      f.querySelectorAll('input,select,textarea').forEach(function(inp){var l=inp.getAttribute('data-label');if(l&&inp.value.trim())lines.push(l+': '+inp.value.trim());});
      var btn=f.querySelector('button[type=submit]');if(btn){btn.classList.add('mrx-loading');btn.disabled=true;}
      var url='https://wa.me/919886919869?text='+encodeURIComponent(lines.join('\n'));
      var w=window.open(url,'_blank');if(w){try{w.opener=null;}catch(_){}}
      setTimeout(function(){
        if(btn){btn.classList.remove('mrx-loading');btn.disabled=false;}
        if(msg){msg.className='mrx-msg ok';msg.innerHTML='WhatsApp has opened with your details. Press <b>Send</b> to confirm. Prefer to call? <a href="tel:+919886919869">+91 98869 19869</a>.';}
        if(!w){location.href=url;}
      },600);
  });
  document.addEventListener('input',function(ev){var f=ev.target.closest&&ev.target.closest('.mrx-field.bad');if(f){f.classList.remove('bad');var er=f.querySelector('.mrx-err');if(er)er.textContent='';}});
})();