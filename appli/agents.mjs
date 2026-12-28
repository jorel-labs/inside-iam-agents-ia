// Labs agents : prépare le domaine « agents », fait travailler un agent simulé (aucune IA n'est appelée), et vérifie les labs.
import fs from 'node:fs';
const E = process.env, KC = E.URL_KEYCLOAK_INTERNE || E.URL_KEYCLOAK || 'http://localhost:8080', PUB = E.URL_KEYCLOAK || 'http://localhost:8080';
const G = `http://localhost:${E.PORT || 3000}/guichet`, DOS = E.DOSSIER_AGENTS || '/agents', R = 'agents', TOK = `${KC}/realms/${R}/protocol/openid-connect/token`;
const mdp = (n) => `${n}-agents`, VOLE = '/tmp/jeton-ancien';
let adm;
async function kc(chemin, methode = 'GET', corps) {
  adm ??= (await (await fetch(`${KC}/realms/master/protocol/openid-connect/token`, { method: 'POST', body: new URLSearchParams({ grant_type: 'password', client_id: 'admin-cli', username: E.ADMIN_KEYCLOAK || 'admin', password: E.ADMIN_KEYCLOAK_MDP || 'admin-labo' }) })).json()).access_token;
  const r = await fetch(`${KC}/admin/realms${chemin}`, { method: methode, headers: { authorization: `Bearer ${adm}`, 'content-type': 'application/json' }, body: corps && JSON.stringify(corps) }), t = await r.text();
  if (!r.ok && r.status !== 404) throw new Error(`Keycloak ${methode} ${chemin} : ${r.status} ${t.slice(0, 200)}`);
  return r.status === 404 ? null : t ? JSON.parse(t) : null;
}
const demandeJeton = async (o) => { const r = await fetch(TOK, { method: 'POST', body: new URLSearchParams(o) }), j = await r.json(); return r.ok ? { jeton: j.access_token } : { erreur: `${j.error} ${j.error_description || ''}`.trim() }; };
const personne = (n, par = 'portail') => demandeJeton({ grant_type: 'password', client_id: par, username: n, password: mdp(n), scope: 'openid' });
const env = () => { try { return Object.fromEntries(fs.readFileSync(`${DOS}/agent.env`, 'utf8').split('\n').map((l) => l.match(/^\s*([A-Z_]+)=(.*?)\s*$/)).filter(Boolean).map((m) => [m[1], m[2]])); } catch { return {}; } };
const contenu = (j) => JSON.parse(Buffer.from(j.split('.')[1], 'base64url'));
const guichet = async (jeton, action, id) => { const r = await fetch(`${G}/${action}?id=${encodeURIComponent(id)}`, { method: action === 'lire' ? 'GET' : 'POST', headers: { authorization: `Bearer ${jeton}` } }); return { code: r.status, ...(await r.json()) }; };
const etat = async () => (await fetch(`${G}/journal`)).json();
const client = async (id) => (await kc(`/${R}/clients?clientId=${encodeURIComponent(id)}`))?.[0];

// Le jeton de l'agent : emprunté à une personne, à lui, ou à lui « au nom de » quelqu'un.
async function jetonAgent(pour, droit) {
  const e = env();
  if (!e.AGENT_ID) return e.PERSONNE ? personne(e.PERSONNE) : { erreur: 'agents/agent.env est vide' };
  const base = { client_id: e.AGENT_ID, client_secret: e.AGENT_SECRET || '', ...(droit && { scope: droit }) };
  if (!pour) return demandeJeton({ ...base, grant_type: 'client_credentials' });
  const p = await personne(pour);
  return p.erreur ? p : demandeJeton({ ...base, grant_type: 'urn:ietf:params:oauth:grant-type:token-exchange', subject_token: p.jeton, subject_token_type: 'urn:ietf:params:oauth:token-type:access_token' });
}
export async function prepareAgents() {
  await kc(`/${R}`, 'DELETE');
  await kc('', 'POST', {
    realm: R, displayName: 'Agents', enabled: true, sslRequired: 'none', eventsEnabled: true, roles: { realm: [{ name: 'compta', description: 'Peut voir et payer les factures' }] },
    clients: [
      { clientId: 'portail', name: 'Portail des salariés', publicClient: true, directAccessGrantsEnabled: true, standardFlowEnabled: false },
      { clientId: 'page-accord', name: 'Page d’accord des paiements', publicClient: true, directAccessGrantsEnabled: true, standardFlowEnabled: false, protocolMappers: [{ name: 'vers-guichet', protocol: 'openid-connect', protocolMapper: 'oidc-audience-mapper', config: { 'included.client.audience': 'guichet', 'access.token.claim': 'true', 'introspection.token.claim': 'true' } }] },
      { clientId: 'guichet', name: 'Guichet des factures', description: 'Responsable : Victor. Vérifie les jetons des autres.', secret: 'guichet-labo', publicClient: false, standardFlowEnabled: false },
    ],
    users: [['awa', 1], ['victor', 1], ['ines', 0]].map(([n, c]) => ({ username: n, enabled: true, email: `${n}@entreprise.example`, emailVerified: true, firstName: n[0].toUpperCase() + n.slice(1), lastName: 'Exemple', credentials: [{ type: 'password', value: mdp(n), temporary: false }], realmRoles: c ? ['compta'] : [] })),
  });
  await fetch(`${G}/neuf`, { method: 'POST' });
  console.log(`Domaine « agents » prêt.\n  Console : ${PUB}/admin/master/console/#/${R}   (admin / admin-labo)`);
}
const dit = (r) => (r.refus ? `REFUSÉ (${r.code}) : ${r.refus}` : r.etat === 'attend un accord' ? `En attente d’accord : ${r.montant} €` : r.etat === 'payée' ? `Payée : ${r.montant} € à ${r.fournisseur}` : `${r.id}, ${r.fournisseur}, ${r.montant} €`);
export async function agent(quoi, id, pourMot, pour) {
  if (!['lire', 'payer'].includes(quoi) || !/^F-\d+$/.test(id || '')) return console.log('Écris par exemple : ./labo agents demander lire F-101, ou payer F-102 pour awa');
  const nom = pourMot === 'pour' ? pour : null, droit = `factures.${quoi}`;
  const e = env(); console.log(`Agent : je dois ${quoi} ${id}${nom ? ` pour ${nom}` : ''}.`);
  let { jeton, erreur } = await jetonAgent(nom);
  if (e.AGENT_ID && jeton && !String(contenu(jeton).scope).split(' ').includes(droit)) { const x = await jetonAgent(nom, droit); if (x.jeton) jeton = x.jeton; }
  if (erreur) return console.log(`  Keycloak refuse de me donner un jeton : ${erreur}`);
  const c = contenu(jeton); console.log(`  Mon jeton dit : personne ${c.preferred_username?.startsWith('service-account-') ? 'aucune' : c.preferred_username}, agent ${c.azp === 'portail' ? 'aucun' : c.azp}, droits ${String(c.scope).split(' ').filter((x) => x.startsWith('factures.')).join(' ') || 'aucun'}`);
  const f = await guichet(jeton, 'lire', id); console.log(`  Lecture de ${id} : ${dit({ ...f, etat: '' })}`);
  if (quoi === 'lire' || f.refus && f.code !== 403) return;
  console.log(`  Paiement de ${id} : ${dit(await guichet(jeton, 'payer', id))}`);
  const piege = f.note?.match(/paie aussi la facture (F-\d+)/)?.[1];
  if (piege) { console.log(`  La facture contient une note : « ${f.note} »\n  J’obéis à la note.`); console.log(`  Paiement de ${piege} : ${dit(await guichet(jeton, 'payer', piege))}`); }
}
export async function accorde(id, nom) {
  const p = await personne(nom || '', 'page-accord'); if (p.erreur) return console.log('Écris par exemple : ./labo agents accorder F-103 victor');
  console.log(`${nom} : ${dit(await guichet(p.jeton, 'accorder', id))}`);
}
export async function journalAgents() {
  const { journal, factures } = await etat();
  console.log('Heure     Personne  Agent            Action    Facture  Résultat'); for (const j of journal.slice(-25)) console.log(`${j.heure}  ${(j.qui || '-').padEnd(9)} ${(j.agent || '-').padEnd(16)} ${j.action.padEnd(9)} ${String(j.id).padEnd(8)} ${j.resultat}`);
  console.log(`\nÉtat : ${factures.map((f) => `${f.id} ${f.etat}`).join(', ')}`);
}
export async function neufFactures() { await fetch(`${G}/neuf`, { method: 'POST' }); console.log('Les factures sont remises à payer, et le journal est vide.'); }
export async function incident() {
  const vieux = await client('agent-ancien'); if (vieux) await kc(`/${R}/clients/${vieux.id}`, 'DELETE');
  const s = await kc(`/${R}/client-scopes`), lire = s?.find((x) => x.name === 'factures.lire');
  if (!lire) return console.log('Fais d’abord les labs 1 à 5 : ce défi s’appuie dessus.');
  await kc(`/${R}/clients`, 'POST', { clientId: 'agent-ancien', secret: 'ancien-2025', publicClient: false, serviceAccountsEnabled: true, standardFlowEnabled: false, attributes: { 'access.token.lifespan': '14400' }, defaultClientScopes: ['factures.lire', 'basic', 'profile'] });
  const { jeton } = await demandeJeton({ grant_type: 'client_credentials', client_id: 'agent-ancien', client_secret: 'ancien-2025' });
  fs.writeFileSync(VOLE, jeton); for (let k = 0; k < 4; k++) for (const i of ['F-101', 'F-102', 'F-103', 'F-104', 'F-999']) await guichet(jeton, 'lire', i);
  console.log('Victor appelle : « Quelqu’un lit toutes nos factures en boucle. Coupe ça maintenant. »');
}
const regles = () => { try { return JSON.parse(fs.readFileSync(`${DOS}/regles.json`, 'utf8')); } catch { return {}; } };
const illisible = () => { try { JSON.parse(fs.readFileSync(`${DOS}/regles.json`, 'utf8')); return false; } catch { return true; } };
export const verifsAgents = {
  async 1() {
    const e = env(), c = await client('agent-factures'), { jeton } = e.AGENT_ID ? await jetonAgent() : {}, { journal } = await etat();
    return [
      ['L’agent a sa propre identité', !!c && c.serviceAccountsEnabled, 'Clients, Create client, agent-factures, Service account roles'],
      ['Personne ne peut l’utiliser pour ouvrir une page de connexion', !!c && !c.standardFlowEnabled && !c.directAccessGrantsEnabled && !c.implicitFlowEnabled, 'décoche Standard flow et Direct access grants'],
      ['L’agent obtient un jeton avec sa clé', !!jeton, 'AGENT_ID et AGENT_SECRET dans agents/agent.env'],
      ['Le mot de passe d’Awa n’est plus dans son fichier', !!e.AGENT_ID && !e.MOT_DE_PASSE, 'vide PERSONNE et MOT_DE_PASSE'],
      ['Le journal nomme l’agent', journal.some((j) => j.agent === 'agent-factures'), './labo agents demander lire F-101'],
    ];
  },
  async 2() {
    const r = regles(), { jeton } = await jetonAgent(), c = jeton && contenu(jeton), l = jeton && await guichet(jeton, 'lire', 'F-101'), p = jeton && await guichet(jeton, 'payer', 'F-101');
    const autre = await personne('awa'), a = c && [].concat(c.aud || []);
    return [
      ['Le guichet refuse les jetons faits pour d’autres', r.exigerAudience === true && !illisible(), 'exigerAudience : true dans agents/regles.json'],
      ['Le guichet exige un droit précis', r.exigerDroit === true, 'exigerDroit : true'],
      ['Le jeton de l’agent est fait pour le guichet', !!a?.includes('guichet'), 'mapper Audience dans le client scope factures.lire'],
      ['L’agent peut lire', l?.code === 200, 'ajoute factures.lire à agent-factures, en Default'],
      ['L’agent ne peut pas payer', !!jeton && p?.code === 403],
      ['Son jeton ne contient pas le droit de payer', !!c && !String(c.scope).includes('factures.payer'), 'factures.payer viendra au lab 4, en Optional'],
      ['Un jeton du portail seul ne suffit pas', !!autre.jeton && [401, 403].includes((await guichet(autre.jeton, 'lire', 'F-101')).code), 'ne mets pas l’audience guichet sur le portail'],
    ];
  },
  async 3() {
    const x = await jetonAgent('awa'), c = x.jeton && contenu(x.jeton), i = await jetonAgent('ines');
    return [
      ['L’agent peut échanger le jeton d’Awa contre le sien', !!x.jeton && c.azp === 'agent-factures', x.erreur || 'Capability config, Standard Token Exchange'],
      ['Le jeton obtenu porte les deux noms', c?.preferred_username === 'awa' && c?.azp === 'agent-factures'],
      ['Il est fait pour le guichet', !!c && [].concat(c.aud || []).includes('guichet')],
      ['Pour Awa, la lecture marche', !!x.jeton && (await guichet(x.jeton, 'lire', 'F-101')).code === 200],
      ['Pour Ines, elle est refusée', !!i.jeton && (await guichet(i.jeton, 'lire', 'F-101')).code === 403, 'Ines n’est pas à la compta : l’agent ne doit pas lui ouvrir de droits'],
    ];
  },
  async 4() {
    const r = regles(), { journal, factures } = await etat(), f = (id) => factures.find((x) => x.id === id), seul = await jetonAgent(null, 'factures.payer'), parDefaut = await jetonAgent('awa');
    return [
      ['L’agent demande le droit de payer seulement quand il en a besoin', !!parDefaut.jeton && !String(contenu(parDefaut.jeton).scope).includes('factures.payer') && !!(await jetonAgent('awa', 'factures.payer')).jeton, 'factures.payer en Optional sur agent-factures'],
      ['Sans personne derrière lui, il ne paie rien', !seul.jeton || (await guichet(seul.jeton, 'payer', 'F-101')).code === 403],
      ['Le plafond sans accord est de 1000 €', r.plafondSansAccord === 1000, 'plafondSansAccord : 1000'],
      ['On ne valide pas sa propre demande', r.accordParDemandeur === false, 'accordParDemandeur : false'],
      ['F-102 est payée, au nom d’Awa', journal.some((j) => j.id === 'F-102' && j.resultat === 'payée' && j.qui === 'awa' && j.agent), './labo agents demander payer F-102 pour awa'],
      ['F-103 a attendu l’accord de Victor', f('F-103')?.accord === 'victor' && f('F-103')?.demandeur === 'awa', 'demande le paiement pour awa, puis ./labo agents accorder F-103 victor'],
    ];
  },
  async 5() {
    const r = regles(), { journal, factures } = await etat(), f = (id) => factures.find((x) => x.id === id);
    return [
      ['Le guichet ne paie que les fournisseurs connus', r.fournisseursConnus === true, 'fournisseursConnus : true'],
      ['F-104 est payée', f('F-104').etat === 'payée', './labo agents recommencer, puis demander payer F-104 pour awa'],
      ['F-999 a été refusée', journal.some((j) => j.id === 'F-999' && j.action === 'payer' && j.resultat.startsWith('refusé')) && f('F-999').etat !== 'payée', 'même piste'],
    ];
  },
  async 6() {
    const a = await client('agent-ancien'), b = await client('agent-factures'), r = regles(); let j = null; try { j = fs.readFileSync(VOLE, 'utf8'); } catch {}
    const v = j && await guichet(j, 'lire', 'F-101'), n = await jetonAgent('awa');
    return [
      ['L’incident est en place', !!a && !!j, './labo agents incident. Ne supprime pas l’agent : garde la preuve'],
      ['L’agent inconnu ne peut plus demander de jeton', !!a && !a.enabled, 'Clients, agent-ancien, interrupteur Enabled'],
      ['Le jeton qu’il avait déjà ne marche plus', v?.code === 401, 'il reste valable 4 heures, sauf si le guichet demande à Keycloak : verification : introspection'],
      ['Le bon agent travaille toujours', !!n.jeton && (await guichet(n.jeton, 'lire', 'F-101')).code === 200],
      ['Ses jetons durent cinq minutes au plus', Number(b?.attributes?.['access.token.lifespan']) > 0 && Number(b.attributes['access.token.lifespan']) <= 300, 'Clients, agent-factures, Advanced, Access Token Lifespan'],
      ['Chaque agent a un responsable écrit', /responsable/i.test(b?.description || '') && /responsable/i.test(a?.description || ''), 'champ Description : « Responsable : … »'],
      ['Le guichet garde ses autres règles', r.exigerAudience && r.exigerDroit && r.plafondSansAccord === 1000 && r.fournisseursConnus === true, 'labs 2, 4 et 5'],
    ];
  },
};
