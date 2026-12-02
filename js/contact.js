(() => {
const form = document.querySelector('#contact-form');
const status = document.querySelector('#contact-status');
if (!form) return;
form.addEventListener('submit', async e => {
 e.preventDefault();
 const url = window.GAS_WEB_APP_URL;
 if (!url || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) { status.textContent = 'GASのURLを設定してください。'; return; }
 const button = form.querySelector('button'); button.disabled = true;
 status.textContent = '送信中…';
 const data = new URLSearchParams(new FormData(form)); data.set('page', location.origin === 'null' ? 'local' : location.origin + location.pathname);
 try {
 const response = await fetch(url, {method:'POST', body:data, redirect:'follow'});
 const result = await response.json();
 if (!response.ok || result.ok !== true) throw new Error('保存未確認');
 status.textContent = '送信できました。スプレッドシートに記録されました。'; form.reset();
 } catch (err) { status.textContent = '保存結果を確認できませんでした。再送信する前にスプレッドシートを確認してください。'; }
 finally { button.disabled = false; }
});
})();
