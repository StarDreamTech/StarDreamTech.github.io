const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

function page(t) {
  const dom = new JSDOM('<body></body>', {url:'https://stardreamfly.com', runScripts:'outside-only'});
  t.after(()=>dom.window.close());
  const w = dom.window;
  w.HTMLDialogElement.prototype.showModal = function(){ this.open=true; };
  w.HTMLDialogElement.prototype.close = function(){ this.open=false; };
  const src = fs.readFileSync(path.join(__dirname, '../js/auth.js'), 'utf8');
  w.eval('const isEn=false, T={}, sdkLoads=new Map();'+src.slice(src.indexOf('  function loadStarLockSDK'),src.indexOf('  // 异常流量防护')));
  return w;
}
const cap = {sdk_url:'https://lock.stardreamfly.com/sdk/pro.js',site_key:'fixture',session_ticket:'only-once'};

test('Pro loads alongside existing core and retries do not consume tokens twice', async t=>{
  const w=page(t);
  w.StarLock={render(){throw new Error('wrong SDK')}};
  const loaded=w.loadStarLockSDK(cap.sdk_url);
  assert.equal(w.document.querySelector('script').src,cap.sdk_url);
  let opts,destroyed=0,done=0;
  w.StarLockPro={render(el,o){
    assert.ok(el.closest('dialog').open);
    opts=o;
    return {destroy(){destroyed++}};
  }};
  w.document.querySelector('script').onload();
  await loaded;
  const widget=w.renderChallenge(cap,null,{onSuccess: result=>{assert.equal(result.token,'ok');done++}});
  widget.execute();
  assert.equal(opts.sessionTicket,cap.session_ticket);
  assert.equal(opts.apiBase,'https://lock.stardreamfly.com');
  assert.ok(opts.autoStart);
  opts.onError(new Error('请重试'));
  assert.ok(w.document.querySelector('dialog').open);
  opts.onSuccess({token:'ok'});
  opts.onSuccess({token:'ok'});
  assert.equal(done,1);
  assert.equal(destroyed,1);
  assert.equal(w.document.querySelector('dialog'),null);
});

test('inline starts immediately, Escape releases mount, legacy SDK still works',t=>{
  const w=page(t);
  let closed=0;
  w.StarLockPro={render(){return {destroy(){}}}};
  const widget=w.renderChallenge(cap,null,{displayMode:'inline',onClose:()=>closed++});
  w.document.querySelector('dialog').dispatchEvent(new w.Event('cancel',{cancelable:true}));
  widget.destroy();
  assert.equal(closed,1);
  assert.equal(w.document.querySelector('dialog'),null);
  w.StarLock={render:slot=>slot};
  assert.equal(w.renderChallenge({sdk_url:'/sdk/v1/api.js'},'old-slot',{}),'old-slot');
});
