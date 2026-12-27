import { publicBrowserStorageCheck } from "./browser-storage-policy.mjs";
import { requesterReviewerScenarios } from "./requester-reviewer-scenarios.mjs";

/** Actual requester/reviewer acceptance; checkpoints follow their assertions. */
export function requesterReviewerBrowserJourney(credentials) {
  return `
(async () => {
 const scenarios = [];
 const expected = ${JSON.stringify(requesterReviewerScenarios)};
 const record = async(index) => {
  check(index === scenarios.length, 'Scenario checkpoint order changed');
  scenarios.push(expected[index]);
  const response = await fetch('/__paired-progress', {method:'POST',body:JSON.stringify({scenarios,diagnostics:window.fixtureDiagnostics})});
  check(response.ok, 'Scenario progress could not be recorded');
 };
 const accounts = ${JSON.stringify(credentials).replaceAll("<", "\\u003c")};
 const wait = async (predicate, name) => { for (let n=0;n<400;n++) { if(predicate()) return; await new Promise(r=>setTimeout(r,25)); } throw Error('Timed out: '+name); };
 const check = (value,message) => { if(!value) throw Error(message); };
 const button = (label,root=document) => [...root.querySelectorAll('button')].find(el=>el.textContent.trim()===label && !el.disabled);
 const click = async(label,root=document) => { await wait(()=>button(label,root),label); button(label,root).click(); await new Promise(resolve => setTimeout(resolve,75)); };
 const fill = (id,value) => { const input=document.getElementById(id); check(input, 'Missing control '+id); input.value=value; input.dispatchEvent(new Event('input',{bubbles:true})); };
 const login = async(index) => { await wait(()=>document.querySelector('#username'), 'Login'); fill('username',accounts.users[index]); fill('password', accounts.password); document.querySelector('form').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})); };
 const field = (scope) => 'field-'+encodeURIComponent(scope);
 const ready = async() => wait(()=>document.querySelector('app-runtime-form') && !document.querySelector('app-case-detail [role="status"]'), 'Runtime readiness');
 const confirm = async() => { await wait(()=>document.querySelector('dialog[open]'), 'Confirmation'); await click('Continue',document.querySelector('dialog[open]')); };
 try {
  await login(0); await wait(()=>document.querySelector('app-request-catalog'), 'Catalog'); await record(0);
  await click('Create draft'); await ready();
  fill(field('/amount'),'125.750'); await click('Save'); await wait(()=>document.querySelector('app-case-detail')?.textContent.includes('Saved') && !document.querySelector('app-case-detail')?.textContent.includes('Loading…'),'Saved');
  check(document.getElementById(field('/amount')).value==='125.750', 'Exact decimal string changed'); await record(1);
  await click('Next page'); await wait(()=>button('Add row'),'Rows page');
  await click('Add row'); await wait(()=>document.querySelector('[data-row-key]'), 'Stable row');
  const firstKey=document.querySelector('[data-row-key]').dataset.rowKey;
  fill(field('/lines/0/note'),'First row'); await click('Save');
  await wait(()=>document.getElementById(field('/lines/0/note'))?.value==='First row' && document.querySelector('app-case-detail')?.textContent.includes('Saved'), 'Row saved');
  await click('Duplicate row'); await wait(()=>document.querySelectorAll('[data-row-key]').length===2,'Duplicated row');
  check(new Set([...document.querySelectorAll('[data-row-key]')].map(el=>el.dataset.rowKey)).size===2,'Duplicate key');
  check(document.querySelector('[data-row-key]').dataset.rowKey===firstKey,'Original row identity changed'); await record(2);
  await click('Submit'); await confirm(); await wait(()=>document.querySelector('a[href*="/operations/processes/"]') && !document.querySelector('app-case-detail')?.textContent.includes('Loading…'),'Process reference');
  document.querySelector('a[href*="/operations/processes/"]').click(); await wait(()=>document.querySelector('app-process-entry')?.textContent.includes('Timeline') && document.querySelector('app-process-entry')?.textContent.includes('WAITING'),'Real timeline'); await record(3);
  await click('Sign out'); await login(1); await wait(()=>location.pathname!=='/login'&&!document.getElementById('username')&&document.querySelector('details.account-menu summary')?.textContent.includes(accounts.users[1]),'Reviewer authenticated landing'); await wait(()=>document.querySelector('a[href="/operations/tasks"]'),'Task navigation'); document.querySelector('a[href="/operations/tasks"]').click();
  await wait(()=>document.querySelector('app-task-inbox a[href*="/operations/tasks/"]'),'Available task'); document.querySelector('app-task-inbox a[href*="/operations/tasks/"]').click();
  await click('Claim'); await wait(()=>document.getElementById(field('/amount'))?.tagName==='INPUT' && !document.getElementById(field('/amount')).disabled,'Claimed form');
  check(!document.getElementById(field('/private_note')) && !document.querySelector('main').textContent.includes('hidden-default'),'Hidden field disclosed'); await record(4);
  fill(field('/amount'),'200.000'); await click('Save'); await wait(()=>document.querySelector('app-case-detail')?.textContent.includes('Saved') && !document.querySelector('app-case-detail')?.textContent.includes('Loading…'),'Reviewer save');
  await click('Approve'); await confirm(); await wait(()=>document.querySelector('app-case-detail')?.textContent.includes('COMPLETED'),'Completed task');
  check(!document.getElementById(field('/private_note')),'Hidden field disclosed after completion'); await record(5);
  check(${publicBrowserStorageCheck},'Private state persisted in browser storage'); await record(6);
  await fetch('/__result',{method:'POST',body:JSON.stringify({ok:true,scenarios,diagnostics:window.fixtureDiagnostics})});
 } catch(error) { await fetch('/__result',{method:'POST',body:JSON.stringify({ok:false,scenarios,error:error.message+"; "+[...document.querySelectorAll("app-case-detail [role=alert]")].map(el=>el.textContent).join("; "),diagnostics:window.fixtureDiagnostics})}); }
})();`;
}
