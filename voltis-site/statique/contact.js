// Améliore le formulaire : sujet prérempli par le lien (?sujet=…) et envoi sans changer de page.
// Sans ce script, le formulaire fonctionne quand même.
const form = document.querySelector('.contact form'), etat = form.querySelector('.etat'), bouton = form.querySelector('button');
const voulu = new URLSearchParams(location.search).get('sujet') ?? location.pathname.split('/').pop();
if ([...form.sujet.options].some((o) => o.value === voulu)) form.sujet.value = voulu;

form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  if (bouton.ariaDisabled === 'true') return; // double envoi ; « disabled » ferait perdre le focus au clavier
  bouton.ariaDisabled = 'true';
  form.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid');
  etat.className = 'etat';
  etat.textContent = 'Envoi en cours…';
  try {
    const r = await fetch(form.action, { method: 'POST', body: new URLSearchParams(new FormData(form)), headers: { Accept: 'application/json' } });
    const { erreur, champ } = await r.json();
    if (champ) { form.elements[champ].ariaInvalid = 'true'; form.elements[champ].focus(); }
    if (!r.ok) throw new Error(erreur);
    form.reset();
    etat.classList.add('ok');
    etat.textContent = 'Message envoyé. Nous vous répondrons à l’adresse mail indiquée.';
  } catch (e) {
    etat.classList.add('erreur');
    // TypeError ou SyntaxError : réseau coupé ou réponse illisible, leur texte n'aiderait pas le visiteur.
    etat.textContent = e.constructor === Error && e.message ? e.message : 'Votre message n’est pas parti. Vérifiez votre connexion ou écrivez-nous directement par mail.';
  }
  bouton.ariaDisabled = null;
});
