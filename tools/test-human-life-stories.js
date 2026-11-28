const assert = require('node:assert/strict');
const E = require('../engine');
const ActiveRun = require('../session');
const data = require('./load').loadData();
const prefix = 'life_human_';
const get = id => data.events.find(e => e.id === id);
const human = key => get(prefix + key);
const draw = () => 0.42;

function fixture(origin, events, age = 23) {
  const d = {...data, origins:[data.origins.find(o => o.id === 'human_bg_' + origin)], events};
  const c = E.createCharacter(d, E.makeRng(82), 'human');
  Object.assign(c, {age, maxAge:98, captive:null, era:data.eras[0], eraUntil:Infinity,
    bars:{health:100,joy:82,wealth:72}, nextJobOffer:Infinity});
  c.stageId = E.currentStage(c).id;
  return {c,d};
}
function reach(c,d,event) {
  for (let i=0; i<100 && c.alive; i++) {
    if (c.pending && c.ctx?.eventId === event.id) return;
    if (c.pending) E.choose(c,d,c.pending.choices.findIndex(ch => !ch.disabled),draw);
    else E.advance(c,d,draw);
  }
  assert.fail('Không tới được ' + event.id + ' sau ' + c.used.join(', '));
}
function save(c,d) {
  const storage = new Map();
  const store = ActiveRun.createStore({getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},d,E);
  assert(store.save(c));
  return store.read().character;
}
const aftermaths = [
  ['soldier','soldier_shirt','nerin_wait','soldier_wait'], ['soldier','soldier_shirt','nerin_pension','soldier_record'],
  ['soldier','soldier_door','nerin_news','soldier_supper'], ['soldier','soldier_door','nerin_laundry','soldier_supper'],
  ['servant','servant_bench','oda_bench','servant_pupil'], ['servant','servant_bench','oda_stove','servant_hearth'],
  ['thief','thief_shears','senn_left','thief_old_door'], ['thief','thief_shears','senn_paid','thief_coat'],
  ['half_beast','half_beast_stamp','fox_workname','half_beast_aunt'], ['half_beast','half_beast_stamp','fox_kinname','half_beast_uncle'],
  ['cultist','cultist_steps','tavi_out','cultist_road'], ['cultist','cultist_steps','tavi_letters','cultist_letters'],
];
for (const [origin, first, flag, last] of aftermaths) {
  const fork=human(first), finish=human(last), original=get(fork.require.notSeen[0]);
  for (const [i, prerequisite] of fork.require.anyFlags.entries()) {
    for (const lastChoice of [0,1]) {
      const {c,d}=fixture(origin,[fork,finish,original],origin==='soldier'?23:14);
      c.flags.push(prerequisite);
      if(i===0 && lastChoice===1 && ['thief','servant'].includes(origin)) {
        Object.assign(c.parents.mother,{alive:false,status:'dead',diedAt:c.age-1});
      }
      assert(!E.eligible(original,c,c.stageId,d));
      reach(c,d,fork);
      const choice=c.pending.choices.findIndex(ch=>ch.effects?.flags?.includes(flag));
      assert(choice>=0,flag);
      E.choose(c,d,choice,draw);
      assert(c.flags.includes(flag));
      assert(!E.eligible(original,c,c.stageId,d));
      assert(!E.eligible(finish,c,c.stageId,d));
      const restored=save(c,d);
      reach(restored,d,finish);
      assert(restored.age >= c.eventLast[fork.id] + finish.after.years);
      assert(!restored.pending.text.includes('{'));
      if(!restored.parents.mother.alive && last==='thief_coat') assert.match(restored.pending.text,/đến hiệu|nhận thay/);
      E.choose(restored,d,lastChoice,draw);
      assert.equal(restored.storyEndingEvent,finish.id);
      assert(!restored.storyEpilogue.includes('{'));
    }
  }
}

for (const first of new Set(aftermaths.map(row=>row[1]))) {
  const fork=human(first), original=get(fork.require.notSeen[0]);
  const {c,d}=fixture(fork.require.origin.slice('human_bg_'.length),[fork,original]);
  c.flags.push(fork.require.anyFlags[0]);
  reach(c,d,fork);
  const idx=c.pending.choices.findIndex(ch=>ch.effects?.flags?.some(f=>f.endsWith('_adventure')));
  assert(idx>=0); E.choose(c,d,idx,draw);
  reach(c,d,original);
  assert(!E.eligible(fork,c,c.stageId,d));
  const old=save(c,d); old.flags=old.flags.filter(f=>!f.endsWith('_adventure'));
  assert(!E.eligible(fork,old,old.stageId,d));  // A pre-update save already in the next chapter.
  assert(old.pending.choices.some(ch=>!ch.disabled));
}
{
  const original=get('human_arc_cultist_2'), fork=human('cultist_steps');
  const {c,d}=fixture('cultist',[fork,original],18);
  c.flags.push('cultist_1_learned');
  assert(!E.eligible(fork,c,c.stageId,d));
  assert(E.eligible(original,c,c.stageId,d));
}
const house=human('house_offer'), keepsake=human('house_keepsake'), absent=human('house_old_address');
const spouse=(name,since)=>({name,since,gender:'female',race:'Human',raceId:'human',alive:true,dieAt:100,oldAt:90});
for (const [start,midId,endId] of [[0,'house_new_oven','house_common_table'],[1,'house_two_keys','house_last_season']]) {
  const mid=human(midId), finish=human(endId);
  for (const midChoice of [0,1]) for(const lastChoice of [0,1]) {
    const {c,d}=fixture('hunter',[house,mid,finish,keepsake,absent]);
    assert(!E.eligible(house,c,c.stageId,d));
    c.spouse=spouse('Miette',20);
    reach(c,d,house);E.choose(c,d,start,draw);
    reach(c,d,mid);E.choose(c,d,midChoice,draw);
    const restored=save(c,d);
    reach(restored,d,finish);
    const context=finish.contextText.filter(line=>!line.require.children)[midChoice].text;
    assert.equal(restored.pending.choices.length,2);
    assert(restored.pending.text.includes(E.fmt(context,restored,null,d)));
    E.choose(restored,d,lastChoice,draw);
    assert(restored.storyEpilogue.includes('Miette'));
    assert(!restored.children.length);
    assert(!E.eligible(keepsake,restored,restored.stageId,d));
  }
  {
    const {c,d}=fixture('hunter',[house,mid,finish]);
    c.spouse=spouse('Miette',20);
    reach(c,d,house);E.choose(c,d,start,draw);
    reach(c,d,mid);E.choose(c,d,0,draw);
    c.children=[{name:'Dara',alive:true,born:c.age-1,raceId:'human',dieAt:100}];
    reach(c,d,finish);
    assert.equal(c.ctx.child,'Dara');
    assert(c.pending.choices[2].label.includes('Dara'));
    E.choose(c,d,2,draw);
    assert(c.storyEpilogue.includes('Dara'));
  }
  for (const loss of ['death','separation']) for (const hasChild of [false,true]) {
    const lossEvent={...get(loss==='death'?'human_spouse_sickness':'human_spouse_cheat_catch'),lifeChapter:true};
    const {c,d}=fixture('hunter',[house,mid,finish,keepsake,absent]);
    c.spouse=spouse('Miette',20);
    reach(c,d,house);E.choose(c,d,start,draw);
    // A named spouse can die or leave between *either* pair of chapters.
    if(hasChild){reach(c,d,mid);E.choose(c,d,0,draw);}
    const single={...d,events:[lossEvent]};
    reach(c,single,lossEvent);
    E.choose(c,single,loss==='death'?1:0,loss==='death'?()=>0.99:()=>0.01);
    assert(!c.spouse);
    assert.equal(!!c.familyHistory?.some(p=>p.name==='Miette'&&p.diedAt!=null),loss==='death');
    // Same name, different marriage date. Neither new partner nor child is a substitute.
    c.spouse=spouse(hasChild?'Miette':'Elva',c.age);
    if(loss==='death') c.fallen=[{name:'Miette',alive:false,diedAt:c.age}];
    if(hasChild) c.children=[{name:'Dara',alive:true,born:c.age-1,raceId:'human',dieAt:100}];
    const restored=save(c,d);
    const selected=loss==='death'?keepsake:absent;
    reach(restored,d,selected);
    assert(!E.eligible(mid,restored,restored.stageId,d));
    assert(!E.eligible(finish,restored,restored.stageId,d));
    assert.equal(restored.pending.text.includes('Dara'),hasChild && loss==='death');
    E.choose(restored,d,hasChild?1:0,draw);
    assert.equal(restored.storyEndingEvent,selected.id);
  }
}
{
  const {c,d}=fixture('hunter',[house,keepsake,absent]);
  c.spouse=spouse('Miette',20);
  reach(c,d,house);E.choose(c,d,2,draw);
  assert.match(c.storyEpilogue,/Miette/);
  assert(!E.eligible(keepsake,c,c.stageId,d) && !E.eligible(absent,c,c.stageId,d));
}
{
  const mid=human('house_new_oven'), finish=human('house_common_table');
  const {c,d}=fixture('hunter',[house,mid,finish,keepsake]);
  c.spouse=spouse('Miette',20);
  reach(c,d,house);E.choose(c,d,0,draw);
  reach(c,d,mid);E.choose(c,d,0,draw);
  reach(c,d,finish);
  // Resume a pending last chapter at the exact age at which the spouse dies.
  c.spouse.dieAt=c.age;
  const restored=save(c,d);
  E.choose(restored,d,0,draw);
  assert(!restored.flags.includes('house_finished'));
  reach(restored,d,keepsake);
  E.choose(restored,d,0,draw);
  assert.equal(restored.storyEndingEvent,keepsake.id);
}
console.log('Đã thử các kết quả đầu vào, hai kết mỗi nhánh, trở lại tuyến cũ, lưu giữa chương, qua đời, chia tay và tái hôn của sáu tuyến Human.');
