// Run with Node 18+ alongside index.html. No network, browser or dependencies.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const file=fs.readFileSync(__dirname+'/index.html','utf8');
const logic=file.split('<script>')[1].split('const icons=')[0];
const {db,ids,coords,routes,distances,normalize}=vm.runInNewContext(logic+';({db,ids,coords,routes,distances,normalize})');
assert.equal(ids.length,68);
assert.equal(new Set(ids.map(i=>db[i][1])).size,68);
assert.equal(new Set(Object.values(routes).flat()).size,68);
assert.deepEqual(Object.values(routes).map(r=>r.length),[27,31,3,12]);
const graph=Object.fromEntries(ids.map(i=>[i,Object.fromEntries(ids.map(j=>[j,i===j?0:Infinity]))]));
for(const r of Object.values(routes))for(let k=1;k<r.length;k++)graph[r[k]][r[k-1]]=graph[r[k-1]][r[k]]=1;
for(const k of ids)for(const i of ids)for(const j of ids)graph[i][j]=Math.min(graph[i][j],graph[i][k]+graph[k][j]);
const all=Object.fromEntries(ids.map(i=>[i,distances(i)]));
let counts=[0,0,0,0];
for(const i of ids){
 assert.equal(coords[i].length,2);
 assert.equal(db[i].length,7);
 for(const j of ids){assert.equal(all[i][j].d,graph[i][j]);assert.equal(all[i][j].t,all[j][i].t)}
 db[i].slice(3).forEach((v,k)=>{
  if(!v)return;
  const [p,n,lo,hi]=v;
  assert(n>=5&&lo<=p&&p<=hi&&lo>0&&hi<=15000&&db[i][2]>=9&&db[i][2]<=13);
  counts[k]++;
 });
}
assert.deepEqual(counts,[60,67,67,66]);assert.equal(all[87][56].d,2);
assert.equal(all[87][81].t,1);assert.equal(all[87][108].t,2);
assert.equal(all[91][106].d,2);assert.equal(all[91][110].d,1);
assert.equal((db[91][5][0]-db[110][5][0])*12,1740);
assert.equal(normalize(db[68][0]),'deleglise');
const tag='https://www.googletagmanager.com/gtm.js?id=GTM-WFVJDPRF';
assert.equal(file.split(tag).length,2);
assert(file.includes("if (choice === 'yes') start()"));
const hosts=new Set(['www.lou-ka.com','arnaudjoakim.com','www.stm.info','github.com','www.w3.org','scripts.sil.org']);
for (const match of file.replace(tag,'').matchAll(/https?:\/\/([^/\s"'<>]+)/g)) assert(hosts.has(match[1]),'Unexpected host '+match[1]);
console.log('OK: 68 stations, 4624 station pairs, 260 price samples, accented search and annual savings');

