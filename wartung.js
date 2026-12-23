(()=>{const target=new Date(2027,2,1).getTime(),start=new Date(2026,11,20).getTime(),$=id=>document.getElementById(id),pad=n=>String(n).padStart(2,"0");$("y").textContent=new Date().getFullYear();const tick=()=>{const now=Date.now(),diff=target-now;if(diff<=0){$("countdown").hidden=true;$("pw").hidden=true;$("done").style.display="block";return false}$("d").textContent=pad(Math.floor(diff/864e5));$("h").textContent=pad(Math.floor(diff/36e5)%24);$("m").textContent=pad(Math.floor(diff/6e4)%60);$("s").textContent=pad(Math.floor(diff/1e3)%60);const pc=Math.min(100,Math.max(2,(now-start)/(target-start)*100));$("pb").style.width=pc+"%";$("pt").textContent=Math.round(pc)+" %";$("pbar").setAttribute("aria-valuenow",Math.round(pc));return true};if(tick()){const t=setInterval(()=>{if(!tick())clearInterval(t)},1000)}})();

(()=>{const form=document.getElementById("update-form"),email=document.getElementById("update-email"),consent=document.getElementById("update-consent"),button=document.getElementById("update-button"),status=document.getElementById("form-status");
form.addEventListener("submit",async e=>{e.preventDefault();status.className="form-status";
if(!email.checkValidity()){status.textContent="Bitte geben Sie eine gültige E-Mail-Adresse ein.";status.classList.add("error");email.focus();return}
if(!consent.checked){status.textContent="Bitte bestätigen Sie, dass ich Ihnen Updates senden darf.";status.classList.add("error");consent.focus();return}
button.disabled=true;button.textContent="Wird gesendet …";status.textContent="";
try{const r=await fetch("/api/update-signup",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({email:email.value.trim(),consent:consent.checked,_honey:form.elements._honey.value})});
if(!r.ok)throw new Error("send failed");
form.reset();status.textContent="Vielen Dank. Ihre Anmeldung ist eingegangen. Sie erhalten eine Bestätigungsmail von no-reply@feugel-services.de.";status.classList.add("ok");
}catch(_){status.innerHTML='Die Anmeldung konnte nicht gesendet werden. Bitte schreiben Sie an <a href="mailto:info@feugel-services.de?subject=Update-Anmeldung">info@feugel-services.de</a>.';status.classList.add("error")}
finally{button.disabled=false;button.textContent="Anmelden"}})})();
