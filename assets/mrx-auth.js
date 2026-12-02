/* Login / Sign up: front-end only. No backend is connected yet.
   To connect authentication later, define window.MRX_AUTH before this file loads:
     window.MRX_AUTH = {
       login:  function(email, password){ return Promise },          // resolve on success, reject(Error) on failure
       signup: function({name, phone, email, password}){ return Promise },
       google: function(){ return Promise },
       resetPassword: function(email){ return Promise }
     };
   Until then the forms validate input and tell visitors to book by phone / WhatsApp. */
(function(){
  var $=function(s){return document.querySelector(s)};
  var A=window.MRX_AUTH||null;
  var SOON='Online accounts are coming soon. To book a service now, call +91 98869 19869 or message us on WhatsApp.';
  function msg(form,type,text){var m=form.querySelector('.mrx-msg');if(m){m.className='mrx-msg '+type;m.textContent=text;}}
  function fieldErr(id,text){var i=$(id);if(!i)return true;var f=i.closest('.mrx-field');f.classList.toggle('bad',!!text);f.querySelector('.mrx-err').textContent=text||'';return !text;}
  function busy(form,on){var b=form.querySelector('button[type=submit]');if(b){b.disabled=on;b.classList.toggle('mrx-loading',on);}}
  function run(form,fn,okText){
    if(!A||!fn){msg(form,'info',SOON);return;}
    busy(form,true);msg(form,'info','Please wait…');
    Promise.resolve().then(fn).then(function(){busy(form,false);msg(form,'ok',okText);},function(err){busy(form,false);msg(form,'err',(err&&err.message)||'Something went wrong. Please try again.');});
  }
  var emailRe=/^[^\s@]+@[^\s@]+\.[^\s@]+$/, phoneRe=/^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;
  document.addEventListener('input',function(ev){var f=ev.target.closest&&ev.target.closest('.mrx-field.bad');if(f){f.classList.remove('bad');f.querySelector('.mrx-err').textContent='';}});
  document.querySelectorAll('[data-google]').forEach(function(b){b.addEventListener('click',function(){run(b.form,A&&A.google&&function(){return A.google();},'Redirecting to Google…');});});
  var lf=$('#mrx-login');
  if(lf){
    lf.addEventListener('submit',function(ev){ev.preventDefault();
      var em=$('#li-email').value.trim(),pw=$('#li-pass').value;
      var ok=fieldErr('#li-email',emailRe.test(em)?'':'Enter a valid email address.');
      ok=fieldErr('#li-pass',pw?'':'Enter your password.')&&ok;
      if(!ok){msg(lf,'err','Please fix the highlighted fields.');return;}
      run(lf,A&&A.login&&function(){return A.login(em,pw);},'Signed in successfully.');
    });
    $('#mrx-forgot').addEventListener('click',function(){
      var em=$('#li-email').value.trim();
      if(!fieldErr('#li-email',emailRe.test(em)?'':'Enter your email above, then tap "Forgot password?" again.'))return;
      run(lf,A&&A.resetPassword&&function(){return A.resetPassword(em);},'If an account exists for '+em+', a reset link is on its way.');
    });
  }
  var sf=$('#mrx-signup');
  if(sf){sf.addEventListener('submit',function(ev){ev.preventDefault();
    var name=$('#su-name').value.trim(),ph=$('#su-phone').value.trim(),em=$('#su-email').value.trim(),pw=$('#su-pass').value,pw2=$('#su-pass2').value;
    var ok=fieldErr('#su-name',name.length>=2?'':'Enter your full name.');
    ok=fieldErr('#su-phone',phoneRe.test(ph)?'':'Enter a valid 10-digit Indian mobile number.')&&ok;
    ok=fieldErr('#su-email',emailRe.test(em)?'':'Enter a valid email address.')&&ok;
    ok=fieldErr('#su-pass',(pw.length>=8&&/[a-z]/i.test(pw)&&/\d/.test(pw))?'':'At least 8 characters with letters and numbers.')&&ok;
    ok=fieldErr('#su-pass2',(pw2&&pw2===pw)?'':'Passwords do not match.')&&ok;
    if(!ok){msg(sf,'err','Please fix the highlighted fields.');return;}
    if(!$('#su-terms').checked){msg(sf,'err','Please tick the consent box to continue.');return;}
    run(sf,A&&A.signup&&function(){return A.signup({name:name,phone:ph,email:em,password:pw});},'Account created! Check your email to confirm, then sign in.');
  });}
})();