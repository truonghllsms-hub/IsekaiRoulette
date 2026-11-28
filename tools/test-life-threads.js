const assert = require('node:assert/strict');
const { loadData } = require('./load');
const E = require('../engine');
const LifeCard = require('../life-card');
const ActiveRun = require('../session');
const d = loadData();
const chapters = d.events.filter(e => e.lifeChapter);
const roots = chapters.filter(e => e.id.endsWith('_start') && !e.trackSpouse);
const originFor = (event, race) => event.require.origin
  ? d.origins.find(o => o.races?.includes(race) && [].concat(event.require.origin).includes(o.id))
  : d.origins.find(o => o.races?.includes(race) && !o.captiveKind && !o.subtype);
const rng = () => 0.97;

function toScene(c, data, id, limit = 150, draw = rng) {
  for (let i = 0; i < limit && c.alive; i++) {
    if (c.pending) {
      if (c.ctx?.eventId === id) return;
      const choices = c.pending.choices;
      const rest = c.pending.kind === 'crossroads' ? choices.findIndex(ch => !ch.disabled && ch.act?.id === 'rest') : -1;
      E.choose(c, data, rest >= 0 ? rest : choices.findIndex(ch => !ch.disabled), draw);
    } else E.advance(c, data, draw);
  }
  assert.fail(`Không gặp ${id} ở kiếp ${c.origin.id} (tuổi ${c.age}). Các chương đã gặp: ${c.used.filter(x => x.startsWith('life_')).join(', ')}`);
}
const shortLife = race => ['kobold', 'goblin'].includes(race);
let checks = 0;
for (const first of roots) {
  for (const race of first.races) {
    for (let fork = 0; fork < first.choices.length; fork++) {
      const branch = first.choices[fork].effects.flags[0];
      const second = chapters.find(e => e.after?.id === first.id && e.require.flags?.includes(branch));
      const end = chapters.find(e => e.after?.id === second.id);
      for (let last = 0; last < end.choices.length; last++) {
        const origin = originFor(first, race);
        const data = { ...d, origins: [origin], events:d.events.filter(e => !first.require.notSeen?.includes(e.id)) };
        let c = E.createCharacter(data, E.makeRng(1931), race);
        assert.equal(c.origin.id, origin.id);
        c.captive = null;
        c.age = Math.max(0, first.minAge - 1);
        c.maxAge = shortLife(race) ? 8 : c.maxAge;
        c.stageId = E.currentStage(c).id;
        c.era = d.eras.find(e => e.id === (first.eras?.[0] || 'peace'));
        c.eraUntil = Infinity;
        c.bars = { health: 100, joy: 70, wealth: 75 };
        c.nextJobOffer = Infinity;
        const trade = [].concat(first.require?.job || []).map(id => d.jobs.find(job => job.id === id))
          .find(job => job?.races?.includes(race));
        if (trade) c.job = {id:trade.id,rank:0,xp:0,since:c.age};
        if (first.focus?.includes('rest')) {
          c.focus = 'rest';
          const job = { id: race === 'human' ? 'human_gladiator' : 'bm_gladiator', rank: 1, xp: 9, since: 16 };
          if (last) c.pastJobs.push(job);
          else c.job = job;
        }
        toScene(c, data, first.id);
        E.choose(c, data, fork, rng);
        const firstAt = c.eventLast[first.id];
        toScene(c, data, second.id);
        assert(c.age >= firstAt + second.after.years);
        E.choose(c, data, last, rng);
        const secondAt = c.eventLast[second.id];
        toScene(c, data, end.id);
        const payoff = end.contextText?.find(x => x.require.flags?.some(f => second.choices[last].effects?.flags?.includes(f)));
        if (second.choices[last].effects?.flags?.some(f=>f.includes('_decision_'))) {
          assert(payoff && c.pending.text.includes(payoff.text), end.id);
          assert.equal(new Set(end.contextText.map(x=>x.text)).size, 2);
        }
        assert(c.age >= secondAt + end.after.years);
        assert(!c.used.includes(chapters.find(e => e.after?.id === first.id && e.id !== second.id).id));
        if (shortLife(race)) assert(c.age < 8);
        c = ActiveRun.restore(JSON.parse(JSON.stringify({version: 1, phase: 'life', character: c})), data, E).character;
        E.choose(c, data, last, rng);
        assert(c.storyEpilogue);
        const summary = E.summary(c, data, rng);
        assert.equal(summary.epitaph, end.choices[last].epilogue);
        assert.equal(LifeCard.model(c, data, summary).epitaph, c.storyEpilogue);
        if (race === 'kobold') {
          assert(!E.eligible(chapters.find(e => e.id === 'life_kobold_pick_second_life'), c, E.currentStage(c).id, data));
          c.form = 'Kobold Elite';
          c.maxAge += c.race.forms[c.form].life;
          toScene(c, data, 'life_kobold_pick_second_life');
          E.choose(c, data, last, rng);
          assert.equal(E.summary(c, data, rng).epitaph, c.storyEpilogue);
          assert.notEqual(c.storyEpilogue, summary.epitaph);
        }
        checks++;
      }
    }
  }
}
assert.equal(d.races.reduce((sum, race) => sum + race.weight, 0), 100);
assert.equal(d.races.length, 16);
assert(!d.races.some(race => race.id === 'imp'));
console.log(`${checks} lựa chọn kết cục qua Engine.advance, Engine.choose, khôi phục lượt chơi và Biên niên`);

function prepareScene(race, ids, age, seed = 1931) {
  const events = ids.map(id => {
    const event = d.events.find(e => e.id === id);
    assert(event, id);
    return event;
  });
  const data = {...d, events};
  const c = E.createCharacter(data, E.makeRng(seed), race);
  c.captive = null;
  c.age = age;
  c.stageId = E.currentStage(c).id;
  c.era = d.eras.find(e => e.id === 'peace');
  c.eraUntil = Infinity;
  c.bars = {health:100, joy:70, wealth:75};
  c.nextJobOffer = Infinity;
  return {c, data, events};
}

const hunting = ['moral_beast_hunt', 'life_beast_hunt_share_return', 'life_beast_hunt_spare_return'];
const huntingTexts = new Set();
for (const kind of ['wolf', 'bear', 'cat', 'fox', 'dog']) {
  for (let choice = 0; choice < 2; choice++) {
    const {c, data} = prepareScene('beastman', hunting, 12);
    c.subtype = kind;
    c.focus = 'adventure';
    toScene(c, data, hunting[0]);
    if (choice === 0) huntingTexts.add(c.pending.text);
    E.choose(c, data, choice, rng);
    toScene(c, data, hunting[choice + 1]);
    E.choose(c, data, 0, rng);
    const card = LifeCard.model(c, data, E.summary(c, data, rng));
    assert.equal(c.storyEndingEvent, hunting[choice + 1]);
    assert.equal(card.timeline.length, 2);
    assert.equal(card.timeline[0].text, data.events[0].choices[choice].moment);
    assert.equal(card.timeline[1].text, data.events[choice + 1].choices[0].moment);
  }
}
assert.equal(huntingTexts.size, 5);

const dawn = ['human_party_party_a_join', 'life_dawn_one_trip', 'life_dawn_declined'];
for (const [flag, match, index] of [
  ['life_farmer_irrigate', /cửa mương/, 0],
  ['life_refugee_shelter', /mái trú/, 1],
  ['life_camp_share', /Sói Bạc/, 2],
]) {
  const {c, data} = prepareScene('human', dawn, 21);
  c.focus = 'work';
  c.job = null;
  assert.equal(E.eligible(data.events[0], c, c.stageId, data), false);
  c.focus = 'social';
  c.flags.push(flag);
  toScene(c, data, dawn[0], 100, () => 0.51);
  assert.match(c.pending.text, match);
  E.choose(c, data, index, () => 0.01);
  if (index === 0) {
    assert.equal(c.band.id, 'party_a');
    assert(c.flags.includes('pa_joined'));
  } else {
    assert(!c.band);
    toScene(c, data, dawn[index]);
    E.choose(c, data, 1, rng);
    assert.equal(c.storyEndingEvent, dawn[index]);
  }
}

const home = ['life_home_table', 'life_home_meal_return', 'life_home_letters_return'];
for (const race of ['human', 'beastman']) {
  for (let choice = 0; choice < 2; choice++) {
    const {c, data} = prepareScene(race, home, 20);
    c.focus = 'rest';
    c.job = null;
    toScene(c, data, home[0]);
    E.choose(c, data, choice, rng);
    toScene(c, data, home[choice + 1]);
    E.choose(c, data, choice, rng);
    assert.equal(c.storyEndingEvent, home[choice + 1]);
  }
}

for (const [race, minAge] of [['dragon',600],['vampire',300],['high_demon',800]]) {
  for (const theme of ['famine', 'frontier']) {
    const id = `epoch_${race}_${theme}`;
    const returned = `life_${id}_return`;
    const openings = new Set();
    for (const [index, roll, flag] of [[0,0.01,'aid'], [1,0.01,'impose'], [2,0.01,'delegate'], [0,0.99,'failed']]) {
      const {c, data} = prepareScene(race, [id, returned], minAge);
      c.job = null;
      toScene(c, data, id);
      E.choose(c, data, index, () => roll);
      assert(c.flags.includes(`${id}_${flag}`));
      toScene(c, data, returned);
      assert(c.age - c.eventLast[id] >= 280);
      assert.equal(E.eligible(data.events[0], c, E.currentStage(c).id, data), false);
      openings.add(c.pending.text);
      E.choose(c, data, 0, rng);
      assert.equal(c.storyEndingEvent, returned);
    }
    assert.equal(openings.size, 4);
  }
}

{
  const id = 'epoch_dragon_vault';
  const {data,c: original} = prepareScene('dragon', [id], 2000);
  let c = original;
  const openings = new Set();
  for (let visit = 0; visit < 3; visit++) {
    toScene(c, data, id);
    openings.add(c.pending.text);
    E.choose(c, data, 2, rng);
    c = ActiveRun.restore(JSON.parse(JSON.stringify({version:1,phase:'life',character:c})), data, E).character;
    c.age += 300;
    c.epoch.recent = [];
  }
  assert.equal(openings.size, 3);
  assert.equal(E.eligible(data.events[0], c, E.currentStage(c).id, data), false);
}

{
  const {data,c} = prepareScene('human', ['human_party_party_a_join'], 22);
  const [seen,fresh] = ['seen_scene','fresh_scene'].map(id => ({id, text:'Một con đường.', weight:10}));
  const pool = {...data, events:[seen,fresh]};
  assert.equal(E.pickEvent(c, pool, () => 0.4, c.stageId).id, seen.id);
  c.recentScenes = [seen.id];
  assert.equal(E.pickEvent(c, pool, () => 0.4, c.stageId).id, fresh.id);
  assert.equal(E.pickEvent(c, {...pool,events:[seen]}, () => 0.4, c.stageId).id, seen.id);
}
console.log('Đã kiểm tra lời mời Dawn Torch, năm phân loài Beastman, đời an dưỡng, hậu quả kỷ nguyên và giảm lặp giữa các kiếp.');

const beastmanOrigins = d.origins.filter(o => o.races?.includes('beastman'));
const retiredOrigins = beastmanOrigins.filter(o => o.retired);
assert.equal(retiredOrigins.length, 4);
for (const origin of retiredOrigins) {
  const {c} = prepareScene('beastman', hunting, 12);
  c.origin = origin;
  const restored = ActiveRun.restore({version: 1, phase: 'life', character: c}, d, E).character;
  assert.equal(restored.origin.id, origin.id);
}
const birthRng = E.makeRng(7754);
for (let i = 0; i < 200; i++) assert(!E.createCharacter(d, birthRng, 'beastman').origin.retired);

const migration = ['moral_human_leave', 'life_migration_leave_return', 'life_migration_stay_return'];
for (let choice = 0; choice < 2; choice++) {
  const {c, data} = prepareScene('human', migration, 20);
  c.focus = 'adventure';
  assert(c.parents.mother.alive);
  assert.equal(E.eligible(data.events[0], c, c.stageId, data), false);
  c.bars.wealth = 20;
  toScene(c, data, migration[0], 40, () => 0.51);
  E.choose(c, data, choice, rng);
  toScene(c, data, migration[choice + 1]);
  E.choose(c, data, choice, rng);
  assert.equal(c.storyEndingEvent, migration[choice + 1]);
}

for (const [origin, ordinary] of [['farmer','farmer'],['refugee','refugee'],['mercenary','camp']]) {
  const choiceId = 'life_direction_' + origin;
  const epicId = `human_arc_${origin}_1`;
  const ordinaryId = `life_${ordinary}_start`;
  for (const option of [0,1]) {
    const {c, data, events: [choice, epic, civil]} = prepareScene('human', [choiceId, epicId, ordinaryId], 8);
    const starting = d.origins.find(item => item.id === 'human_bg_' + origin);
    Object.assign(c, {origin:starting, flags:[...starting.effects.flags], parents:{
      mother:{name:'Mẹ',alive:true},father:{name:'Cha',alive:true},
    }});
    assert.equal(E.eligible(epic,c,c.stageId,data),false);
    toScene(c,data,choice.id);
    E.choose(c,data,option,rng);
    c.age = 14;
    const stage = E.currentStage(c).id;
    assert.equal(E.eligible(epic,c,stage,data), option === 1);
    assert.equal(E.eligible(civil,c,stage,data), option === 0);
    assert.equal(E.eligible(choice,c,stage,data),false);
    // A legacy save that already began the old chapter cannot open its parallel route.
    c.flags = [...starting.effects.flags];
    c.used = [epic.id];
    assert.equal(E.eligible(civil,c,stage,data), false);
    assert.equal(E.eligible(choice,c,stage,data), false);
  }
}

for (const [chapter, origin, flags, opening, visible] of [
  ['human_arc_harlot_4','harlot',['harlot_2_beaten','harlot_3_survived'],/Miếng ngọc đã bị cướp/,/đối chiếu chứng cứ/],
  ['human_arc_half_elf_3','half_elf',['helf_2_sold'],/Bạn không còn giữ hạt/,/Tới người đã mua/i],
  ['human_arc_hero_descendant_3','hero_descendant',['hero_2_fought'],/Thời Bình vẫn tiếp diễn/,/Tiếp nhận chiếu chỉ/],
]) {
  const {c,data} = prepareScene('human',[chapter],27);
  c.origin = d.origins.find(item => item.id === 'human_bg_' + origin);
  c.flags.push(...flags);
  toScene(c,data,chapter,80,()=>0.41);
  assert.match(c.pending.text,opening);
  if (chapter === 'human_arc_half_elf_3') {
    assert.equal(c.pending.choices.length,2);
    assert(c.pending.choices.some(ch => /người đã mua/.test(ch.label)));
    assert(!c.pending.choices.some(ch => /giao nộp/.test(ch.label)));
  } else assert(c.pending.choices.some(ch => visible.test(ch.label)));
}

{
  const ids = ['human_party_party_a_6','human_party_party_a_m2','human_party_party_a_m3'];
  const {c,data,events} = prepareScene('human',ids,27);
  c.focus = 'adventure';
  c.band = {id:'party_a',name:'Dawn Torch',leaderName:'Kael'};
  c.party = [{name:'Lyra',band:'party_a',left:true,alive:false}];
  c.fallen = [{name:'Grom',band:'party_a',alive:false,diedAt:25}];
  c.flags.push('pa_5_true_family','pa_3_kicked_lyra','pa_4_grom_died');
  assert.equal(E.eligible(events[1],c,c.stageId,data),false);
  assert.equal(E.eligible(events[2],c,c.stageId,data),false);
  toScene(c,data,ids[0],80,()=>0.41);
  assert.match(c.pending.text,/ghế do người cũ để lại vẫn trống/);
  assert.doesNotMatch(c.pending.text,/Lyra|Grom/);
  E.choose(c,data,0,()=>0.01);
  assert.equal(c.band.leaderName,c.name);
}

{
  const ids = ['human_party_party_f_4','human_party_party_f_5'];
  const {c,data} = prepareScene('human',ids,44);
  c.focus = 'adventure';
  c.band = {id:'party_f',name:'Dusk Wall',leaderName:null,leaderGone:'Ignis',since:40};
  c.party = [{name:'Vera',race:'Elf',band:'party_f',alive:true,since:40}];
  c.fallen = [{name:'Ignis',band:'party_f',alive:false,diedAt:41,at:41}];
  c.flags.push('pf_3_ignis_sacrifice');
  toScene(c,data,ids[0],80,()=>0.41);
  assert.match(c.pending.text,/Vera.*qua đời/);
  E.choose(c,data,1,rng);
  assert.equal(c.fallen.find(p => p.name === 'Ignis').diedAt,41);
  assert.equal(c.fallen.find(p => p.name === 'Vera').diedAt,c.age);
  assert.equal(c.band,null);
  toScene(c,data,ids[1]);
  assert.match(c.pending.text,/người từng theo Dusk Wall/);
}

for (const [race, age] of [['elf',40],['dwarf',35],['vampire',810]]) {
  const root = 'life_mortal_home_' + race;
  const ids = ['meeting','start','return','end'].map(suffix => root + '_' + suffix);
  const {c,data,events} = prepareScene(race,ids,age);
  c.focus = 'social';
  toScene(c,data,ids[0]);
  const name = c.ctx.partner.name;
  E.choose(c,data,0,rng);
  assert.equal(c.spouse.raceId,'human');
  assert.equal(c.spouse.name,name);
  toScene(c,data,ids[1]);
  E.choose(c,data,1,rng);
  assert.equal(c.trackedSpouse.name,name);
  assert.equal(E.eligible(events[3],c,c.stageId,data),false);
  toScene(c,data,ids[2]);
  E.choose(c,data,0,rng);
  if (c.spouse) E.familyTick(Object.assign(c,{age:c.spouse.dieAt}),data,rng);
  const archived = c.familyHistory.find(p => p.relation === 'spouse' && p.name === name);
  assert(archived);
  toScene(c,data,ids[3]);
  E.choose(c,data,0,rng);
  assert(c.storyEpilogue.includes(name));
}

for (const era of d.eras) {
  const id = 'life_era_' + era.id;
  const {c,data,events:[chapter]} = prepareScene('human',[id],24);
  const previous = d.eras.find(item => item.id !== era.id);
  data.eras = [previous, era];
  c.era = previous;
  assert.equal(E.eligible(chapter,c,c.stageId,data),false);
  c.eraUntil = c.age + 1;
  toScene(c,data,id);
  assert.equal(c.era.id,era.id);
  assert.equal(c.eraChangedAt,c.eventLast[id]);
  E.choose(c,data,0,rng);
  assert.equal(E.eligible(chapter,c,c.stageId,data),false);
  c.era = previous;
  c.eraUntil = c.age + 1;
  toScene(c,data,id);
  assert.equal(c.used.filter(used => used === id).length,2);
}

for (const theme of ['famine','frontier']) {
  const scenes = ['dragon','vampire','high_demon'].map(race => d.events.find(e => e.id === `epoch_${race}_${theme}`));
  for (const part of scenes.flatMap(e => e.variants)) {
    assert.equal(scenes.filter(e => e.variants.includes(part)).length,1);
  }
  for (const index of [0,1,2]) {
    assert.equal(new Set(scenes.map(e => e.choices[index].label)).size,3);
    assert.equal(new Set(scenes.map(e => e.choices[index].success?.text || e.choices[index].text)).size,3);
  }
}

console.log('Đã kiểm tra xuất thân loại trừ, vật chứng, đội hình thay đổi, gia đình khác tuổi thọ và bốn lần chuyển thời đại.');

// A rescue can be followed by an invitation. Both decisions survive reload independently.
for (const [suffix,name,raceLabel,raceId] of [
  ['a_m2','Lyra','Elf','elf'],['b_m3','Elara','Human','human'],['c_m3','Nia','Beastman tộc Cáo','beastman'],
  ['d_m3','Kira','Human','human'],['e_4','Celine','Elf','elf'],
]) {
  const id='human_party_party_'+suffix, promise=id+'_promise';
  const {c,data,events}=prepareScene('human',[id,promise],28);
  const band=events[0].require.band;
  Object.assign(c,{gender:'male',focus:'adventure',band:{id:band,name:band,leaderName:'Đội trưởng'},
    party:[{name,race:raceLabel,gender:'female',since:23,alive:true,bond:60,band}]});
  c.flags.push(...(events[0].require.anyFlags || []));
  c.spouse={name:'Mira',raceId:'human',gender:'female',since:25};
  assert(E.eligible(events[0],c,c.stageId,data),id);
  c.spouse=null;
  toScene(c,data,id,80,()=>0.41);
  E.choose(c,data,0,()=>0.01);
  assert.equal(c.spouse,null);
  c.spouse={name:'Mira',raceId:'human',gender:'female',since:25};
  c.age++;
  assert(!E.eligible(events[1],c,c.stageId,data));
  if (name==='Celine') assert(E.eligible(d.events.find(e=>e.id==='human_party_party_e_5'),c,c.stageId,d));
  c.spouse=null;
  toScene(c,data,promise);
  const record=JSON.stringify({version:1,phase:'life',character:c});
  for (const option of [0,1]) {
    const restored=ActiveRun.restore(JSON.parse(record),data,E).character;
    E.choose(restored,data,option,rng);
    if (option) assert.equal(restored.spouse,null);
    else {
      assert.equal(restored.spouse.name,name);
      assert.equal(restored.spouse.raceId,raceId);
      assert(restored.party[0].spouse);
    }
  }
}

for (const origin of ['farmer','priest_sin']) {
  const id='human_arc_'+origin+'_'+(origin==='farmer'?3:4);
  const event=d.events.find(e=>e.id===id);
  const civil=event.jobChoices[0];
  const next=d.events.find(e=>e.id===id.replace(/\d$/, n=>String(+n+1)));
  const {c,data}=prepareScene('human',[id,next.id],30);
  c.origin=d.origins.find(o=>o.id==='human_bg_'+origin);
  c.job={id:'human_merchant',rank:1,xp:0};
  c.flags.push(event.require.anyFlags[0]);
  toScene(c,data,id,80,()=>0.41);
  E.choose(c,data,c.pending.choices.findIndex(ch=>ch.label===civil.label),rng);
  assert(!c.flags.includes(civil.legacyFlag));
  assert(next.require.anyFlags.includes(civil.effects.flags[0]));
  assert.deepEqual(event.recall.filter(r=>r.flags.some(f=>c.flags.includes(f))).map(r=>r.text),[civil.text]);
  c.flags=c.flags.map(f=>f===civil.effects.flags[0]?civil.legacyFlag:f);
  ActiveRun.restore({version:1,phase:'life',character:c},d,E);
  assert(c.flags.includes(civil.effects.flags[0]) && !c.flags.includes(civil.legacyFlag));
}

{
  const {c,data}=prepareScene('dragon',[],250);
  c.origin=d.origins.find(o=>o.id==='dragon_origin_forest');
  c.maxAge=c.age;
  c.bars.health=0;
  E.advance(c,data,()=>0.49);
  assert.match(c.cause,/rêu/);
  const scene=d.deaths.find(e=>e.id==='health_dragon_2');
  for (const ready of [false,true]) {
    const {c,data}=prepareScene('dragon',[],9200);
    c.flags=ready?['evo_sign_god']:[];
    c.maxAge=c.age;
    c.bars.health=0;
    E.advance(c,{...data,deaths:[scene]},rng);
    assert.equal(c.cause.includes('Long Thần'),ready);
  }
}

for (const e of d.events.filter(e=>e._file==='origin-lives' && e.id.endsWith('_opening'))) {
  const id=e.id.replace(/_opening$/,'');
  for (const first of e.choices) {
    const branch=first.effects.flags[0];
    const ids=[e.id,branch+'_return',branch+'_end'];
    for (const index of [0,1]) {
      const {c,data}=prepareScene(e.races[0],ids,e.minAge-1);
      c.origin=d.origins.find(o=>o.id===[].concat(e.require.origin)[0]);
      toScene(c,data,e.id);
      E.choose(c,data,e.choices.indexOf(first),rng);
      toScene(c,data,ids[1]);
      E.choose(c,data,index,rng);
      toScene(c,data,ids[2]);
      assert(c.pending.text.includes(data.events[2].contextText[index].text),id);
      E.choose(c,data,index,rng);
      assert.equal(c.storyEndingEvent,ids[2]);
    }
  }
}
console.log('Đã kiểm tra 5 đồng đội, 48 hệ quả hồi giữa, 6 tuyến xuất thân, cái chết của Dragon và bản lưu cũ.');
