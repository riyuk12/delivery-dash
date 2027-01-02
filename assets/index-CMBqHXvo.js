var P=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)P(n,r,{get:e[r],enumerable:!0});return t&1||P(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},F={hits:3,mostHits:6,radius:.85,axle:1,safeAfterHit:1.4,roomAfterHit:{radius:13,push:15,rest:1.6},thrownAtMost:23,carHurtsFrom:9,fairAfter:1,fairAtFirst:{seconds:1.3,until:4},carKnocksFrom:4,wallKnocksFrom:9,pickupRange:7.5,spinInCrash:.3,slowsInTurns:.45,turnRound:{from:1.9,seconds:.7,turnSpeed:9.5,turnGain:14,grip:8.5,acceleration:5.5},handling:{topSpeed:21,acceleration:2.1,grip:7.5,turnSpeed:7,turnGain:10,turnResponse:18,driftBoost:.45}},Te={width:38,up:60,down:33,looksAheadX:.4,looksAheadZ:.48},i={seconds:.6,cooldown:3,topSpeed:37,acceleration:6.5,grip:6.5},a={moneyEvery:5,hurtsPolice:.8,pump:{radius:9,push:26,damage:1.6}},o={harmlessBelow:13,carSpan:26,wallSpan:26},s={keepsAway:8,care:1.3},c={hidden:8,pull:1.8,inSight:.9,most:38,boss:{inSight:1.05,pull:1.5,returnsAfter:2}},l={gap:.45,most:.25,bounce:7,rest:1.3},u={staysFor:3.5,sinksFor:.9,buysTime:.3,mostTime:6,blast:{radius:7.5,push:9,damage:.2}},d={dollarsPerNote:10,atStart:10,knock:{share:.03,atLeast:1},hit:{share:.12,atLeast:4},staysFor:18,perPileUp:1,mostPerPileUp:2,pileUpSeconds:1.3},f={first:30,second:80,more:2.5,pause:10,combos:6,comboRepairs:2},p={reach:6.5,leastWay:65,mostWay:130,tooFar:240,pay:3,tip:5,morePerRound:2,coinEvery:8,hot:{seconds:2.5,perMetre:.06},coldAfter:2.4},m={every:3,turnsFor:1.5,rare:{least:.25,most:.5},legendary:{least:.04,most:.16},luckForSpeed:.5,luckForStreak:.15},h={seconds:38,breather:16,late:{after:45,every:9},pizzaHurtsBoss:{hot:.12,late:.06},overtime:{tougher:1.5,faster:{each:.02,most:1.9},moreCars:5,repairs:0}},g=[{levels:[{toughness:1,speed:1,cars:6,every:1.2,mix:{patrol:1}},{toughness:1.6,speed:1,cars:8,every:1.3,mix:{patrol:3,interceptor:2}},{toughness:2,speed:1,cars:6,every:1.3,mix:{patrol:2,interceptor:1}}],bosses:[`chief`,`twins`]},{levels:[{toughness:4,speed:1.15,cars:10,every:.9,mix:{scooter:2,patrol:3,interceptor:2}},{toughness:9,speed:1.2,cars:16,every:.7,mix:{scooter:2,mineLayer:2,interceptor:3,patrol:1}},{toughness:14,speed:1.2,cars:11,every:1.1,mix:{scooter:2,gunner:1,interceptor:3}}],bosses:[`bigZip`,`iceCream`]},{levels:[{toughness:40,speed:1.25,cars:12,every:1.1,mix:{interceptor:4,van:1,drone:1},hunters:{most:1,every:16}},{toughness:120,speed:1.3,cars:14,every:.9,mix:{launcher:2,drone:2,van:2,interceptor:3},hunters:{most:2,every:12}},{toughness:160,speed:1.4,cars:16,every:1.3,mix:{interceptor:4,scooter:1,drone:1}}],bosses:[`tank`,`helicopter`]},{levels:[{toughness:250,speed:1.5,cars:16,every:.7,mix:{interceptor:3,gunner:2,van:1,launcher:1},hunters:{most:1,every:14}},{toughness:800,speed:1.75,cars:23,every:.4,mix:{interceptor:3,launcher:2,drone:2,mineLayer:2,gunner:2},hunters:{most:3,every:9}},{toughness:1500,speed:1.75,cars:22,every:.4,mix:{interceptor:3,scooter:2,drone:1}}],bosses:[`chief`,`bigZip`,`tank`,`twins`,`iceCream`,`helicopter`]}],_={presents:.5,coins:8},v={kitEvery:40,rarer:14,early:4,careful:60},y=(e,t,n)=>Math.max(t,Math.min(n,e)),b=(e,t,n)=>e+(t-e)*n,x=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function S(e){let t=(e+Math.PI)%(Math.PI*2);return t<0?t+Math.PI:t-Math.PI}var C=(e,t)=>1-Math.exp(-e*t),w=(e,t)=>Math.exp(-e*t);function T(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var E=class{game;x;z;y=0;angle;previousX;previousZ;previousAngle;age=0;removed=!1;constructor(e,t,n,r=0){this.game=e,this.x=this.previousX=t,this.z=this.previousZ=n,this.angle=this.previousAngle=r}beginStep(e){this.previousX=this.x,this.previousZ=this.z,this.previousAngle=this.angle,this.age+=e}remove(){this.removed=!0}distanceTo(e){return x(this,e)}},D=1.1,O=class extends E{velocityX=0;velocityZ=0;steering=0;spin=0;sideways=0;mass=1;slipTime=0;steersOnOil=.35;radius=1.05;axle=1.05;bounce=1.25;spinInCrash=1;isFlying=!1;wrecked=!1;wreckAge=0;verticalSpeed=0;roll=0;rollSpeed=0;staysFor=u.staysFor;blocksRoad=!1;get speed(){return Math.hypot(this.velocityX,this.velocityZ)}get isSolid(){return!this.removed&&!(this.wrecked&&this.wreckAge>this.staysFor)}get isWall(){return this.blocksRoad&&this.wrecked&&this.wreckAge>.5&&this.y<.5}gapTo(e){let t=1/0;for(let n of[this.axle,-this.axle])for(let r of[e.axle,-e.axle]){let i=e.x+Math.cos(e.angle)*r-this.x-Math.cos(this.angle)*n,a=e.z+Math.sin(e.angle)*r-this.z-Math.sin(this.angle)*n;t=Math.min(t,Math.hypot(i,a))}return t-this.radius-e.radius}update(e){this.slipTime=Math.max(0,this.slipTime-e),this.wrecked?this.tumble(e):this.control(e),this.x+=this.velocityX*e,this.z+=this.velocityZ*e}onObstacleHit(e){}onCarHit(e,t){}drive(e,t,n,r=1){let{turnGain:i,turnResponse:a,acceleration:o,topSpeed:s,driftBoost:c}=t,l=this.slipTime>0,u=t.turnSpeed*(l?this.steersOnOil:1),d=t.grip*(l?.2:1),f=y((e===null?0:S(e-this.angle))*i,-u,u);this.steering+=(f-this.steering)*C(a,n),this.spin*=w(4.5,n),this.angle=S(this.angle+(this.steering+this.spin)*n);let p=Math.cos(this.angle),m=Math.sin(this.angle),h=this.velocityX*p+this.velocityZ*m,g=-this.velocityX*m+this.velocityZ*p,_=Math.hypot(h,g),v=g*C(d,n);g-=v,h+=Math.abs(v)*c*r,h+=(s*r-h)*C(o,n);let b=Math.max(_,s*D),x=Math.min(1,b/(Math.hypot(h,g)||1));h*=x,g*=x,this.velocityX=h*p-g*m,this.velocityZ=h*m+g*p,this.sideways=g}coast(e,t){this.velocityX*=w(t,e),this.velocityZ*=w(t,e),this.spin*=w(2.2,e),this.steering=0,this.angle=S(this.angle+this.spin*e),this.sideways=this.speed*.5}wreck(){if(this.wrecked)return;let{random:e}=this.game;this.wrecked=!0,this.wreckAge=0,this.verticalSpeed=7+e()*5,this.rollSpeed=(e()<.5?-1:1)*(5+e()*6),this.spin+=(e()-.5)*8,this.mass=.9}tumble(e){if(this.wreckAge+=e,this.coast(e,1.7),this.wreckAge>this.staysFor){this.sink();return}if(this.verticalSpeed-=30*e,this.y+=this.verticalSpeed*e,this.roll+=this.rollSpeed*e,this.y>0)return;this.y=0,this.verticalSpeed=this.verticalSpeed<-5?-this.verticalSpeed*.3:0;let t=Math.round(this.roll/Math.PI)*Math.PI;this.rollSpeed=0,this.roll+=(t-this.roll)*C(14,e)}sink(){let e=(this.wreckAge-this.staysFor)/u.sinksFor;this.y=-e*3,this.velocityX=this.velocityZ=0,e>1&&this.remove()}},k=4,A=.6,j={radius:8,push:22,damage:3.5},ee=class extends E{explodes;fallenFor=null;constructor(e,t,n,r){super(e,t,n),this.explodes=r}get isStanding(){return this.fallenFor===null}update(e){this.fallenFor===null?this.game.enemies.some(e=>!e.wrecked&&!e.isFlying&&this.distanceTo(e)<e.radius+1.6)&&this.age>.5?this.fall():this.age>k&&(this.fallenFor=0):(this.fallenFor+=e,this.fallenFor>A&&this.remove())}fall(){let{game:e,x:t,z:n}=this;if(this.fallenFor=0,!this.explodes)return;let r=j.radius*e.player.blastSize;e.emit({type:`blast`,x:t,z:n,radius:r}),e.blast(this,{...j,radius:r})}};function M(e,{x:t,z:n},r=0){let i=t-(e.x+e.velocityX*Te.looksAheadX),a=n-(e.z+e.velocityZ*Te.looksAheadZ);return Math.abs(i)<Te.width/2+r&&a>-Te.up-r&&a<Te.down+r}var te=class extends E{velocityX=0;velocityZ=0;staysFor=1/0;takenAfter=.25;fliesToYou=!0;constructor(e,t,n){super(e,t,n),this.angle=this.previousAngle=(t*1.7+n)%(Math.PI*2)}scatter(e){let t=this.game.random()*Math.PI*2,n=e*(.5+this.game.random()*.5);this.velocityX=Math.cos(t)*n,this.velocityZ=Math.sin(t)*n}update(e){let{player:t,over:n}=this.game;if(this.velocityX*=w(3,e),this.velocityZ*=w(3,e),!n&&this.age>this.takenAfter){let e=this.distanceTo(t);if(e<2.8){this.onCollect(),this.remove();return}this.fliesToYou&&e<t.pickupRange&&this.flyTo(t.x,t.z,e)}this.x+=this.velocityX*e,this.z+=this.velocityZ*e,this.age>this.staysFor&&this.remove()}flyTo(e,t,n){this.velocityX=(e-this.x)/n*34,this.velocityZ=(t-this.z)/n*34}},ne=class extends te{staysFor=d.staysFor;takenAfter;notes;isSpilled;constructor(e,t,n,r=1,i=!1){super(e,t,n),this.notes=r,this.isSpilled=i,this.takenAfter=i?.8:.25,this.scatter(i?17:9)}onCollect(){let{game:e,x:t,z:n}=this,r=this.isSpilled?this.notes:this.notes*e.powers.moneyTimes;e.emit({type:`money`,x:t,z:n,notes:r,isNew:!this.isSpilled}),e.garage.onMoney(r),this.isSpilled?e.wallet.notes+=r:e.wallet.earn(r)}},re=class extends te{staysFor=20;constructor(e,t,n){super(e,t,n),this.scatter(6)}onCollect(){this.game.player.repair(1),this.game.emit({type:`repair`,x:this.x,z:this.z})}},ie={from:8,seconds:3},ae=10,oe=class extends O{notes=2;toughness=1;repairChance=.05;packSize=1;isLight=!1;isBoss=!1;isArmoured=!1;seenFor=0;damage=0;burnTime=0;burnDamage=0;blindTime=0;unseenFor=0;isLured=!1;leansFor=0;stunTime=0;lootTimes=1;caution;lane;pace;stuckTime=0;reverseTime=0;constructor(e,t,n,r){super(e,t,n,r),this.caution=.35+e.random()*.5,this.lane=(e.random()-.5)*7,this.pace=.95+e.random()*.12,this.velocityX=Math.cos(r)*16,this.velocityZ=Math.sin(r)*16}get strength(){return this.wrecked?0:y(1-this.damage,0,1)}act(e){}chooseTarget(){let{player:e}=this.game,t=this.distanceTo(e)||1,n=y(t/30,0,1)*this.lane;return{x:e.x-(e.z-this.z)/t*n,z:e.z+(e.x-this.x)/t*n}}control(e){this.burn(e),this.wrecked||(this.seenFor=M(this.game.player,this)?this.seenFor+e:0,this.unseenFor=this.seenFor>0?0:this.unseenFor+e,this.stopLeaning(e),this.stunTime-=e,this.game.powers.areEnemiesFrozen||this.stunTime>0?this.coast(e,5):this.blindTime>0?(this.blindTime-=e,this.drive(this.angle+Math.sign(this.lane)*.3,this.currentHandling(),e)):(this.game.over||this.act(e),this.chase(e)))}stopLeaning(e){let{player:t}=this.game,n=this.distanceTo(t)<9&&!this.isFlying&&!t.isRamming&&this.gapTo(t)<l.gap;if(this.leansFor=n?this.leansFor+e:Math.max(0,this.leansFor-e*2),this.leansFor<l.most)return;this.leansFor=0;let r=this.distanceTo(t)||1;this.velocityX=t.velocityX*.4+(this.x-t.x)/r*l.bounce,this.velocityZ=t.velocityZ*.4+(this.z-t.z)/r*l.bounce,this.stunTime=Math.max(this.stunTime,l.rest)}chase(e){this.reverseTime>0?(this.reverseTime-=e,this.drive(this.angle+this.lane,this.handling,e,-.35)):(this.noticeStuck(e),this.drive(this.steerAroundWalls(this.wantedAngle()),this.currentHandling(),e))}wantedAngle(){if(this.game.over)return this.angle+.6;let e=this.lure();this.isLured=!!e;let t=e??this.chooseTarget(),n=this.distanceTo(t)||1,r=this.keepApart();return Math.atan2((t.z-this.z)/n+r.z,(t.x-this.x)/n+r.x)}lure(){if(this.isBoss)return null;let{decoys:e,player:t,powers:n}=this.game;if(n.areEnemiesConfused)return this.game.nearestEnemy(this,70,new Set([this]),!0);let r=Math.min(40,this.distanceTo(t)+12);return e.find(e=>e.isStanding&&this.distanceTo(e)<r)??null}keepApart(){let e={x:0,z:0};if(this.game.powers.areEnemiesConfused)return e;for(let t of this.game.enemies){let n=this.distanceTo(t);if(t===this||n>s.keepsAway||n===0)continue;let r=(1-n/s.keepsAway)*s.care/n;e.x+=(this.x-t.x)*r,e.z+=(this.z-t.z)*r}return e}isChasingYou(){let{player:e}=this.game,t=e.x-this.x,n=e.z-this.z,r=t*e.velocityX+n*e.velocityZ>0;return!this.isLured&&r&&Math.cos(Math.atan2(n,t)-this.angle)>.5}currentHandling(){let{player:e,ladder:t}=this.game,{topSpeed:n,acceleration:r}=this.handling,i=this.seenFor===0&&this.isChasingYou(),a=i?e.speed+c.hidden:0;if(this.isBoss){let{boss:t,pull:o}=c,s=i?Math.max(34,a):e.speed*t.inSight;return{...this.handling,topSpeed:Math.max(n,s),acceleration:r*(i?o:t.pull)}}let{speed:o}=t.plan,s=i?a:e.speed*c.inSight;return{...this.handling,topSpeed:Math.max(n*this.pace*o,Math.min(s,c.most)),acceleration:r*o*(i?c.pull:1)}}noticeStuck(e){this.stuckTime=this.speed<4&&this.age>1?this.stuckTime+e:0,this.stuckTime<.7||(this.stuckTime=0,this.reverseTime=.9)}steerAroundWalls(e){let t=this.lookAhead(6+this.speed*.55);if(!t)return e;let n=this.caution*t.nearness;return this.angle+S(e-this.angle)*(1-n)+t.side*n*2.6}lookAhead(e){let t=Math.cos(this.angle),n=Math.sin(this.angle),r=0,i=1;for(let a of[.4,.7,1]){let o=this.x+t*e*a,s=this.z+n*e*a;for(let e of this.game.world.obstaclesAt({x:o,z:s})){let c=e.contactWith(o,s,1.6);if(c){r=1.25-a,i=Math.sign(-c.normalX*n+c.normalZ*t)||1;break}}if(r>0)break}return r>0?{nearness:r,side:i}:null}onObstacleHit(e){let{wallFire:t}=this.game.rules;t>0&&!this.wrecked&&e.speed>ie.from&&this.ignite(ie.seconds,t),this.takeDamage((e.speed-o.harmlessBelow)/o.wallSpan)}onCarHit(e,t){let{player:n}=this.game,r=(t.speed-o.harmlessBelow)/o.carSpan;e===n&&(t.mine>=t.theirs&&(r/=1.6),n.isRamming?r=Math.max(r,1.2)*n.ramPower:r*=n.mass,t.theirs<t.mine&&(r+=this.game.rules.spikes)),this.takeDamage(r)}takeDamage(e){if(e<=0||this.wrecked)return;let{ladder:t,rules:n}=this.game;this.takeShare(e*n.damage/(this.toughness*t.plan.toughness))}takeShare(e){this.wrecked||(this.damage+=e,this.damage>=1&&this.wreck())}ignite(e,t){this.burnDamage=this.burnTime>0?Math.max(this.burnDamage,t):t,this.burnTime=Math.max(this.burnTime,e)}burn(e){if(!(this.burnTime<=0)&&(this.burnTime-=e,this.takeDamage(this.burnDamage*e),!(!this.game.rules.fireSpreads||this.game.random()>e*2.5)))for(let e of this.game.enemies)e!==this&&!e.wrecked&&!e.isFlying&&this.distanceTo(e)<5&&e.ignite(1.2,this.burnDamage)}wreck(){if(this.wrecked)return;super.wreck();let{game:e,x:t,z:n}=this,{radius:r,push:i,damage:a}=u.blast,o=e.player.blastSize;if(!e.over){let r=e.score.addWreck();e.dispatch.addWreck(),e.emit({type:`wreck`,x:t,z:n,combo:r,isBoss:this.isBoss});let i=this.notes+Math.min((r-1)*d.perPileUp,d.mostPerPileUp);this.dropLoot(this.roundByChance(i*e.rules.wreckMoney*this.lootTimes)),e.garage.onWreck(t,n)}e.rules.wrecksAreWalls&&e.enemies.filter(e=>e.blocksRoad).length<ae&&(this.blocksRoad=!0,this.staysFor=u.staysFor*2),e.blast(this,{radius:r*o,damage:a*o,push:i,except:this})}roundByChance(e){let t=Math.floor(e);return e>t&&this.game.random()<e-t?t+1:t}dropLoot(e){let{game:t}=this,n=Math.min(e,10);for(let r=0;r<n;r++)t.add(new ne(t,this.x,this.z,Math.floor(e/n)+ +(r<e%n)));let{hits:r,maxHits:i}=t.player,a=this.repairChance*(t.ladder.step<=6?v.early:1);r>=i||t.random()>a||!this.isBoss&&t.time-t.lastRepairKit<v.kitEvery+v.rarer*t.ladder.step||(t.lastRepairKit=t.time,t.add(new re(t,this.x,this.z)))}},se=class extends E{charge;constructor(e,t,n,r){super(e,t,n),this.charge=r}explode(){if(this.removed)return;let{game:e,x:t,z:n}=this,{radius:r,damage:i,isHostile:a,name:o}=this.charge;this.remove(),e.emit({type:`blast`,x:t,z:n,radius:r}),e.blast(this,{radius:r,damage:i,push:14,hurtsPlayer:a,name:o})}},ce=class extends E{staysFor;damagePerSecond;constructor(e,t,n,r,i){super(e,t,n),this.staysFor=r,this.damagePerSecond=i}update(){if(this.age>this.staysFor)this.remove();else if(!(this.age<.12))for(let e of this.game.enemies)!e.wrecked&&!e.isFlying&&this.distanceTo(e)<2.1&&e.ignite(1.1,this.damagePerSecond)}},N=.5,le=1.4,ue=class extends O{driver;handling={...F.handling};nitro={...i};radius=F.radius;axle=F.axle;bounce=1.2;spinInCrash=F.spinInCrash;steersOnOil=1;tunings=new Map;extraLives;maxHits;hadLunch=!1;hits;pickupRange=F.pickupRange;ramPower=0;ramsAtSpeed=!1;beltRate=1;handsFreeRate=0;rushTime=0;blastSize=1;spillShare=1;giant=!1;plump=1;lastHit=0;safeTime=0;nitroTime=0;nitroCooldown=0;spareNitros=0;mostSpareNitros=0;spareWait=0;nitroAge=0;nitroHeat=0;turnTime=0;knockPause=0;wantedAngle=null;hitLog=[];constructor(e,t,n,r,i,a=0){super(e,t,n,r),this.driver=i,this.extraLives=a,this.maxHits=this.hits=F.hits+a}get isNitroOn(){return this.nitroTime>0}get fireRate(){return(this.beltRate+this.handsFreeRate)*(this.rushTime>0?2:1)}get nitroCharge(){return 1-this.nitroCooldown/this.nitro.cooldown}get isGiant(){return this.giant}set isGiant(e){this.giant=e,this.resize()}get bodySize(){return this.plump}set bodySize(e){this.plump=e,this.resize()}resize(){let e=this.plump*(this.giant?2:1);this.radius=F.radius*e,this.axle=F.axle*e}tune(e,t){this.tunings.set(e,t);let n=e=>[...this.tunings.values()].reduce((t,n)=>t*(n[e]??1),1);this.handling.topSpeed=F.handling.topSpeed*n(`speed`),this.handling.turnSpeed=F.handling.turnSpeed*n(`turn`),this.handling.grip=F.handling.grip*n(`grip`),this.nitro.grip=i.grip*n(`grip`)}get isRamming(){return this.giant?!0:this.ramPower>0&&(this.isNitroOn||this.ramsAtSpeed&&this.speed>17)}get isSliding(){return Math.abs(this.sideways)>6&&!this.wrecked}control(e){this.runTimers(e);let t=this.driver.read(this.game,e);this.wantedAngle=t.angle,this.watchTurn(e),t.nitro&&this.useNitro();let n=this.sameWayRound(t.angle);this.isTurningRound?this.drive(n,this.turnRoundHandling(),e):this.isNitroOn?this.drive(n,this.nitroHandling(),e):this.drive(n,this.handling,e,this.throttle())}get isTurningRound(){return this.turnTime>0}watchTurn(e){if(this.turnTime=Math.max(0,this.turnTime-e),this.wantedAngle===null)return;let t=Math.atan2(this.velocityZ,this.velocityX),n=Math.abs(S(this.wantedAngle-t));n>F.turnRound.from&&this.speed>6?this.turnTime=F.turnRound.seconds:n<.5&&(this.turnTime=0)}sameWayRound(e){if(e===null)return null;let t=S(e-this.angle);return Math.abs(t)>2.4&&t*this.steering<0&&Math.abs(this.steering)>1.5?this.angle+Math.sign(this.steering)*3:e}throttle(){if(this.wantedAngle===null||this.speed<8)return 1;let e=Math.atan2(this.velocityZ,this.velocityX),t=Math.abs(S(this.wantedAngle-e));return 1-F.slowsInTurns*y((t-.5)/1.6,0,1)}runTimers(e){this.safeTime=Math.max(0,this.safeTime-e),this.nitroTime=Math.max(0,this.nitroTime-e),this.rushTime=Math.max(0,this.rushTime-e),this.knockPause-=e,this.nitroAge+=e,this.nitroCooldown>0?this.refillNitro(e):this.spareNitros<this.mostSpareNitros&&this.fillSpare(e)}fillSpare(e){this.spareWait+=e,this.spareWait<this.nitro.cooldown||(this.spareWait=0,this.spareNitros++)}useNitro(){this.nitroCooldown<=0?this.startNitro():this.spareNitros>0&&this.nitroAge>.25&&(this.spareNitros--,this.startNitro())}boost(e){this.nitroTime=Math.max(this.nitroTime,e)}refillNitro(e){this.nitroCooldown<=0||(this.nitroCooldown=Math.max(0,le-this.nitroAge,this.nitroCooldown-e),this.nitroCooldown===0&&this.game.emit({type:`nitroReady`,x:this.x,z:this.z}))}startNitro(){this.nitroTime=this.nitro.seconds,this.nitroCooldown=this.nitro.cooldown,this.nitroAge=0,this.game.emit({type:`nitro`,x:this.x,z:this.z}),this.game.garage.onNitro()}turnRoundHandling(){let e=F.turnRound.grip*this.handling.grip/F.handling.grip;return{...this.handling,...F.turnRound,grip:e}}nitroHandling(){let{topSpeed:e,acceleration:t,grip:n}=this.nitro;return{...this.handling,topSpeed:e,acceleration:t,grip:n}}onObstacleHit(e){e.speed<=F.wallKnocksFrom||(this.knock(),this.game.garage.onWall(e.speed))}get fairAfter(){let{seconds:e,until:t}=F.fairAtFirst,n=y((t-this.game.ladder.step)/(t-1),0,1);return F.fairAfter+(e-F.fairAfter)*n}onCarHit(e,t){if(!(e instanceof oe)||e.wrecked)return;this.giant&&e.takeShare(e.isBoss?.12:1);let n=t.theirs>=t.mine;(!this.isRamming||!this.giant&&!this.isNitroOn&&n)&&(n&&!e.isLight&&t.speed>F.carHurtsFrom&&e.seenFor>this.fairAfter?this.takeHit(t,e.name):t.speed>F.carKnocksFrom&&this.knock())}knock(){this.safeTime>0||this.knockPause>0||this.wrecked||this.giant||(this.knockPause=N,this.game.wallet.spill({...d.knock,share:d.knock.share*this.spillShare}))}takeHit(e,t){if(this.safeTime>0||this.wrecked||this.giant||this.game.over)return;let{game:n}=this;this.lastHit=n.time,this.hits--,this.safeTime=F.safeAfterHit,this.hitLog.push({time:Math.round(n.time),by:t}),n.emit({type:`playerHit`,x:e.x,z:e.z,hitsLeft:this.hits}),this.hits<=0?this.wreck():(n.wallet.spill({...d.hit,share:d.hit.share*this.spillShare}),n.garage.onHit(),this.makeRoom())}makeRoom(){let{radius:e,push:t,rest:n}=F.roomAfterHit;for(let r of this.game.activeEnemies){let i=this.distanceTo(r)||1;if(r.isFlying||i>e)continue;let a=t/Math.max(1,Math.sqrt(r.mass));r.velocityX=(r.x-this.x)/i*a,r.velocityZ=(r.z-this.z)/i*a,r.stunTime=Math.max(r.stunTime,n)}}repair(e){this.hits=Math.min(this.maxHits,this.hits+e)}wreck(){super.wreck(),this.verticalSpeed=9,this.rollSpeed=9,this.game.end()}sink(){}},de={range:26,speed:38},fe=class extends E{velocityX=0;velocityZ=0;verticalSpeed=0;tilt=0;tiltSpeed=0;state=`standing`;isThrown=!1;target=null;rest=0;look;size=.9;weight=.03;isBrittle=!1;isHard=!1;throwUp=8;throwAlong=1.1;turnsOver=1;constructor(e,t,n,r=0,i=0){super(e,t,n,i),this.look=r}update(e){this.state===`flying`?this.fly(e):this.waitForCar()}waitForCar(){if(!(this.rest-->0)){this.rest=2;for(let e of this.game.cars){let t=this.x-e.x,n=this.z-e.z,r=this.size+e.radius+.6;if(!(t*t+n*n>r*r||e.y>1.2||e.speed<3)){this.hitBy(e);return}}}}hitBy(e){let{game:t}=this,{velocityX:n,velocityZ:r,speed:i}=e;if(e.velocityX*=1-this.weight,e.velocityZ*=1-this.weight,e===t.player?(this.isThrown=!0,this.reward()):this.isHard&&!e.wrecked&&e.onObstacleHit({x:this.x,z:this.z,speed:i*a.hurtsPolice}),this.isBrittle||this.state===`lying`){this.smash(n,r);return}let o=.8+t.random()*.4;this.knock(n*this.throwAlong*o+(this.x-e.x)*2,r*this.throwAlong*o+(this.z-e.z)*2,this.throwUp*o)}reward(){let{game:e,x:t,z:n}=this;++e.score.smashed%e.rules.smashesPerNote===0&&e.add(new ne(e,t,n)),e.garage.onSmash(this)}knock(e,t,n){let{game:r,x:i,z:a}=this;this.state=`flying`,this.velocityX=e,this.velocityZ=t,this.verticalSpeed=n,this.tiltSpeed=(6+r.random()*8)*this.turnsOver,this.angle=this.previousAngle=Math.atan2(t,e),r.emit({type:`smashed`,x:i,z:a,prop:this,velocityX:e,velocityZ:t,isGone:!1})}smash(e,t){if(this.removed)return;let{game:n,x:r,z:i}=this;this.remove(),n.emit({type:`smashed`,x:r,z:i,prop:this,velocityX:e,velocityZ:t,isGone:!0}),this.onSmash()}onSmash(){}fly(e){this.verticalSpeed-=28*e,this.x+=this.velocityX*e,this.z+=this.velocityZ*e,this.y+=this.verticalSpeed*e,this.tilt+=this.tiltSpeed*e,this.isThrown&&this.game.rules.thrownDamage>0&&this.hitEnemy(e),this.y<0&&this.land()}hitEnemy(e){let{game:t,x:n,z:r}=this;this.target??=t.nearestEnemy(this,de.range);let i=this.target;if(!i||i.wrecked){this.target=null;return}let a=this.distanceTo(i);this.velocityX+=((i.x-n)/(a||1)*de.speed-this.velocityX)*C(9,e),this.velocityZ+=((i.z-r)/(a||1)*de.speed-this.velocityZ)*C(9,e),this.verticalSpeed+=22*e,a>this.size+i.radius+.9||(this.isThrown=!1,i.velocityX+=this.velocityX*.3/i.mass,i.velocityZ+=this.velocityZ*.3/i.mass,this.velocityX*=-.3,this.velocityZ*=-.3,t.emit({type:`bump`,x:n,z:r,force:8,byPlayer:!1}),i.takeDamage(t.rules.thrownDamage))}land(){this.y=0,this.verticalSpeed=this.verticalSpeed<-4?-this.verticalSpeed*.35:0,this.velocityX*=.6,this.velocityZ*=.6,this.tiltSpeed*=.5,this.verticalSpeed>0||(this.tilt+=(Math.PI/2-this.tilt)*.4,Math.hypot(this.velocityX,this.velocityZ)>.4||(this.state=`lying`,this.tilt=Math.PI/2))}},pe=class extends fe{throwUp=10},me=class extends fe{},he=class extends fe{isBrittle=!0},ge=class extends fe{isBrittle=!0},_e=class extends fe{size=1;isBrittle=!0;weight=.04},ve=class extends fe{size=.4;isHard=!0;weight=.08;throwUp=6;throwAlong=.5;turnsOver=.3},ye=class extends fe{size=.4;throwUp=3;throwAlong=.5;turnsOver=.4},be=class extends fe{isBrittle=!0;isHard=!0;onSmash(){let{game:e,x:t,z:n}=this,{radius:r,push:i,damage:o}=a.pump;e.emit({type:`blast`,x:t,z:n,radius:r}),e.blast(this,{radius:r,push:i,damage:o})}},xe=class extends fe{size=1.3;isBrittle=!0;isHard=!0;weight=.08},Se=1e6,Ce=1.8,we=class{game;constructor(e){this.game=e}update(){let{cars:e,world:t}=this.game;for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++)this.carAgainstCar(e[t],e[n]);for(let n of e)for(let e of t.obstaclesAt(n))this.carAgainstObstacle(n,e)}carAgainstObstacle(e,t){if(!(!e.isSolid||e.isFlying&&!e.wrecked||e.y>t.height)&&!(e.distanceTo(t)>t.reach+e.radius+e.axle))for(let n of[1,-1]){let r=Math.cos(e.angle)*e.axle*n,i=Math.sin(e.angle)*e.axle*n,a=t.contactWith(e.x+r,e.z+i,e.radius);if(!a)continue;let{normalX:o,normalZ:s,depth:c}=a;e.x+=o*c,e.z+=s*c;let l=-(e.velocityX*o+e.velocityZ*s);if(l<=0)continue;e.velocityX+=o*l*e.bounce,e.velocityZ+=s*l*e.bounce;let u=(r*s-i*o)*l*.22;e.spin=y(e.spin+u*e.spinInCrash,-7,7);let d=e.x+r-o*e.radius,f=e.z+i-s*e.radius;this.reportBump(d,f,l,e===this.game.player),e.onObstacleHit({x:d,z:f,speed:l})}}carAgainstCar(e,t){if(!e.isSolid||!t.isSolid||Math.abs(e.y-t.y)>1.6)return;let n=e.radius+e.axle+t.radius+t.axle;if((e.x-t.x)**2+(e.z-t.z)**2>n*n)return;let r=this.deepestTouch(e,t);if(!r)return;let{normalX:i,normalZ:a,depth:o,armAX:s,armAZ:c,armBX:l,armBZ:u}=r,d=this.isWallFor(e,t),f=this.isWallFor(t,e),p=d?Se:e.mass,m=f?Se:t.mass,h=p+m;e.x-=i*o*(m/h),e.z-=a*o*(m/h),t.x+=i*o*(p/h),t.z+=a*o*(p/h);let g=e.velocityX*i+e.velocityZ*a,_=-(t.velocityX*i+t.velocityZ*a),v=g+_;if(v<=0)return;let b=v*1.35/(1/p+1/m),{player:x}=this.game,S=x.speed;e.velocityX-=i*b/p,e.velocityZ-=a*b/p,t.velocityX+=i*b/m,t.velocityZ+=a*b/m,(e===x||t===x)&&this.holdPlayer(S);let C=(s*a-c*i)*b*.16/p,w=(l*a-u*i)*b*.16/m;e.spin=y(e.spin-C*e.spinInCrash,-8,8),t.spin=y(t.spin+w*t.spinInCrash,-8,8);let T=e.x+s+i*e.radius,E=e.z+c+a*e.radius;this.reportBump(T,E,v,e===this.game.player||t===this.game.player),f?e.onObstacleHit({x:T,z:E,speed:e===x?v:v*Ce}):e.onCarHit(t,{x:T,z:E,speed:v,mine:g,theirs:_}),d?t.onObstacleHit({x:T,z:E,speed:t===x?v:v*Ce}):t.onCarHit(e,{x:T,z:E,speed:v,mine:_,theirs:g})}holdPlayer(e){let{player:t}=this.game,n=Math.max(e,F.thrownAtMost);if(t.speed<=n)return;let r=n/t.speed;t.velocityX*=r,t.velocityZ*=r}isWallFor(e,t){let{player:n}=this.game;return e.isWall&&!(t===n&&n.isRamming)}deepestTouch(e,t){let n=null;for(let r of[1,-1])for(let i of[1,-1]){let a=Math.cos(e.angle)*e.axle*r,o=Math.sin(e.angle)*e.axle*r,s=Math.cos(t.angle)*t.axle*i,c=Math.sin(t.angle)*t.axle*i,l=t.x+s-e.x-a,u=t.z+c-e.z-o,d=Math.hypot(l,u)||1,f=e.radius+t.radius-d;f>0&&(!n||f>n.depth)&&(n={normalX:l/d,normalZ:u/d,depth:f,armAX:a,armAZ:o,armBX:s,armBZ:c})}return n}reportBump(e,t,n,r){n>3&&this.game.emit({type:`bump`,x:e,z:t,force:n,byPlayer:r})}},t=e=>({who:`Mama Rouge`,text:e}),n=e=>({who:`Police radio`,text:e}),r=e=>({who:`General`,text:e}),Ee=[{name:`The police`,levels:[``,`Fast ones too`,`Boss`],start:t(`Bring them round while they're hot. And drive like you mean it!`),boss:n(`Stop that pizza! Every one you deliver hurts our good name.`),bossBeaten:t(`Ha! Come home, I'll fix your scooter.`)},{name:`Zip Delivery`,levels:[``,`Guns and mines`,`Boss`],start:t(`Careful, Zip wants our customers. They don't play fair.`),boss:{who:`Zip`,text:`You cost me stars. Every pizza you deliver does!`},bossBeaten:t(`One star for Zip! Come home, I have more.`)},{name:`The army`,levels:[``,`Rockets and drones`,`Boss`],start:r(`Target is red, fast, and smells of garlic. Fire at will.`),boss:r(`Bring in the big one. Over pizza!`),bossBeaten:t(`The last one goes to the boat at the pier. Go!`)},{name:`Overtime`,levels:[``,`Everybody is here`,`Two bosses`],start:t(`More orders came in. Let's see how far you get!`),boss:n(`All of you, together this time!`),bossBeaten:t(`Unbelievable. Come home, quick!`)}],I=t(`That black car is the Hunter! Weapons don't touch it. Turn away at the last moment and let it crash.`),et=t(`Where are you going? Never mind, somebody near you is hungry too.`),L=t(`You made it! The day is done. Now show me what overtime looks like.`),R=14,tt=2.5,nt=14,rt=.7,it={from:9,speed:15},at=class extends se{pulls;rolls;pullTime=null;constructor(e,t,n,r,{pulls:i=!1,rolls:a=!1}={}){super(e,t,n,r),this.pulls=i,this.rolls=a}get isArmed(){return this.age>.9}update(e){this.pullTime===null?(this.age>R&&this.remove(),this.rolls&&this.isArmed&&this.roll(e),this.isArmed&&this.isTouched()&&(this.pulls?this.pullTime=0:this.explode())):this.pull(e)}roll(e){let t=this.game.nearestEnemy(this,it.from);if(!t||t.isFlying)return;let n=this.distanceTo(t)||1;this.x+=(t.x-this.x)/n*it.speed*e,this.z+=(t.z-this.z)/n*it.speed*e}isTouched(){let{player:e,enemies:t}=this.game;return this.charge.isHostile&&!e.wrecked&&this.distanceTo(e)<tt?!0:t.some(e=>!e.wrecked&&!e.isFlying&&this.distanceTo(e)<tt+e.radius-1)}pull(e){this.pullTime+=e;for(let t of this.game.activeEnemies){let n=this.distanceTo(t)||1;if(n>nt)continue;let r=130*e/Math.sqrt(t.mass);t.velocityX+=(this.x-t.x)/n*r,t.velocityZ+=(this.z-t.z)/n*r}this.pullTime>rt&&this.explode()}},ot=class extends E{options;lastHit=null;constructor(e,t,n,r,i){super(e,t,n,r),this.options=i,this.y=1.3}get isHostile(){return this.options.shooter!==null}update(e){let{game:t,options:n}=this;if(this.x+=Math.cos(this.angle)*n.speed*e,this.z+=Math.sin(this.angle)*n.speed*e,this.age>1.3)return this.remove();if(t.world.obstaclesAt(this).some(e=>e.height>1.6&&e.contactWith(this.x,this.z,.3)))return this.land();let r=t.enemies.find(e=>e!==n.shooter&&e!==this.lastHit&&!e.wrecked&&this.distanceTo(e)<e.radius+.9);if(r){if(r.takeDamage(n.damage),!n.pierces)return this.land();this.lastHit=r,this.game.emit({type:`bump`,x:this.x,z:this.z,force:6,byPlayer:!1})}this.isHostile&&!t.player.wrecked&&this.distanceTo(t.player)<1.8&&(t.player.knock(),this.land())}land(){let{game:e,x:t,z:n}=this,{blastRadius:r=0,damage:i}=this.options;this.remove(),r>0?(e.emit({type:`blast`,x:t,z:n,radius:r}),e.blast(this,{radius:r,push:9,damage:i*1.5})):e.emit({type:`bump`,x:t,z:n,force:6,byPlayer:!1})}},st=class extends oe{isBoss=!0;notes=24;repairChance=1},ct=class extends st{name=`Big Zip`;mass=5;radius=1.8;axle=1.7;toughness=9;nextMine=1;nextFan=3;handling={topSpeed:22,acceleration:1.3,grip:3.2,turnSpeed:1.9,turnGain:3.4,turnResponse:5,driftBoost:.2};act(e){let{game:t}=this,{player:n}=t;if(this.nextMine-=e,this.nextFan-=e,this.nextMine<0){this.nextMine=1.5;let e=this.x-Math.cos(this.angle)*4.5,n=this.z-Math.sin(this.angle)*4.5;t.add(new at(t,e,n,{radius:5.5,damage:1.6,isHostile:!0,name:this.name}))}if(this.nextFan>0||this.distanceTo(n)>28)return;this.nextFan=3.2;let r=Math.atan2(n.z-this.z,n.x-this.x);for(let e=-3;e<=3;e++)t.add(new ot(t,this.x,this.z,r+e*.2,{speed:23,damage:.3,shooter:this}))}},lt=.28,ut=.5,dt=class extends oe{mood=`chasing`;moodTime=null;fullMass=0;aimsAhead=0;aimsFrom={least:9,most:34};changeMood(e){this.mood=e,this.moodTime=this.seconds[e],this.fullMass||=this.mass,this.mass=e===`dizzy`?ut:this.fullMass}mayAim(){return!0}onChargeEnd(){}chase(e){let{player:t}=this.game,n=t.x+t.velocityX*this.aimsAhead,r=t.z+t.velocityZ*this.aimsAhead,i=Math.atan2(r-this.z,n-this.x),a=(this.moodTime??this.seconds.chasing)-e;switch(this.moodTime=a,this.mood){case`chasing`:{super.chase(e);let n=this.distanceTo(t),r=n>this.aimsFrom.least&&n<this.aimsFrom.most;a<0&&this.seenFor>.5&&r&&this.mayAim()&&this.changeMood(`aiming`);break}case`aiming`:this.velocityX*=w(3.2,e),this.velocityZ*=w(3.2,e),this.spin=0,a>lt&&(this.angle=S(this.angle+S(i-this.angle)*C(9,e))),a<0&&this.charge();break;case`charging`:if(this.drive(null,this.chargeHandling,e),a>0)return;this.changeMood(`chasing`),this.onChargeEnd();break;case`dizzy`:this.coast(e,2.5),a<0&&this.changeMood(`chasing`)}}charge(){this.steering=this.spin=0,this.changeMood(`charging`)}stopCharge(){this.velocityX*=-.2,this.velocityZ*=-.2,this.changeMood(`dizzy`),this.onChargeEnd()}onObstacleHit(e){this.mood===`charging`&&this.stopCharge(),super.onObstacleHit(e)}onCarHit(e,t){e===this.game.player&&this.mood===`charging`&&this.stopCharge(),super.onCarHit(e,t)}},ft=.2,pt=class extends dt{name=`the Chief`;isBoss=!0;notes=24;repairChance=1;mass=6;radius=1.75;axle=2.1;toughness=15;seconds={chasing:3,aiming:1,charging:1.5,dizzy:2.2};aimsFrom={least:6,most:34};handling={topSpeed:19.5,acceleration:1,grip:3.6,turnSpeed:1.7,turnGain:3,turnResponse:5,driftBoost:.1};chargeHandling={...this.handling,topSpeed:38,acceleration:3.4};charge(){super.charge(),this.game.emit({type:`bossCharges`,x:this.x,z:this.z})}onObstacleHit(e){let t=this.mood===`charging`&&e.speed>11;super.onObstacleHit(e),t&&(this.game.emit({type:`blast`,x:e.x,z:e.z,radius:5}),this.takeShare(ft))}},mt=class extends se{delay;constructor(e,t,n,r,i){super(e,t,n,i),this.delay=r}get progress(){return Math.min(1,this.age/this.delay)}update(){this.y=(1-this.progress)*42,this.progress>=1&&this.explode()}},ht=9,gt=.9,_t=7,vt=17,yt=11,bt=2.5,xt=class extends st{name=`the Helicopter`;mass=4;radius=1.7;axle=1.6;toughness=8;isFlying=!0;y=ht;nextRow=2;nextShot=0;handling={topSpeed:31,acceleration:2.4,grip:2,turnSpeed:3,turnGain:4,turnResponse:5,driftBoost:0};get isDown(){return this.age%12>_t}act(e){let{game:t}=this,{player:n}=t;if(this.nextRow-=e,this.nextShot-=e,this.isDown){if(this.nextShot>0||this.y>bt||this.distanceTo(n)>30)return;this.nextShot=.45;let e=Math.atan2(n.z-this.z,n.x-this.x);for(let n of[-.06,.06])t.add(new ot(t,this.x,this.z,e+n,{speed:24,damage:.3,shooter:this}))}else this.nextRow<0&&this.distanceTo(n)<34&&this.dropRow()}dropRow(){let{game:e}=this,{player:t,random:n}=e;this.nextRow=2.3;let r=Math.atan2(t.velocityZ,t.velocityX),i=t.speed*1.25,a=Math.floor(n()*5);for(let n=0;n<5;n++){if(n===a)continue;let o=(n-2)*6.5,s=t.x+Math.cos(r)*i-Math.sin(r)*o,c=t.z+Math.sin(r)*i+Math.cos(r)*o;e.add(new mt(e,s,c,1.3,{radius:4,damage:1.2,isHostile:!0,name:this.name}))}}chase(e){let{player:t,over:n}=this.game,r=Math.atan2(t.velocityZ,t.velocityX),i=t.x+Math.cos(r)*vt-this.x,a=t.z+Math.sin(r)*vt-this.z,o=this.distanceTo(t)||1;o<yt&&(i=(this.x-t.x)/o*vt,a=(this.z-t.z)/o*vt);let s=Math.hypot(i,a)||1,c=n?6:this.handling.topSpeed*y(s/8,0,1.3),l=C(this.handling.acceleration,e);this.velocityX+=(i/s*c-this.velocityX)*l,this.velocityZ+=(a/s*c-this.velocityZ)*l;let u=Math.atan2(t.z-this.z,t.x-this.x);this.angle=S(this.angle+S(u-this.angle)*C(4,e)),this.y+=((this.isDown?gt:ht)-this.y)*C(2.6,e),this.isFlying=this.y>bt}},St=2.4,Ct=.6,wt=7,Tt=.7,Et=class extends E{staysFor;radius=St;kind;burnsEasily=!1;constructor(e,t,n,r,i=`oil`){super(e,t,n),this.kind=i,this.staysFor=r}update(){if(this.age>this.staysFor){this.remove();return}if(this.burnsEasily&&this.age>.4&&this.catchesFire())return;let{cars:e,player:t}=this.game;for(let n of e)n.wrecked||n.isFlying||this.distanceTo(n)>St||n===t&&this.age<Tt||(n!==t&&n.slipTime===0&&(n.spin=(this.game.random()<.5?-1:1)*wt/Math.max(1,Math.sqrt(n.mass))),n.slipTime=Ct)}catchesFire(){let{game:e,x:t,z:n}=this;if(!(e.flames.some(e=>e.distanceTo(this)<3.4)||e.enemies.some(e=>e.burnTime>0&&this.distanceTo(e)<St)))return!1;this.remove();for(let r=0;r<3;r++)e.add(new ce(e,t+Math.cos(r*2.1)*1.5,n+Math.sin(r*2.1)*1.5,4,3));return!0}},en=class extends mt{explode(){this.removed||(super.explode(),this.game.add(new Et(this.game,this.x,this.z,7,`ice`)))}},tn=class extends oe{name=`a scooter`;mass=.4;radius=.7;axle=.5;notes=1;toughness=.22;repairChance=.02;packSize=4;isLight=!0;handling={topSpeed:24.5,acceleration:1.6,grip:4,turnSpeed:2.8,turnGain:4.5,turnResponse:8,driftBoost:.2}},nn=6,rn=class extends st{name=`the Ice cream van`;mass=5;radius=1.7;axle=1.9;toughness=8.5;nextScoops=2;nextCouriers=4;handling={topSpeed:20,acceleration:1.2,grip:3.4,turnSpeed:1.8,turnGain:3.2,turnResponse:5,driftBoost:.1};act(e){this.nextScoops-=e,this.nextCouriers-=e,this.nextScoops<0&&this.distanceTo(this.game.player)<36&&this.throwScoops(),this.nextCouriers<0&&this.sendCouriers()}throwScoops(){let{game:e}=this,{player:t,random:n}=e;this.nextScoops=2.6;let r=Math.atan2(t.velocityZ,t.velocityX)+(n()-.5)*.5;for(let[n,i]of[0,.9,-.9].entries()){let a=t.speed*1.1,o=t.x+Math.cos(r+i)*a,s=t.z+Math.sin(r+i)*a,c={radius:4,damage:.8,isHostile:!0,name:this.name};e.add(new en(e,o,s,1.25+n*.12,c))}}sendCouriers(){let{game:e}=this;if(this.nextCouriers=6,!(e.enemies.filter(e=>e instanceof tn&&!e.wrecked).length>=nn))for(let t of[-1.3,1.3]){let n=this.x-Math.cos(this.angle)*4.5-Math.sin(this.angle)*t,r=this.z-Math.sin(this.angle)*4.5+Math.cos(this.angle)*t;e.world.isSolidAt(n,r,1)||e.add(new tn(e,n,r,this.angle+Math.PI))}}},an=class extends st{name=`the tank`;mass=14;radius=2.1;axle=2;toughness=8;aim=this.angle;nextShell=2.5;shells=0;handling={topSpeed:13,acceleration:1.4,grip:6,turnSpeed:1.4,turnGain:3,turnResponse:5,driftBoost:0};act(e){let{game:t}=this,{player:n,random:r}=t,i=Math.atan2(n.z-this.z,n.x-this.x);if(this.aim=S(this.aim+S(i-this.aim)*C(3,e)),this.nextShell-=e,this.nextShell>0)return;let a=++this.shells%3==0;this.nextShell=a?2.8:1.7;for(let e=0;e<(a?4:1);e++){let i=a?.3+e*.4:.8,o=n.x+n.velocityX*i+(r()-.5)*5,s=n.z+n.velocityZ*i+(r()-.5)*5,c={radius:5,damage:1.5,isHostile:!0,name:this.name};t.add(new mt(t,o,s,1.2+e*.15,c))}}},on=.25,sn=.4,cn=class e extends dt{name=`the Twins`;isBoss=!0;notes=12;repairChance=.5;packSize=2;mass=3;radius=1.45;axle=1.5;toughness=8;seconds={chasing:1.6,aiming:.9,charging:1.3,dizzy:2};handling={topSpeed:23,acceleration:1.3,grip:3.4,turnSpeed:2,turnGain:3.4,turnResponse:6,driftBoost:.2};chargeHandling={...this.handling,topSpeed:38,acceleration:4};get other(){return this.game.enemies.find(t=>t instanceof e&&t!==this&&!t.wrecked)}mayAim(){let e=this.other?.mood;return e!==`aiming`&&e!==`charging`}chooseTarget(){let{player:e}=this.game,{other:t}=this;if(!t||this.distanceTo(e)<14)return super.chooseTarget();let n=t.x*(e.z-this.z)-t.z*(e.x-this.x)>0?1:-1;return{x:e.x-Math.sin(e.angle)*12*n,z:e.z+Math.cos(e.angle)*12*n}}onObstacleHit(e){let t=this.mood===`charging`&&e.speed>11;super.onObstacleHit(e),t&&this.takeShare(on)}onCarHit(t,n){t instanceof e&&this.mood===`charging`?(this.stopCharge(),this.takeShare(sn/2),t.takeShare(sn),this.game.emit({type:`blast`,x:n.x,z:n.z,radius:5})):super.onCarHit(t,n)}},ln=7,un=20,dn=class extends oe{name=`a drone`;notes=3;toughness=.45;isFlying=!0;y=ln;nextBomb=2;handling={topSpeed:19,acceleration:1.8,grip:2,turnSpeed:3,turnGain:4,turnResponse:5,driftBoost:0};act(e){let{game:t}=this,{player:n}=t;if(this.nextBomb-=e,this.nextBomb>0||this.distanceTo(n)>14)return;this.nextBomb=3.2;let r=n.x+n.velocityX*.7,i=n.z+n.velocityZ*.7;t.add(new mt(t,r,i,1.15,{radius:4.2,damage:1,isHostile:!0,name:this.name}))}chase(e){let{player:t}=this.game,n=this.age>un||this.game.over,r=(t.x-this.x)*(n?-1:1),i=(t.z-this.z)*(n?-1:1),a=Math.hypot(r,i)||1,o=this.handling.topSpeed*(n?1.4:y(a/10,0,1.3)),s=C(this.handling.acceleration,e);this.velocityX+=(r/a*o-this.velocityX)*s,this.velocityZ+=(i/a*o-this.velocityZ)*s,this.angle=Math.atan2(this.velocityZ,this.velocityX),this.y=ln+Math.sin(this.age*3)*.3,n&&a>60&&this.remove()}},fn=class extends oe{aim=this.angle;wait=1.5;act(e){let{player:t}=this.game;this.aim=Math.atan2(t.z-this.z,t.x-this.x),this.wait-=e,this.wait>0||this.distanceTo(t)>this.range||(this.wait=this.secondsBetweenShots,this.shoot())}chooseTarget(){let{player:e}=this.game;if(this.distanceTo(e)>this.distance*1.4)return e;let t=Math.atan2(this.z-e.z,this.x-e.x)+.7;return{x:e.x+Math.cos(t)*this.distance,z:e.z+Math.sin(t)*this.distance}}},pn=3,mn=.16,hn=class extends fn{name=`a gunner`;mass=1.3;notes=3;toughness=.9;repairChance=.12;distance=15;range=26;secondsBetweenShots=2.4;shotsLeft=0;nextShot=0;handling={topSpeed:22.5,acceleration:1.3,grip:3.4,turnSpeed:2.2,turnGain:3.6,turnResponse:6,driftBoost:.2};shoot(){this.shotsLeft=pn}act(e){super.act(e),this.nextShot-=e,this.shotsLeft<=0||this.nextShot>0||(this.shotsLeft--,this.nextShot=mn,this.game.add(new ot(this.game,this.x,this.z,this.aim,{speed:27,damage:.25,shooter:this})))}},gn=4,_n=26,vn=class extends dt{name=`the Hunter`;mass=2.5;notes=12;isArmoured=!0;repairChance=1;seconds={chasing:1.8,aiming:.95,charging:1.1,dizzy:1.5};aimsAhead=.4;charges=0;handling={topSpeed:25.5,acceleration:1.6,grip:3.4,turnSpeed:2.3,turnGain:4,turnResponse:7,driftBoost:.3};chargeHandling={...this.handling,topSpeed:42,acceleration:5};chase(e){this.age>_n&&this.mood===`chasing`?this.wreck():super.chase(e)}onChargeEnd(){++this.charges>=gn&&this.wreck()}takeDamage(){}onObstacleHit(e){this.mood===`charging`&&e.speed>=12?(this.lootTimes=this.game.rules.hunterMoney,this.wreck()):super.onObstacleHit(e)}onCarHit(e,t){super.onCarHit(e,t),e===this.game.player&&this.game.player.isRamming&&this.wreck()}},yn=class extends oe{name=`an interceptor`;mass=1.1;notes=3;toughness=.7;handling={topSpeed:25,acceleration:1.5,grip:2.6,turnSpeed:1.8,turnGain:3.4,turnResponse:6,driftBoost:.3};chooseTarget(){let{player:e}=this.game,t=y(this.distanceTo(e)/40,0,.9);return{x:e.x+e.velocityX*t,z:e.z+e.velocityZ*t}}},bn=class extends fn{name=`a rocket`;mass=2.4;radius=1.25;axle=1.4;notes=5;toughness=1.4;repairChance=.3;distance=27;range=42;secondsBetweenShots=3.8;handling={topSpeed:20,acceleration:1,grip:3.6,turnSpeed:1.7,turnGain:3,turnResponse:4,driftBoost:.15};shoot(){let{game:e}=this,{player:t,random:n}=e;for(let r=0;r<3;r++){let i=.35+r*.45,a=t.x+t.velocityX*i+(n()-.5)*7,o=t.z+t.velocityZ*i+(n()-.5)*7,s={radius:4.4,damage:1.2,isHostile:!0,name:this.name};e.add(new mt(e,a,o,1.3+r*.22,s))}}},xn=class extends oe{name=`a mine`;mass=1.5;notes=4;toughness=1.1;repairChance=.12;nextMine=1.5;handling={topSpeed:25.5,acceleration:1.4,grip:3,turnSpeed:2,turnGain:3.6,turnResponse:6,driftBoost:.25};act(e){let{game:t}=this;if(this.nextMine-=e,this.nextMine>0||this.distanceTo(t.player)>34)return;this.nextMine=2.3;let n=this.x-Math.cos(this.angle)*3,r=this.z-Math.sin(this.angle)*3;t.add(new at(t,n,r,{radius:5,damage:1.2,isHostile:!0,name:this.name}))}chooseTarget(){let{player:e}=this.game;return{x:e.x+e.velocityX*1.2,z:e.z+e.velocityZ*1.2}}},Sn=class extends oe{name=`a patrol car`;mass=1.35;handling={topSpeed:22.5,acceleration:1.15,grip:3.1,turnSpeed:2.05,turnGain:3.6,turnResponse:6,driftBoost:.25}},Cn=class extends oe{name=`a police van`;mass=3.2;radius=1.3;axle=1.45;notes=5;toughness=2.6;repairChance=.5;handling={topSpeed:19.5,acceleration:.9,grip:3.6,turnSpeed:1.5,turnGain:3,turnResponse:4,driftBoost:.15};chooseTarget(){return this.game.player}},wn={patrol:Sn,interceptor:yn,van:Cn,scooter:tn,gunner:hn,mineLayer:xn,drone:dn,launcher:bn},Tn={chief:pt,twins:cn,bigZip:ct,iceCream:rn,tank:an,helicopter:xt},En={far:48,after:4},er=125,tr={first:.2,later:.55},nr=3,rr=class{chase=null;nextArrival=0;nextHunter=0;hasWarned=!1;game;constructor(e){this.game=e}start(e,t=1.5){this.chase=e,this.nextArrival=t,this.nextHunter=Math.max(this.nextHunter,4)}get limit(){return this.chase?this.chase.cars+this.game.rules.extraCars+this.game.ladder.lateCars:0}update(e){this.lookForLost(),this.chase&&(this.sendHunters(e),this.nextArrival-=e,this.nextArrival>0||this.countChasers()>=this.limit||this.send(wn[this.pickUnit(this.chase.mix)]).length&&(this.nextArrival=this.chase.every))}addWreck(){this.nextArrival=Math.min(u.mostTime,Math.max(0,this.nextArrival)+u.buysTime)}countChasers(){return this.game.activeEnemies.filter(e=>!e.isArmoured).length}lookForLost(){let{enemies:e,player:t}=this.game;for(let n of e){if(n.wrecked)continue;let e=n.distanceTo(t);n.isBoss?(e>er||n.unseenFor>c.boss.returnsAfter)&&this.bringBack(n):(e>er||e>En.far&&n.unseenFor>En.after)&&n.remove()}}bringBack(e){let t=this.findPlaceForBoss();if(!t)return;let{velocityX:n,velocityZ:r}=this.game.player;Object.assign(e,t,{previousX:t.x,previousZ:t.z,angle:Math.atan2(r,n),velocityX:n,velocityZ:r,unseenFor:0})}findPlaceForBoss(){let{player:e,random:t}=this.game;for(let n=14;n<90;n+=4)for(let r=0;r<6;r++){let r=t()*Math.PI*2,i=e.x+Math.cos(r)*n,a=e.z+Math.sin(r)*n;if(!M(e,{x:i,z:a},5)&&this.game.isFree(i,a,5))return{x:i,z:a}}return null}sendHunters(e){let{game:t}=this,{hunters:n}=this.chase,{extraHunters:r,hunterPace:i}=t.rules;this.nextHunter=Math.max(0,this.nextHunter-e*i);let a=(n?.most??0)+r,o=t.enemies.filter(e=>e instanceof vn&&!e.wrecked).length;this.nextHunter>0||o>=a||t.ladder.isBoss||!this.send(vn).length||(this.nextHunter=n?.every??20,this.hasWarned||(this.hasWarned=!0,t.emit({type:`radio`,x:t.player.x,z:t.player.z,line:I})))}sendBoss(e){return this.send(Tn[e])}send(e){let t=this.game.ladder.step<=nr?tr.first:tr.later,n=this.findPlace(this.game.random()<t);if(!n)return[];let{game:r}=this,{player:i}=r,a=Math.atan2(i.z-n.z,i.x-n.x),o=r.add(new e(r,n.x,n.z,a)),s=[o],c=o.radius*2+1;for(let t=1;t<o.packSize;t++){let i=(t%2?1:-1)*Math.ceil(t/2)*c,o=n.x-Math.sin(a)*i,l=n.z+Math.cos(a)*i;s.push(r.add(new e(r,o,l,a)))}return s}pickUnit(e){let t=Object.entries(e),n=this.game.random()*t.reduce((e,[,t])=>e+t,0);for(let[e,r]of t)if((n-=r)<=0)return e;return t[0][0]}findPlace(e){let{player:t,random:n}=this.game,r=Math.atan2(t.velocityZ,t.velocityX),i=null;for(let a=0;a<40;a++){let a=e?r+(n()-.5)*1.6:n()*Math.PI*2,o=(e?45:60)+n()*(e?50:30),s=t.x+t.velocityX*.8+Math.cos(a)*o,c=t.z+t.velocityZ*.8+Math.sin(a)*o;if(!M(t,{x:s,z:c},12)&&this.game.isFree(s,c,5)){if(e||Math.abs(Math.sin(a))>.75)return{x:s,z:c};i??={x:s,z:c}}}return i}},z=class{kind=`combo`;isRare=!1;level=0;get isMaxed(){return this.level>=this.levels.length}get nextLine(){return this.levels[this.level]}fits(e){return!0}pick(e){this.level++,this.onPick(e)}onPick(e){}update(e,t){}onNitro(e){}onWreck(e,t,n){}onHit(e){}onWall(e,t){}onSmash(e,t){}onDeliver(e,t){}onMoney(e,t){}},ir=class extends z{name=`Armour`;levels=[`You can take one more hit, and your scooter is repaired.`,`One more hit, and spikes: whoever runs into you is badly hurt.`,`One more hit, and every hit you take throws everybody away from you.`];fits({player:e}){return e.maxHits<F.mostHits}onPick({player:e,rules:t}){e.maxHits++,e.repair(this.level===1?e.maxHits:1),this.level>=2&&(t.spikes=3)}onHit(e){if(this.level<3)return;let{x:t,z:n}=e.player,r=15*e.player.blastSize;e.emit({type:`shockwave`,x:t,z:n,radius:r}),e.blast(e.player,{radius:r,push:30,damage:4})}},ar=class extends z{name=`Engine`;levels=[`You drive 12% faster.`,`20% faster, and every wreck fills up some of your nitro.`];onPick({player:e}){e.tune(this.name,{speed:this.level===1?1.12:1.2})}onWreck({player:e}){this.level>=2&&e.refillNitro(.6)}},or=.55,sr=.42,cr=class extends z{name=`Drift tyres`;levels=[`You turn 18% quicker.`,`25% quicker, and when a long slide ends you shoot forward.`];slid=0;onPick({player:e}){let t=this.level===1?1.18:1.25;e.tune(this.name,{turn:t,grip:t})}update({player:e},t){this.level<2||(e.isSliding?this.slid+=t:(this.slid>or&&e.boost(sr),this.slid=0))}},lr=class extends z{name=`Nitro tank`;levels=[`Nitro is ready again after 2 seconds.`,`You can save up a second nitro: tap again and it goes on.`];onPick({player:e}){e.nitro.cooldown=2,e.nitroCooldown=Math.min(e.nitroCooldown,e.nitro.cooldown),this.level>=2&&(e.mostSpareNitros=1)}},ur={every:8,lasts:1.2,range:45},dr=class extends z{name=`Magnet`;levels=[`Money flies to you from three times as far.`,`And every 8 seconds it pulls in everything you can see.`];time=0;onPick({player:e}){e.pickupRange=F.pickupRange*3}update({player:e},t){this.level<2||(this.time=(this.time+t)%ur.every,e.pickupRange=this.time<ur.lasts?ur.range:F.pickupRange*3)}},fr=class extends z{name=`Ammo belt`;levels=[`All your weapons work 30% faster.`,`50% faster, and for 2 seconds after nitro twice as fast as that.`];onPick({player:e}){e.beltRate=this.level===1?1.3:1.5}onNitro({player:e}){this.level>=2&&(e.rushTime=2)}},pr=class extends z{name=`Gunpowder`;levels=[`Every bang is 35% bigger, wrecks too.`,`60% bigger, and every bang leaves a fire.`];onPick({player:e,rules:t}){e.blastSize=this.level===1?1.35:1.6,t.bangsBurn=this.level>=2}};function mr(e,t,n,r,i,a=0){let o=new Set,s=[{x:t.x,z:t.z}],c=t;for(;o.size<r;){let t=e.nearestEnemy(c,n,o);if(!t)break;o.add(t),c={x:t.x,z:t.z},s.push(c)}o.size&&e.emit({type:`lightning`,x:t.x,z:t.z,path:s});for(let e of o)e.takeDamage(i),e.isBoss||(e.stunTime=Math.max(e.stunTime,a));return o.size}var hr=class extends z{parts;constructor(...e){super(),this.parts=e}get isReady(){return this.level===0&&this.parts.every(e=>e.level>0)}},gr=class extends hr{name=`Meteor`;levels=[`The ball burns, leaves fire behind it, and explodes on every good hit.`];ball;constructor(e,t){super(e,t),this.ball=e}onPick(){for(let e of this.ball.balls)e.isBurning=!0}},_r=class extends hr{name=`Storm ball`;levels=[`Lightning shoots out of the ball twice a second.`];ball;wait=0;constructor(e,t){super(e,t),this.ball=e}update(e,t){this.wait-=t*e.player.fireRate,this.wait>0||!mr(e,this.ball.balls[0],13,4,.6)||(this.wait=.5)}},vr=class extends hr{name=`Rocket gun`;levels=[`Every shot of the turret explodes.`];gun;constructor(e,t){super(e,t),this.gun=e}onPick(){this.gun.gun.blastRadius=4}},yr=class extends hr{name=`Bullet storm`;levels=[`The turret shoots in seven directions at once.`];gun;constructor(e,t){super(e,t),this.gun=e}onPick(){this.gun.gun.shotsAround=6}},br=class extends hr{name=`Thunderclap`;levels=[`Nitro strikes every enemy you can see with lightning.`];constructor(e,t){super(e,t)}onNitro(e){let{x:t,z:n}=e.player;for(let r of e.activeEnemies)r.distanceTo(e.player)>36||(e.emit({type:`lightning`,x:t,z:n,path:[{x:t,z:n},{x:r.x,z:r.z}]}),r.takeDamage(1.3))}},xr=class extends hr{name=`Afterburner`;levels=[`Nitro leaves a wall of fire as wide as the road.`];lastX=0;lastZ=0;constructor(e,t){super(e,t)}update(e){let{player:t}=e;if(!(!t.isNitroOn||t.distanceTo({x:this.lastX,z:this.lastZ})<2)){this.lastX=t.x,this.lastZ=t.z;for(let n of[-4.8,-2.4,0,2.4,4.8]){let r=t.x-Math.cos(t.angle)*2.5-Math.sin(t.angle)*n,i=t.z-Math.sin(t.angle)*2.5+Math.cos(t.angle)*n;e.add(new ce(e,r,i,3.5,3))}}}},Sr=class extends hr{name=`Juggernaut`;levels=[`You ram at full speed too, but only what is in front of you.`];constructor(e,t){super(e,t)}onPick({player:e}){e.ramsAtSpeed=!0,e.mass=Math.max(e.mass,2)}},Cr=class extends hr{name=`Buzz saw`;levels=[`When you slide the blades fly out twice as far and cut three times as deep.`];saw;constructor(e,t){super(e,t),this.saw=e}onPick(){this.saw.blades.isWild=!0}},wr=class extends hr{name=`Black hole`;levels=[`Your mines suck in everybody around them before they go off.`];mines;constructor(e,t){super(e,t),this.mines=e}onPick(){this.mines.pulls=!0}},Tr=class extends hr{name=`Golden body`;levels=[`Drive ${v.careful} seconds without being hurt and a hit is repaired. Half as much money falls out.`];lastRepair=0;constructor(e,t){super(e,t)}onPick({player:e}){e.spillShare=.5}update(e){let{player:t,time:n}=e;t.hits>=t.maxHits&&(this.lastRepair=n),n-Math.max(this.lastRepair,t.lastHit)<v.careful||(this.lastRepair=n,t.repair(1),e.emit({type:`repair`,x:t.x,z:t.z}))}},Er=class extends hr{name=`Chain reaction`;levels=[`Every wreck sends out a shockwave of its own.`];constructor(e,t){super(e,t)}onWreck(e,t,n){let r=9*e.player.blastSize;e.emit({type:`shockwave`,x:t,z:n,radius:r}),e.blast({x:t,z:n},{radius:r,push:18,damage:1.3})}},ei=class extends z{isRare=!0},ti=class e extends ei{fits({garage:t}){return!t.upgrades.some(t=>t!==this&&t instanceof e&&t.level>0)}},ni=class extends ti{name=`Thin crust`;levels=[`Everything hurts enemies 60% more, BUT you can take one hit less.`];onPick({player:e,rules:t}){t.damage=1.6,e.maxHits=Math.max(1,e.maxHits-1),e.repair(0)}},ri=class extends ti{name=`Deep dish`;levels=[`Three times as heavy: your crashes hurt them three times as much, BUT you are bigger and turn 15% slower.`];onPick({player:e}){e.bodySize=1.3,e.mass=Math.max(e.mass,3),e.tune(this.name,{turn:.85})}},ii=class extends ei{name=`Extra cheese`;levels=[`Your tyres stick and you turn much tighter, BUT you hardly slide any more.`];onPick({player:e}){e.tune(this.name,{grip:2.5,turn:1.2})}},ai=class extends ei{name=`Cash only`;levels=[`Quick deliveries bring three times the tip, BUT wrecks drop half the money.`];onPick({rules:e}){e.tips*=3,e.wreckMoney*=.5}},oi=class extends ei{name=`Wanted poster`;levels=[`Wrecks drop twice the money, BUT three more of them are after you all the time.`];onPick({rules:e}){e.extraCars+=3,e.wreckMoney*=2}},si=class extends ei{name=`Matador`;levels=[`A Hunter that crashes into a wall pays three times, BUT there is one more, and they come twice as often.`];onPick({rules:e}){e.extraHunters++,e.hunterPace*=2,e.hunterMoney=3}},ci=class extends z{name=`Dough spin`;levels=[`Nitro refills three times as fast while you slide.`];update({player:e},t){e.isSliding&&e.refillNitro(t*2)}},li=class extends z{name=`Slow cooker`;levels=[`Nitro that you save up cooks: after 4 seconds it lasts twice as long.`];update({player:e},t){e.nitroCooldown>0||(e.nitroHeat=y(e.nitroHeat+t/4,0,1))}onNitro({player:e}){e.nitroTime*=1+e.nitroHeat,e.nitroHeat=0}},ui=class extends z{name=`Hands free`;levels=[`With your thumb off the stick your weapons work twice as fast.`];update({player:e}){e.handsFreeRate=e.wantedAngle===null?e.beltRate:0}},di=class extends z{name=`Close shave`;levels=[`Race past an enemy less than 1.5 metres away without touching it, and it spins out.`,`Less than 3 metres is enough, and it hurts them too.`];passes=new WeakMap;update(e){let{player:t,time:n}=e;for(let r of e.enemies){if(r.wrecked||r.isFlying||r.distanceTo(t)>9)continue;let i=this.passes.get(r)??{gap:1/0,speed:0,again:0};this.passes.set(r,i);let a=t.gapTo(r);a<i.gap?(i.gap=a,i.speed=Math.hypot(t.velocityX-r.velocityX,t.velocityZ-r.velocityZ)):a>i.gap+.6&&(i.gap>0&&i.gap<1.5*this.level&&i.speed>9&&n>i.again&&this.spinOut(e,r,i),i.gap=a)}}spinOut(e,t,n){n.again=e.time+2,t.spin=(e.random()<.5?-1:1)*12/Math.max(1,t.mass),t.slipTime=1.1,e.emit({type:`bump`,x:t.x,z:t.z,force:12,byPlayer:!1}),this.level>=2&&t.takeDamage(2.5)}},fi=class extends z{name=`Olive oil`;levels=[`Nitro spills oil for 7 seconds. Enemies spin out on it, and you slide.`,`It stays twice as long, and any fire sets it alight.`];last=null;update(e){let{player:t}=e;if(!t.isNitroOn)return;let n=t.x-Math.cos(t.angle)*2.5,r=t.z-Math.sin(t.angle)*2.5;this.last&&this.last.distanceTo({x:n,z:r})<3.2||(this.last=e.add(new Et(e,n,r,this.level===1?7:14)),this.last.burnsEasily=this.level>=2)}},pi=class extends z{name=`Doughnut`;levels=[`Turn right round, and a bang throws everybody away from you. Every 4 seconds.`,`A bigger bang that hurts more, every 2.5 seconds.`];wait=0;wasTurning=!1;update(e,t){let{player:n}=e,r=n.isTurningRound&&!this.wasTurning;if(this.wasTurning=n.isTurningRound,this.wait-=t,!r||this.wait>0||n.wrecked)return;this.wait=this.level===1?4:2.5;let i=(this.level===1?10:13)*n.blastSize;e.emit({type:`shockwave`,x:n.x,z:n.z,radius:i}),e.blast(n,{radius:i,push:26,damage:this.level===1?3:5})}},mi=class extends z{name=`Pinball`;levels=[`Hit a wall at speed, and a bang throws everybody away from you.`,`And it fills up your nitro.`];last=-1/0;onWall(e){let{player:t,time:n}=e;if(n-this.last<1)return;this.last=n;let r=11*t.blastSize;e.emit({type:`shockwave`,x:t.x,z:t.z,radius:r}),e.blast(t,{radius:r,push:26,damage:3}),this.level>=2&&t.refillNitro(9)}},hi=20,gi=34,_i=1.3,vi=1.1,yi=class extends E{side;bringsMoney=!1;velocityX=0;velocityZ=0;rest=1;target=null;constructor(e,t){super(e,e.player.x,e.player.z,e.player.angle),this.side=t}update(e){let{game:t}=this,{player:n}=t;if(this.rest-=e,(!this.target||this.target.wrecked||this.target.removed||this.target.distanceTo(n)>28)&&(this.target=this.rest<0?t.nearestEnemy(n,hi):null),this.target?.isFlying&&(this.target=null),this.rideTo(this.target??this.placeBesideYou(),e),this.target&&this.distanceTo(this.target)<this.target.radius+1.9&&this.ram(this.target),this.bringsMoney)for(let e of t.pickups)e instanceof ne&&e.age>e.takenAfter&&this.distanceTo(e)<5&&Object.assign(e,{x:n.x,z:n.z})}placeBesideYou(){let{x:e,z:t,angle:n}=this.game.player;return{x:e-Math.cos(n)*2.5-Math.sin(n)*3.4*this.side,z:t-Math.sin(n)*2.5+Math.cos(n)*3.4*this.side}}rideTo({x:e,z:t},n){let r=e-this.x,i=t-this.z,a=Math.hypot(r,i)||1,o=Math.min(gi+this.game.player.speed*.5,a*9),s=C(9,n);this.velocityX+=(r/a*o-this.velocityX)*s,this.velocityZ+=(i/a*o-this.velocityZ)*s,this.x+=this.velocityX*n,this.z+=this.velocityZ*n;let c=Math.hypot(this.velocityX,this.velocityZ)>2?Math.atan2(this.velocityZ,this.velocityX):this.game.player.angle;this.angle=S(this.angle+S(c-this.angle)*C(12,n))}ram(e){let{game:t}=this;e.takeDamage(_i),e.velocityX+=this.velocityX*.5/e.mass,e.velocityZ+=this.velocityZ*.5/e.mass,t.emit({type:`bump`,x:e.x,z:e.z,force:12,byPlayer:!1}),this.velocityX*=-.5,this.velocityZ*=-.5,this.target=null,this.rest=vi/t.player.fireRate}},bi=class extends ne{staysFor=1/0;isHidden;constructor(e,t,n,r=!1){super(e,t,n,1),this.velocityX=this.velocityZ=0,this.isHidden=r}},xi=.35,Si=class extends E{target;seconds;fromX;fromZ;constructor(e,t,n,r,i){super(e,t,n),this.fromX=t,this.fromZ=n,this.target=r,this.seconds=i}get hasLanded(){return this.age>=xi}update(e){let{target:t}=this;if(t.removed||t.wrecked||this.age>xi+this.seconds)return this.remove();let n=Math.min(1,this.age/xi);this.x=b(this.fromX,t.x,n),this.z=b(this.fromZ,t.z,n),this.y=1.7+Math.sin(n*Math.PI)*4,this.hasLanded?t.blindTime=Math.max(t.blindTime,xi+this.seconds-this.age):this.angle+=16*e}},Ci=class extends E{owner;wait=0;constructor(e,t){super(e,t.x,t.z,t.angle),this.owner=t}update(e){this.x=this.owner.x,this.z=this.owner.z,!this.owner.wrecked&&!this.game.over&&this.work(e)}isLoaded(e,t){return this.wait-=e*this.owner.fireRate,this.wait<=0&&this.reload(t)}reload(e){return this.wait=e,!0}keepLoaded(){this.wait=0}},wi=class extends Ci{range=24;secondsPerPizza=4;blindFor=2;pizzas=1;work(e){if(!this.isLoaded(e,this.secondsPerPizza))return;let{game:t}=this,n=new Set(t.enemies.filter(e=>e.isBoss||e.blindTime>0));for(let e=0;e<this.pizzas;e++){let r=t.nearestEnemy(this,this.range,n);if(!r){e===0&&this.keepLoaded();return}n.add(r),t.add(new Si(t,this.x,this.z,r,this.blindFor))}}},Ti=class extends z{name=`Hedge fund`;levels=[`There is money in everything small that you smash: hedges, bins, crates...`];onPick({rules:e}){e.smashesPerNote=1}},Ei=class extends z{name=`Food fight`;levels=[`Cones, bins and trees that you hit fly at the nearest enemy.`,`Twice as hard, and what you break hurts everybody within 5 metres.`];onPick({rules:e}){e.thrownDamage=2.5*this.level}onSmash(e,t){this.level>=2&&e.blast(t,{radius:5,push:8,damage:2,sparesProps:!0})}},ea=class extends z{name=`Brick oven`;levels=[`Enemies that crash into a wall burn for 3 seconds.`];onPick({rules:e}){e.wallFire=1.2}},ta=class extends z{name=`Dirty money`;levels=[`Banknotes on the road blow up under enemies, and are gone.`,`The bangs are bigger and hurt twice as much.`];update(e){let t=e=>e instanceof ne&&!(e instanceof bi)&&e.age>.6;for(let n of e.pickups){if(n.removed||!t(n))continue;let r=e.nearestEnemy(n,2.2);r&&!r.isFlying&&this.blowUp(e,n)}}blowUp(e,t){let{x:n,z:r}=t,i=(this.level===1?4.5:6)*e.player.blastSize;t.remove(),e.emit({type:`blast`,x:n,z:r,radius:i}),e.blast(t,{radius:i,push:14,damage:this.level===1?1.2:2.4})}},na=[{normal:.25,quick:.5},{normal:.5,quick:1}],ra=class extends z{name=`Piping hot`;levels=[`Each delivery takes a quarter off everybody you can see, a hot one half.`,`Each delivery takes half off everybody you can see. A hot one wrecks them.`];onDeliver(e,t){let{player:n}=e,r=na[this.level-1][t?`quick`:`normal`];e.emit({type:`shockwave`,x:n.x,z:n.z,radius:30});for(let t of e.activeEnemies)!t.isArmoured&&!t.isBoss&&M(n,t)&&t.takeShare(r)}},ia=80,aa=class extends z{name=`Free refill`;levels=[`A hot delivery repairs a hit, at most once in ${ia} seconds.`];last=-1/0;onDeliver(e,t){let{player:n,time:r}=e;!t||n.hits>=n.maxHits||r-this.last<ia||(this.last=r,n.repair(1),e.emit({type:`repair`,x:n.x,z:n.z}))}},oa=class extends z{name=`Leftovers`;levels=[`Wrecks lie there twice as long and are walls for everybody, you too.`];onPick({rules:e}){e.wrecksAreWalls=!0}},sa=class extends z{name=`Pizza splat`;levels=[`Every 4 seconds a pizza blinds the nearest enemy: it swerves about for 2 seconds.`,`Three pizzas at a time.`];thrower=null;onPick(e){this.thrower??=e.add(new wi(e,e.player)),this.thrower.pizzas=this.level===1?1:3}},ca=class extends z{name=`Cardboard Mama`;levels=[`Every 9 seconds you put up a cardboard Mama, and everybody chases her for a while.`,`When somebody knocks her over, she blows up.`];wait=2;update(e,t){let{player:n}=e;this.wait-=t,this.wait>0||n.wrecked||!e.nearestEnemy(n,26)||(this.wait=9,e.add(new ee(e,n.x,n.z,this.level>=2)))}},la=class extends z{name=`Little nephew`;levels=[`Mama's nephew rides along and rams whoever comes near.`,`His sister comes too.`,`They bring you the money they find.`];helpers=[];onPick(e){this.level<=2&&this.helpers.push(e.add(new yi(e,this.level===1?1:-1)));for(let e of this.helpers)e.bringsMoney=this.level>=3}},ua=class extends Ci{range=27;secondsPerShot=.42;damage=.25;barrels=1;pierces=!1;blastRadius=0;shotsAround=0;work(e){let{game:t,owner:n}=this,r=t.nearestEnemy(this,this.range);if(r){let e=this.distanceTo(r)/60,t=r.x+r.velocityX*e,n=r.z+r.velocityZ*e;this.angle=Math.atan2(n-this.z,t-this.x)}else this.angle=n.angle;if(this.isLoaded(e,this.secondsPerShot)){if(!r)return this.keepLoaded();for(let e=0;e<this.barrels;e++)this.fire(this.angle,(e-(this.barrels-1)/2)*.7);for(let e=1;e<=this.shotsAround;e++)this.fire(this.angle+e/(this.shotsAround+1)*Math.PI*2,0)}}fire(e,t){let n=this.x+Math.cos(e)*1.5-Math.sin(e)*t,r=this.z+Math.sin(e)*1.5+Math.cos(e)*t,i=this.blastRadius*this.owner.blastSize,{damage:a,pierces:o}=this;this.game.add(new ot(this.game,n,r,e,{speed:60,damage:a,shooter:null,blastRadius:i,pierces:o}))}},da=.5,fa=46,pa=1.3,ma=1.1,ha=class extends E{isBurning;owner;velocityX;velocityZ;hit=new Set;isBack=!1;constructor(e,t,n,r){super(e,t.x,t.z),this.owner=t,this.isBurning=r,this.velocityX=Math.cos(n)*fa+t.velocityX*.5,this.velocityZ=Math.sin(n)*fa+t.velocityZ*.5,this.y=1.1}update(e){let{game:t,owner:n}=this;if(this.age>da){this.isBack||this.hit.clear(),this.isBack=!0;let e=this.distanceTo(n)||1;if(e<2||this.age>3)return this.remove();let t=Math.min(1,(this.age-da)*3)*.12;this.velocityX=b(this.velocityX,(n.x-this.x)/e*fa,t),this.velocityZ=b(this.velocityZ,(n.z-this.z)/e*fa,t)}this.x+=this.velocityX*e,this.z+=this.velocityZ*e,this.angle+=18*e;for(let e of t.enemies)e.wrecked||this.hit.has(e)||this.distanceTo(e)>e.radius+e.axle+pa||(this.hit.add(e),e.takeDamage(ma),this.isBurning&&e.ignite(2,1.5),t.emit({type:`bump`,x:e.x,z:e.z,force:9,byPlayer:!1}))}},ga=.3,_a=class extends Ci{count=2;damage=.9;reach=3.9;isWild=!1;stopsShots=!1;lastCut=new WeakMap;get places(){return Array.from({length:this.count},(e,t)=>{let n=this.angle+t/this.count*Math.PI*2;return{x:this.x+Math.cos(n)*this.reach,z:this.z+Math.sin(n)*this.reach}})}work(e){let{game:t,owner:n}=this,r=this.isWild&&(n.isSliding||n.isNitroOn);this.reach+=((r?8:3.9)-this.reach)*C(6,e),this.angle+=(r?9:5.5)*n.fireRate*e;let i=this.places;this.stopsShots&&this.catchShots();for(let e of t.enemies){if(e.wrecked||e.isFlying||this.distanceTo(e)>this.reach+4||t.time-(this.lastCut.get(e)??-1)<ga)continue;let n=i.find(t=>e.distanceTo(t)<e.radius+e.axle+.9);n&&(this.lastCut.set(e,t.time),t.emit({type:`bump`,...n,force:9,byPlayer:!1}),e.takeDamage(this.damage*(r?3:1)))}}catchShots(){for(let e of this.game.objects)e instanceof ot&&e.isHostile&&this.distanceTo(e)<this.reach+.5&&e.remove()}},va=class extends Ci{range=13;jumps=2;damage=.5;secondsPerStrike=1.5;stuns=0;work(e){this.angle=this.owner.angle,this.isLoaded(e,this.secondsPerStrike)&&(mr(this.game,this,this.range,this.jumps,this.damage,this.stuns)||this.keepLoaded())}},ya=class extends E{owner;velocityX=0;velocityZ=0;chainLength=6;radius=1.35;power=1;isBurning=!1;lastFlame=null;constructor(e,t){super(e,t.x-Math.cos(t.angle)*5,t.z-Math.sin(t.angle)*5),this.owner=t,this.velocityX=t.velocityX,this.velocityZ=t.velocityZ}get hook(){let{x:e,z:t,angle:n}=this.owner;return{x:e-Math.cos(n)*1.9,z:t-Math.sin(n)*1.9}}update(e){this.velocityX*=w(.35,e),this.velocityZ*=w(.35,e),this.x+=this.velocityX*e,this.z+=this.velocityZ*e,this.pullOnChain(),this.bounceOffObstacles();for(let e of this.game.cars)e!==this.owner&&e.isSolid&&e.y<2&&this.smash(e);this.knockProps(),this.isBurning&&this.leaveFire()}leaveFire(){this.lastFlame&&this.lastFlame.distanceTo(this)<1.6||(this.lastFlame=this.game.add(new ce(this.game,this.x,this.z,1.8,2.2)))}pullOnChain(){let{hook:e,owner:t}=this,n=this.x-e.x,r=this.z-e.z,i=Math.hypot(n,r)||1;if(i<=this.chainLength)return;let a=n/i,o=r/i;this.x=e.x+a*this.chainLength,this.z=e.z+o*this.chainLength;let s=(this.velocityX-t.velocityX)*a+(this.velocityZ-t.velocityZ)*o;s<=0||(this.velocityX-=a*s,this.velocityZ-=o*s,t.velocityX+=a*s*.05,t.velocityZ+=o*s*.05)}bounceOffObstacles(){for(let e of this.game.world.obstaclesAt(this)){if(!e.stopsBall||this.distanceTo(e)>e.reach+this.radius)continue;let t=e.contactWith(this.x,this.z,this.radius);if(!t)continue;let{normalX:n,normalZ:r,depth:i}=t;this.x+=n*i,this.z+=r*i;let a=-(this.velocityX*n+this.velocityZ*r);a<=0||(this.velocityX+=n*a*1.5,this.velocityZ+=r*a*1.5,a>6&&this.game.emit({type:`bump`,x:this.x,z:this.z,force:a,byPlayer:!1}))}}smash(e){let t=e.x-this.x,n=e.z-this.z,r=Math.hypot(t,n)||1;if(r>this.radius+1.6)return;let i=t/r,a=n/r,o=(this.velocityX-e.velocityX)*i+(this.velocityZ-e.velocityZ)*a;if(o<=0)return;let s=o*1.6/e.mass;if(e.velocityX+=i*s,e.velocityZ+=a*s,e.spin+=(this.game.random()-.5)*s*.4,this.velocityX-=i*o*.25,this.velocityZ-=a*o*.25,this.game.emit({type:`bump`,x:this.x,z:this.z,force:o,byPlayer:!1}),e instanceof oe&&e.takeDamage((o-6)/8*this.power),this.isBurning&&o>11){let e=6*this.owner.blastSize;this.game.emit({type:`blast`,x:this.x,z:this.z,radius:e}),this.game.blast(this,{radius:e,push:16,damage:.8})}}knockProps(){for(let e of this.game.props)e.state===`standing`&&this.distanceTo(e)<this.radius+.7&&(e.isThrown=!0,e.knock(this.velocityX,this.velocityZ,8))}},ba=class extends z{name=`Wrecking ball`;levels=[`A ball on a chain swings behind you when you slide.`,`A longer chain and a bigger ball that hits twice as hard.`,`A second ball, on a short chain.`];balls=[];onPick(e){let t=this.balls.some(e=>e.isBurning);this.level!==2&&this.balls.push(e.add(new ya(e,e.player)));let[n,r]=this.balls;this.level>=2&&Object.assign(n,{chainLength:8.5,radius:1.9,power:2}),r&&Object.assign(r,{chainLength:4.5,power:1.5,isBurning:t})}},xa=class extends z{name=`Turret`;levels=[`Shoots at the nearest enemy by itself.`,`Shoots faster and hits harder.`,`Two barrels, and the shots go right through.`];gun=null;onPick(e){this.gun??=e.add(new ua(e,e.player)),this.gun.secondsPerShot=this.level>=2?.3:.42,this.gun.damage=this.level>=2?.32:.25,this.gun.barrels=this.level>=3?2:1,this.gun.pierces=this.level>=3}},Sa=class extends z{name=`Tesla coil`;levels=[`Lightning strikes two enemies near you.`,`It jumps to four enemies and reaches further.`,`It jumps to seven enemies, and they stand still for a second.`];coil=null;onPick(e){this.coil??=e.add(new va(e,e.player)),this.coil.jumps=[2,4,7][this.level-1],this.coil.range=this.level>=2?17:13,this.coil.damage=this.level>=2?.6:.5,this.coil.stuns=+(this.level>=3)}},Ca=class extends z{name=`Saw blades`;levels=[`Two blades circle round you.`,`Three blades that cut deeper.`,`Five blades, and they stop bullets.`];blades=null;onPick(e){this.blades??=e.add(new _a(e,e.player)),this.blades.count=[2,3,5][this.level-1],this.blades.damage=this.level>=2?1.3:.9,this.blades.stopsShots=this.level>=3}},wa=class extends z{name=`Mines`;levels=[`You drop a mine every 2.4 seconds.`,`Every 1.5 seconds, with a bigger bang.`,`Your mines roll after whoever comes near.`];pulls=!1;wait=0;update(e,t){let{player:n}=e;if(this.wait-=t*n.fireRate,this.wait>0||n.wrecked)return;this.wait=this.level===1?2.4:1.5;let r=n.x-Math.cos(n.angle)*3,i=n.z-Math.sin(n.angle)*3,a={radius:(this.level>=2?6.5:5)*n.blastSize*(this.pulls?1.3:1),damage:this.pulls?2:1.2,isHostile:!1};e.add(new at(e,r,i,a,{pulls:this.pulls,rolls:this.level>=3}))}},Ta=class extends z{name=`Fire trail`;levels=[`Your slides leave fire. Lead them through it.`,`The fire burns twice as long, and twice as hot.`,`Whoever burns sets the others next to them on fire.`];lastFlame=null;onPick({rules:e}){e.fireSpreads=this.level>=3}update(e){let{player:t}=e;if(!t.isSliding&&!t.isNitroOn)return;let n=t.x-Math.cos(t.angle)*1.8,r=t.z-Math.sin(t.angle)*1.8;if(this.lastFlame&&this.lastFlame.distanceTo({x:n,z:r})<1.2)return;let i=this.level>=2?3:1.5,a=this.level>=2?2:1;this.lastFlame=e.add(new ce(e,n,r,i,a))}},Ea=class extends z{name=`Shockwave`;levels=[`Nitro throws enemies away from you.`,`It reaches further and hurts them more.`,`A second wave follows half a second later.`];second=1/0;onNitro(e){this.send(e),this.level>=3&&(this.second=.5)}update(e,t){this.second-=t,this.second>0||(this.second=1/0,this.send(e))}send(e){let{player:t}=e,{x:n,z:r}=t,i=(this.level===1?11:15)*t.blastSize;e.emit({type:`shockwave`,x:n,z:r,radius:i}),e.blast(t,{radius:i,push:26,damage:this.level===1?2.4:4})}},eo=class extends z{name=`Ram bumper`;levels=[`During nitro crashes can't hurt you, and you hit six times as hard.`,`Ten times as hard, and every wreck makes the nitro last longer.`];onPick(e){e.player.ramPower=this.level===1?6:10}onWreck({player:e}){this.level>=2&&e.isNitroOn&&e.boost(e.nitroTime+.2)}},to=class extends z{name=`Boomerang pizza`;levels=[`A frozen pizza flies out ahead, comes back, and hits everybody on its way.`,`Two of them, one to each side.`,`They burn.`];wait=0;update(e,t){let{player:n}=e;if(this.wait-=t*n.fireRate,this.wait>0||n.wrecked||!e.nearestEnemy(n,30))return;this.wait=2.2;let r=this.level===1?[0]:[-.45,.45];for(let t of r)e.add(new ha(e,n,n.angle+t,this.level>=3))}},no=(e,t)=>t.map(t=>Object.assign(t,{kind:e})),ro=3,io=.5,ao=2,oo=class{upgrades=[...no(`weapon`,[new xa,new ba,new Ca,new Sa,new wa,new Ta,new Ea,new eo,new to]),...no(`part`,[new ir,new ar,new cr,new lr,new dr,new fr,new pr]),...no(`driving`,[new ci,new li,new ui,new di,new fi,new pi,new mi]),...no(`pizzeria`,[new Ti,new Ei,new ea,new ta,new ra,new aa,new oa,new sa,new ca,new la]),...no(`deal`,[new ni,new ri,new ii,new ai,new oi,new si])];combos=function(e){let t=t=>e.find(e=>e instanceof t);return[new gr(t(ba),t(Ta)),new _r(t(ba),t(Sa)),new vr(t(xa),t(pr)),new yr(t(xa),t(fr)),new br(t(Ea),t(Sa)),new Er(t(Ea),t(pr)),new xr(t(Ta),t(lr)),new Sr(t(eo),t(ar)),new Cr(t(Ca),t(cr)),new wr(t(wa),t(dr)),new Tr(t(ir),t(dr))]}(this.upgrades);mostCombos=f.combos;saved=0;price=f.first;offer=null;chosen=[];paid=0;free=0;lastChoice=-1/0;seen=[];game;constructor(e){this.game=e}get owned(){return[...this.combos,...this.upgrades].filter(e=>e.level>0)}get combosOwned(){return this.combos.filter(e=>e.level>0).length}combosWith(e){return this.combosOwned>=this.mostCombos?[]:this.combos.filter(t=>t.level===0&&t.parts.includes(e))}save(e){this.saved+=e,this.makeOffer()}offerFree(){this.free++,this.makeOffer()}choose(e){if(!this.offer?.includes(e))return;let{game:t}=this;this.offer=null,e.kind===`combo`&&t.player.repair(f.comboRepairs),this.free>0?this.free--:(this.saved-=this.price,this.paid++,this.price=Math.round(f.second+f.more*(this.paid-1))),e.pick(t),this.chosen.push({name:e.name,time:Math.round(t.time)}),this.lastChoice=t.time,t.player.safeTime=Math.max(t.player.safeTime,1)}update(e){for(let t of this.owned)t.update(this.game,e);this.makeOffer()}onNitro(){for(let e of this.owned)e.onNitro(this.game)}onWreck(e,t){for(let n of this.owned)n.onWreck(this.game,e,t)}onMoney(e){for(let t of this.owned)t.onMoney(this.game,e)}onHit(){for(let e of this.owned)e.onHit(this.game)}onWall(e){for(let t of this.owned)t.onWall(this.game,e)}onSmash(e){for(let t of this.owned)t.onSmash(this.game,e)}onDeliver(e){for(let t of this.owned)t.onDeliver(this.game,e)}makeOffer(){if(this.offer||this.game.over||this.free===0&&this.saved<this.price||this.game.time-this.lastChoice<f.pause)return;let e=this.pickChoices();if(!e.length)return;this.offer=e,this.seen=[e,...this.seen].slice(0,ao);let{x:t,z:n}=this.game.player;this.game.emit({type:`upgradeOffered`,x:t,z:n,choices:e})}pickChoices(){let{game:e}=this,t=this.combosOwned<this.mostCombos?this.combos.filter(e=>e.isReady):[],n=t.length?[t[Math.floor(e.random()*t.length)]]:[],r=this.upgrades.filter(t=>!t.isMaxed&&t.fits(e)),i=r.filter(e=>!this.seen.some(t=>t.includes(e))),a=i.length>=ro?i:r,o=a.filter(e=>e.level===0&&this.completesCombo(e));for(o.length&&e.random()<io&&n.push(this.draw(o));n.length<ro;){let e=a.filter(e=>!n.includes(e));if(!e.length)break;let t=e.filter(({kind:e})=>!n.some(t=>t.kind===e));n.push(this.draw(t.length?t:e))}return n}draw(e){let t=e=>(e.level>0?1.6:1)*(e.isRare?.5:1),n=this.game.random()*e.reduce((e,n)=>e+t(n),0);return e.find(e=>(n-=t(e))<=0)??e[e.length-1]}completesCombo(e){return this.combosWith(e).some(t=>t.parts.some(t=>t!==e&&t.level>0))}},so=class{damage=1;wreckMoney=1;tips=1;smashesPerNote=a.moneyEvery;thrownDamage=0;wallFire=0;spikes=0;bangsBurn=!1;fireSpreads=!1;wrecksAreWalls=!1;extraCars=0;extraHunters=0;hunterPace=1;hunterMoney=1},co=class{step=0;time=0;bosses=[];bossesToCome=[];isBreather=!1;game;constructor(e){this.game=e}get round(){return Math.min(g.length,Math.ceil(Math.max(1,this.step)/3))-1}get rung(){return Math.max(0,this.step-1)%3}get isOvertime(){return this.round===g.length-1}get isBoss(){return this.rung===2}get plan(){let e=g[this.round].levels[this.rung],t=Math.max(0,this.step-g.length*3);if(!t)return e;let{tougher:n,faster:r,moreCars:i}=h.overtime,a=g[this.round].levels[2];return{...e,toughness:a.toughness*n**t,speed:Math.min(r.most,a.speed+r.each*t),cars:e.cars+Math.ceil(t/3)*i}}get difficulty(){return this.isBreather?0:this.plan.cars+2*(this.plan.hunters?.most??0)}get progress(){return this.isBreather?1:this.isBoss?1-this.bossStrength:y(this.time/h.seconds,0,1)}get bossStrength(){let e=this.bosses.length+this.bossesToCome.length;return e?(this.bosses.reduce((e,t)=>e+t.strength,0)+this.bossesToCome.length)/e:+!this.isBreather}get lateCars(){let e=this.time-h.late.after;return this.isBoss&&!this.isBreather&&e>0?1+Math.floor(e/h.late.every):0}update(e){this.time+=e,this.isBreather?this.time>h.breather&&this.next():this.isBoss?this.watchBosses():this.time>h.seconds&&this.next()}next(){let{game:e}=this;this.step++,this.time=0,this.isBreather=!1,this.bosses=[],e.dispatch.start(this.plan,this.isBoss?5:1.5);let t=Ee[this.round];this.emit({type:`level`,step:this.step,name:this.rung===0?t.name:t.levels[this.rung]}),this.rung===0&&this.emit({type:`radio`,line:t.start}),this.isBoss&&(this.bossesToCome=this.drawBosses())}drawBosses(){let e=[...g[this.round].bosses],t=this.isOvertime?2:1;return Array.from({length:t},()=>e.splice(Math.floor(this.game.random()*e.length),1)[0])}watchBosses(){let[e]=this.bossesToCome;if(e){let t=this.game.dispatch.sendBoss(e);if(!t.length)return;this.bossesToCome.shift(),this.bosses.push(...t),this.emit({type:`bossComes`,name:t[0].name}),this.emit({type:`radio`,line:Ee[this.round].boss})}else this.bosses.every(e=>e.wrecked)&&this.startBreather()}startBreather(){this.isBreather=!0,this.time=0,this.game.dispatch.start(null),this.emit({type:`radio`,line:Ee[this.round].bossBeaten}),this.game.shift.goHome()}onDeliver(e){let{hot:t,late:n}=h.pizzaHurtsBoss,{game:r}=this,i=this.bosses.filter(e=>!e.wrecked);for(let a of i)r.add(new Si(r,r.player.x,r.player.z,a,1.2)),a.takeShare((e?t:n)*this.bosses.length/i.length)}emit(e){let{x:t,z:n}=this.game.player;this.game.emit({...e,x:t,z:n})}},lo=class{seconds=0;timeLeft=0;fits(e){return!0}start(e){}update(e,t){}end(e){}},uo=class extends lo{name=`Monster scooter`;text=`You are huge. Drive right through them!`;seconds=9;start({player:e}){e.isGiant=!0}end({player:e}){e.isGiant=!1,e.safeTime=Math.max(e.safeTime,1.2)}},fo=class extends lo{name=`Brain freeze`;text=`Free ice cream: nobody can move.`;seconds=6},po=class extends lo{name=`Happy hour`;text=`All money counts three times.`;seconds=14},mo=class extends lo{name=`Fireworks`;text=`A rocket for everybody who comes near.`;seconds=7;nextRocket=0;update(e,t){if(this.nextRocket-=t,this.nextRocket>0)return;let n=e.nearestEnemy(e.player,40,void 0,!0);n&&(this.nextRocket=.38,e.emit({type:`blast`,x:n.x,z:n.z,radius:6}),n.takeShare(n.isBoss?.05:1))}},ho=class extends lo{name=`Mama's lunch box`;text=`You can take one more hit, and two are repaired.`;fits({player:e}){return!e.hadLunch&&e.maxHits<F.mostHits}start({player:e}){e.hadLunch=!0,e.maxHits<F.mostHits&&e.maxHits++,e.repair(2)}},go=class extends lo{name=`Secret recipe`;text=`A free card.`;start({garage:e}){e.offerFree()}},_o=class extends lo{name=`Big tip`;text=`Keep the change!`;start(e){let{player:t,ladder:n,wallet:r}=e,i=6+n.round*4;e.emit({type:`money`,x:t.x,z:t.z,notes:i,isNew:!0}),r.earn(i)}},vo=class extends lo{name=`Espresso`;text=`Nitro is back three times as fast.`;seconds=8;update({player:e},t){e.refillNitro(t*2)}},yo=class extends lo{name=`Duct tape`;text=`One hit repaired.`;fits({player:e}){return e.hits<e.maxHits}start(e){let{player:t}=e;t.repair(1),e.emit({type:`repair`,x:t.x,z:t.z})}},bo=class extends lo{name=`Jackpot`;text=`It rains money. Grab it!`;start(e){let{x:t,z:n}=e.player;for(let r=0;r<14;r++)e.add(new ne(e,t,n,4))}},xo=class extends lo{name=`Garlic breath`;text=`Everybody near you is blown away.`;start(e){let{player:t}=e;e.emit({type:`shockwave`,x:t.x,z:t.z,radius:24}),e.blast(t,{radius:24,push:38,damage:4})}},So=class extends lo{name=`Chili flakes`;text=`You leave fire behind you.`;seconds=7;last=null;update(e){let{x:t,z:n}=e.player;this.last&&this.last.distanceTo({x:t,z:n})<1.3||(this.last=e.add(new ce(e,t,n,3,3)))}},Co=class extends lo{name=`Pepper spray`;text=`Nobody can see where they are going.`;start(e){for(let t of e.activeEnemies)!t.isBoss&&M(e.player,t)&&(t.blindTime=Math.max(t.blindTime,3.5))}},wo=class extends lo{name=`Wrong address`;text=`They think somebody else has the pizza!`;seconds=7},To=class extends lo{name=`Family visit`;text=`Three cousins ram whoever comes near.`;seconds=12;cousins=[];start(e){this.cousins=[1.9,-1.9,0].map(t=>e.add(new yi(e,t)))}end(){for(let e of this.cousins)e.remove()}},Eo=class extends lo{name=`Greasy road`;text=`You spill oil behind you. They spin!`;seconds=9;next=0;update(e,t){if(this.next-=t,this.next>0)return;this.next=.3;let{x:n,z:r,angle:i}=e.player;e.add(new Et(e,n-Math.cos(i)*2,r-Math.sin(i)*2,4))}},es=class{active=null;game;constructor(e){this.game=e}get areEnemiesFrozen(){return this.active instanceof fo}get areEnemiesConfused(){return this.active instanceof wo}get moneyTimes(){return this.active instanceof po?3:1}use(e){e.seconds>0&&(this.active?.end(this.game),this.active=e,e.timeLeft=e.seconds),e.start(this.game)}update(e){let{active:t,game:n}=this;t&&(t.timeLeft-=e,t.update(n,e),t.timeLeft>0||(this.active=null,t.end(n)))}},ts=class{prizes=[{rarity:`common`,power:new _o},{rarity:`common`,power:new vo},{rarity:`common`,power:new yo},{rarity:`common`,power:new xo},{rarity:`common`,power:new So},{rarity:`common`,power:new Co},{rarity:`rare`,power:new po},{rarity:`rare`,power:new fo},{rarity:`rare`,power:new mo},{rarity:`rare`,power:new wo},{rarity:`rare`,power:new To},{rarity:`rare`,power:new Eo},{rarity:`legendary`,power:new uo},{rarity:`legendary`,power:new ho},{rarity:`legendary`,power:new go},{rarity:`legendary`,power:new bo}];streak=0;hot=0;turning=null;won=[];game;constructor(e){this.game=e}get untilBox(){return m.every-(this.hot+m.every-1)%m.every}onDeliver({timer:e}){if(e.heat!==`hot`){this.streak=0;return}if(this.streak++,this.hot++,this.untilBox!==m.every)return;this.turning&&this.open(this.turning.prize);let t=Math.min(1,e.share*m.luckForSpeed+(this.streak-1)*m.luckForStreak);this.turning={prize:this.draw(t),timeLeft:m.turnsFor}}update(e){this.turning&&(this.turning.timeLeft-=e,this.turning.timeLeft<=0&&this.open(this.turning.prize))}chances(e){let{rare:t,legendary:n}=m,r=n.least+(n.most-n.least)*e,i=t.least+(t.most-t.least)*e;return{legendary:r,rare:i,common:1-r-i}}draw(e){let{random:t}=this.game,{legendary:n,rare:r}=this.chances(e),i=t(),a=i<n?`legendary`:i<n+r?`rare`:`common`,o=this.prizes.filter(e=>e.rarity===a&&e.power.fits(this.game)),s=o.filter(e=>!this.won.slice(-3).includes(e.power.name)),c=s.length?s:o;return c[Math.floor(t()*c.length)]}open({rarity:e,power:t}){let{game:n}=this,{x:r,z:i}=n.player;this.turning=null,this.won.push(t.name),n.emit({type:`prize`,x:r,z:i,rarity:e,name:t.name,text:t.text}),n.powers.use(t)}},ns=class{deliveries=0;wrecks=0;combo=0;bestCombo=0;smashed=0;secrets=[];comboTime=0;update(e){this.comboTime-=e,this.comboTime<=0&&(this.combo=0)}addWreck(){return this.wrecks++,this.combo++,this.bestCombo=Math.max(this.bestCombo,this.combo),this.comboTime=d.pileUpSeconds,this.combo}},rs=class extends E{halfWidth;halfDepth;height;reach;color;stopsBall=!0;constructor(e,t,n,r,i=0,a=0){super(e,t,n,a),this.halfWidth=r.width/2,this.halfDepth=r.depth/2,this.height=r.height,this.reach=Math.hypot(this.halfWidth,this.halfDepth),this.color=i}update(){}contactWith(e,t,n){let r=Math.cos(this.angle),i=Math.sin(this.angle),a=(e-this.x)*r+(t-this.z)*i,o=-(e-this.x)*i+(t-this.z)*r,s=this.contactStraight(a,o,n);if(!s)return null;let{normalX:c,normalZ:l,depth:u}=s;return{normalX:c*r-l*i,normalZ:c*i+l*r,depth:u}}contactStraight(e,t,n){let r=e-y(e,-this.halfWidth,this.halfWidth),i=t-y(t,-this.halfDepth,this.halfDepth),a=Math.hypot(r,i);if(a>=n)return null;if(a>0)return{normalX:r/a,normalZ:i/a,depth:n-a};let o=this.halfWidth-Math.abs(e),s=this.halfDepth-Math.abs(t);return o<s?{normalX:Math.sign(e)||1,normalZ:0,depth:o+n}:{normalX:0,normalZ:Math.sign(t)||1,depth:s+n}}},is=class extends rs{name;constructor(e,t,n,r,i,a){super(e,t,n,r,i),this.name=a}},as=class extends rs{},os=class extends is{},ss=class extends rs{},cs=class extends rs{stopsBall=!1},ls=class extends O{variant;constructor(e,t,n,r,i){super(e,t,n,r),this.variant=i}control(e){this.coast(e,3.2)}},us=class{ground=`carPark`;column;row;x;z;look;obstacles=[];islands=[];props=[];parkedCars=[];address={name:``,x:0,z:0,door:{x:0,z:0}};secret=null;game;constructor(e,t,n,r){this.game=e,this.column=t,this.row=n,this.x=t*76,this.z=n*76,this.look=r}get side(){return this.look%2?-1:1}solid(e,t,n,...r){this.obstacles.push(new e(this.game,this.x+t*this.side,this.z+n,...r))}island(e,t,n,r,i){this.islands.push({kind:e,x:this.x+t*this.side,z:this.z+n,width:r,depth:i})}prop(e,t,n,r=0,i=0){this.props.push(new e(this.game,this.x+t*this.side,this.z+n,r,i))}tree(e,t,n=0){this.prop(ve,e,t,n)}hedge(e,t,n,r=`across`){let i=Math.round(n/2);for(let n=0;n<i;n++){let a=(n-(i-1)/2)*2;r===`across`?this.prop(_e,e+a,t):this.prop(_e,e,t+a,0,Math.PI/2)}}planter(e,t){this.island(`planter`,e,t,16,2.4),this.tree(e-5.2,t,3),this.prop(ye,e,t),this.tree(e+4.8,t,5)}pumps(e,t){this.island(`pumps`,e,t,6,2.2);for(let n of[-1,1])this.prop(be,e+n*1.4,t)}fountain(e,t,n){this.island(`fountain`,e,t,n*2,n*2),this.prop(xe,e,t)}loose(e,t,n,r=0,i=0,a=1){for(let o=0;o<a;o++)this.prop(e,t+r*o,n+i*o)}park(e,t,n,r){let i=n===`up`?-Math.PI/2:Math.PI/2;this.parkedCars.push(new ls(this.game,this.x+e*this.side,this.z+t,i,r))}livesHere(e,t,n,r,i){let a=(e,t)=>({x:this.x+e*this.side,z:this.z+t});this.address={name:e,...a(t,n),door:a(r,i)}}hide(e,t,n){this.secret={name:e,x:this.x+t*this.side,z:this.z+n}}},ds=class extends us{layOut(){this.livesHere(`Rouge Pizza`,0,-5,0,-13),this.solid(os,0,-21,{width:44,depth:14,height:5},0,`Rouge Pizza`),this.loose(me,-20,-11.5,4,0,3),this.loose(me,14,-11.5,4,0,2),this.loose(pe,15,1,3.4,0,4),this.loose(ge,-26,-6,0,9,4),this.park(-17,14,`down`,0),this.park(-10,14,`up`,3),this.park(20,16,`down`,1)}},fs=class extends us{layOut(){this.livesHere(`Car park`,0,1,7,-4);for(let e of[-16,16])for(let t of[-15,13])this.planter(e,t);this.loose(pe,8,24,3.4,0,4),this.loose(ge,-27,-4,0,4,2),this.loose(ge,27,-4,0,4,2),this.park(-20,-9.5,`down`,0),this.park(-11,-9.5,`down`,1),this.park(20,-9.5,`up`,2),this.park(14,18.5,`up`,3),this.park(-17,18.5,`down`,2)}},ps=class extends us{layOut(){this.livesHere(`School`,-2,-5,-2,-11),this.solid(is,0,-20,{width:34,depth:16,height:4.8},2,`School`),this.hedge(-18,20,12),this.hedge(18,20,12),this.tree(-25,2,0),this.tree(25,4,1),this.tree(0,12,2),this.loose(me,10,-10,4,0,3),this.loose(pe,-14,6,3.4,1.2,3),this.park(24,-14,`up`,2)}},ms=class extends us{layOut(){let e=[[`Tyres`,`Arcade`,`Noodles`,`Records`,`Cinema`],[`Garage`,`Hotel`,`Diner`,`Laundry`,`Bakery`]][this.look%2];this.livesHere(e[3],-17,21,-17,14.5);let t={width:19,depth:11,height:4.4};for(let[n,r]of[-20.2,0,20.2].entries())this.solid(is,r,-23,t,n,e[n]);let n={width:25,depth:11,height:4.8};this.solid(is,-17,7,n,3,e[3]),this.solid(is,17,7,n,1,e[4]),this.hide(`The back alley`,18,-8),this.loose(he,28.5,-14.5,0,2.7,5),this.loose(me,-26,-14,4.5,1,3),this.loose(me,7,20,4,0,3),this.park(24,20,`down`,3)}},hs=class extends us{ground=`pavement`;layOut(){this.livesHere(`Market`,0,-2,8,-7);let e={width:9,depth:5,height:3.2},t=[`Fish`,`Fruit`,`Cheese`,`Bread`,`Flowers`,`Toys`];for(let[n,r]of[-20,0,20].entries())this.solid(is,r,-20,e,n,t[n]),this.solid(is,r*.95,12,e,n+1,t[n+3]);this.fountain(-18,-4,3.4),this.loose(he,-8,-18,.6,2.2,3),this.loose(he,9,17,2.2,.6,4),this.loose(he,-14,21,2.2,.4,3),this.loose(ge,27,-10,0,5,4),this.loose(me,-27,14,0,4,3)}},gs=class extends us{ground=`grass`;layOut(){this.livesHere([`Number 4`,`Number 7`][this.look%2],0,23,0,17.5);let e={width:14,depth:11,height:4};for(let[t,n]of[-21,0,21].entries())this.solid(as,n,-22,e,t),this.solid(as,n,11,e,t+2);this.hide(`Grandma's garden`,0,-6),this.hedge(-12,-13,8),this.hedge(12,-13,8),this.tree(-13,0,1),this.tree(13,0,0),this.loose(ge,-27,-10,0,3.4,4),this.loose(ge,27,-10,0,3.4,4),this.loose(me,-11,19,0,0,1),this.loose(me,11,19,0,0,1),this.park(-27,24,`down`,1)}},_s=class extends us{ground=`grass`;layOut(){this.livesHere(`Fountain`,0,-14,0,-7.5),this.fountain(0,0,6);for(let e of[-18,18])for(let t of[-15,16])this.hedge(e,t,12);for(let[e,[t,n]]of[[-24,0],[24,2],[-11,26],[12,25],[-25,-25],[26,-25]].entries())this.tree(t,n,e%3);this.loose(ge,-10,-7,0,14,2),this.loose(ge,10,-7,0,14,2),this.loose(me,4,24,0,0,1)}},vs=class extends us{ground=`grass`;layOut(){this.livesHere(`Picnic table`,-8,25,-3,20.5);for(let[e,[t,n]]of[[-12,-9],[-4,-13],[5,-12],[-14,6],[-6,12],[4,14],[13,9],[14,-6],[-24,-20],[-14,-24],[0,-25],[13,-23],[25,-18],[26,2],[-26,-4],[-25,14],[23,19],[12,25]].entries())this.tree(t,n,e%3);this.hide(`The clearing`,0,0),this.loose(ge,-20,-12,0,5,2),this.loose(ge,20,10,0,-5,2)}},ys=class extends us{ground=`grass`;layOut(){this.livesHere(`Rose garden`,0,25,0,19.5);for(let e of[-6.2,6.2])for(let t of[-14,14])this.hedge(e,t,12);for(let e of[-13.5,13.5])this.hedge(e,-9.5,8,`upright`);for(let e of[-13.5,13.5])this.hedge(e,11,6,`upright`);this.hide(`The secret garden`,0,1);for(let[e,[t,n]]of[[-25,-22],[25,-23],[-25,24],[25,22]].entries())this.tree(t,n,e%3);this.loose(ge,-20,-5,0,12,2),this.loose(ge,20,-5,0,12,2),this.loose(ge,-6,-24,6,0,3)}},bs=class extends us{ground=`sand`;layOut(){this.livesHere(`Marina`,0,-17,0,-4),this.solid(cs,0,6,{width:46,depth:28,height:.8}),this.loose(he,-24,-15,2.4,.5,4),this.loose(he,17,-14,2.4,-.5,4),this.loose(pe,-12,25,3.4,0,8),this.tree(-27,-26,0),this.tree(27,-26,2),this.park(12,-25,`down`,1)}},xs={width:12,depth:3.2,height:3.2},Ss={width:3.2,depth:12,height:3.2},Cs=[fs,vs,class extends us{ground=`sand`;layOut(){this.livesHere(`Fuel station`,-8,-8,-14,-8),this.solid(is,-21,-10,{width:13,depth:16,height:4},3,`Fuel`),this.pumps(4,-16),this.pumps(4,0),this.pumps(18,-16),this.pumps(18,0),this.loose(pe,-20,14,3.4,1.2,5),this.loose(me,-25,2,4,0,3),this.loose(ge,27,10,0,5,4),this.park(10,18,`up`,1),this.park(-4,22,`down`,3)}},ms,_s,class extends us{ground=`sand`;layOut(){this.livesHere(`Container yard`,-14,-8,-14,-14),this.solid(ss,-15,-18,xs,0,.2),this.solid(ss,-17,4,xs,2),this.solid(ss,-18,21,xs,1,-.25);for(let e of[4,18.6])this.solid(ss,e,-7,Ss,e<10?1:2),this.solid(ss,e,5.4,Ss,e<10?0:1);this.hide(`The smugglers' yard`,11.3,0),this.loose(he,6.8,-12.5,2.2,.2,5),this.loose(he,6.8,11,2.2,-.2,5),this.loose(he,-27,-4,.5,2.2,3),this.loose(pe,0,24,3.4,0,6),this.tree(26,-25,1)}},ps,ys,hs,class extends us{ground=`sand`;layOut(){this.livesHere(`Building site`,14,22,14,16),this.solid(as,14,5,{width:20,depth:17,height:2.2},1),this.solid(ss,-24,-13,Ss,0),this.solid(ss,-10,-13,Ss,2),this.solid(ss,-24,1,Ss,1),this.hide(`The lost lorry load`,-17,-10),this.loose(he,-21,-20,2.2,0,5),this.loose(he,-12,3,.5,2.2,3),this.loose(pe,-26,14,3.4,0,7),this.loose(pe,0,-24,3.4,0,8),this.loose(me,1,-8,4,0,2),this.park(-14,22,`up`,1),this.park(20,-14,`down`,1)}},bs,gs],ws=[ds],Ts=[`The back alley`,`Grandma's garden`,`The clearing`,`The secret garden`,`The smugglers' yard`,`The lost lorry load`],Es=class extends E{name;door;kind;hotFor;coldAfter;constructor(e,t,n){super(e,t.x,t.z),this.name=t.name,this.door=t.door,this.kind=n;let{seconds:r,perMetre:i}=p.hot;this.hotFor=r+i*this.distanceTo(e.player),this.coldAfter=this.hotFor*p.coldAfter}get timer(){if(this.kind!==`address`)return{heat:`hot`,left:0,share:1};let{age:e,hotFor:t,coldAfter:n}=this,r=(t+n)/2;if(e<=t)return{heat:`hot`,left:t-e,share:1-e/t};if(e>=n)return{heat:`cold`,left:0,share:0};let[i,a]=e<r?[`warm`,r]:[`cool`,n];return{heat:i,left:a-e,share:(a-e)/(r-t)}}get tipShare(){return y((this.coldAfter-this.age)/(this.coldAfter-this.hotFor),0,1)}update(){let{game:e}=this;e.over||this.distanceTo(e.player)>p.reach||(this.remove(),e.shift.arrive(this))}},ec=.55,tc=3,nc=class extends E{from;to;constructor(e,t){super(e,e.player.x,e.player.z),this.from={x:this.x,z:this.z},this.to=t}update(e){let t=Math.min(1,this.age/ec);this.x=b(this.from.x,this.to.x,t),this.z=b(this.from.z,this.to.z,t),this.y=1+Math.sin(t*Math.PI)*4-t*.8,t<1&&(this.angle+=14*e),this.age>tc&&this.remove()}},rc=class{stop=null;game;constructor(e){this.game=e}start(){this.sendToNextAddress()}update(){this.lookForCloserAddress()}goHome(){let{world:e,ladder:t,hasWon:n}=this.game;this.stop?.remove(),t.round===g.length-2&&!n?this.goTo({...e.plan(bs).address,name:`The boat`},`boat`):this.goTo(e.plan(ds).address,`shop`)}arrive(e){this.stop=null,e.kind===`address`?this.deliver(e):this.visit(e),this.sendToNextAddress()}sendToNextAddress(){let{player:e,random:t}=this.game,{leastWay:n,mostWay:r}=p;if(this.stop||this.game.over)return;let i=this.game.world.addressesAround(e,n,r);this.goTo(i[Math.floor(t()*i.length)],`address`)}lookForCloserAddress(){let{stop:e,game:t}=this;e?.kind!==`address`||t.player.distanceTo(e)<p.tooFar||(e.remove(),this.stop=null,this.sendToNextAddress(),this.stop.age=e.age,this.radio(et))}goTo(e,t){this.stop=this.game.add(new Es(this.game,e,t)),this.layCoins(this.stop)}layCoins(e){let{game:t}=this,{player:n}=t;for(let e of t.pickups)e instanceof bi&&!e.isHidden&&e.remove();let r=n.distanceTo(e);for(let i=12;i<r-p.reach;i+=p.coinEvery){let a=n.x+(e.x-n.x)*i/r,o=n.z+(e.z-n.z)*i/r;t.world.isSolidAt(a,o,1.5)||t.add(new bi(t,a,o))}}deliver(e){let{game:t}=this,n=1+t.ladder.round*p.morePerRound/p.pay,r=p.tip*e.tipShare*t.rules.tips,i=Math.round((p.pay+r)*n),a=e.timer.heat===`hot`;t.add(new nc(t,e.door)),t.score.deliveries++,t.prizes.onDeliver(e),t.emit({type:`delivered`,x:e.x,z:e.z,notes:i,isQuick:a,untilBox:t.prizes.untilBox}),t.garage.onDeliver(a),t.ladder.onDeliver(a),t.wallet.earn(i)}visit(e){let{game:t}=this,{player:n}=t,r=e.kind===`boat`||t.ladder.isOvertime;n.repair(r?h.overtime.repairs:n.maxHits),t.emit({type:`backAtShop`,x:n.x,z:n.z}),t.blast(n,{radius:30,push:30,damage:2}),e.kind===`boat`&&(t.add(new nc(t,e.door)),t.score.deliveries++,t.hasWon=!0,this.radio(L)),t.ladder.isBreather&&t.ladder.next(),t.garage.offerFree()}radio(e){let{x:t,z:n}=this.game.player;this.game.emit({type:`radio`,x:t,z:n,line:e})}},ic=9,ac=class{notes=d.atStart;game;constructor(e){this.game=e}get dollars(){return this.notes*d.dollarsPerNote}earn(e){this.notes+=e,this.game.garage.save(e)}spill({share:e,atLeast:t}){let{game:n}=this,{x:r,z:i}=n.player,a=Math.min(this.notes,Math.max(t,Math.round(this.notes*e)));if(a<=0)return;this.notes-=a;let o=Math.min(a,ic);for(let e=0;e<o;e++){let t=Math.floor(a/o)+ +(e<a%o);n.add(new ne(n,r,i,t,!0))}n.emit({type:`spill`,x:r,z:i,notes:a})}},oc=class extends te{block;place;power;fliesToYou=!1;constructor(e,t,{x:n,z:r,name:i},a){super(e,n,r),this.block=t,this.place=i,this.power=a}onCollect(){let{game:e,place:t,power:n,x:r,z:i}=this;e.world.empty(this.block),e.score.secrets.push(t),e.emit({type:`secret`,x:r,z:i,place:t,name:n.name,text:n.text}),e.powers.use(n)}},sc=106,cc=124,lc=.2,uc=(e,t)=>(e+5e4)*1e5+t+5e4,dc=class{near=new Set;things=new Map;known=new Map;planned=new Map;visited=new Set;emptied=new Set;kinds;game;seed;wait=0;constructor(e,t){this.game=e,this.seed=t,this.planned.set(uc(0,0),ds);let n=T(t^0x5bd1e995);this.kinds=[...Cs];for(let e=this.kinds.length-1;e>0;e--){let t=Math.floor(n()*(e+1));[this.kinds[e],this.kinds[t]]=[this.kinds[t],this.kinds[e]]}}get home(){return this.at(0,0)}update(e){this.wait-=e,this.wait>0||(this.wait=lc,this.showBlocksAround(this.game.player))}showBlocksAround(e){let t=this.blockAt(e);this.visited.add(uc(t.column,t.row));for(let t of this.near)fc(e,t)>cc&&this.forget(t);for(let t of this.blocksAround(e,2))!this.near.has(t)&&fc(e,t)<sc&&this.show(t);for(let[e,n]of this.known)Math.max(Math.abs(n.column-t.column),Math.abs(n.row-t.row))>4&&this.known.delete(e)}blockAt({x:e,z:t}){return this.at(Math.round(e/76),Math.round(t/76))}obstaclesAt(e){return this.blockAt(e).obstacles}isSolidAt(e,t,n){return this.obstaclesAt({x:e,z:t}).some(r=>r.contactWith(e,t,n))}obstaclesAround(e,t){let n=[];for(let r of this.near)if(fc(e,r)<t)for(let i of r.obstacles)i.distanceTo(e)<i.reach+t&&n.push(i);return n}addressesAround(e,t,n){let r=this.blocksAround(e,3).filter(r=>{let i=Math.hypot(r.address.x-e.x,r.address.z-e.z);return i>t&&i<n&&!(r instanceof ds)}),i=r.filter(e=>!this.visited.has(uc(e.column,e.row)));return(i.length?i:r).map(e=>e.address)}plan(e){let{player:t,random:n}=this.game,r=this.blocksAround(t,3).filter(e=>!this.near.has(e)).sort((e,n)=>fc(t,e)-fc(t,n)).slice(0,6),{column:i,row:a}=r[Math.floor(n()*r.length)];return this.planned.set(uc(i,a),e),this.known.delete(uc(i,a)),this.at(i,a)}empty(e){this.emptied.add(uc(e.column,e.row))}at(e,t){let n=uc(e,t),r=this.known.get(n);return r||((r=new((this.planned.get(n))??(this.kindAt(e,t)))(this.game,e,t,Math.floor(this.numberFor(e,t,1)*2))).layOut(),this.known.set(n,r),r)}kindAt(e,t){let n=(e&1)+(t&1)*2,r=this.kinds.filter((e,t)=>t%4===n);return r[Math.floor(this.numberFor(e,t,2)*r.length)]}numberFor(e,t,n){let r=Math.imul(e+7919,73856093)^Math.imul(t+104729,19349663);return T(this.seed^r^Math.imul(n,83492791))()}blocksAround(e,t){let n=Math.round(e.x/76),r=Math.round(e.z/76),i=[];for(let e=-t;e<=t;e++)for(let a=-t;a<=t;a++)i.push(this.at(n+e,r+a));return i}show(e){this.near.add(e);let t=[...e.parkedCars,...e.props];e.secret&&!this.emptied.has(uc(e.column,e.row))&&t.push(...this.fillSecret(e,e.secret));for(let e of t)this.game.add(e);this.things.set(e,t)}fillSecret(e,t){let{game:n}=this,r=t=>this.numberFor(e.column,e.row,t);if(r(4)<_.presents){let i=[new uo,new fo,new po,new mo,new ho,new go];return[new oc(n,e,t,i[Math.floor(r(3)*i.length)])]}return Array.from({length:_.coins},(e,r)=>{let i=r/_.coins*Math.PI*2;return new bi(n,t.x+Math.cos(i)*3.4,t.z+Math.sin(i)*3.4,!0)})}forget(e){let t=this.things.get(e);t.some(e=>e instanceof bi&&e.removed)&&this.empty(e);for(let e of t)e.remove();this.things.delete(e),this.near.delete(e),this.known.delete(uc(e.column,e.row))}};function fc({x:e,z:t},n){let r=Math.max(0,Math.abs(e-n.x)-38),i=Math.max(0,Math.abs(t-n.z)-38);return Math.hypot(r,i)}var pc=1/120,mc=40,hc=32,gc=class{random;objects=[];cars=[];enemies=[];props=[];pickups=[];flames=[];explosives=[];decoys=[];world;player;score=new ns;rules=new so;wallet=new ac(this);garage=new oo(this);dispatch=new rr(this);shift=new rc(this);ladder=new co(this);powers=new es(this);prizes=new ts(this);collisions=new we(this);events=[];time=0;lastRepairKit=-1/0;hasStarted=!1;over=!1;hasWon=!1;constructor(e,t,n=0){this.random=T(e),this.world=new dc(this,e);let{x:r,z:i}=this.world.home.address;this.player=this.add(new ue(this,r,i,Math.PI/2,t,n)),this.world.showBlocksAround(this.player)}get activeEnemies(){return this.enemies.filter(e=>!e.wrecked)}add(e){return this.objects.push(e),e instanceof O&&this.cars.push(e),e instanceof oe&&this.enemies.push(e),e instanceof fe&&this.props.push(e),e instanceof te&&this.pickups.push(e),e instanceof ce&&this.flames.push(e),e instanceof se&&this.explosives.push(e),e instanceof ee&&this.decoys.push(e),e}emit(e){this.events.push(e)}step(e=pc){if(!this.garage.offer){if(!this.hasStarted){if(!this.player.driver.isReady())return;this.hasStarted=!0,this.ladder.next(),this.shift.start()}for(let t of this.objects)t.beginStep(e);this.over||(this.time+=e,this.score.update(e),this.world.update(e),this.ladder.update(e),this.powers.update(e),this.prizes.update(e),this.shift.update(),this.dispatch.update(e),this.garage.update(e));for(let t of[...this.objects])t.update(e);this.collisions.update(),this.forgetRemoved()}}nearestEnemy(e,t,n,r=!1){let i=null;for(let a of this.enemies){let o=a.distanceTo(e);a.wrecked||o>t||n?.has(a)||(!a.isArmoured||r)&&(i=a,t=o)}return i}blast(e,{radius:t,push:n,damage:r,except:i,sparesProps:a,hurtsPlayer:o,name:s=``}){for(let a of this.activeEnemies){let o=a.distanceTo(e)||1;if(a===i||a.isArmoured||o>t)continue;let s=1-o/t,c=Math.min(hc,n*(.3+s)/a.mass),l=Math.max(a.speed,hc);a.velocityX+=(a.x-e.x)/o*c,a.velocityZ+=(a.z-e.z)/o*c;let u=Math.min(1,l/(a.speed||1));a.velocityX*=u,a.velocityZ*=u,a.takeDamage(r*Math.min(1,s*1.6))}for(let r of a?[]:this.props){let i=r.distanceTo(e);i>t*.7||r.removed||r.smash((r.x-e.x)/(i||1)*n*.5,(r.z-e.z)/(i||1)*n*.5)}this.rules.bangsBurn&&!o&&this.flames.length<mc&&this.add(new ce(this,e.x,e.z,2.5,2)),o&&x(this.player,e)<t*.85&&this.player.takeHit(e,s)}end(){this.over=!0,this.emit({type:`gameOver`,x:this.player.x,z:this.player.z,hasWon:this.hasWon})}isFree(e,t,n){return!this.world.isSolidAt(e,t,n)&&!this.cars.some(r=>r.distanceTo({x:e,z:t})<n+3)}forgetRemoved(){if(!this.objects.some(e=>e.removed))return;let{objects:e,cars:t,enemies:n,props:r,pickups:i,flames:a,explosives:o,decoys:s}=this,c=[e,t,n,r,i,a,o,s];for(let e of c)for(let t=e.length-1;t>=0;t--)e[t].removed&&e.splice(t,1)}},_c=class{isReady(){return!0}},vc=50,yc=9,bc=class{angle=null;knob={x:0,y:0};move(e,t){let n=Math.hypot(e,t),r=Math.min(1,vc/(n||1));Object.assign(this.knob,{x:e*r,y:t*r}),n>yc&&(this.angle=Math.atan2(t,e))}release(){this.angle=null,Object.assign(this.knob,{x:0,y:0})}},xc=e({CircleBot:()=>Cc,ClumsyBot:()=>Tc,LookingBot:()=>wc,StillBot:()=>Sc,ThumbBot:()=>Ec}),Sc=class extends _c{read(){return{angle:null,nitro:!1}}},Cc=class extends _c{read(e){return{angle:e.player.angle+1.2,nitro:!1}}},wc=class extends _c{reaction=.12;looksAhead=[.25,.5,.8,1.15,1.5];nitroWhenDangerAbove=1.1;angle=null;walls=[];wait=0;read(e,t){if(this.wait-=t,this.wait>0)return{angle:this.angle,nitro:!1};this.wait=this.reaction;let{player:n}=e;this.walls=e.world.obstaclesAround(n,48);let r={score:-1/0,danger:0,angle:n.angle};for(let t=-10;t<10;t++){let i=n.angle+t/10*Math.PI,a=this.rate(e,i);a.score>r.score&&(r={...a,angle:i})}this.angle=r.angle;let i=Math.abs(S(r.angle-n.angle))<.5;return{angle:r.angle,nitro:r.danger>this.nitroWhenDangerAbove&&i}}canSee(e,t){return!0}rate(e,t){let{player:n}=e,r=0,i=-Math.abs(S(t-n.angle))*.35;for(let a of this.looksAhead){let o=Math.min(1,a*1.5),s=n.x+(n.velocityX*(1-o)+Math.cos(t)*22*o)*a,c=n.z+(n.velocityZ*(1-o)+Math.sin(t)*22*o)*a,l=1/(.4+a);this.walls.some(e=>e.contactWith(s,c,2.6))&&(i-=5*l);for(let t of e.cars){if(t===n||!this.canSee(e,t))continue;let i=t instanceof oe&&!t.wrecked,o=i?a:0,u=Math.hypot(t.x+t.velocityX*o-s,t.z+t.velocityZ*o-c);u<7&&t.y<2&&(r+=(7-u)/7*(i?2.4:1)*l)}for(let t of e.explosives){let{isHostile:n,radius:i}=t.charge;n&&t.distanceTo({x:s,z:c})<i&&this.canSee(e,t)&&(r+=2*l)}}for(let r of e.pickups){let e=r.distanceTo(n),a=Math.atan2(r.z-n.z,r.x-n.x);r instanceof oc&&e<40?i+=Math.cos(a-t)*.9:e<25&&(i+=Math.cos(a-t)*(1-e/25)*.4)}let{stop:a}=e.shift;return a&&(i+=Math.cos(Math.atan2(a.z-n.z,a.x-n.x)-t)*1.1),{score:i-r,danger:r}}},Tc=class extends wc{reaction=.34;looksAhead=[.4,.9];nitroWhenDangerAbove=1.8},Ec=class extends wc{reaction=.2;looksAhead=[.3,.6,.95,1.3];nitroWhenDangerAbove=2.2;delay=.26;thumbSpeed=480;stick=new bc;thumb={x:0,y:0};plans=[];target=null;canSee({player:e},t){return M(e,t)}read(e,t){let{angle:n,nitro:r}=super.read(e,t);for(n!==null&&this.plans.at(-1)?.angle!==n&&this.plans.push({angle:n,time:e.time});this.plans.length&&this.plans[0].time<e.time-this.delay;)this.target=this.plans.shift().angle;return this.target!==null&&this.push(this.target+Math.sin(e.time*2.3)*.17,t),{angle:this.stick.angle,nitro:r}}push(e,t){let n=Math.cos(e)*42-this.thumb.x,r=Math.sin(e)*42-this.thumb.y,i=Math.min(1,this.thumbSpeed*t/(Math.hypot(n,r)||1));this.thumb.x+=n*i,this.thumb.y+=r*i,this.stick.move(this.thumb.x,this.thumb.y)}},el=class extends _c{stick=new bc;picture;knob;toTown;middle={x:0,y:0};finger=null;pressedAt=0;wantsNitro=!1;keys=new Set;constructor(e,t,n){super(),this.toTown=n,this.picture=t,this.knob=t.firstElementChild,e.addEventListener(`pointerdown`,t=>this.press(e,t)),e.addEventListener(`pointermove`,e=>this.move(e)),e.addEventListener(`pointerup`,e=>this.lift(e)),e.addEventListener(`pointercancel`,e=>this.lift(e)),addEventListener(`keydown`,e=>this.keyDown(e)),addEventListener(`keyup`,e=>this.keys.delete(e.key.toLowerCase())),addEventListener(`contextmenu`,e=>e.preventDefault())}isReady(){return this.angle!==null}get angle(){let e=this.keyAngle()??this.stick.angle;return e===null?null:this.toTown(e)}read(){let e=this.wantsNitro;return this.wantsNitro=!1,{angle:this.angle,nitro:e}}release(){this.finger=null,this.wantsNitro=!1,this.keys.clear(),this.stick.release(),this.show()}press(e,t){if(this.finger!==null)return;this.finger=t.pointerId,this.pressedAt=performance.now(),e.setPointerCapture(t.pointerId);let{left:n,top:r,width:i,height:a}=this.picture.getBoundingClientRect();Object.assign(this.middle,{x:n+i/2,y:r+a/2}),this.move(t)}move(e){e.pointerId===this.finger&&(this.stick.move(e.clientX-this.middle.x,e.clientY-this.middle.y),this.show())}lift(e){if(e.pointerId!==this.finger)return;let t=performance.now()-this.pressedAt>140;this.release(),this.wantsNitro=e.type===`pointerup`&&t}show(){let{knob:e}=this.stick;this.picture.classList.toggle(`held`,this.finger!==null),this.knob.style.translate=`${e.x}px ${e.y}px`}keyDown(e){this.keys.add(e.key.toLowerCase()),e.code!==`Space`||e.target instanceof HTMLButtonElement||(e.preventDefault(),e.repeat||(this.wantsNitro=!0))}keyAngle(){let e=(...e)=>+!!e.some(e=>this.keys.has(e)),t=e(`arrowright`,`d`)-e(`arrowleft`,`a`),n=e(`arrowdown`,`s`)-e(`arrowup`,`w`);return t||n?Math.atan2(n,t):null}},tl=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`,nl=256,rl=256,il=512,al=63,ol=e=>{let t=e&511;return t===rl?null:t/nl*Math.PI*2},sl=class extends _c{steering=``;driver;lastCode=-1;wait=0;constructor(e){super(),this.driver=e}isReady(){return this.driver.isReady()}read(e,t){let n=this.driver.read(e,t),r=(e=>e===null?rl:(Math.round(e/(Math.PI*2)*nl)+nl)%nl)(n.angle)+(n.nitro?il:0);return(r!==this.lastCode||this.wait===al)&&(this.steering+=tl[this.wait]+tl[r>>6]+tl[r&63],this.lastCode=r,this.wait=0),this.wait++,{angle:ol(r),nitro:n.nitro}}},cl=class extends _c{steering;next=0;wait=0;code=rl;constructor(e){super(),this.steering=e}read(){if(this.next<this.steering.length&&tl.indexOf(this.steering[this.next])===this.wait){let[e,t]=[this.steering[this.next+1],this.steering[this.next+2]];this.code=(tl.indexOf(e)<<6)+tl.indexOf(t),this.next+=3,this.wait=0}return this.wait++,{angle:ol(this.code),nitro:this.code>=il}}},ll=`plays-to-send`,ul=document.querySelector(`meta[name="play-diary"]`)?.content??``,dl=class{isOn=ul!==``;page=null;constructor(){this.isOn&&this.sendWaiting()}async find(e){let t=await fetch(`${ul}/${e}`);return t.ok?t.json():null}open(e,t,n,r){let i=new sl(e),a={id:`${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`,update:19,startedAt:``,gameSeconds:0,seconds:0,ended:`left`,wreckedBy:``,money:0,deliveries:0,wrecks:0,round:1,atBoss:!1,upgrades:[],hits:[],extraLives:r,style:n,fps:0,screen:`${innerWidth}x${innerHeight}`,seed:t,steering:``};return this.page={record:a,driver:i,pictures:0,pictureSeconds:0},i}count(e,t){this.page&&(this.page.record.startedAt||=new Date().toISOString(),this.page.record.seconds+=e,t&&(this.page.pictures++,this.page.pictureSeconds+=e))}close(e,t){this.write(e,t),this.page=null}putAway(e){this.write(e,`left`)}write(e,t){if(!this.page||!this.isOn||!e.hasStarted)return;let{record:n,driver:r,pictures:i,pictureSeconds:a}=this.page,{player:o,score:s,ladder:c,garage:l,wallet:u}=e;Object.assign(n,{ended:t,gameSeconds:Math.round(e.time*1e3)/1e3,seconds:Math.round(n.seconds*10)/10,wreckedBy:o.wrecked?o.hitLog.at(-1)?.by??``:``,money:u.dollars,deliveries:s.deliveries,wrecks:s.wrecks,round:c.round+1,level:c.step,atBoss:c.isBoss&&!c.isBreather,upgrades:l.chosen,hits:o.hitLog,secrets:s.secrets,hot:e.prizes.hot,prizes:e.prizes.won,fps:a?Math.round(i/a):0,steering:r.steering}),this.send(n)}async send(e){let t=JSON.stringify(e);try{let e=await fetch(ul,{method:`POST`,headers:{"content-type":`application/json`},body:t,keepalive:t.length<6e4});if(!e.ok)throw Error(String(e.status))}catch{this.keep(e)}}keep(e){let t=this.readWaiting().filter(({id:t})=>t!==e.id);try{localStorage.setItem(ll,JSON.stringify([...t,e].slice(-30)))}catch{}}readWaiting(){return JSON.parse(localStorage.getItem(ll)??`[]`)}sendWaiting(){let e=this.readWaiting();localStorage.removeItem(ll);for(let t of e)this.send(t)}},fl=1e3,pl=1001,ml=1002,hl=1003,gl=1004,_l=1005,vl=1006,yl=1007,bl=1008,xl=1009,Sl=1010,Cl=1011,wl=1012,Tl=1013,El=1014,eu=1015,tu=1016,nu=1017,ru=1018,iu=1020,au=35902,ou=35899,su=1021,cu=1022,lu=1023,uu=1026,du=1027,fu=1028,pu=1029,mu=1030,hu=1031,gu=1033,_u=33776,vu=33777,yu=33778,bu=33779,xu=35840,Su=35841,Cu=35842,wu=35843,Tu=36196,Eu=37492,ed=37496,td=37488,nd=37489,rd=37490,id=37491,ad=37808,od=37809,sd=37810,cd=37811,ld=37812,ud=37813,dd=37814,fd=37815,pd=37816,md=37817,hd=37818,gd=37819,_d=37820,vd=37821,yd=36492,bd=36494,xd=36495,Sd=36283,Cd=36284,wd=36285,Td=36286,Ed=2300,ef=2301,tf=2302,nf=2303,rf=2400,af=2401,of=2402,sf=3200,cf=`srgb`,lf=`srgb-linear`,uf=`linear`,df=`srgb`,ff=7680,pf=35044,mf=35048,hf=2e3;function gf(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var _f={};function vf(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function yf(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=yf(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=yf(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bf(...e){let t=e.join(` `);t in _f||(_f[t]=!0,B(...e))}var xf={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Sf=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Cf=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),wf=Math.PI/180,Tf=180/Math.PI;function Ef(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Cf[e&255]+Cf[e>>8&255]+Cf[e>>16&255]+Cf[e>>24&255]+`-`+Cf[t&255]+Cf[t>>8&255]+`-`+Cf[t>>16&15|64]+Cf[t>>24&255]+`-`+Cf[n&63|128]+Cf[n>>8&255]+`-`+Cf[n>>16&255]+Cf[n>>24&255]+Cf[r&255]+Cf[r>>8&255]+Cf[r>>16&255]+Cf[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function ep(e,t,n){return(1-n)*e+n*t}function tp(e){return 2**Math.floor(Math.log2(e))}function np(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rp=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ap.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ap.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ip.copy(this).projectOnVector(e),this.sub(ip)}reflect(e){return this.sub(ip.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ip=new W,ap=new rp,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bf(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(op.makeScale(e,t)),this}rotate(e){return bf(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(op.makeRotation(-e)),this}translate(e,t){return bf(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(op.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},op=new G,sp=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cp=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),K=function(){let e={enabled:!0,workingColorSpace:lf,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=lp(e.r),e.g=lp(e.g),e.b=lp(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=up(e.r),e.g=up(e.g),e.b=up(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?uf:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[lf]:{primaries:t,whitePoint:r,transfer:uf,toXYZ:sp,fromXYZ:cp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:cf},outputColorSpaceConfig:{drawingBufferColorSpace:cf}},[cf]:{primaries:t,whitePoint:r,transfer:df,toXYZ:sp,fromXYZ:cp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:cf}}}),e}();function lp(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function up(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var dp,fp=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dp===void 0&&(dp=gf(`canvas`)),dp.width=e.width,dp.height=e.height;let t=dp.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=dp}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=gf(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=lp(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(lp(t[e]/255)*255):t[e]=lp(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},pp=0,mp=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Ef(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(hp(r[t].image)):e.push(hp(r[t]))}else e=hp(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function hp(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?fp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var gp=0,_p=new W,vp=class e extends Sf{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=pl,i=pl,a=vl,o=bl,s=lu,c=xl,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Ef(),this.name=``,this.source=new mp(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_p).x}get height(){return this.source.getSize(_p).y}get depth(){return this.source.getSize(_p).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fl:e.x-=Math.floor(e.x);break;case pl:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case fl:e.y-=Math.floor(e.y);break;case pl:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vp.DEFAULT_IMAGE=null,vp.DEFAULT_MAPPING=300,vp.DEFAULT_ANISOTROPY=1;var yp=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bp=class extends Sf{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vl,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yp(0,0,e,t),this.scissorTest=!1,this.viewport=new yp(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new vp({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vl,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new mp(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},xp=class extends bp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sp=class extends vp{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hl,this.minFilter=hl,this.wrapR=pl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Cp=class extends vp{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hl,this.minFilter=hl,this.wrapR=pl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},wp=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Tp.setFromMatrixColumn(e,0).length(),i=1/Tp.setFromMatrixColumn(e,1).length(),a=1/Tp.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(em,e,tm)}lookAt(e,t,n){let r=this.elements;return im.subVectors(e,t),im.lengthSq()===0&&(im.z=1),im.normalize(),nm.crossVectors(n,im),nm.lengthSq()===0&&(Math.abs(n.z)===1?im.x+=1e-4:im.z+=1e-4,im.normalize(),nm.crossVectors(n,im)),nm.normalize(),rm.crossVectors(im,nm),r[0]=nm.x,r[4]=rm.x,r[8]=im.x,r[1]=nm.y,r[5]=rm.y,r[9]=im.y,r[2]=nm.z,r[6]=rm.z,r[10]=im.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Tp.set(r[0],r[1],r[2]).length(),o=Tp.set(r[4],r[5],r[6]).length(),s=Tp.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ep.copy(this);let c=1/a,l=1/o,u=1/s;return Ep.elements[0]*=c,Ep.elements[1]*=c,Ep.elements[2]*=c,Ep.elements[4]*=l,Ep.elements[5]*=l,Ep.elements[6]*=l,Ep.elements[8]*=u,Ep.elements[9]*=u,Ep.elements[10]*=u,t.setFromRotationMatrix(Ep),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=hf,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=hf,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Tp=new W,Ep=new wp,em=new W(0,0,0),tm=new W(1,1,1),nm=new W,rm=new W,im=new W,am=new wp,om=new rp,sm=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(am,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return om.setFromEuler(this),this.setFromQuaternion(om,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sm.DEFAULT_ORDER=`XYZ`;var cm=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},lm=0,um=new W,dm=new rp,fm=new wp,pm=new W,mm=new W,hm=new W,gm=new rp,_m=new W(1,0,0),vm=new W(0,1,0),ym=new W(0,0,1),bm={type:`added`},xm={type:`removed`},Sm={type:`childadded`,child:null},Cm={type:`childremoved`,child:null},wm=!0,Tm=!0,Em=class e extends Sf{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Ef(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new sm,r=new rp,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wp},normalMatrix:{value:new G}}),this.matrix=new wp,this.matrixWorld=new wp,this.matrixAutoUpdate=wm,this.matrixWorldAutoUpdate=Tm,this.matrixWorldNeedsUpdate=!1,this.layers=new cm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dm.setFromAxisAngle(e,t),this.quaternion.multiply(dm),this}rotateOnWorldAxis(e,t){return dm.setFromAxisAngle(e,t),this.quaternion.premultiply(dm),this}rotateX(e){return this.rotateOnAxis(_m,e)}rotateY(e){return this.rotateOnAxis(vm,e)}rotateZ(e){return this.rotateOnAxis(ym,e)}translateOnAxis(e,t){return um.copy(e).applyQuaternion(this.quaternion),this.position.add(um.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_m,e)}translateY(e){return this.translateOnAxis(vm,e)}translateZ(e){return this.translateOnAxis(ym,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fm.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pm.copy(e):pm.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),mm.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fm.lookAt(mm,pm,this.up):fm.lookAt(pm,mm,this.up),this.quaternion.setFromRotationMatrix(fm),r&&(fm.extractRotation(r.matrixWorld),dm.setFromRotationMatrix(fm),this.quaternion.premultiply(dm.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bm),Sm.child=e,this.dispatchEvent(Sm),Sm.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xm),Cm.child=e,this.dispatchEvent(Cm),Cm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fm.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fm.multiply(e.parent.matrixWorld)),e.applyMatrix4(fm),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bm),Sm.child=e,this.dispatchEvent(Sm),Sm.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mm,e,hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mm,gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bf(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bf(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bf(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Tm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bf(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Tm=e}};Em.DEFAULT_UP=new W(0,1,0);var eh=class extends Em{constructor(){super(),this.isGroup=!0,this.type=`Group`}},th={type:`move`},nh=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new eh,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new eh,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new eh,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(th)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new eh;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rh={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ih={h:0,s:0,l:0},ah={h:0,s:0,l:0};function oh(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cf){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=oh(i,r,e+1/3),this.g=oh(i,r,e),this.b=oh(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=cf){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cf){let n=rh[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lp(e.r),this.g=lp(e.g),this.b=lp(e.b),this}copyLinearToSRGB(e){return this.r=up(e.r),this.g=up(e.g),this.b=up(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cf){return K.workingToColorSpace(sh.copy(this),e),Math.round(H(sh.r*255,0,255))*65536+Math.round(H(sh.g*255,0,255))*256+Math.round(H(sh.b*255,0,255))}getHexString(e=cf){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(sh.copy(this),t);let n=sh.r,r=sh.g,i=sh.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(sh.copy(this),t),e.r=sh.r,e.g=sh.g,e.b=sh.b,e}getStyle(e=cf){K.workingToColorSpace(sh.copy(this),e);let t=sh.r,n=sh.g,r=sh.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ih),this.setHSL(ih.h+e,ih.s+t,ih.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ih),e.getHSL(ah),ih.s===0&&(ih.h=ah.h),ah.s===0&&(ah.h=ih.h);let n=ep(ih.h,ah.h,t),r=ep(ih.s,ah.s,t),i=ep(ih.l,ah.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sh=new q;q.NAMES=rh;var ch=class extends Em{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sm,this.environmentIntensity=1,this.environmentRotation=new sm,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},lh=new W,uh=new W,dh=new W,fh=new W,ph=new W,mh=new W,hh=new W,gh=new W,_h=new W,vh=new W,yh=new yp,bh=new yp,xh=new yp,Sh=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),lh.subVectors(e,t),r.cross(lh);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){lh.subVectors(r,t),uh.subVectors(n,t),dh.subVectors(e,t);let a=lh.dot(lh),o=lh.dot(uh),s=lh.dot(dh),c=uh.dot(uh),l=uh.dot(dh),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fh)!==null&&fh.x>=0&&fh.y>=0&&fh.x+fh.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,fh)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,fh.x),s.addScaledVector(a,fh.y),s.addScaledVector(o,fh.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return yh.setScalar(0),bh.setScalar(0),xh.setScalar(0),yh.fromBufferAttribute(e,t),bh.fromBufferAttribute(e,n),xh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(yh,i.x),a.addScaledVector(bh,i.y),a.addScaledVector(xh,i.z),a}static isFrontFacing(e,t,n,r){return lh.subVectors(n,t),uh.subVectors(e,t),lh.cross(uh).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return lh.subVectors(this.c,this.b),uh.subVectors(this.a,this.b),lh.cross(uh).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ph.subVectors(r,n),mh.subVectors(i,n),gh.subVectors(e,n);let s=ph.dot(gh),c=mh.dot(gh);if(s<=0&&c<=0)return t.copy(n);_h.subVectors(e,r);let l=ph.dot(_h),u=mh.dot(_h);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ph,a);vh.subVectors(e,i);let f=ph.dot(vh),p=mh.dot(vh);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(mh,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return hh.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(hh,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ph,a).addScaledVector(mh,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ch=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Th.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Th.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Th.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Th):Th.fromBufferAttribute(r,t),Th.applyMatrix4(e.matrixWorld),this.expandByPoint(Th);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Eh.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Eh.copy(e.boundingBox)),Eh.applyMatrix4(e.matrixWorld),this.union(Eh)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Th),Th.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(og),sg.subVectors(this.max,og),eg.subVectors(e.a,og),tg.subVectors(e.b,og),ng.subVectors(e.c,og),!dg(ug,eg,tg,ng,sg)))return!1;rg.subVectors(tg,eg),ig.subVectors(ng,tg),ag.subVectors(eg,ng);let t=[0,-rg.z,rg.y,0,-ig.z,ig.y,0,-ag.z,ag.y,rg.z,0,-rg.x,ig.z,0,-ig.x,ag.z,0,-ag.x,-rg.y,rg.x,0,-ig.y,ig.x,0,-ag.y,ag.x,0];return dg(t,eg,tg,ng,sg)?(cg.crossVectors(rg,ig),t=[cg.x,cg.y,cg.z],dg(t,eg,tg,ng,sg)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Th).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Th).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(wh[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wh[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wh[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wh[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wh[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wh[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wh[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wh[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wh)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wh=[new W,new W,new W,new W,new W,new W,new W,new W],Th=new W,Eh=new Ch,eg=new W,tg=new W,ng=new W,rg=new W,ig=new W,ag=new W,og=new W,sg=new W,cg=new W,lg=new W,ug=[1,0,0,0,1,0,0,0,1];function dg(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lg.fromArray(e,a);let o=i.x*Math.abs(lg.x)+i.y*Math.abs(lg.y)+i.z*Math.abs(lg.z),s=t.dot(lg),c=n.dot(lg),l=r.dot(lg);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fg=new W,pg=new U,mg=0,hg=class extends Sf{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mg++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pf,this.updateRanges=[],this.gpuType=eu,this.version=0,this._normalizationScale=e===void 0?void 0:np(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pg.fromBufferAttribute(this,t),pg.applyMatrix3(e),this.setXY(t,pg.x,pg.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fg.fromBufferAttribute(this,t),fg.applyMatrix3(e),this.setXYZ(t,fg.x,fg.y,fg.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fg.fromBufferAttribute(this,t),fg.applyMatrix4(e),this.setXYZ(t,fg.x,fg.y,fg.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fg.fromBufferAttribute(this,t),fg.applyNormalMatrix(e),this.setXYZ(t,fg.x,fg.y,fg.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fg.fromBufferAttribute(this,t),fg.transformDirection(e),this.setXYZ(t,fg.x,fg.y,fg.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=np(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=np(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},gg=class extends hg{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_g=class extends hg{constructor(e,t,n){super(new Uint32Array(e),t,n)}},vg=class extends hg{constructor(e,t,n){super(new Float32Array(e),t,n)}},yg=new Ch,bg=new W,xg=new W,Sg=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?yg.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bg.subVectors(e,this.center);let t=bg.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(bg,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bg.copy(e.center).add(xg)),this.expandByPoint(bg.copy(e.center).sub(xg)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cg=0,wg=new wp,Tg=new Em,Eg=new W,e_=new Ch,t_=new Ch,n_=new W,r_=new W,i_=new W,a_=class e extends Sf{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Ef(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?_g:gg)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wg.makeRotationFromQuaternion(e),this.applyMatrix4(wg),this}rotateX(e){return wg.makeRotationX(e),this.applyMatrix4(wg),this}rotateY(e){return wg.makeRotationY(e),this.applyMatrix4(wg),this}rotateZ(e){return wg.makeRotationZ(e),this.applyMatrix4(wg),this}translate(e,t,n){return wg.makeTranslation(e,t,n),this.applyMatrix4(wg),this}scale(e,t,n){return wg.makeScale(e,t,n),this.applyMatrix4(wg),this}lookAt(e){return Tg.lookAt(e),Tg.updateMatrix(),this.applyMatrix4(Tg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eg).negate(),this.translate(Eg.x,Eg.y,Eg.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new vg(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ch);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];e_.setFromBufferAttribute(n),this.morphTargetsRelative?(r_.addVectors(this.boundingBox.min,e_.min),i_.addVectors(this.boundingBox.max,e_.max),this.boundingBox.expandByPoint(r_),this.boundingBox.expandByPoint(i_)):(this.boundingBox.expandByPoint(e_.min),this.boundingBox.expandByPoint(e_.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sg);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(e_.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];t_.setFromBufferAttribute(n),this.morphTargetsRelative?(r_.addVectors(e_.min,t_.min),i_.addVectors(e_.max,t_.max),e_.expandByPoint(r_),e_.expandByPoint(i_)):(e_.expandByPoint(t_.min),e_.expandByPoint(t_.max))}e_.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)n_.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(n_));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)n_.fromBufferAttribute(a,t),o&&(Eg.fromBufferAttribute(e,t),n_.add(Eg)),r=Math.max(r,n.distanceToSquared(n_))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new hg(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new hg(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)n_.fromBufferAttribute(e,t),n_.normalize(),e.setXYZ(t,n_.x,n_.y,n_.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new hg(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},o_=new W,s_=new W,c_=new G,l_=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=o_.subVectors(n,t).cross(s_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(o_),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||c_.getNormalMatrix(e),r=this.coplanarPoint(o_).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},u_=0,d_=class extends Sf{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=Ef(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ff,this.stencilZFail=ff,this.stencilZPass=ff,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new l_().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},f_=new W,p_=new W,m_=new W,h_=new W,g_=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,f_)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=f_.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(f_.copy(this.origin).addScaledVector(this.direction,t),f_.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){p_.copy(e).add(t).multiplyScalar(.5),m_.copy(t).sub(e).normalize(),h_.copy(this.origin).sub(p_);let i=e.distanceTo(t)*.5,a=-this.direction.dot(m_),o=h_.dot(this.direction),s=-h_.dot(m_),c=h_.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(p_).addScaledVector(m_,d),f}intersectSphere(e,t){if(e.radius<0)return null;f_.subVectors(e.center,this.origin);let n=f_.dot(this.direction),r=f_.dot(f_)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,f_)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,N=ee-ne*M,le=ce*se-N*oe,ue=ie*N-ae*ce,de=oe*ae-se*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},__=class extends d_{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sm,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},v_=new wp,y_=new g_,b_=new Sg,x_=new W,S_=new W,C_=new W,w_=new W,T_=new W,E_=new W,e1=new W,t1=new U,n1=new U,r1=new U,i1=new yp,a1=new yp,o1=new W,s1=new W,c1=class extends Em{constructor(e=new a_,t=new __){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){a1.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(i1.fromBufferAttribute(a[e],t),o?a1.addScaledVector(i1,r):a1.addScaledVector(i1.sub(n),r))}n.add(a1)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),b_.copy(n.boundingSphere),b_.applyMatrix4(i),y_.copy(e.ray).recast(e.near),b_.containsPoint(y_.origin)===!1&&(y_.intersectSphere(b_,x_)===null||y_.origin.distanceToSquared(x_)>(e.far-e.near)**2)||(v_.copy(i).invert(),y_.copy(e.ray).applyMatrix4(v_),(n.boundingBox===null||y_.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,y_)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=l1(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=l1(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=l1(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=l1(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function l1(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,S_),e.getVertexAttribute(`position`,c,C_),e.getVertexAttribute(`position`,l,w_);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;s1.copy(s),s1.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(s1);return c<n.near||c>n.far?null:{distance:c,point:s1.clone(),object:e}}(e,t,n,r,S_,C_,w_,o1);if(u){let t=new W;Sh.getBarycoord(o1,S_,C_,w_,t),i&&(e.getVertexAttribute(`uv`,s,t1),e.getVertexAttribute(`uv`,c,n1),e.getVertexAttribute(`uv`,l,r1),u.uv=new U().addScaledVector(t1,t.x).addScaledVector(n1,t.y).addScaledVector(r1,t.z)),a&&(e.getVertexAttribute(`uv1`,s,t1),e.getVertexAttribute(`uv1`,c,n1),e.getVertexAttribute(`uv1`,l,r1),u.uv1=new U().addScaledVector(t1,t.x).addScaledVector(n1,t.y).addScaledVector(r1,t.z)),o&&(e.getVertexAttribute(`normal`,s,T_),e.getVertexAttribute(`normal`,c,E_),e.getVertexAttribute(`normal`,l,e1),u.normal=new W().addScaledVector(T_,t.x).addScaledVector(E_,t.y).addScaledVector(e1,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};Sh.getNormal(S_,C_,w_,n.normal),u.face=n,u.barycoord=t}return u}var u1=class extends vp{constructor(e=null,t=1,n=1,r,i,a,o,s,c=hl,l=hl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},d1=class extends hg{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},f1=new wp,p1=new wp,m1=[],h1=new Ch,g1=new wp,_1=new c1,v1=new Sg,y1=class extends c1{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new d1(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,g1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ch),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,f1),h1.copy(e.boundingBox).applyMatrix4(f1),this.boundingBox.union(h1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sg),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,f1),v1.copy(e.boundingSphere).applyMatrix4(f1),this.boundingSphere.union(v1)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_1.geometry=this.geometry,_1.material=this.material,_1.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),v1.copy(this.boundingSphere),v1.applyMatrix4(n),e.ray.intersectsSphere(v1)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,f1),p1.multiplyMatrices(n,f1),_1.matrixWorld=p1,_1.raycast(e,m1);for(let e=0,n=m1.length;e<n;e++){let n=m1[e];n.instanceId=i,n.object=this,t.push(n)}m1.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new d1(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new u1(new Float32Array(r*this.count),r,this.count,fu,eu));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},b1=new Sg,x1=new U(.5,.5),S1=new W,C1=class{constructor(e=new l_,t=new l_,n=new l_,r=new l_,i=new l_,a=new l_){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hf,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),b1.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),b1.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(b1)}intersectsSprite(e){return b1.center.set(0,0,0),b1.radius=.7071067811865476+x1.distanceTo(e.center),b1.applyMatrix4(e.matrixWorld),this.intersectsSphere(b1)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(S1.x=r.normal.x>0?e.max.x:e.min.x,S1.y=r.normal.y>0?e.max.y:e.min.y,S1.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(S1)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},w1=new wp,T1=class e{constructor(){this.coordinateSystem=hf,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];w1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new C1),n[e].setFromProjectionMatrix(w1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new C1),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},E1=class extends vp{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},e0=class extends vp{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},t0=class extends vp{constructor(e,t,n=El,r,i,a,o=hl,s=hl,c,l=uu,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},n0=class extends t0{constructor(e,t=El,n=301,r,i,a=hl,o=hl,s,c=uu){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},r0=class extends vp{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},i0=class e extends a_{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new vg(c,3)),this.setAttribute(`normal`,new vg(l,3)),this.setAttribute(`uv`,new vg(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},a0=class e extends a_{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new vg(a,3)),this.setAttribute(`normal`,new vg(o,3)),this.setAttribute(`uv`,new vg(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},o0=class e extends a_{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new vg(u,3)),this.setAttribute(`normal`,new vg(d,3)),this.setAttribute(`uv`,new vg(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},s0=class e extends a_{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new vg(i,3)),this.setAttribute(`normal`,new vg(i.slice(),3)),this.setAttribute(`uv`,new vg(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},c0=class e extends s0{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},l0=class e extends a_{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new vg(p,3)),this.setAttribute(`normal`,new vg(m,3)),this.setAttribute(`uv`,new vg(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},u0=class e extends a_{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new vg(s,3)),this.setAttribute(`normal`,new vg(c,3)),this.setAttribute(`uv`,new vg(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},d0=class e extends a_{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new vg(c,3)),this.setAttribute(`normal`,new vg(l,3)),this.setAttribute(`uv`,new vg(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function f0(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(m0(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(m0(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function p0(e){let t={};for(let n=0;n<e.length;n++){let r=f0(e[n]);for(let e in r)t[e]=r[e]}return t}function m0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function h0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var g0={clone:f0,merge:p0},_0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,y0=class extends d_{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=f0(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new yp().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new wp().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},b0=class extends y0{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},x0=class extends d_{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sm,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},S0=class extends d_{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},C0=class extends d_{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function w0(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function T0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var E0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ev=class extends E0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rf,endingEnd:rf}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case af:i=e,o=2*t-n;break;case of:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case af:a=e,s=2*n-t;break;case of:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},tv=class extends E0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},nv=class extends E0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rv=class extends E0{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ov(n,t,g,y,r);i[p]=iv(x,o,_,b,m)}return i}};function iv(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function av(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ov(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=iv(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=av(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var sv=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=w0(t,this.TimeBufferType),this.values=w0(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:w0(e.times,Array),values:w0(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),T0(e.settings)&&(n.settings={inTangents:w0(e.settings.inTangents,Array),outTangents:w0(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ev(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ed:t=this.InterpolantFactoryMethodDiscrete;break;case ef:t=this.InterpolantFactoryMethodLinear;break;case tf:t=this.InterpolantFactoryMethodSmooth;break;case nf:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ed;case this.InterpolantFactoryMethodLinear:return ef;case this.InterpolantFactoryMethodSmooth:return tf;case this.InterpolantFactoryMethodBezier:return nf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;T0(this.settings)&&(cv(this.settings.inTangents,e),cv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;T0(this.settings)&&(lv(this.settings.inTangents,e),lv(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===tf,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,T0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cv(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function lv(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}sv.prototype.ValueTypeName=``,sv.prototype.TimeBufferType=Float32Array,sv.prototype.ValueBufferType=Float32Array,sv.prototype.DefaultInterpolation=ef;var uv=class extends sv{constructor(e,t,n){super(e,t,n)}};uv.prototype.ValueTypeName=`bool`,uv.prototype.ValueBufferType=Array,uv.prototype.DefaultInterpolation=Ed,uv.prototype.InterpolantFactoryMethodLinear=void 0,uv.prototype.InterpolantFactoryMethodSmooth=void 0;var dv=class extends sv{constructor(e,t,n,r){super(e,t,n,r)}};dv.prototype.ValueTypeName=`color`;var fv=class extends sv{constructor(e,t,n,r){super(e,t,n,r)}};fv.prototype.ValueTypeName=`number`;var pv=class extends E0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)rp.slerpFlat(i,0,a,c-o,a,c,s);return i}},mv=class extends sv{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pv(this.times,this.values,this.getValueSize(),e)}};mv.prototype.ValueTypeName=`quaternion`,mv.prototype.InterpolantFactoryMethodSmooth=void 0;var hv=class extends sv{constructor(e,t,n){super(e,t,n)}};hv.prototype.ValueTypeName=`string`,hv.prototype.ValueBufferType=Array,hv.prototype.DefaultInterpolation=Ed,hv.prototype.InterpolantFactoryMethodLinear=void 0,hv.prototype.InterpolantFactoryMethodSmooth=void 0;var gv=class extends sv{constructor(e,t,n,r){super(e,t,n,r)}};gv.prototype.ValueTypeName=`vector`;var _v=class extends Em{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vv=class extends _v{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Em.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yv=new wp,bv=new W,xv=new W,Sv=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=xl,this.map=null,this.mapPass=null,this.matrix=new wp,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new C1,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new yp(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bv.setFromMatrixPosition(e.matrixWorld),t.position.copy(bv),xv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){yv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yv,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yv)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cv=new W,wv=new rp,Tv=new W,Ev=class extends Em{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new wp,this.projectionMatrix=new wp,this.projectionMatrixInverse=new wp,this.coordinateSystem=hf,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cv,wv,Tv),Tv.x===1&&Tv.y===1&&Tv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cv,wv,Tv.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cv,wv,Tv),Tv.x===1&&Tv.y===1&&Tv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cv,wv,Tv.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ey=new W,ty=new U,ny=new U,ry=class extends Ev{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tf*2*Math.atan(Math.tan(wf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ey.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ey.x,ey.y).multiplyScalar(-e/ey.z),ey.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ey.x,ey.y).multiplyScalar(-e/ey.z)}getViewSize(e,t){return this.getViewBounds(e,ty,ny),t.subVectors(ny,ty)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},iy=class extends Ev{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ay=class extends Sv{constructor(){super(new iy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oy=class extends _v{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Em.DEFAULT_UP),this.updateMatrix(),this.target=new Em,this.shadow=new ay}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},sy=-90,cy=1,ly=class extends Em{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ry(sy,cy,e,t);r.layers=this.layers,this.add(r);let i=new ry(sy,cy,e,t);i.layers=this.layers,this.add(i);let a=new ry(sy,cy,e,t);a.layers=this.layers,this.add(a);let o=new ry(sy,cy,e,t);o.layers=this.layers,this.add(o);let s=new ry(sy,cy,e,t);s.layers=this.layers,this.add(s);let c=new ry(sy,cy,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uy=class extends ry{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dy=RegExp(`[\\[\\]\\.:\\/]`,`g`),fy=`[^\\[\\]\\.:\\/]`,py=`((?:WC+[\\/:])*)`.replace(`WC`,fy),my=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fy),hy=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fy),gy=RegExp(`^`+py+`([^\\[\\]:\\/]+)?`+my+hy+`$`),_y=[`material`,`materials`,`bones`,`map`],vy=[`__proto__`,`constructor`,`prototype`],yy=class{constructor(e,t,n){let r=n||by.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},by=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dy,``)}static parseTrackName(e){let t=gy.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_y.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(vy.includes(r)||vy.includes(n.objectIndex)||vy.includes(i)||vy.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function xy(e,t,n,r){let i=function(e){switch(e){case xl:case Sl:return{byteLength:1,components:1};case wl:case Cl:case tu:return{byteLength:2,components:1};case nu:case ru:return{byteLength:2,components:4};case El:case Tl:case eu:return{byteLength:4,components:1};case au:case ou:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case su:return e*t;case fu:case pu:return e*t/i.components*i.byteLength;case mu:case hu:return e*t*2/i.components*i.byteLength;case cu:return e*t*3/i.components*i.byteLength;case lu:case gu:return e*t*4/i.components*i.byteLength;case _u:case vu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yu:case bu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Su:case wu:return Math.max(e,16)*Math.max(t,8)/4;case xu:case Cu:return Math.max(e,8)*Math.max(t,8)/2;case Tu:case Eu:case td:case nd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ed:case rd:case id:case ad:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case od:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case sd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case cd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ld:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ud:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case dd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case fd:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case pd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case md:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case hd:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case gd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case _d:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case vd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case yd:case bd:case xd:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Sd:case Cd:return Math.ceil(e/4)*Math.ceil(t/4)*8;case wd:case Td:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}by.Composite=yy,by.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},by.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},by.prototype.GetterByBindingType=[by.prototype._getValue_direct,by.prototype._getValue_array,by.prototype._getValue_arrayElement,by.prototype._getValue_toArray],by.prototype.SetterByBindingTypeAndVersioning=[[by.prototype._setValue_direct,by.prototype._setValue_direct_setNeedsUpdate,by.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[by.prototype._setValue_array,by.prototype._setValue_array_setNeedsUpdate,by.prototype._setValue_array_setMatrixWorldNeedsUpdate],[by.prototype._setValue_arrayElement,by.prototype._setValue_arrayElement_setNeedsUpdate,by.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[by.prototype._setValue_fromArray,by.prototype._setValue_fromArray_setNeedsUpdate,by.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Sy(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cy(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},wy=class extends xp{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new E1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new i0(5,5,5),i=new y0({name:`CubemapFromEquirect`,uniforms:f0(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new c1(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=vl),new ly(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ty=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ly(1,10,null),this._boxMesh=new c1(new i0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=n2(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t2(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n2(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t2(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ey(e,t,n){return new wy(e,{minFilter:bl,generateMipmaps:t,type:tu,colorSpace:lf,depthBuffer:n})}function e2(e,t,n){return new y0({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function t2(e){return e2(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function n2(e){return e2(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r2=256,i2=256,a2=512,o2=class{constructor(e){this._cubeMapGenerator=new Ty(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(tp(6/i),16),r2),o=Math.min(2*a,i2),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ey(a,!1,!1),n.texture.minFilter=vl);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=e2(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(tp(n),i2),a2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ey(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},s2={basic:{uniforms:p0([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:p0([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:p0([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:p0([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:p0([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:p0([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:p0([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:p0([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:p0([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:p0([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:p0([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:p0([Y.common,Y.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:p0([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};s2.physical={uniforms:p0([s2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var c2={r:0,b:0,g:0},l2=new wp,u2=new G;u2.set(-1,0,0,0,1,0,0,0,1);function d2(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new o2(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(c2,h0(e)),n.buffers.color.setClear(c2.r,c2.g,c2.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new c1(new i0(1,1,1),new y0({name:`BackgroundCubeMaterial`,uniforms:f0(s2.backgroundCube.uniforms),vertexShader:s2.backgroundCube.vertexShader,fragmentShader:s2.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(l2.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(u2),l.material.toneMapped=K.getTransfer(i.colorSpace)!==df,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new c1(new l0(2,2),new y0({name:`BackgroundMaterial`,uniforms:f0(s2.background.uniforms),vertexShader:s2.background.vertexShader,fragmentShader:s2.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==df,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function f2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function p2(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function m2(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function h2(e){let t=this,n=null,r=0,i=!1,a=!1,o=new l_,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var g2=256,_2=3,v2=20,y2=256,b2=16,x2=3,S2=new W,C2=new q,w2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ty(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=S2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(C2));let h=new ly(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g2,tp(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?g2:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ey(e,!1,!1),n=Math.log2(e)-_2;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ey(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e2(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${y2}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=e2(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/b2);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-x2)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(y2*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=e2(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function T2(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new w2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new w2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new wy(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function E2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bf(`WebGLRenderer: `+e+` extension not supported.`),t}}}function e4(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?_g:gg)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function t4(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function n4(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function r4(e,t,n){let r=new WeakMap,i=new yp;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Sp(h,p,m,u);g.type=eu,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function i4(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var a4={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function o4(e,t,n,r,i,a){let o=new xp(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new a_;u.setAttribute(`position`,new vg([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new vg([0,2,0,0,2,0],2));let d=new b0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new c1(u,d),p=new iy(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new xp(t,n,{type:tu,depthBuffer:!1,stencilBuffer:!1}),c=new xp(t,n,{type:tu,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new t0(t,n),a===!0&&(l.format=du,l.type=iu)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=a4[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var s4=new vp,c4=new t0(1,1),l4=new n0(1),u4=new Sp,d4=new Cp,f4=new E1,p4=[],m4=[],h4=new Float32Array(16),g4=new Float32Array(9),_4=new Float32Array(4);function v4(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=p4[i];if(a===void 0&&(a=new Float32Array(i),p4[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function y4(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function b4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function x4(e,t){let n=m4[t];n===void 0&&(n=new Int32Array(t),m4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function S4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function C4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(y4(n,t))return;e.uniform2fv(this.addr,t),b4(n,t)}}function w4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(y4(n,t))return;e.uniform3fv(this.addr,t),b4(n,t)}}function T4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(y4(n,t))return;e.uniform4fv(this.addr,t),b4(n,t)}}function E4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(y4(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),b4(n,t)}else{if(y4(n,r))return;_4.set(r),e.uniformMatrix2fv(this.addr,!1,_4),b4(n,r)}}function e3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(y4(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),b4(n,t)}else{if(y4(n,r))return;g4.set(r),e.uniformMatrix3fv(this.addr,!1,g4),b4(n,r)}}function t3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(y4(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),b4(n,t)}else{if(y4(n,r))return;h4.set(r),e.uniformMatrix4fv(this.addr,!1,h4),b4(n,r)}}function n3(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function r3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(y4(n,t))return;e.uniform2iv(this.addr,t),b4(n,t)}}function i3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(y4(n,t))return;e.uniform3iv(this.addr,t),b4(n,t)}}function a3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(y4(n,t))return;e.uniform4iv(this.addr,t),b4(n,t)}}function o3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function s3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(y4(n,t))return;e.uniform2uiv(this.addr,t),b4(n,t)}}function c3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(y4(n,t))return;e.uniform3uiv(this.addr,t),b4(n,t)}}function l3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(y4(n,t))return;e.uniform4uiv(this.addr,t),b4(n,t)}}function u3(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function d3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?u3(c4):s4,n.setTexture2D(t||a,i)}function f3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||d4,i)}function p3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?u3(l4):f4,n.setTextureCube(t||a,i)}function m3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||u4,i)}function h3(e,t){e.uniform1fv(this.addr,t)}function g3(e,t){let n=v4(t,this.size,2);e.uniform2fv(this.addr,n)}function _3(e,t){let n=v4(t,this.size,3);e.uniform3fv(this.addr,n)}function v3(e,t){let n=v4(t,this.size,4);e.uniform4fv(this.addr,n)}function y3(e,t){let n=v4(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function b3(e,t){let n=v4(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function x3(e,t){let n=v4(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function S3(e,t){e.uniform1iv(this.addr,t)}function C3(e,t){e.uniform2iv(this.addr,t)}function w3(e,t){e.uniform3iv(this.addr,t)}function T3(e,t){e.uniform4iv(this.addr,t)}function E3(e,t){e.uniform1uiv(this.addr,t)}function e6(e,t){e.uniform2uiv(this.addr,t)}function t6(e,t){e.uniform3uiv(this.addr,t)}function n6(e,t){e.uniform4uiv(this.addr,t)}function r6(e,t,n){let r=this.cache,i=t.length,a=x4(n,i),o;y4(r,a)||(e.uniform1iv(this.addr,a),b4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?u3(c4):s4;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function i6(e,t,n){let r=this.cache,i=t.length,a=x4(n,i);y4(r,a)||(e.uniform1iv(this.addr,a),b4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||d4,a[e])}function a6(e,t,n){let r=this.cache,i=t.length,a=x4(n,i),o;y4(r,a)||(e.uniform1iv(this.addr,a),b4(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?u3(l4):f4;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function o6(e,t,n){let r=this.cache,i=t.length,a=x4(n,i);y4(r,a)||(e.uniform1iv(this.addr,a),b4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||u4,a[e])}var s6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return S4;case 35664:return C4;case 35665:return w4;case 35666:return T4;case 35674:return E4;case 35675:return e3;case 35676:return t3;case 5124:case 35670:return n3;case 35667:case 35671:return r3;case 35668:case 35672:return i3;case 35669:case 35673:return a3;case 5125:return o3;case 36294:return s3;case 36295:return c3;case 36296:return l3;case 35678:case 36198:case 36298:case 36306:case 35682:return d3;case 35679:case 36299:case 36307:return f3;case 35680:case 36300:case 36308:case 36293:return p3;case 36289:case 36303:case 36311:case 36292:return m3}}(t.type)}},c6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return h3;case 35664:return g3;case 35665:return _3;case 35666:return v3;case 35674:return y3;case 35675:return b3;case 35676:return x3;case 5124:case 35670:return S3;case 35667:case 35671:return C3;case 35668:case 35672:return w3;case 35669:case 35673:return T3;case 5125:return E3;case 36294:return e6;case 36295:return t6;case 36296:return n6;case 35678:case 36198:case 36298:case 36306:case 35682:return r6;case 35679:case 36299:case 36307:return i6;case 35680:case 36300:case 36308:case 36293:return a6;case 36289:case 36303:case 36311:case 36292:return o6}}(t.type)}},l6=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},u6=/(\w+)(\])?(\[|\.)?/g;function d6(e,t){e.seq.push(t),e.map[t.id]=t}function f6(e,t,n){let r=e.name,i=r.length;for(u6.lastIndex=0;;){let a=u6.exec(r),o=u6.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){d6(n,l===void 0?new s6(s,e,t):new c6(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new l6(s),d6(n,e)),n=e}}}var p6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);f6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function m6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var h6=37297,g6=0,_6=new G;function v6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var y6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},b6=new W;function x6(e){return e!==``}function S6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function C6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w6=/^[ \t]*#include +<([\w\d./]+)>/gm;function T6(e){return e.replace(w6,E6)}function E6(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return T6(n)}var eb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tb(e){return e.replace(eb,nb)}function nb(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function rb(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ib={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ab={302:`ENVMAP_MODE_REFRACTION`},ob={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function sb(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ib[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ab[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ob[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(x6).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(x6).join(`
`)).length>0&&(g+=`
`)):(h=[rb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(x6).join(`
`),g=[rb(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=y6[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=function(e){K._getMatrix(_6,K.workingColorSpace,e);let t=`mat3( ${_6.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case uf:return[t,`LinearTransferOETF`];case df:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(K.getLuminanceCoefficients(b6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${b6.x.toFixed(4)}, ${b6.y.toFixed(4)}, ${b6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(x6).join(`
`)),o=T6(o),o=S6(o,n),o=C6(o,n),s=T6(s),s=S6(s,n),s=C6(s,n),o=tb(o),s=tb(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=m6(i,i.VERTEX_SHADER,v),x=m6(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=v6(i,b,`vertex`),n=v6(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new p6(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,h6)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=g6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var cb=0,lb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ub(e),t.set(e,n)),n}},ub=class{constructor(e){this.id=cb++,this.code=e,this.usedTimes=0}};function db(e,t,n,r,i,a){let o=new cm,s=new lb,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=s2[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,P=he&&!!i.diffuseRoughnessMap,F=ve&&!!i.iridescenceMap,Te=ve&&!!i.iridescenceThicknessMap,Ee=ye&&!!i.sheenColorMap,I=ye&&!!i.sheenRoughnessMap,et=!!i.specularMap,L=!!i.specularColorMap,R=!!i.specularIntensityMap,tt=be&&!!i.transmissionMap,nt=be&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?lt.length-1:null,envMapSize:ae?lt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:N,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:P,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:F,iridescenceThicknessMap:Te,sheen:ye,sheenColorMap:Ee,sheenRoughnessMap:I,specularMap:et,specularColorMap:L,specularIntensityMap:R,transmission:be,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:F&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:I&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:L&&p(i.specularColorMap.channel),specularIntensityMapUv:R&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(N||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=s2[t];n=g0.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new sb(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function fb(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function pb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hb(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||pb),r.length>1&&r.sort(t||mb),i.length>1&&i.sort(t||mb)}}}function gb(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new hb,e.set(t,[i])):n>=r.length?(i=new hb,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _b(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var vb=0;function yb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function bb(e){let t=new _b,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new wp,o=new wp;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(yb);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=vb++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function xb(e){let t=new bb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Sb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new xb(e),t.set(n,[a])):r>=i.length?(a=new xb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Tb=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Eb=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],e8=new wp,t8=new W,n8=new W;function r8(e,t,n){let r=new C1,i=new U,a=new U,o=new yp,s=new S0,c=new C0,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new y0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:Cb,fragmentShader:wb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new a_;m.setAttribute(`position`,new hg(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new c1(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new xp(i.x,i.y,{format:mu,type:tu,minFilter:vl,magFilter:vl,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new t0(i.x,i.y,eu),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=uu,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=hl,d.map.depthTexture.magFilter=hl}else l.isPointLight?(d.map=new wy(i.x),d.map.depthTexture=new n0(i.x,El)):(d.map=new xp(i.x,i.y),d.map.depthTexture=new t0(i.x,i.y,El)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=uu,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=vl,d.map.depthTexture.magFilter=vl):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=hl,d.map.depthTexture.magFilter=hl);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),t8.setFromMatrixPosition(l.matrixWorld),e.position.copy(t8),n8.copy(e.position),n8.add(Tb[t]),e.up.copy(Eb[t]),e.lookAt(n8),e.updateMatrixWorld(),n.makeTranslation(-t8.x,-t8.y,-t8.z),e8.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(e8,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new xp(i.x,i.y,{format:mu,type:tu}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function i8(e,t){let n=new function(){let t=!1,n=new yp,r=null,i=new yp(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):N(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xf[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):N(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new yp().fromArray(ne),ae=new yp().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),ce(e.CULL_FACE),de(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function N(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(N(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?N(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):N(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:N,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?N(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):N(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):N(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function a8(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):gf(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?uf:K.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===du,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[fl]:e.REPEAT,[pl]:e.CLAMP_TO_EDGE,[ml]:e.MIRRORED_REPEAT},re={[hl]:e.NEAREST,[gl]:e.NEAREST_MIPMAP_NEAREST,[_l]:e.NEAREST_MIPMAP_LINEAR,[vl]:e.LINEAR,[yl]:e.LINEAR_MIPMAP_NEAREST,[bl]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&bf(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=hl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?gl:hl),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=he(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===du,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=xy(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=xy(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function N(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&N(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)N(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),N(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else N(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=N,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function o8(e,t){return{convert:function(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var s8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c8=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,l8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new r0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new y0({vertexShader:s8,fragmentShader:c8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new c1(new l0(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},u8=class extends Sf{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new l8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new ry;T.viewport=new yp;let E=new ry;E.viewport=new yp;let D=[T,E],O=new uy,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new nh,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new nh,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new nh,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?du:uu,a=_.stencil?iu:El);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xp(d.textureWidth,d.textureHeight,{format:lu,type:xl,depthTexture:new t0(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xp(f.framebufferWidth,f.framebufferHeight,{format:lu,type:xl,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tf*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new Sy;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ry,o.layers.enable(n),o.viewport=new yp,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new r0,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},d8=new wp,f8=new G;f8.set(-1,0,0,0,1,0,0,0,1);function p8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(d8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(f8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,h0(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function m8(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var h8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),g8=null,_8=class{constructor(e={}){let{canvas:t=function(){let e=gf(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xl}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([gu,hu,pu]),g=new Set([xl,El,wl,iu,nu,ru]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=cf;let j=0,ee=0,M=null,te=-1,ne=null,re=new yp,ie=new yp,ae=null,oe=new q(0),se=0,ce=t.width,N=t.height,le=1,ue=null,de=null,fe=new yp(0,0,ce,N),pe=new yp(0,0,ce,N),me=!1,he=new C1,ge=new T1,_e=!1,ve=!1,ye=new wp,be=new W,xe=new yp,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?le:1}let P=n;function F(e,n){return t.getContext(e,n)}let Te,Ee,I,et,L,R,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,bt,!1),t.addEventListener(`webglcontextrestored`,xt,!1),t.addEventListener(`webglcontextcreationerror`,St,!1),P===null){let t=`webgl2`;if((P=F(t,e))===null)throw F(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}vt()}catch(e){throw t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),V(`WebGLRenderer: `+e.message),e}function vt(){Te=new E2(P),Te.init(),ht=new o8(P,Te),Ee=new m2(P,Te,e,ht),I=new i8(P,Te),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),et=new n4(P),L=new fb,R=new a8(P,Te,I,L,Ee,ht,et),tt=new T2(T),nt=new Cy(P),gt=new f2(P,nt),rt=new e4(P,nt,et,gt),it=new i4(P,rt,nt,gt,et),ft=new r4(P,Ee,R),lt=new h2(L),at=new db(T,tt,Te,Ee,gt,lt),ot=new p8(T,L),st=new gb,ct=new Sb(Te),dt=new d2(T,tt,I,it,p,s),ut=new r8(T,it,Ee),_t=new m8(P,et,Ee,I),pt=new p2(P,Te,et),mt=new t4(P,Te,et),et.programs=at.programs,T.capabilities=Ee,T.extensions=Te,T.properties=L,T.renderLists=st,T.shadowMap=ut,T.state=I,T.info=et}m!==1009&&(w=new o4(m,t.width,t.height,o,r,i));let yt=new u8(T,P);function bt(e){e.preventDefault(),vf(`WebGLRenderer: Context Lost.`),E=!0}function xt(){vf(`WebGLRenderer: Context Restored.`),E=!1;let e=et.autoReset,t=ut.enabled,n=ut.autoUpdate,r=ut.needsUpdate,i=ut.type;vt(),et.autoReset=e,ut.enabled=t,ut.autoUpdate=n,ut.needsUpdate=r,ut.type=i}function St(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ct(e){let t=e.target;t.removeEventListener(`dispose`,Ct),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){at.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&at.releaseShaderCache(e)})(e),L.remove(e)}(t)}function wt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&lt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ln(e,t,r),e.side=0,e.needsUpdate=!0,ln(e,t,r),e.side=2):ln(e,t,r)}this.xr=yt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(ce,N,!1))},this.getSize=function(e){return e.set(ce,N)},this.setSize=function(e,n,r=!0){yt.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,N=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*le,N*le).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,N=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.viewport(re.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),I.scissor(ie.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){I.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=dt.getClearColor(),r=dt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),w!==null&&w.dispose(),dt.dispose(),st.dispose(),ct.dispose(),R.dispose(),L.dispose(),tt.dispose(),it.dispose(),rt.dispose(),gt.dispose(),_t.dispose(),at.dispose(),yt.dispose(),yt.removeEventListener(`sessionstart`,Et),yt.removeEventListener(`sessionend`,en),tn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Se),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==ne)){let t=e===ne&&r.id===te;lt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==lt.numPlanes||v.numIntersection!==lt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===cn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ln(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):ln(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,R),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ft.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(g8===null&&(g8=new u1(h8,16,16,mu,tu),g8.name=`DFG_LUT`,g8.minFilter=vl,g8.magFilter=vl,g8.wrapS=pl,g8.wrapT=pl,g8.generateMipmaps=!1,g8.needsUpdate=!0),g8)),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ot.refreshFogUniforms(j,a),ot.refreshMaterialUniforms(j,r,le,N,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}p6.upload(P,un(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(p6.upload(P,un(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_t.update(n,w),_t.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;gt.setup(i,r,s,n,c);let h,g=pt;if(c!==null&&(h=nt.get(c),(g=mt).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ct.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(_e=lt.init(this.clippingPlanes,ve))===!0&&lt.setGlobalState(this.clippingPlanes,t),D!==null&&ut.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];wt(o,n,t,e),r.add(o)}else wt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Tt=null;function Et(){tn.stop()}function en(){tn.start()}let tn=new Sy;function nn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=it.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=it.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)nn(i[e],t,n,r)}function rn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&lt.setGlobalState(T.clippingPlanes,n),r&&I.viewport(re.copy(r)),i.length>0&&on(i,t,n),a.length>0&&on(a,t,n),o.length>0&&on(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function an(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new xp(1,1,{generateMipmaps:!0,type:e?tu:xl,minFilter:bl,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&dt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&lt.setGlobalState(T.clippingPlanes,r),on(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function on(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&sn(o,t,n,s,l,c)}}function sn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ln(e,t,n){t.isScene!==!0&&(t=Se);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=at.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=at.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dn(e,s),d}else s.uniforms=at.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=at.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=lt.uniform),dn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=cn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function un(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=p6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function fn(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}tn.setAnimationLoop(function(e){Tt&&Tt(e)}),typeof self<`u`&&tn.setContext(self),this.setAnimationLoop=function(e){Tt=e,yt.setAnimationLoop(e),e===null?tn.stop():tn.start()},yt.addEventListener(`sessionstart`,Et),yt.addEventListener(`sessionend`,en),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=yt.enabled===!0&&yt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(t),t=yt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=ct.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,hf,t.reversedDepth),ve=this.localClippingEnabled,_e=lt.init(this.clippingPlanes,ve),b=st.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&nn(e,t,-1/0,T.sortObjects)}nn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Ce=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1)&&dt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&lt.beginShadows();let i=x.state.shadowsArray;if(ut.render(i,e,t),_e===!0&&lt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)an(n,r,e,i[t]);Ce&&dt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];rn(b,e,n,n.viewport)}}else r.length>0&&an(n,r,e,t),Ce&&dt.render(e),rn(b,e,t)}M!==null&&ee===0&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),gt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),_e===!0&&lt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,I.viewport(re),I.scissor(ie),I.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(fe).multiplyScalar(le).round(),ie.copy(pe).multiplyScalar(le).round(),ae=me;if(n!==0&&(r=O),I.bindFramebuffer(P.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(re),I.scissor(ie),I.setScissorTest(ae),i){let r=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(P.READ_FRAMEBUFFER);I.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=fn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,ht.convert(c),ht.convert(l),a)}finally{I.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(P.READ_FRAMEBUFFER);I.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=fn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,ht.convert(u),ht.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ht.convert(t.format),_=ht.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=P.TEXTURE_2D),I.activeTexture(P.TEXTURE0),I.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(P.UNPACK_ROW_LENGTH),b=I.getParameter(P.UNPACK_IMAGE_HEIGHT),x=I.getParameter(P.UNPACK_SKIP_PIXELS),S=I.getParameter(P.UNPACK_SKIP_ROWS),C=I.getParameter(P.UNPACK_SKIP_IMAGES);I.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(P.UNPACK_SKIP_PIXELS,l),I.pixelStorei(P.UNPACK_SKIP_ROWS,u),I.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(P.READ_FRAMEBUFFER,k),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(P.UNPACK_ROW_LENGTH,y),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(P.UNPACK_SKIP_PIXELS,x),I.pixelStorei(P.UNPACK_SKIP_ROWS,S),I.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return hf}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},v8=.94;function y8(e,t){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r)||1e-4,a=Math.min(i/82,2.6),o=82+e.y,s=Math.sin(a)*o/i;return e.set(t.x+n*s,Math.cos(a)*o-82,t.z+r*s)}var b8={metres:.4,calmsDown:7},x8=120,S8=class{camera=new ry(30,1,10,500);target=new W;zoom=1;shaking=0;time=0;point=new W;width=innerWidth;height=innerHeight;resize(e,t){this.width=e,this.height=t,this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}jumpTo(e,t){this.target.set(e,0,t)}shake(e){this.shaking=Math.max(this.shaking,e)}update({player:e},t){let n=C(2.6,t);this.target.x+=(e.x+e.velocityX*Te.looksAheadX-this.target.x)*n,this.target.z+=(e.z+e.velocityZ*Te.looksAheadZ-this.target.z)*n,this.zoom+=((e.speed>27?1.06:1)-this.zoom)*C(1.2,t),this.shaking*=Math.exp(-b8.calmsDown*t),this.time+=t;let r=Math.max(Te.width/(.536*this.camera.aspect),x8)*this.zoom,i=this.shaking*b8.metres,a=this.target.x+Math.sin(this.time*47)*i,o=this.target.z+Math.cos(this.time*39)*i;this.camera.position.set(a,r*Math.sin(v8),o+r*Math.cos(v8)),this.camera.lookAt(a,0,o)}toScreen(e,t){return y8(this.point.set(e,1,t),this.target).project(this.camera),{x:(this.point.x*.5+.5)*this.width,y:(-this.point.y*.5+.5)*this.height}}canSee(e,t){let n=this.toScreen(e,t);return n.x>-8&&n.y>-8&&n.x<this.width+8&&n.y<this.height+8&&function(e,t,n,r){let i=y8(new W(e,0,t),n);return new W(i.x-n.x,i.y+82,i.z-n.z).dot(r.clone().sub(i))>0}(e,t,this.target,this.camera.position)}toTown(e){return Math.atan2(Math.sin(e)/Math.sin(v8),Math.cos(e))}directionTo(e,t){return Math.atan2((t-this.target.z)*Math.sin(v8),e-this.target.x)}},X={none:0,brick:1,ribs:2,roof:3,planks:4,paving:5,asphalt:6,grass:7,sand:9},C8=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],w8=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],T8=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],E8=e=>{let t=[0,0,0];for(let n of e)for(let r=0;r<3;r++)t[r]+=n[r]/e.length;return t};function ex(e,t){let n=10**t,r=Math.abs(e)*n,i=r%1==.5?Math.round(Number(Math.abs(e).toFixed(t))*n):Math.round(r);return e<0?-i-1:i}function tx(e,t,n){let[r,i,a]=[ex(e,2),ex(t,2),ex(n,2)];return Math.max(Math.abs(r),Math.abs(i),Math.abs(a))<65e3?r+65536+(i+65536)*131072+(a+65536)*131072**2:`${r},${i},${a}`}var nx=(e,t,n)=>ex(e,1)+16+(ex(t,1)+16)*32+(ex(n,1)+16)*1024,Z=class{positions=[];normals=[];colors=[];outwards=[];surfaces=[];longestEdge=1/0;finished=0;color=new q;origin={x:0,z:0,cos:1,sin:0};at(e=0,t=0,n=0){return this.origin={x:e,z:t,cos:Math.cos(n),sin:Math.sin(n)},this}face(e,t,n,{glow:r=0,pattern:i=X.none}={}){let a=T8(C8(e[1],e[0]),C8(e[2],e[0]));w8(a,a)<1e-9&&e[3]&&(a=T8(C8(e[2],e[0]),C8(e[3],e[0]))),w8(a,n)<0&&(e=[...e].reverse(),a=[-a[0],-a[1],-a[2]]);let o=Math.hypot(...a)||1,[s,c,l]=[a[0]/o,a[1]/o,a[2]/o],{x:u,z:d,cos:f,sin:p}=this.origin;this.color.set(t);let m=[];for(let t=1;t<e.length-1;t++)this.split([e[0],e[t],e[t+1]],m);for(let e of m)for(let t of e)this.positions.push(t[0]*f-t[2]*p+u,t[1],t[0]*p+t[2]*f+d),this.normals.push(s*f-l*p,c,s*p+l*f),this.colors.push(this.color.r,this.color.g,this.color.b),this.surfaces.push(r,i);return this}split(e,t){let n=e.map((t,n)=>Math.hypot(...C8(e[(n+1)%3],t))),r=n.indexOf(Math.max(...n));if(n[r]<=this.longestEdge){t.push(e);return}let[i,a,o]=[0,1,2].map(t=>e[(r+t)%3]),s=E8([i,a]);this.split([i,s,o],t),this.split([s,a,o],t)}box(e,t,n,r,i,a,o,s={}){let{topScaleX:c=1,topScaleZ:l=1,topShiftX:u=0,turn:d=0}=s,f=Math.cos(d),p=Math.sin(d),m=(e,t,n)=>[r+e*f-n*p,i+t,a+e*p+n*f],h=(e,t,n,r)=>[m(r-t,e,-n),m(r+t,e,-n),m(r+t,e,n),m(r-t,e,n)],g=h(-t/2,e/2,n/2,0),_=h(t/2,e/2*c,n/2*l,u);for(let e=0;e<4;e++){let t=(e+1)%4,n=[(g[e][0]+g[t][0])/2-r,0,(g[e][2]+g[t][2])/2-a];this.face([g[e],g[t],_[t],_[e]],o,n,s)}return this.face(_,s.topColor??o,[0,1,0],{glow:s.glow,pattern:s.topPattern??s.pattern}),s.bottom&&this.face(g,o,[0,-1,0],s),this.finishPart()}cylinder(e,t,n,r,i,a,o,s={}){let{endRadius:c=e,axis:l=`y`,endColor:u=o}=s,d=l===`x`?[1,0,0]:l===`z`?[0,0,1]:[0,1,0],f=(e,t,o)=>{let s=(e+.5)/n*Math.PI*2,c=Math.cos(s)*t,u=Math.sin(s)*t;return l===`x`?[r+o,i+c,a+u]:l===`z`?[r+c,i+u,a+o]:[r+c,i+o,a+u]},p=Array.from({length:n},(n,r)=>f(r,e,-t/2)),m=Array.from({length:n},(e,n)=>f(n,c,t/2));for(let e=0;e<n;e++){let t=(e+1)%n,c=C8(E8([p[e],p[t]]),[r,i,a]);this.face([p[e],p[t],m[t],m[e]],o,c.map((e,t)=>d[t]?0:e),s)}return c>.02&&this.face(m,u,d,{glow:s.glow}),l!==`y`&&this.face(p,u,d.map(e=>-e),{glow:s.glow}),this.finishPart()}leaves(e,t,n,r,i,a,o=1){let s=new c0(1,1).attributes.position,c=i=>{let[a,c,l]=[s.getX(i),s.getY(i),s.getZ(i)],u=1+Math.sin(a*91.7+c*47.3+l*73.1+o*13.7)*.13;return[t+a*e*u,n+c*e*u*.86,r+l*e*u]};for(let o=0;o<s.count;o+=3){let s=[c(o),c(o+1),c(o+2)],l=C8(E8(s),[t,n,r]);this.face(s,l[1]>e*.28?a:i,l)}return this.finishPart()}skin(e,t,n){let r=e[0].length;for(let n=0;n<e.length-1;n++){let i=E8([...e[n],...e[n+1]]);for(let a=0;a<r;a++){let o=(a+1)%r,s=[e[n][a],e[n][o],e[n+1][o],e[n+1][a]];this.face(s,t(n,a),C8(E8(s),i))}}let i=E8(e.flat());for(let t of[e[0],e[e.length-1]])this.face(t,n,C8(E8(t),i));return this.finishPart()}finishPart(){let{positions:e,normals:t}=this,n=new Map,r=[];for(let i=this.finished;i<e.length;i+=3){let a=tx(e[i],e[i+1],e[i+2]),o=n.get(a);o||n.set(a,o={sum:[0,0,0],ways:[]}),r.push(o);let s=nx(t[i],t[i+1],t[i+2]);o.ways.includes(s)||(o.ways.push(s),o.sum=[o.sum[0]+t[i],o.sum[1]+t[i+1],o.sum[2]+t[i+2]])}for(let{sum:e}of r){let t=Math.hypot(...e)||1;this.outwards.push(e[0]/t,e[1]/t,e[2]/t)}return this.finished=e.length,this}build(){this.finished<this.positions.length&&this.finishPart();let e=new a_;e.setAttribute(`position`,new vg(this.positions,3));let t=(t,n,r)=>{let i=new Int16Array(n.length);for(let e=0;e<n.length;e++)i[e]=Math.round(n[e]*32767);e.setAttribute(t,new hg(i,r,!0))};return t(`normal`,this.normals,3),t(`color`,this.colors,3),t(`outward`,this.outwards,3),e.setAttribute(`surface`,new vg(this.surfaces,2)),e}},rx=class{group=new eh;reset(){}},ix=240,ax=new Map([[pe,{count:4,size:[.45,.2,.35],colors:({cream:e})=>[0xff6a24,0xff6a24,e]}],[me,{count:7,size:[.6,.12,.45],colors:({containers:e,cream:t})=>[e[1],t]}],[he,{count:10,size:[1.1,.12,.3],colors:({containers:e,wood:t})=>[e[2],t]}],[ge,{count:9,size:[.4,.3,.35],colors:({leaves:e,fire:t})=>[...e[1],t[0]]}],[_e,{count:8,size:[.5,.34,.45],colors:({leaves:e})=>e[1]}],[ve,{count:11,size:[.5,.3,.42],colors:({leaves:e})=>[...e[0],e[1][1]]}],[ye,{count:5,size:[.9,.14,.14],colors:({dark:e})=>[e,0xffe6a8]}],[be,{count:9,size:[.6,.16,.5],colors:({player:e,cream:t,dark:n})=>[e,t,n]}],[xe,{count:12,size:[.6,.5,.5],colors:({stone:e,kerb:t})=>[e,t]}]]),ox=class extends rx{palette;meshes;dummy=new Em;color=new q;next=0;pieces=Array.from({length:ix},()=>({x:0,y:0,z:0,speedX:0,speedY:0,speedZ:0,turn:0,turnSpeed:0,scale:[1,1,1],age:9,seconds:1}));constructor(e){super(),this.palette=e.style.palette,this.meshes=e.createCrowd(new Z().box(1,1,1,0,0,0,0xffffff,{bottom:!0}).build(),ix);for(let e=0;e<ix;e++)this.meshes[0].setColorAt(e,this.color.set(0xffffff));this.group.add(...this.meshes)}scatter(e,t,n,r){let i=ax.get(e.constructor);if(!i)return;let a=i.colors(this.palette),o=e=>(Math.random()-.5)*e;for(let s=0;s<i.count*r;s++){this.next=(this.next+1)%ix;let r=.35+Math.random()*.7,c=.7+Math.random()*.6;Object.assign(this.pieces[this.next],{x:e.x+o(1.4),y:e.y+.5+Math.random()*1.4,z:e.z+o(1.4),speedX:t*r+o(9),speedY:4+Math.random()*7,speedZ:n*r+o(9),turn:Math.random()*6,turnSpeed:o(26),scale:i.size.map(e=>e*c),age:0,seconds:.9+Math.random()*.9}),this.meshes[0].setColorAt(this.next,this.color.set(a[s%a.length]))}this.meshes[0].instanceColor.needsUpdate=!0}update(e,{dt:t}){let{dummy:n}=this;this.pieces.forEach((e,r)=>{e.age+=t;let i=e.seconds-e.age;i>0&&(e.speedY-=28*t,e.x+=e.speedX*t,e.y+=e.speedY*t,e.z+=e.speedZ*t,e.turn+=e.turnSpeed*t,e.y<.15&&(e.y=.15,e.speedY*=-.35,e.speedX*=.6,e.speedZ*=.6,e.turnSpeed*=.5));let[a,o,s]=e.scale,c=i>0?Math.min(1,i*4):0;n.position.set(e.x,e.y,e.z),n.rotation.set(e.turn,e.turn*.7,0),n.scale.set(a*c,o*c,s*c),n.updateMatrix(),this.meshes[0].setMatrixAt(r,n.matrix)}),this.meshes[0].instanceMatrix.needsUpdate=!0}reset(){for(let e of this.pieces)e.age=9}},sx=360,cx=3.6,lx=class extends rx{style;mesh;next=0;puffs=Array.from({length:sx},()=>({x:0,y:0,z:0,speedX:0,speedY:0,speedZ:0,age:9,seconds:1,size:1,gravity:0}));matrix=new wp;color=new q;constructor(e){super(),this.style=e;let t=e.createPuffShape();this.mesh=new y1(t,e.createPuffMaterial(),sx),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4;for(let t=0;t<sx;t++)this.mesh.setColorAt(t,this.color.set(e.palette.smoke));this.group.add(this.mesh),e.letterInk!==void 0&&this.addOutline(t,e.letterInk)}addOutline(e,t){let n=new __({color:t,side:1}),r=new y1(e.clone().scale(1.2,1.2,1.2),n,sx);r.instanceMatrix=this.mesh.instanceMatrix,r.frustumCulled=!1,this.group.add(r)}puff(e,t,n,r,i={}){let{count:a=1,spread:o=3,rise:s=2,gravity:c=0,size:l=.8,seconds:u=.7}=i;for(let i=0;i<a;i++){this.next=(this.next+1)%sx;let i=Math.random()*Math.PI*2,a=Math.random()*o;Object.assign(this.puffs[this.next],{x:e,y:t,z:n,gravity:c,speedX:Math.cos(i)*a,speedY:s*(.4+Math.random()),speedZ:Math.sin(i)*a,age:0,seconds:u*(.7+Math.random()*.6),size:l*(.6+Math.random()*.7)}),this.mesh.setColorAt(this.next,this.color.set(r))}this.mesh.instanceColor.needsUpdate=!0}explosion(e,t,n=1){let{fire:r,soot:i}=this.style.palette;this.puff(e,1.2,t,r[0],{count:Math.round(7*n),spread:12*n,size:1.1*n,seconds:.4,rise:6}),this.puff(e,1.2,t,r[1],{count:Math.round(4*n),spread:6*n,size:1.1*n,seconds:.3,rise:5}),this.puff(e,1,t,r[2],{count:3,spread:13*n,size:.5,seconds:.4,rise:7}),this.puff(e,1,t,i,{count:3,spread:13*n,size:.35,seconds:.7,rise:10,gravity:26})}sparks(e,t,n){let r=Math.min(8,n/2);this.puff(e,.9,t,0xffe08a,{count:r,spread:9,size:.3,seconds:.35,rise:4,gravity:14})}update(e,{dt:t}){let{player:n}=e,{fire:r}=this.style.palette;for(let n of e.flames)if(Math.random()<t*(e.flames.length>60?5:9)){let e=n.x+Math.random()-.5,t=n.z+Math.random()-.5;this.puff(e,.3,t,r[Math.random()<.55?0:1],{spread:.6,size:.7,seconds:.36,rise:3})}this.puffs.forEach((e,r)=>{e.age+=t;let i=e.age/e.seconds;i<1&&(e.speedY-=e.gravity*t,e.x+=e.speedX*t,e.y=Math.max(.1,e.y+e.speedY*t),e.z+=e.speedZ*t);let a=i<.2?.5+i*2.5:1-(i-.2)/.8,o=Math.hypot(e.x-n.x,e.z-n.z)/cx,s=i<1?e.size*a*Math.min(1,Math.max(.25,o)):0;this.mesh.setMatrixAt(r,this.matrix.makeScale(s,s,s).setPosition(e.x,e.y,e.z))}),this.mesh.instanceMatrix.needsUpdate=!0}reset(){for(let e of this.puffs)e.age=9}},ux=420,dx=.16,fx=1.9,px=class extends rx{bolts=[];layers=[this.createLayer(3520767,.42,0),this.createLayer(0xffffff,.15,.05)];createLayer(e,t,n){let r=new hg(new Float32Array(ux*12),3),i=new a_().setAttribute(`position`,r),a=[];for(let e=0;e<ux*4;e+=4)a.push(e,e+1,e+2,e+2,e+1,e+3);i.setIndex(a);let o=new c1(i,new __({color:e,side:2,depthTest:!1,transparent:!0}));return o.frustumCulled=!1,o.renderOrder=7,this.group.add(o),{positions:r,halfWidth:t,y:fx+n}}strike(e){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n],a=Math.hypot(i.x-r.x,i.z-r.z),o=Math.max(2,Math.round(a/2));for(let e=1;e<o;e++)t.push({x:r.x+(i.x-r.x)*e/o+(Math.random()-.5)*2,z:r.z+(i.z-r.z)*e/o+(Math.random()-.5)*2});t.push(i)}this.bolts.push({points:t,age:0})}update(e,{dt:t}){for(let e of this.bolts)e.age+=t;if(this.bolts=this.bolts.filter(e=>e.age<dx),this.group.visible=this.bolts.length>0,this.group.visible)for(let{positions:e,halfWidth:t,y:n}of this.layers){let r=0;for(let{points:i,age:a}of this.bolts){let o=t*(1-a/dx);for(let t=1;t<i.length&&r<ux;t++,r++){let[a,s]=[i[t-1],i[t]],c=Math.hypot(s.x-a.x,s.z-a.z)||1,l=-(s.z-a.z)/c*o,u=(s.x-a.x)/c*o,d=r*4;e.setXYZ(d,a.x+l,n,a.z+u),e.setXYZ(d+1,a.x-l,n,a.z-u),e.setXYZ(d+2,s.x+l,n,s.z+u),e.setXYZ(d+3,s.x-l,n,s.z-u)}}e.array.fill(0,r*12),e.needsUpdate=!0}}reset(){this.bolts=[]}},mx=40;function hx(e,t,n){let r=new __({color:n,transparent:!0,depthWrite:!1,depthTest:!1}),i=new c1(new u0(e,t,mx).rotateX(-Math.PI/2),r);return i.renderOrder=6,i}var gx=class extends rx{ring;normal;hot=new q(0xff4a1a);constructor(e){super(),this.ring=hx(2.85,3.18,e.ringColor),this.normal=this.ring.material.color.clone(),this.group.add(this.ring)}update({player:e,over:t},{alpha:n}){this.group.visible=!t,this.group.position.set(b(e.previousX,e.x,n),.1,b(e.previousZ,e.z,n));let r=e.nitroCharge>=1||e.spareNitros>0;this.ring.geometry.setDrawRange(0,Math.round(mx*(r?1:e.nitroCharge))*6),this.ring.material.opacity=r?.7+e.nitroHeat*.3:.26,this.ring.material.color.lerpColors(this.normal,this.hot,e.nitroHeat),this.group.scale.setScalar(e.bodySize+e.nitroHeat*.2)}},_x=class extends rx{rings;next=0;constructor(e){super(),this.rings=Array.from({length:10},()=>{let t=hx(.86,1,e.palette.fire[1]);return this.group.add(t),{ring:t,radius:1,age:1}})}start(e,t,n){this.next=(this.next+1)%this.rings.length;let r=this.rings[this.next];r.ring.position.set(e,.2,t),r.radius=n,r.age=0}update(e,{dt:t}){for(let e of this.rings){e.age+=t/.35;let{ring:n,radius:r,age:i}=e;n.visible=i<1,n.scale.setScalar(r*(.2+.8*i)),n.material.opacity=Math.max(0,1-i)}}reset(){for(let e of this.rings)e.age=1}},vx=1600,yx=.2,bx=class extends rx{positions=new hg(new Float32Array(vx*12),3);next=0;constructor(e){super();let{skidMarks:t,skidStrength:n}=e.palette,r=new a_,i=[];for(let e=0;e<vx*4;e+=4)i.push(e,e+1,e+2,e+2,e+1,e+3);r.setIndex(i),r.setAttribute(`position`,this.positions.setUsage(mf));let a=new c1(r,new __({color:t,opacity:n,transparent:!0,depthWrite:!1,side:2}));a.frustumCulled=!1,a.renderOrder=2,this.group.add(a)}add(e,t,n,r){let i=Math.hypot(n-e,r-t),a=-(r-t)/i*yx,o=(n-e)/i*yx,s=[e+a,.09,t+o,e-a,.09,t-o,n+a,.09,r+o,n-a,.09,r-o];this.next=(this.next+1)%vx,this.positions.array.set(s,this.next*12),this.positions.addUpdateRange(this.next*12,12),this.positions.needsUpdate=!0}update(){}reset(){this.positions.array.fill(0),this.positions.needsUpdate=!0}},xx={reach:.025,until:.5},Sx=`varying vec2 place; void main() { place = uv; gl_Position = vec4(position.xy, 0., 1.); }`,Cx=`
  varying vec2 place;
  float softness() {
    float off = abs(place.y - 0.49) - 0.19;
    return smoothstep(0., ${(xx.until-.19).toFixed(3)}, off);
  }`,wx=`
  uniform sampler2D picture;
  uniform vec2 direction;
  ${Cx}
  void main() {
    vec2 reach = direction * softness();
    vec3 sum = texture2D(picture, place).rgb * .2;
    float weights[4] = float[4](.17, .12, .07, .04);
    for (int i = 0; i < 4; i++) {
      vec2 off = reach * (float(i) + 1.) / 4.;
      sum += (texture2D(picture, place + off).rgb + texture2D(picture, place - off).rgb) * weights[i];
    }
    gl_FragColor = vec4(sum, 1.);
  }`,Tx=`
  uniform sampler2D picture;
  uniform sampler2D soft;
  uniform float colors;
  ${Cx}
  float half2(vec2 p) { p = floor(p); return fract(p.x * .5 + p.y * p.y * .75); }
  float dither(vec2 p) { return half2(p * .25) * .0625 + half2(p * .5) * .25 + half2(p); }
  void main() {
    vec3 color = mix(texture2D(picture, place).rgb, texture2D(soft, place).rgb, smoothstep(0., .25, softness()));
    color = mix(vec3(dot(color, vec3(.3, .59, .11))), color, 1.16);
    vec2 corner = place - .5;
    color *= 1. - dot(corner, corner) * .3;
    if (colors > 0.) {
      float grain = dither(place * vec2(textureSize(picture, 0))) - .5;
      color = floor(color * colors + grain * .95 + .5) / colors;
    }
    gl_FragColor = vec4(color, 1.);
  }`,Ex=class{pixelSize;picture;half=new xp(4,4,{depthBuffer:!1});soft=new xp(4,4,{depthBuffer:!1});plane=new l0(2,2);screen=new c1(this.plane);scene=new ch().add(this.screen);camera=new iy;sideways;upward;finish;constructor({pixelSize:e}){this.pixelSize=e;let t=e>0,n=t?hl:vl;this.picture=new xp(4,4,{samples:t?0:4,magFilter:n,minFilter:n});let r=(e,t)=>new y0({vertexShader:Sx,fragmentShader:e,uniforms:t,depthTest:!1}),i=(e,t)=>({value:new U(e,t)});this.sideways=r(wx,{picture:{value:this.picture.texture},direction:i(xx.reach,0)}),this.upward=r(wx,{picture:{value:this.half.texture},direction:i(0,xx.reach)}),this.finish=r(Tx,{picture:{value:this.picture.texture},soft:{value:this.soft.texture},colors:{value:t?17:0}}),this.screen.frustumCulled=!1}resize(e,t){let n=this.pixelSize||1;this.picture.setSize(Math.round(e/n),Math.round(t/n));for(let n of[this.half,this.soft])n.setSize(Math.round(e/2),Math.round(t/2));this.upward.uniforms.direction.value.y=xx.reach*e/t}render(e,t,n){e.setRenderTarget(this.picture),e.render(t,n),this.pass(e,this.sideways,this.half),this.pass(e,this.upward,this.soft),this.pass(e,this.finish,null)}compile(e,t,n){e.setRenderTarget(this.picture);let r=[e.compileAsync(t,n)];for(let[t,n]of[[this.sideways,this.half],[this.upward,this.soft],[this.finish,null]])this.screen.material=t,e.setRenderTarget(n),r.push(e.compileAsync(this.scene,this.camera));return e.setRenderTarget(null),Promise.all(r)}pass(e,t,n){this.screen.material=t,e.setRenderTarget(n),e.render(this.scene,this.camera)}dispose(){for(let e of[this.picture,this.half,this.soft,this.plane,this.sideways,this.upward,this.finish])e.dispose()}};function e5(e,t,n){let r=document.createElement(`canvas`);return r.width=Math.round(e),r.height=Math.round(t),n(r.getContext(`2d`)),new e0(r)}var t5=e5(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`#fff`),t.addColorStop(.35,`#ffffff8a`),t.addColorStop(1,`#fff0`),e.fillStyle=t,e.fillRect(0,0,64,64)}),n5=e5(256,256,e=>{e.fillStyle=`#fff`;for(let t=-12;t<=12;t++)for(let n=-12;n<=12;n++){let r=(n+(t%2?.5:0))*14,i=t*12,a=1-Math.hypot(r,i)/122;a<=0||(e.beginPath(),e.arc(128+r,128+i,1+a*8.5,0,7),e.fill())}}),r5=e5(128,64,e=>{e.filter=`blur(2.5px)`;for(let t of[25,39]){let n=e.createLinearGradient(4,0,124,0);n.addColorStop(0,`#ffffffd0`),n.addColorStop(.4,`#ffffff60`),n.addColorStop(1,`#fff0`),e.fillStyle=n,e.beginPath(),e.moveTo(4,t-3),e.lineTo(122,t-21),e.lineTo(122,t+21),e.lineTo(4,t+3),e.fill()}}),i5=new Set([t5,n5,r5]),a5=e=>`#${e.toString(16).padStart(6,`0`)}`;function o5({text:e,font:t,color:n,width:r,height:i,board:a,ink:o,pixelated:s}){let c=s?12:40,l=e5(r*c,i*c,r=>{let{width:i,height:s}=r.canvas,c=a!==void 0;c&&(r.fillStyle=a5(a),r.fillRect(0,0,i,s),r.strokeStyle=a5(n),r.lineWidth=Math.max(1,s*.045),r.strokeRect(s*.08,s*.08,i-s*.16,s*.84));let l=s*(c?.62:.9);r.font=`${l}px "${t}"`,l*=Math.min(1,i*(c?.84:.98)/r.measureText(e).width),r.font=`${l}px "${t}"`,r.textAlign=`center`,r.textBaseline=`middle`,o!==void 0&&(r.lineJoin=`round`,r.strokeStyle=a5(o),r.lineWidth=l*.2,r.strokeText(e,i/2,s*.53)),r.fillStyle=a5(n),r.fillText(e,i/2,s*.53)});return l.colorSpace=cf,l.anisotropy=4,s&&(l.magFilter=l.minFilter=hl,l.generateMipmaps=!1),l}var s5=class{style;particles;skidMarks;surface;raisedAt=()=>null;outline;crowdMaterials=[];shapes=new Map;materials=new Map;constructor(e,t,n){this.style=e,this.particles=t,this.skidMarks=n,this.surface=e.createSurface(),this.outline=e.createOutline()}createSolid(e){let t=new eh,n=new c1(e,this.surface);return n.castShadow=n.receiveShadow=!0,t.add(n),this.outline&&t.add(new c1(e,this.outline)),t}createAlwaysSeen(e,t){let n=this.createSolid(e);for(let e of n.children)e.renderOrder=.6;let r=new c1(e,this.material(`seen through ${t}`,()=>new __({color:t,depthFunc:6,depthWrite:!1})));return r.renderOrder=.5,n.add(r),n}createCrowd(e,t){let{style:n}=this,r=[n.createSurface(),n.createOutline()].filter(e=>e!==null),i=new S0;this.crowdMaterials.push(...r,i);let a=r.map(n=>new y1(e,n,t));for(let e of a)e.instanceMatrix=a[0].instanceMatrix,e.frustumCulled=!1;return a[0].castShadow=a[0].receiveShadow=!0,a[0].customDepthMaterial=i,a}shape(e,t){let n=this.shapes.get(e);return n||this.shapes.set(e,n=t(this.style.palette)),n}material(e,t){let n=this.materials.get(e);return n||this.materials.set(e,n=t()),n}createPool(e,t,n,r,i=r){let a=this.material(e,()=>this.style.createGlow(t,n));return this.createFlat(a,r,i)}createFlat(e,t,n){let r=new c1(this.shape(`plane`,()=>new l0(1,1,8,4).rotateX(-Math.PI/2)),e);return r.scale.set(t,1,n),r.position.y=.18,r.renderOrder=3,r}createRoofText(e,t,n,r){return new c1(this.shape(`roof ${e}`,()=>new l0(n,r).rotateX(-Math.PI/2).rotateY(-Math.PI/2)),this.material(`roof ${e}`,()=>new __({map:o5({text:e,color:t,font:this.style.font,width:n*1.5,height:r*1.5}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})))}dispose(){for(let e of this.shapes.values())e.dispose();for(let e of this.materials.values())e.dispose();this.surface.dispose(),this.outline?.dispose();for(let e of this.crowdMaterials)e.dispose()}},c5=0xfff3c0,l5=0xff2a2a,u5=0xffd36b,d5=[1,-1],f5=e=>[16,8,0].reduce((t,n)=>t+(Math.min(255,(e>>n&255)+46)<<n),0);function p5(e,t,{body:n,skirt:r,doors:i=n}){let a=t.map(([e,t,n,r,i,a,o,s,c])=>[[e,n,t],[e,i,r],[e,o,a],[e,c,s],[e,c,-s],[e,o,-a],[e,i,-r],[e,n,-t]]);e.skin(a,(e,a)=>{if(a===0||a===6||a===7)return r;let o=t[e][0];return a!==3&&o<=.9&&o>-1.1?i:n},r)}function m5(e,t,n,{glass:r,dark:i}){let{y:a,front:o,back:s,width:c,roofY:l,roofFront:u,roofBack:d,roofWidth:f,sideWindows:p}=t,m=[[o,a,c],[o,a,-c],[s,a,-c],[s,a,c]],h=[[u,l,f],[u,l,-f],[d,l,-f],[d,l,f]];e.skin([m,h],()=>n,n);let g=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),_=(t,n,i,a)=>{let o=(t+1)%4,s=Math.hypot(...n),c=(e,r,c)=>{let l=i+(a-i)*e;return g(g(m[t],m[o],l),g(h[t],h[o],l),r).map((e,t)=>e+n[t]/s*c)};e.face([c(0,.1,.02),c(1,.1,.02),c(1,.88,.02),c(0,.88,.02)],r,n);let l=[c(.12,.14,.03),c(.26,.14,.03),c(.42,.84,.03),c(.28,.84,.03)];e.face(l,f5(r),n)};_(0,[1,.9,0],.07,.93),_(2,[-1,.9,0],.08,.92);for(let e=0;e<p;e++){let t=.07+e*.86/p+.015,n=.07+(e+1)*.86/p-.015;_(1,[0,.35,-1],t,n),_(3,[0,.35,1],t,n)}for(let t of d5)e.box(.2,.17,.26,o-.22,a+.14,t*(c+.2),i)}function h5(e,t,n,r,i,a=i.metal){let o=Math.sign(n);e.cylinder(r,.34,10,t,r,n,1314844,{axis:`z`}),e.cylinder(r*.62,.05,5,t,r,n+o*.175,a,{axis:`z`}),e.cylinder(r*.2,.05,5,t,r,n+o*.2,i.dark,{axis:`z`})}function g5(e,t,n,r,i=.6,a=1.06){let o=[];for(let e=0;e<=5;e++){let r=Math.PI*(.04+e/5*.92),s=Math.cos(r),c=Math.sin(r),l=(e,r)=>[t+s*e,.4+c*e,n*r];o.push([l(i-.12,a-.24),l(i,a-.24),l(i-.03,a),l(i-.12,a)])}e.skin(o,()=>r,r)}var _5=(e,t,n,r,i,a,o)=>e.box(.08,a,i,t,n,r,o,{glow:1}),v5=e=>[16,8,0].reduce((t,n)=>t+(Math.round((e>>n&255)*.72)<<n),0);function y5({army:e,dark:t,metal:n,cream:r}){let i=new Z().box(1.5,.5,1.1,0,0,0,e,{topScaleX:.7,topScaleZ:.7,bottom:!0}).box(.7,.1,.5,0,.3,0,r).cylinder(.24,.5,8,.2,-.42,0,t).box(.12,.24,.34,.8,0,0,0xff3030,{glow:1,bottom:!0});for(let e of[1.15,-1.15])for(let a of[1.15,-1.15])i.box(1.5,.12,.16,e*.55,.06,a*.55,t,{turn:Math.atan2(a,e),bottom:!0}),i.cylinder(.16,.34,6,e,.14,a,n),i.cylinder(.78,.05,10,e,.34,a,n,{endColor:r}),i.cylinder(.5,.05,10,e,.37,a,t,{endColor:n});return i.build()}function b5(e){let{army:t,dark:n,metal:r,cream:i,player:a}=e,o=new Z;p5(o,[[2.6,.95,.5,1.08,.66,1.06,1.1,1,1.2],[2.3,1.02,.46,1.14,.64,1.12,1.2,1.04,1.32],[-2.5,1.02,.46,1.14,.64,1.1,1,1.04,1.08],[-2.7,.95,.52,1.06,.68,1.04,.96,1,1.02]],{body:t,skirt:n}),m5(o,{y:1.24,front:2.2,back:.75,width:1.02,roofY:2.15,roofFront:1.85,roofBack:.85,roofWidth:.92,sideWindows:1},t,e);for(let r of d5){for(let i of[1.6,-.75,-1.95])g5(o,i,r,n,.62,1.24),h5(o,i,r*1.06,.5,e,t);_5(o,2.62,.95,r*.72,.34,.2,c5),_5(o,-2.72,.82,r*.8,.28,.16,l5)}o.box(2.6,1,2,-1.15,1.95,0,v5(t),{topShiftX:-.35,bottom:!0});for(let e of[.66,0,-.66])for(let t of[1.72,2.2])o.cylinder(.24,.5,8,.2-(t-1.72)*.6,t,e,i,{axis:`x`}),o.cylinder(.2,.4,8,.55-(t-1.72)*.6,t,e,a,{axis:`x`,endRadius:.02});return o.box(.4,.1,1.2,-1.5,2.5,0,r,{pattern:X.ribs}),o.build()}function x5(e){let{army:t,dark:n,metal:r}=e,i=new Z,a=v5(t);for(let e of d5){i.box(6.4,1.15,.95,0,.72,e*1.75,n,{topScaleX:.92,pattern:X.ribs,bottom:!0}),i.box(5.9,.16,1.15,-.05,1.42,e*1.75,a,{bottom:!0});for(let t=0;t<5;t++)i.cylinder(.44,.1,9,-2.2+t*1.1,.62,e*2.24,r,{axis:`z`});_5(i,3.05,1.36,e*1.1,.4,.24,c5),_5(i,-3.05,1.3,e*1.1,.4,.2,l5),i.box(1.3,.4,.5,-1.9,1.68,e*1.7,t)}return i.box(5.9,.95,2.7,0,1.05,0,t,{topScaleX:.86,bottom:!0}),i.box(1.6,.14,1.9,-1.9,1.58,0,n,{pattern:X.ribs}),i.build()}function S5({army:e,dark:t,metal:n,cream:r}){let i=v5(e);return new Z().cylinder(1.5,.3,10,0,1.68,0,t).cylinder(1.62,.95,8,0,2.26,0,e,{endRadius:1.2}).box(1.2,.7,1.5,1.2,2.22,0,i,{topScaleX:.7}).cylinder(.27,3.4,8,3.2,2.26,0,e,{axis:`x`}).cylinder(.4,.7,8,4.7,2.26,0,i,{axis:`x`,endColor:t}).cylinder(.5,.3,8,-.5,2.86,.35,i,{endColor:n}).box(.16,.05,1.1,.5,2.75,-.1,r).box(.16,.05,1.1,.15,2.75,-.1,r).box(.06,1.7,.06,-1,3.4,-.6,t).build()}function C5({army:e,dark:t,metal:n,cream:r,glass:i}){let a=v5(e),o=new Z().box(3.6,1.7,2,.5,1.45,0,e,{topScaleX:.8,topScaleZ:.7,bottom:!0}).box(1.3,1.2,1.7,2.3,1.35,0,i,{topScaleX:.5,topShiftX:-.3,topScaleZ:.7,bottom:!0}).box(3.6,.55,.6,-2.9,1.75,0,e,{topScaleX:.95,topScaleZ:.6,bottom:!0}).box(.7,1.5,.16,-4.5,2.4,0,a,{topShiftX:-.35,bottom:!0}).box(.9,.12,2,-4.2,1.95,0,a,{bottom:!0}).box(1.5,.5,.9,-.2,2.45,0,a).cylinder(.14,.5,6,-.2,2.75,0,n).cylinder(.13,1.5,6,2.6,.55,0,t,{axis:`x`}).box(1.5,.06,.3,.4,2.31,.3,r).box(.3,.06,1.1,.4,2.32,0,r);for(let e of d5){o.box(3.2,.14,.18,.5,.12,e*1.05,t,{bottom:!0});for(let t of[1.4,-.5])o.box(.12,.7,.12,t,.45,e*.95,n,{bottom:!0});o.box(1.2,.14,1,0,1.3,e*1.4,a,{bottom:!0}),o.cylinder(.3,1.2,8,.1,1.05,e*1.75,t,{axis:`x`,endColor:0xff3030})}return o.build()}function w5({dark:e,metal:t,cream:n}){let r=new Z().cylinder(.35,.3,8,0,0,0,t);for(let t of[0,Math.PI/2]){r.box(8.4,.08,.42,0,.1,0,e,{turn:t,bottom:!0});for(let e of d5)r.box(.7,.1,.44,Math.cos(t)*3.85*e,.11,Math.sin(t)*3.85*e,n,{turn:t})}return r.build()}var T5=class{group=new eh;object;kit;constructor(e,t){this.object=e,this.kit=t,this.group.rotation.order=`YXZ`}update({alpha:e}){let{x:t,y:n,z:r,angle:i,previousX:a,previousZ:o,previousAngle:s}=this.object;this.group.position.set(b(a,t,e),n,b(o,r,e)),this.group.rotation.y=-(s+S(i-s)*e)}},E5=class extends T5{body;lights=[];skidsAbove=6.5;smokePerSecond=7;backWheels=[[-1.35,.92],[-1.35,-.92]];lift=0;liftSpeed=0;tracks=[];constructor(e,t,n,r){super(e,t),this.body=r===void 0?t.createSolid(n):t.createAlwaysSeen(n,r),this.group.add(this.body)}addLight(e){this.lights.push(e),this.group.add(e)}addHeadlights(e,t=8.5){let{style:n}=this.kit;if(!n.palette.headlights)return;let r=this.kit.createFlat(this.kit.material(`beam`,()=>n.createHeadlight()),15,t);r.position.x=e+7.2,this.addLight(r)}update(e){super.update(e);let{object:t,group:n,body:r}=this;t.wrecked&&(n.position.y+=Math.abs(Math.sin(t.roll))*.9+(1-Math.cos(t.roll))*.75,this.smokeFromWreck(e)),n.rotation.x=t.wrecked?t.roll:0,r.rotation.x=t.wrecked?0:y(t.sideways*.011,-.15,.15);for(let e of this.lights)e.visible=!t.wrecked;this.bumpOverKerbs(e.dt),this.leaveSkidMarks(e)}bumpOverKerbs(e){let{object:t,group:n,kit:r}=this,{x:i,z:a}=n.position,o=t.y<.5?r.raisedAt(i,a):null;this.liftSpeed+=(((o?.height??0)*1.3-this.lift)*420-this.liftSpeed*17)*e,this.lift=Math.max(0,this.lift+this.liftSpeed*e),n.position.y+=this.lift,o?.isWater&&t.speed>5&&Math.random()<e*60&&r.particles.puff(i,.5,a,r.style.palette.water,{count:2,spread:6,size:.5,seconds:.5,rise:7,gravity:20})}leaveSkidMarks({dt:e}){let{object:t,kit:n}=this,{x:r,z:i}=this.group.position,a=Math.abs(t.sideways)>this.skidsAbove&&!t.wrecked&&t.y<.1;this.backWheels.forEach(([o,s],c)=>{let l=r+Math.cos(t.angle)*o-Math.sin(t.angle)*s,u=i+Math.sin(t.angle)*o+Math.cos(t.angle)*s;this.moveTrack(c,l,u,a),a&&Math.random()<e*this.smokePerSecond&&n.particles.puff(l,.4,u,n.style.palette.smoke,{spread:1.5,size:.75,seconds:.6,rise:1.7})})}moveTrack(e,t,n,r){let i=this.tracks[e];if(!r||!i){this.tracks[e]=r?{x:t,z:n}:null;return}let a=Math.hypot(t-i.x,n-i.z);a<.7||(a<6&&this.kit.skidMarks.add(i.x,i.z,t,n),this.tracks[e]={x:t,z:n})}smokeFromWreck({dt:e}){let{object:t,kit:n}=this;if(t.wreckAge>1.4||Math.random()>e*6)return;let{fire:r,soot:i}=n.style.palette,a=Math.random()<.4?r[0]:i;n.particles.puff(t.x,1.2+t.y,t.z,a,{spread:.8,size:.55,seconds:.6,rise:4})}},e7=class extends E5{skidsAbove=11;smokePerSecond=2;constructor(e,t,n,r){super(e,t,n),r>0&&this.addHeadlights(r)}update(e){super.update(e);let{object:t,kit:n}=this;if(t.wrecked)return;let{fire:r,soot:i}=n.style.palette;t.game.powers.areEnemiesFrozen&&Math.random()<e.dt*9&&n.particles.puff(t.x,1.6,t.z,0xc9f1ff,{spread:2.5,size:.7,seconds:.7,rise:1.5}),t.burnTime>0&&Math.random()<e.dt*9&&n.particles.puff(t.x,1.4,t.z,r[Math.random()<.6?0:1],{spread:1.4,size:.55,seconds:.35,rise:5}),t.damage>.5&&Math.random()<e.dt*4&&n.particles.puff(t.x,t.y+1.6,t.z,i,{spread:.8,size:.45,seconds:.6,rise:4})}},t7=class extends e7{skidsAbove=1/0;constructor(e,t){super(e,t,t.shape(`drone`,y5),0)}update(e){super.update(e),this.object.wrecked||(this.body.rotation.x=Math.sin(e.now*5)*.08,this.body.rotation.z=-Math.min(.3,this.object.speed*.014))}},n7=class extends e7{constructor(e,t){super(e,t,t.shape(`launcher`,b5),2.7)}},r7=class extends e7{skidsAbove=1/0;turret;constructor(e,t){super(e,t,t.shape(`tank hull`,x5),3.1),this.turret=t.createSolid(t.shape(`tank turret`,S5)),this.group.add(this.turret)}update(e){super.update(e),this.turret.rotation.y=this.object.angle-this.object.aim}},i7=class extends e7{skidsAbove=1/0;rotor;constructor(e,t){super(e,t,t.shape(`helicopter`,C5),0),this.rotor=t.createSolid(t.shape(`rotor`,w5)),this.rotor.position.set(-.2,2.9,0),this.body.add(this.rotor)}update(e){super.update(e),this.object.wrecked||(this.rotor.rotation.y=e.now*26,this.body.rotation.z=-Math.min(.24,this.object.speed*.01),this.body.rotation.x=Math.sin(e.now*3)*.05)}};function a7({dark:e,metal:t},n){let r=new Z().cylinder(.85,.3,10,0,.17,0,e,{endRadius:.7}).cylinder(.62,.14,10,0,.38,0,t,{endRadius:.5}).cylinder(.3,.24,8,0,.52,0,n,{glow:1,endRadius:.2});for(let e=0;e<6;e++){let n=e/6*Math.PI*2;r.box(.3,.16,.2,Math.cos(n)*.85,.24,Math.sin(n)*.85,t,{turn:n})}return r.build()}var o7=({dark:e,player:t,cream:n})=>new Z().cylinder(.04,.8,8,0,.4,0,t,{endRadius:.42}).cylinder(.42,1.4,8,0,1.5,0,n).box(1.5,.6,.1,0,2.2,0,e,{bottom:!0}).box(.1,.6,1.5,0,2.2,0,e,{bottom:!0}).build(),s7=({metal:e,dark:t})=>{let n=new Z().cylinder(.95,.12,10,0,0,0,e,{endColor:0xf2f6ff}).cylinder(.3,.2,8,0,.02,0,t);for(let e=0;e<10;e++){let t=e/10*Math.PI*2;n.box(.44,.1,.3,Math.cos(t)*1.02,0,Math.sin(t)*1.02,0xf2f6ff,{turn:t+.7})}return n.build()},c7=({dark:e,metal:t})=>new Z().cylinder(.34,.2,8,0,.1,0,e).cylinder(.2,.8,8,0,.55,0,t).cylinder(.34,.12,8,0,.4,0,0xffb347).cylinder(.34,.12,8,0,.7,0,0xffb347).leaves(.42,0,1.2,0,7329535,0xe8fbff,2).build(),l7=({cream:e,player:t})=>new Z().box(1.8,.3,1.8,0,.15,0,e,{bottom:!0}).cylinder(.6,.04,12,0,.32,0,t).cylinder(.4,.05,12,0,.33,0,0xffd36b).build();function u7({dark:e,containers:t,cream:n},r){let i=t[r%t.length],a=[1578e4,0xb07a50,8015412][r%3];return new Z().box(.3,.8,.3,0,.4,.2,e).box(.3,.8,.3,0,.4,-.2,e).box(.5,.9,.85,0,1.24,0,i,{topScaleZ:.85,bottom:!0}).box(.2,.9,.2,0,1.98,.62,a,{bottom:!0}).box(.2,.9,.2,0,1.98,-.62,a,{bottom:!0}).cylinder(.32,.56,8,0,2.02,0,a,{endRadius:.28}).cylinder(.34,.2,8,0,2.34,0,r%2?n:e,{endRadius:.24}).build()}var d7=0xff2a2a,f7=3524863,p7=(e,t)=>new __({color:e,opacity:t,transparent:!0,depthWrite:!1}),m7=class extends T5{glow;constructor(e,t){super(e,t);let{isHostile:n}=e.charge,r=n?d7:f7,i=n?`hostile mine`:`own mine`;this.group.add(t.createSolid(t.shape(i,e=>a7(e,r)))),this.glow=t.createPool(`${i} glow`,r,.8,5),this.group.add(this.glow)}update(e){super.update(e);let{isArmed:t,pullTime:n,charge:r}=this.object,i=Math.floor(e.now*(r.isHostile?6:3))%2==0;this.glow.visible=n!==null||t&&i;let a=n===null?5:26*(1-n);this.glow.scale.set(a,1,a)}},h7=class extends T5{fill;shell;constructor(e,t){super(e,t);let n=new c1(t.shape(`bomb ring`,()=>new u0(.9,1,32).rotateX(-Math.PI/2)),t.material(`bomb ring`,()=>p7(d7,.95)));this.fill=new c1(t.shape(`bomb fill`,()=>new a0(1,32).rotateX(-Math.PI/2)),t.material(`bomb fill`,()=>p7(d7,.36))),n.scale.setScalar(e.charge.radius),n.position.y=this.fill.position.y=.16,n.renderOrder=this.fill.renderOrder=3,this.shell=t.createSolid(t.shape(`shell`,o7)),this.group.add(n,this.fill,this.shell)}update(e){super.update(e);let{progress:t,charge:n,y:r}=this.object;this.group.position.y=0,this.fill.scale.setScalar(Math.max(.05,t)*n.radius),this.shell.position.y=r}},g7=class extends T5{constructor(e,t){super(e,t);let{isHostile:n,options:r}=e,i=n?`hostile shot`:`own shot`,a=n?0xff4a3a:0xffe45a,o=new c1(t.shape(`shot`,()=>new i0(1.5,.32,.32)),t.material(i,()=>new __({color:a})));r.blastRadius?o.scale.set(1,2,2):n&&o.scale.set(.8,1.7,1.7),this.group.add(o)}},_7=0xff6a24,v7=({dark:e,cream:t})=>new Z().box(.95,.1,.95,0,.05,0,e).cylinder(.36,.5,8,0,.35,0,_7,{endRadius:.24}).cylinder(.24,.24,8,0,.72,0,t,{endRadius:.18}).cylinder(.18,.36,8,0,1.02,0,_7,{endRadius:.06}).build(),y7=({containers:e,dark:t,cream:n})=>new Z().cylinder(.55,1.25,8,0,.72,0,e[1],{endRadius:.62,pattern:X.ribs}).cylinder(.7,.14,8,0,1.42,0,t).cylinder(.42,.18,8,0,1.56,0,e[1],{endRadius:.2}).box(.1,.34,.5,.62,1,0,n).build(),b7=({dark:e,trims:t})=>new Z().cylinder(.34,.5,6,0,.25,0,e,{endRadius:.2}).cylinder(.1,4.7,6,0,2.6,0,e).box(1.7,.12,.14,.75,4.95,0,e,{bottom:!0}).box(.9,.2,.42,1.35,4.88,0,e,{bottom:!0}).box(.74,.1,.32,1.35,4.76,0,0xffe6a8,{glow:1,bottom:!0}).box(.06,.7,.9,0,2.6,.55,t[0]).build(),x7=({stone:e,leaves:t})=>new Z().box(2,.3,1.9,0,.15,0,e).leaves(1.15,-.5,.8,.05,t[1][0],t[1][1],3).leaves(1.05,.55,.75,-.05,t[1][0],t[1][1],7).build();function S7({wood:e,leaves:t},n){let[r,i]=t[n%3],a=n<3?1:.72,o=new Z().cylinder(.36*a,2.4*a,6,0,1.2*a,0,e,{endRadius:.22*a});for(let[e,t,s,c]of[[1.75,0,3.3,0],[1.15,1.05,2.8,.6],[1,-.95,3,-.5],[.85,-.2,4.5,.1]])o.leaves(e*a,t*a,s*a,c*a,r,i,n+e);return o.build()}var C7=({player:e,cream:t,dark:n,trims:r,windows:i})=>new Z().box(.95,1.9,.8,0,1.15,0,e,{topScaleZ:.9}).box(1.05,.35,.9,0,2.25,0,t).box(.6,.45,.1,0,1.55,.4,i[0],{glow:1}).box(.12,1.1,.16,.56,1.05,.1,n).cylinder(.16,.9,6,1.15,.65,0,r[3]).build(),w7=({stone:e,kerb:t,water:n,cream:r})=>new Z().cylinder(1.4,1.2,8,0,.9,0,e,{endRadius:.8}).cylinder(1.2,.35,10,0,1.65,0,t,{endRadius:1.9,endColor:n}).cylinder(.5,1.2,8,0,2.35,0,e,{endRadius:.3}).leaves(.65,0,3.2,0,n,r,3).build(),T7=()=>new Z().cylinder(.75,.24,10,0,.85,0,0xffb81f,{axis:`x`,endColor:0xffe27a}).box(.3,.7,.22,0,.85,0,0xd98a00,{bottom:!0}).build(),E7=({cream:e})=>new Z().box(1.7,.34,.95,0,.9,0,3651692,{topColor:7332762,bottom:!0}).box(.42,.4,1,0,.9,0,e,{bottom:!0}).cylinder(.24,.42,8,.56,.9,0,2789202).cylinder(.24,.42,8,-.56,.9,0,2789202).build(),e9=()=>{let e=0xffc93c,t=new Z().box(2.2,1.7,2.2,0,1.5,0,9060320,{bottom:!0,topColor:0xb06bff,topScaleX:1.05,topScaleZ:1.05}).box(.5,1.76,2.32,0,1.5,0,e,{bottom:!0,topScaleZ:1.05}).box(2.32,1.76,.5,0,1.5,0,e,{bottom:!0,topScaleX:1.05});for(let n of[1,-1])t.cylinder(.42,.3,8,n*.45,2.75,0,e,{axis:`z`,endColor:0xffe27a});return t.build()},t9=({cream:e,dark:t})=>new Z().box(1.7,1,1.2,0,1,0,0xe8322f,{bottom:!0}).box(.3,.06,.86,0,1.52,0,e).box(.86,.06,.3,0,1.53,0,e).box(.6,.2,.16,0,1.6,-.46,t).build();function n9(e,t,n,r,i,{player:a,leaves:o},s=9){e.cylinder(i,i*.14,18,t,n+i*.07,r,0xd99a4e),e.cylinder(i*.86,i*.07,18,t,n+i*.17,r,a,{endRadius:i*.83,endColor:0xffd05a});for(let c=0;c<s;c++){let l=c*2.4,u=i*(.14+Math.sqrt(c/s)*.6),d=Math.cos(l)*u,f=Math.sin(l)*u;e.cylinder(i*.13,i*.04,8,t+d,n+i*.22,r+f,a),i<1||e.cylinder(i*.05,i*.05,5,t-f*.8,n+i*.22,r+d*.8,o[0][0])}}var r9=({player:e,cream:t,dark:n,wood:r})=>new Z().box(.14,1.5,1.7,0,.75,0,e,{topScaleZ:.6,bottom:!0}).box(.18,1.2,.95,.02,.8,0,t,{topScaleZ:.7,bottom:!0}).box(.14,.9,1.5,0,1.9,0,e,{topScaleZ:.8,bottom:!0}).cylinder(.52,.16,12,0,2.75,0,1578e4,{axis:`x`}).box(.2,.5,1.15,-.02,3.1,0,n,{topScaleZ:.7,bottom:!0}).cylinder(.3,.2,10,-.02,3.5,0,n,{axis:`x`}).box(.22,.12,.44,.04,2.56,0,e,{bottom:!0}).box(.2,.3,.3,.02,2,.95,1578e4,{bottom:!0}).box(.2,.3,.3,.02,2,-.95,1578e4,{bottom:!0}).box(.9,.16,.3,-.5,.08,0,r,{bottom:!0}).build();function i9(e){let{zip:t,zipTrim:n,dark:r,metal:i,cream:a}=e,o=new Z;for(let e of[.78,-.72])o.cylinder(.32,.2,9,e,.32,0,1314844,{axis:`z`}),o.cylinder(.16,.24,6,e,.32,0,i,{axis:`z`});return o.box(.9,.16,.44,.1,.42,0,t,{bottom:!0}).box(.22,.85,.46,.62,.8,0,t,{topShiftX:-.16}).box(.95,.42,.42,-.55,.72,0,t,{topScaleX:.9}).box(.12,.1,.9,.5,1.26,0,r,{bottom:!0}),_5(o,.76,1.1,0,.26,.2,c5),_5(o,-1.06,.74,0,.26,.12,l5),o.box(.36,.7,.5,-.26,1.28,0,r,{topShiftX:.12}).box(.6,.14,.14,.18,1.42,.3,r,{bottom:!0}).box(.6,.14,.14,.18,1.42,-.3,r,{bottom:!0}).cylinder(.27,.42,8,-.1,1.84,0,n,{endRadius:.18}).box(.1,.16,.34,.14,1.84,0,r),o.box(.78,.72,.84,-.94,1.3,0,n,{bottom:!0,topColor:a}).box(.8,.12,.86,-.94,1.5,0,t,{bottom:!0}),o.build()}function a9(e){let{zip:t,zipTrim:n,dark:r}=e,i=new Z;c9(i,e);for(let e of d5)i.box(1.5,.34,.12,-1.3,1.1,e*.84,t);return i.box(1.42,.08,1.5,-1.3,.98,0,r,{pattern:X.ribs}),i.cylinder(.42,.5,8,-1.3,1.2,0,n),i.build()}function o9({dark:e,metal:t,zipTrim:n}){return new Z().cylinder(.3,.26,8,0,.13,0,e).box(.7,.34,.5,0,.42,0,t,{bottom:!0}).box(.1,.62,.9,.36,.46,0,n,{bottom:!0,topScaleZ:.7}).cylinder(.11,1.5,6,1.05,.46,0,e,{axis:`x`}).cylinder(.16,.24,6,1.76,.46,0,t,{axis:`x`,endColor:0xffd36b}).build()}function s9(e){let{zip:t,zipTrim:n,dark:r,player:i}=e,a=new Z;c9(a,e),a.box(1.6,.16,1.72,-1.3,1.02,0,r,{pattern:X.ribs});for(let e of d5)a.box(1.7,.62,.1,-1.35,1.3,e*.86,n,{pattern:X.ribs});for(let e of[-.9,-1.75])for(let n of[.4,-.4])a.cylinder(.36,.3,8,e,1.26,n,t,{endRadius:.28}),a.cylinder(.12,.12,6,e,1.48,n,i,{glow:1});return a.build()}function c9(e,t){let{zip:n,zipTrim:r,dark:i}=t;p5(e,[[2.16,.78,.34,.9,.46,.88,.76,.8,.84],[1.95,.88,.28,.95,.44,.93,.82,.84,.92],[.8,.88,.26,.95,.44,.94,.92,.86,1],[-2,.88,.28,.95,.44,.93,.92,.86,1],[-2.16,.78,.36,.88,.48,.86,.84,.82,.92]],{body:n,skirt:i}),m5(e,{y:.98,front:.95,back:-.5,width:.84,roofY:1.6,roofFront:.42,roofBack:-.36,roofWidth:.7,sideWindows:1},n,t);for(let n of d5){for(let a of[1.33,-1.33])g5(e,a,n,i,.6,1.1),h5(e,a,n*.94,.45,t,r);_5(e,2.14,.66,n*.6,.34,.16,c5),_5(e,-2.14,.72,n*.62,.3,.16,l5),_5(e,.36,1.72,n*.4,.26,.16,0xfff3c0)}e.box(1,.04,.5,1.45,.98,0,r),e.box(.14,.3,1.7,2.22,.5,0,i,{bottom:!0})}function l9(e){let{zip:t,zipTrim:n,dark:r,metal:i,cream:a,player:o}=e,s=new Z;for(let e of d5)for(let t of[1.75,-1.75])s.cylinder(1.15,.95,12,t,1.15,e*1.55,1314844,{axis:`z`,pattern:X.ribs}),s.cylinder(.55,1.05,8,t,1.15,e*1.55,n,{axis:`z`}),s.box(.2,.9,.2,t*.7,1.55,e*.8,i,{topShiftX:.2});s.box(4.9,.4,1.5,0,1.75,0,r,{bottom:!0}),s.box(1.9,1.2,2.3,1.75,2.5,0,t,{topScaleX:.94,topScaleZ:.92,bottom:!0}),s.box(1.1,.95,2.05,1.45,3.5,0,t,{topScaleX:.7,topScaleZ:.86}),s.box(.1,.62,1.7,1.98,3.5,0,e.glass,{topShiftX:-.16,topScaleZ:.86}),s.box(.2,.7,1.6,2.72,2.4,0,i,{pattern:X.ribs});for(let e of d5){_5(s,2.74,2.75,e*.86,.4,.3,c5),_5(s,-2.82,2.3,e*.95,.3,.34,l5),s.cylinder(.15,2.2,6,.62,3.5,e*1.15,i,{endColor:r});for(let t=0;t<3;t++)s.box(.22,.3,.26,2.86,1.98,e*(.24+t*.36),a,{topScaleX:.3,bottom:!0})}return s.box(3.2,2.2,2.6,-1.15,3.05,0,n,{bottom:!0,topScaleX:.97,topScaleZ:.95,topColor:a}),s.box(3.24,.4,2.66,-1.15,2.4,0,t,{bottom:!0}),_5(s,1.2,4.1,0,1.4,.2,o),s.build()}function u9(e){let{zip:t,zipTrim:n,dark:r,metal:i,cream:a}=e,o=0xff8ccf,s=new Z;for(let t of d5)for(let i of[2.1,-2])g5(s,i,t,r,.9,1.6),h5(s,i,t*1.45,.7,e,n);s.box(6.6,.6,2.9,0,.85,0,t,{bottom:!0}),s.box(5,2.3,2.9,-.75,2.3,0,a,{topScaleX:.97,topScaleZ:.94,topColor:o}),s.box(1.7,1.2,2.8,2.45,1.75,0,a,{topScaleX:.9,topScaleZ:.94}),s.box(1.2,1,2.5,2.1,2.85,0,a,{topScaleX:.55,topShiftX:-.28,topScaleZ:.88}),s.box(.1,.7,2,2.68,2.8,0,e.glass,{topShiftX:-.25,topScaleZ:.88}),s.box(5.04,.3,2.96,-.75,1.5,0,o,{bottom:!0});for(let e of d5){s.box(2,.9,.08,-.9,2.5,e*1.44,r);for(let n=0;n<4;n++)s.box(.5,.14,.7,-1.65+n*.5,3.1,e*1.72,n%2?t:a,{bottom:!0});_5(s,3.32,1.5,+e,.4,.3,c5),_5(s,-3.3,1.3,e*1.1,.3,.34,l5)}return s.box(.24,.4,2.7,3.36,.8,0,i,{bottom:!0}),s.cylinder(.12,2.4,9,-1.9,4.1,0,0xd99a4e,{axis:`x`,endRadius:.85}),s.cylinder(.95,.5,10,-.5,4.1,0,o,{axis:`x`,endRadius:1.02}),s.cylinder(1.02,.55,10,0,4.1,0,o,{axis:`x`,endRadius:.72}),s.cylinder(.72,.4,10,.45,4.1,0,a,{axis:`x`,endRadius:.2}),s.cylinder(.26,.4,8,.8,4.1,0,e.player,{axis:`x`}),s.build()}var d9={oil:{color:0xc9a800,shine:0xfff3a0},ice:{color:0xff9ad5,shine:0xffffff}},f9=class extends T5{constructor(e,t){super(e,t);let n=new c1(t.shape(e.kind,()=>function(e){let t=new q(e.color),n=new q(e.shine),r=[],i=[],a=(e,t,n,a,o)=>{let s=r=>{let i=r/20*Math.PI*2,a=n*(1+Math.sin(i*3)*.09+Math.sin(i*5+1)*.06);return[e+Math.cos(i)*a,o,t+Math.sin(i)*a]};for(let n=0;n<20;n++){r.push(e,o,t,...s(n+1),...s(n));for(let e=0;e<3;e++)i.push(a.r,a.g,a.b)}};a(0,0,1,t,0),a(-.35,-.3,.26,n,.02);let o=new a_;return o.setAttribute(`position`,new vg(r,3)),o.setAttribute(`color`,new vg(i,3)),o}(d9[e.kind])),t.material(`oil`,()=>{let e=new __({opacity:.62,transparent:!0,depthWrite:!1});return e.vertexColors=!0,e}));n.position.y=.14,n.renderOrder=2,n.rotation.y=e.x*1.7+e.z,this.group.add(n)}update(e){super.update(e);let{age:t,staysFor:n,radius:r}=this.object;this.group.scale.setScalar(Math.max(.01,r*y(Math.min(t*4,(n-t)*1.5),0,1)))}},p9=class extends T5{constructor(e,t){super(e,t);let n=t.shape(`splat pizza`,e=>{let t=new Z;return n9(t,0,0,0,1.15,e,7),t.build()});this.group.add(t.createSolid(n))}},m9=class extends T5{constructor(e,t){super(e,t);let n=t.shape(`boomerang`,e=>{let t=new Z;return n9(t,0,0,0,1.3,e,7),t.build()});this.group.add(t.createSolid(n),t.createPool(`boomerang glow`,0xffc93c,.6,5))}update(e){super.update(e);let{isBurning:t,x:n,z:r}=this.object;if(!t||Math.random()>e.dt*30)return;let[i]=this.kit.style.palette.fire;this.kit.particles.puff(n,1.2,r,i,{spread:1,size:.5,seconds:.3,rise:2})}},h9=class extends T5{figure;constructor(e,t){super(e,t),this.figure=t.createSolid(t.shape(`cardboard mama`,r9)),this.group.add(this.figure,t.createPool(`mama glow`,0xffc93c,.5,9))}update(e){super.update(e);let{age:t,fallenFor:n,game:r}=this.object;this.group.rotation.y=-Math.PI/2;let i=y(t*6,.01,1);this.figure.scale.set(1,i,1),this.figure.rotation.z=n===null?Math.sin(e.now*7)*.07:-y(n*5,0,1.5),this.group.visible=!r.over}},g9=class extends T5{constructor(e,t){super(e,t);let n=t.shape(`nephew`,e=>i9({...e,zip:e.player,zipTrim:e.playerStripe}).scale(.85,.85,.85));this.group.add(t.createSolid(n))}update(e){super.update(e),this.group.visible=!this.object.game.player.wrecked}},_9=class extends E5{skidsAbove=1/0;constructor(e,t){super(e,t,t.shape(`parked car ${e.variant}`,t=>function(e,t){let{dark:n,cream:r,metal:i,containers:a}=e,o=e.parkedCars[t],s=new Z;if(p5(s,[[2.1,.76,.32,.86,.44,.84,.7,.76,.78],[1.9,.86,.26,.92,.42,.9,.76,.8,.86],[.8,.86,.24,.92,.42,.92,.86,.82,.95],[-1.9,.86,.26,.92,.42,.9,.86,.82,.95],[-2.1,.76,.34,.86,.46,.84,.8,.78,.88]],{body:o,skirt:n}),t===0){m5(s,{y:.94,front:.85,back:-2,width:.8,roofY:1.55,roofFront:.25,roofBack:-1.6,roofWidth:.66,sideWindows:2},o,e);for(let e of[.5,-.5])s.box(1.5,.05,.06,-.7,1.62,e,n);s.box(.9,.28,.8,-.8,1.76,0,a[2],{pattern:X.planks})}else if(t===1){m5(s,{y:.94,front:.85,back:-.5,width:.82,roofY:1.6,roofFront:.35,roofBack:-.4,roofWidth:.7,sideWindows:1},o,e),s.box(1.42,.06,1.5,-1.3,.97,0,n,{pattern:X.ribs});for(let e of d5)s.box(1.5,.3,.12,-1.3,1.08,e*.8,o);s.box(.1,.3,1.6,-2.02,1.08,0,o),s.box(.6,.45,.6,-1,1.2,.3,a[0],{pattern:X.planks}),s.cylinder(.28,.5,8,-1.6,1.22,-.3,a[1])}else t===2?(s.box(3.1,1.05,1.8,-.5,1.45,0,o,{topScaleX:.95,topScaleZ:.88}),m5(s,{y:.94,front:1.55,back:.9,width:.82,roofY:1.8,roofFront:1.05,roofBack:.7,roofWidth:.76,sideWindows:1},o,e),s.box(2.8,.18,1.84,-.6,1.3,0,r),s.box(.6,.18,.6,-.9,2.05,0,i,{pattern:X.ribs})):(m5(s,{y:.94,front:.75,back:-1.45,width:.81,roofY:1.48,roofFront:.2,roofBack:-1,roofWidth:.66,sideWindows:2},o,e),s.box(.26,.22,.7,-.35,1.58,0,e.windows[0],{glow:.8}));for(let t of d5){for(let n of[1.3,-1.3])g5(s,n,t,o,.54),h5(s,n,t*.88,.39,e);s.box(.08,.16,.34,2.08,.66,t*.56,r),s.box(.08,.16,.3,-2.1,.7,t*.58,0xa02828)}return s.build()}(t,e.variant)))}},v9=class extends T5{thing;constructor(e,t,n){super(e,t),this.thing=t.createSolid(n),this.group.add(this.thing)}update(e){super.update(e);let{age:t,staysFor:n,x:r}=this.object;this.thing.position.y=.3+Math.sin(e.now*4+r)*.25,this.thing.rotation.y=e.now*2+r,this.thing.scale.setScalar(Math.min(1,.3+t*4)),this.group.visible=n-t>3||Math.floor(e.now*8)%2==0}},y9=class extends v9{constructor(e,t){super(e,t,t.shape(`cash`,E7))}},b9=class extends v9{constructor(e,t){super(e,t,t.shape(`coin`,T7))}},x9=class extends v9{constructor(e,t){super(e,t,t.shape(`present`,e9)),this.group.add(t.createPool(`present pool`,0xb06bff,1,13))}},S9=class extends v9{constructor(e,t){super(e,t,t.shape(`repair kit`,t9)),this.group.add(t.createPool(`repair pool`,0xff5a4e,.6,7))}},C9=1314844,w9={x:-1.15,y:2.02};function T9(e){let{player:t,playerStripe:n,dark:r,metal:i}=e,a=new Z;eS(a,-1),p5(a,[[-.08,.28,.46,.34,.7,.32,.94,.26,1.02],[-.55,.42,.42,.58,.66,.52,.95,.34,1.06],[-1.2,.42,.48,.58,.72,.5,.98,.32,1.08],[-1.68,.2,.68,.3,.82,.26,.98,.18,1.04]],{body:t,skirt:t});for(let e of d5)a.box(.72,.12,.05,-.86,.74,e*.58,n,{bottom:!0});return _5(a,-1.7,.88,0,.36,.18,l5),a.box(.05,.2,.34,-1.6,.6,0,n),a.cylinder(.12,.85,7,-1.3,.36,.42,i,{axis:`x`,endColor:r}),a.box(1.1,.14,.66,.38,.42,0,t,{bottom:!0,topColor:r,topPattern:X.ribs}),a.box(.14,1,1,.86,.94,0,t,{bottom:!0,topShiftX:-.2,topScaleZ:.74}),a.box(.06,.96,.26,.97,.94,0,n,{bottom:!0,topShiftX:-.2}),a.box(.95,.14,.5,-.4,1.12,0,r,{topScaleX:.9}),tS(a,e),function(e,t){let{player:n,playerStripe:r,dark:i}=t,{x:a,y:o}=w9;e.box(.9,.08,.7,a,1.12,0,i,{bottom:!0}),e.box(1.12,.72,1.2,a,1.52,0,r,{bottom:!0}),e.box(1.18,.14,1.26,a,o-.07,0,n,{bottom:!0,topColor:r});for(let t of d5)e.box(.86,.16,.05,a,1.5,t*.61,0xffc93c,{glow:.55,bottom:!0});n9(e,a,o,0,.5,t,6)}(a,e),a.build()}function E9({player:e,playerStripe:t,dark:n,metal:r}){let i=new Z;eS(i,.28),i.box(1,.3,.38,.27,.86,0,e,{bottom:!0,topScaleX:.5,topScaleZ:.8}),i.box(.16,.8,.2,.06,1.12,0,r,{topShiftX:-.26}),i.box(.42,.3,.44,-.24,1.56,0,e,{bottom:!0,topScaleX:.8,topScaleZ:.8}),i.cylinder(.17,.12,9,.02,1.56,0,t,{axis:`x`,endColor:c5,glow:.7});for(let e of d5)i.cylinder(.06,.5,6,-.32,1.6,e*.45,n,{axis:`z`}),i.box(.2,.2,.24,-.32,1.61,e*.6,n,{bottom:!0}),i.box(.05,.36,.05,-.22,1.76,e*.42,r,{topShiftX:.06}),i.box(.07,.18,.26,-.16,1.98,e*.48,r);return i.build()}function eS(e,t){e.cylinder(.46,.27,11,t,.46,0,C9,{axis:`z`}),e.cylinder(.27,.31,7,t,.46,0,u5,{axis:`z`})}function tS(e,{player:t,playerStripe:n,dark:r,glass:i}){e.box(.5,.86,.72,-.22,1.6,0,n,{bottom:!0,topShiftX:.16,topScaleZ:.94}),e.box(.54,.12,.76,-.24,1.26,0,t,{bottom:!0});for(let t of d5)nS(e,[-.2,1.26,t*.2],[.48,1.2,t*.26],.15,3428474),e.box(.24,.68,.22,.5,.86,t*.26,3428474,{topShiftX:-.04}),e.box(.44,.15,.24,.56,.56,t*.26,r),nS(e,[-.04,1.9,t*.4],[.58,1.62,t*.54],.12,n);e.cylinder(.37,.4,10,0,2.3,0,t,{endRadius:.35}),e.cylinder(.35,.18,10,0,2.59,0,t,{endRadius:.2}),e.box(.1,.2,.5,.34,2.32,0,i,{bottom:!0}),e.box(.5,.05,.14,0,2.7,0,n)}function nS(e,t,n,r,i){let a=([e,t,n])=>[[e,t-r,n-r],[e,t-r,n+r],[e,t+r,n+r],[e,t+r,n-r]];e.skin([a(t),a(n)],()=>i,i)}var rS=1.2,iS=.6,aS=.3,oS=+rS;function sS(e,t){let{steering:n,sideways:r,nitroTime:i,nitro:a}=t,o=y(n*.1-r*.035,-.6,iS),s=aS*Math.sin(Math.PI*y(i/a.seconds,0,1)),c=Math.sin(s)*oS;e.scale.setScalar(rS),e.rotation.set(o,0,s),e.position.set((Math.cos(s)-1)*oS,c*Math.cos(o),c*Math.sin(o))}var cS=0xff3b30,lS=class extends E5{skidsAbove=5;smokePerSecond=46;backWheels=[[-oS,0]];steering;size=1;constructor(e,t){super(e,t,t.shape(`player`,T9),cS),this.steering=t.createAlwaysSeen(t.shape(`steering`,E9),cS),this.steering.position.x=.95,this.body.add(this.steering),this.addHeadlights(2,5)}update(e){super.update(e);let{object:t,body:n}=this,r=t.safeTime>0&&!t.wrecked&&Math.floor(e.now*14)%2==0;if(this.group.visible=!r,this.size+=((t.isGiant?2.1:1)*t.bodySize-this.size)*C(9,e.dt),this.group.scale.setScalar(this.size),t.wrecked)this.fallOver();else{sS(n,t);let r=t.wantedAngle===null?0:S(t.wantedAngle-t.angle);this.steering.rotation.y=-y(r,-.4,.4),this.blowSmoke(e)}}fallOver(){let e=y(this.object.wreckAge*3,0,1);this.body.rotation.set(1.35*e,0,0),this.body.position.set(0,.65*e,0)}blowSmoke({dt:e}){let{object:t,kit:n}=this,{x:r,z:i}=this.group.position,a=Math.cos(t.angle),o=Math.sin(t.angle);if(t.isNitroOn){let e=Math.random()<.5?5228799:0xffffff;n.particles.puff(r-a*2.2,.6,i-o*2.2,e,{spread:1.5,size:.7,seconds:.3,rise:.6})}let s=t.hits===1;if(t.hits<t.maxHits&&Math.random()<e*(s?22:8)){let e=s?n.style.palette.soot:n.style.palette.smoke;n.particles.puff(r-a*.9,1,i-o*.9,e,{spread:.8,size:.7,seconds:.8,rise:3.5})}}};function uS(e){let{policeLight:t,policeDark:n,dark:r,metal:i}=e,a=new Z;p5(a,[[2.16,.8,.32,.88,.42,.88,.72,.84,.78],[1.95,.88,.26,.94,.4,.92,.78,.84,.86],[.85,.88,.24,.95,.4,.94,.88,.84,.96],[-.1,.88,.24,.95,.4,.95,.9,.85,.98],[-1.1,.88,.24,.95,.4,.94,.9,.85,.98],[-1.98,.86,.28,.94,.42,.92,.86,.84,.94],[-2.18,.8,.34,.88,.46,.86,.78,.8,.86]],{body:n,skirt:r,doors:t}),m5(a,{y:.96,front:.86,back:-1.38,width:.83,roofY:1.5,roofFront:.3,roofBack:-.95,roofWidth:.68,sideWindows:2},t,e);for(let t of d5){for(let r of[1.33,-1.33])g5(a,r,t,n,.56),h5(a,r,t*.9,.41,e);_5(a,2.14,.64,t*.62,.36,.17,c5),_5(a,-2.16,.68,t*.62,.34,.18,l5),a.box(.12,.62,.1,2.36,.56,t*.42,r,{bottom:!0})}for(let e of[.42,.74])a.box(.1,.1,1.5,2.38,e,0,r,{bottom:!0});return a.box(.4,.09,1.3,-.3,1.55,0,r,{bottom:!0}),a.box(.12,.05,1.1,1.5,.93,0,i),a.box(.03,.6,.03,-1.5,1.25,.5,r),a.build()}function dS(e){let{policeLight:t,policeDark:n,dark:r,metal:i}=e,a=new Z;p5(a,[[2.32,.5,.26,.66,.34,.66,.44,.54,.5],[1.95,.84,.2,.94,.32,.9,.56,.74,.64],[1.2,.86,.18,.95,.32,.94,.68,.78,.78],[.6,.86,.18,.92,.32,.92,.74,.8,.86],[-.8,.86,.18,.94,.32,.96,.82,.8,.92],[-1.6,.86,.24,.98,.36,.98,.86,.78,.94],[-2.12,.76,.34,.9,.44,.88,.76,.74,.86]],{body:n,skirt:r}),m5(a,{y:.86,front:.95,back:-1.7,width:.78,roofY:1.26,roofFront:-.05,roofBack:-.75,roofWidth:.58,sideWindows:1},t,e);for(let t of d5)g5(a,1.35,t,n,.56,1.04),g5(a,-1.35,t,n,.62,1.1),h5(a,1.35,t*.9,.4,e),h5(a,-1.35,t*.95,.44,e),_5(a,2.02,.54,t*.66,.4,.09,c5),_5(a,-2.12,.66,t*.5,.6,.09,l5),a.box(2.2,.16,.04,-.1,.62,t*.97,3107839),a.box(.08,.26,.08,-1.95,1.04,t*.6,r);return a.face([[2.2,.55,.2],[2.2,.55,-.2],[.98,.83,-.2],[.98,.83,.2]],t,[0,1,0]),a.box(.34,.06,1.7,-1.98,1.19,0,n,{bottom:!0}),a.box(.3,.06,1.8,2.16,.2,0,i,{bottom:!0}),a.box(.3,.07,1.1,-.35,1.3,0,r,{bottom:!0}),a.build()}function fS(e){let{policeLight:t,policeDark:n,dark:r,metal:i}=e,a=new Z;p5(a,[[2.55,1,.4,1.12,.55,1.1,1,1.04,1.12],[2.2,1.1,.36,1.2,.52,1.18,1.15,1.08,1.28],[1.3,1.1,.34,1.2,.52,1.2,1.3,1.12,1.42],[-2.5,1.1,.34,1.2,.52,1.2,1.3,1.12,1.42],[-2.7,1.04,.42,1.14,.56,1.14,1.24,1.08,1.36]],{body:n,skirt:r,doors:n}),m5(a,{y:1.38,front:1.75,back:.3,width:1.1,roofY:2.2,roofFront:1.2,roofBack:.3,roofWidth:.98,sideWindows:1},n,e),a.box(3.1,1.25,2.34,-1.12,1.98,0,t,{topScaleX:.97,topScaleZ:.92}),a.box(3.12,.26,2.38,-1.12,1.62,0,n);for(let t of d5){for(let n of[1.55,-1.65])g5(a,n,t,r,.68,1.32),h5(a,n,t*1.14,.5,e);_5(a,2.56,.86,t*.76,.4,.22,c5),_5(a,-2.72,.95,t*.86,.26,.4,l5);for(let n of[-.3,-1.3])a.box(.55,.3,.06,n,2.12,t*1.13,e.glass);a.box(.4,.5,.16,2.72,.7,t*.55,r,{bottom:!0})}return a.box(.5,.75,2.3,2.95,.62,0,i,{topScaleX:.4,topShiftX:-.14,pattern:X.ribs,bottom:!0}),a.box(.7,.16,.7,-2,2.66,.4,i,{pattern:X.ribs}),a.box(.5,.12,1.7,.75,2.28,0,r,{bottom:!0}),a.build()}var pS={on:0xff3030,off:6952226,glow:0xff2a2a},mS={on:4885247,off:1780854,glow:3107839},hS=class extends e7{flashers;constructor(e,t,n,r){super(e,t,n,r.front),this.flashers=[this.addFlasher(`red`,pS,1,r),this.addFlasher(`blue`,mS,-1,r)];let i=t.createRoofText(`POLICE`,t.style.palette.policeDark,1.1,.44);i.position.set(r.signX,r.signY,0),i.scale.setScalar(r.size??1),this.body.add(i)}addFlasher(e,t,n,r){let{kit:i}=this,a=i.material(`${e} light`,()=>new __),o=new c1(i.shape(`lamp`,()=>new i0(.42,.26,.62)),a);o.scale.setScalar(r.size??1),o.position.set(r.lightBarX,r.lightBarY,n*r.lightSpread),this.addLight(o);let s=i.createPool(`${e} glow`,t.glow,.5,6.5);return s.position.z=n*2,this.addLight(s),{material:a,glow:s.material,colors:t}}update(e){super.update(e);let t=Math.floor(e.now*7)%2==0;this.flashers.forEach(({material:e,glow:n,colors:r},i)=>{let a=i===0===t;e.color.set(a?r.on:r.off),n.opacity=a?.75:.04})}},gS=class extends hS{constructor(e,t){super(e,t,t.shape(`patrol car`,uS),{lightBarX:-.3,lightBarY:1.7,lightSpread:.36,signX:-.76,signY:1.52,front:2.2})}},_S=class extends hS{constructor(e,t){super(e,t,t.shape(`interceptor`,dS),{lightBarX:-.35,lightBarY:1.44,lightSpread:.32,signX:1.55,signY:.76,front:2.3})}},vS=class extends hS{constructor(e,t){super(e,t,t.shape(`van`,fS),{lightBarX:.75,lightBarY:2.46,lightSpread:.5,signX:-.7,signY:2.63,front:3})}};function yS(e){let t=e.material(`charge strip`,()=>new __({color:0xff2a2a,transparent:!0,depthWrite:!1})),n=e.createFlat(t,40,3.6);return n.position.x=23,n}function bS(e,t,n){e.visible=t,e.material.opacity=.35+.25*Math.sin(n*24)}var xS=1.2,SS=class extends e7{strip;constructor(e,t){let n=t.shape(`hunter`,e=>dS({...e,policeLight:1775392,policeDark:920594,metal:0xff2f2f}).scale(xS,xS,xS));super(e,t,n,2.8),this.addLight(t.createPool(`hunter glow`,0xff1f1f,.95,11,9)),this.strip=yS(t),this.group.add(this.strip)}update(e){super.update(e);let{mood:t,wrecked:n,x:r,z:i,angle:a}=this.object;bS(this.strip,t===`aiming`&&!n,e.now),t===`dizzy`&&!n&&ES(this.kit,e.dt,r,2.4,i),t!==`charging`||n||Math.random()>e.dt*16||this.kit.particles.puff(r-Math.cos(a)*2.8,.7,i-Math.sin(a)*2.8,0xff4a2a,{spread:1.5,size:.65,seconds:.35,rise:.8})}},CS=1.5,wS=1.45,TS=class extends hS{strip;constructor(e,t){super(e,t,t.shape(`twin`,e=>uS({...e,policeLight:0xffc93c,policeDark:1775392}).scale(wS,wS,wS)),{lightBarX:-.3*wS,lightBarY:1.7*wS,lightSpread:.36*wS,signX:-.76*wS,signY:1.53*wS,front:2.2*wS,size:wS}),this.strip=yS(t),this.group.add(this.strip)}update(e){super.update(e);let{mood:t,wrecked:n,x:r,z:i}=this.object;bS(this.strip,t===`aiming`&&!n,e.now),t===`dizzy`&&!n&&ES(this.kit,e.dt,r,3.2,i)}};function ES({particles:e},t,n,r,i){Math.random()<t*20&&e.puff(n,r,i,0xffe08a,{spread:4,size:.5,seconds:.6,rise:2})}var eC=class extends hS{strip;constructor(e,t){super(e,t,t.shape(`chief`,e=>fS(e).scale(CS,CS,CS)),{lightBarX:.75*CS,lightBarY:2.46*CS,lightSpread:.5*CS,signX:-.7*CS,signY:2.64*CS,front:4.5,size:CS}),this.strip=yS(t),this.group.add(this.strip)}update(e){super.update(e);let{mood:t,wrecked:n,x:r,z:i}=this.object;bS(this.strip,t===`aiming`&&!n,e.now),t===`dizzy`&&!n&&ES(this.kit,e.dt,r,4.6,i)}},tC={hot:`#19d47e`,warm:`#ffc93c`,cool:`#ff8a1f`,cold:`#f0263c`},nC=16,rC=class extends T5{ring;customer=null;lights;heat=null;constructor(e,t){super(e,t);let n=e=>new __({opacity:e,transparent:!0,depthWrite:!1,side:2}),r=p.reach;this.ring=new c1(t.shape(`stop ring`,()=>new u0(r-.7,r,40).rotateX(-Math.PI/2)),t.material(`stop ring`,()=>n(.95)));let i=new c1(t.shape(`stop ground`,()=>new a0(r,40).rotateX(-Math.PI/2)),t.material(`stop ground`,()=>n(.25))),a=new c1(t.shape(`stop pillar`,()=>function(e){let t=new o0(e,e,nC,28,1,!0).translate(0,nC/2,0),{position:n}=t.attributes,r=[];for(let e=0;e<n.count;e++)r.push(1,1,1,n.getY(e)>1?0:.42);return t.setAttribute(`color`,new vg(r,4)),t}(r*.8)),t.material(`stop pillar`,()=>{let e=n(1);return e.vertexColors=!0,e}));if(this.ring.position.y=i.position.y=.15,this.ring.renderOrder=i.renderOrder=a.renderOrder=3,this.group.add(this.ring,i,a),this.lights=[this.ring,i,a].map(e=>e.material),e.kind!==`address`)return;let o=Math.abs(Math.round(e.x+e.z))%6;this.customer=t.createSolid(t.shape(`customer ${o}`,e=>u7(e,o))),this.customer.scale.setScalar(1.35),this.customer.position.set(e.door.x-e.x,0,e.door.z-e.z),this.customer.rotation.y=-Math.atan2(e.z-e.door.z,e.x-e.door.x),this.group.add(this.customer)}update(e){super.update(e);let{heat:t}=this.object.timer;if(t!==this.heat){this.heat=t;for(let e of this.lights)e.color.set(tC[t])}this.ring.scale.setScalar(1+Math.sin(e.now*5)*.05),this.customer&&(this.customer.position.y=Math.abs(Math.sin(e.now*7))*.9)}},iC=class extends T5{constructor(e,t){super(e,t),this.group.add(t.createSolid(t.shape(`pizza box`,l7)))}},aC=class extends T5{update(e){super.update(e);let{owner:t}=this.object,n=b(t.previousX,t.x,e.alpha),r=b(t.previousZ,t.z,e.alpha);this.group.position.set(n,0,r),this.group.visible=!t.wrecked}},oC=class extends aC{mount=new eh;part;constructor(e,t,n,r,i){super(e,t),this.part=n,n.position.set(r,i,0),this.mount.add(n),this.group.add(this.mount)}update(e){super.update(e);let{owner:t,angle:n}=this.object,r=t.previousAngle+S(t.angle-t.previousAngle)*e.alpha;this.group.rotation.y=-r,sS(this.mount,t),this.part.rotation.y=r-n}},sC=class extends oC{constructor(e,t){let n=t.createSolid(t.shape(`gun`,o9));n.scale.setScalar(.85),super(e,t,n,w9.x,w9.y)}},cC=class extends oC{constructor(e,t){super(e,t,t.createSolid(t.shape(`coil`,c7)),1.3,.98)}},lC=class extends aC{blades=[];update(e){super.update(e);let{kit:t,object:n}=this;for(this.group.rotation.y=0;this.blades.length<n.count;){let e=t.createSolid(t.shape(`saw blade`,s7));this.blades.push(e),this.group.add(e)}n.places.forEach((t,r)=>{this.blades[r].position.set(t.x-n.x,.85,t.z-n.z),this.blades[r].rotation.y=-e.now*18})}},uC=16,dC=class extends T5{ball;links=[];constructor(e,t){super(e,t);let{dark:n,metal:r}=t.style.palette;this.ball=t.createSolid(t.shape(`ball`,()=>new Z().leaves(1,0,0,0,n,r,3).build())),this.group.add(this.ball);let i=t.shape(`link`,()=>new d0(.24,.09,4,6).scale(1.35,1,1)),a=t.material(`link`,()=>new __({color:t.style.letterInk??r}));for(let e=0;e<uC;e++){let e=new c1(i,a);e.rotation.order=`YXZ`,this.links.push(e),this.group.add(e)}}update({alpha:e}){let{object:t}=this,{owner:n,radius:r}=t,i=b(t.previousX,t.x,e),a=b(t.previousZ,t.z,e);this.ball.position.set(i,r,a),this.ball.rotation.set(a*.7,0,-i*.7),this.ball.scale.setScalar(r);let o=t.hook.x-n.x+b(n.previousX,n.x,e),s=t.hook.z-n.z+b(n.previousZ,n.z,e),c=-Math.atan2(a-s,i-o);this.links.forEach((e,t)=>{let n=(t+.5)/uC,r=Math.sin(n*Math.PI)*.4;e.position.set(b(o,i,n),.8-r,b(s,a,n)),e.rotation.set(t%2?Math.PI/2:0,c,0)})}},fC=class extends e7{skidsAbove=1/0;constructor(e,t){super(e,t,t.shape(`scooter`,i9),0)}update(e){super.update(e),this.object.wrecked||(this.body.rotation.x=this.object.steering*.24)}},pC=class extends e7{gun;constructor(e,t){super(e,t,t.shape(`gun truck`,a9),2.2),this.gun=t.createSolid(t.shape(`gun`,o9)),this.gun.position.set(-1.3,1.45,0),this.group.add(this.gun)}update(e){super.update(e),this.gun.rotation.y=this.object.angle-this.object.aim}},mC=class extends e7{constructor(e,t){super(e,t,t.shape(`mine truck`,s9),2.2)}},hC=class extends e7{smokePerSecond=6;constructor(e,t){super(e,t,t.shape(`big zip`,l9),2.8);let n=t.createRoofText(`ZIP`,t.style.palette.zip,2.3,1.3);n.position.set(-1.15,4.2,0),this.body.add(n),this.group.add(t.createPool(`zip pool`,t.style.palette.zipTrim,.45,13))}},gC=class extends e7{constructor(e,t){super(e,t,t.shape(`ice cream van`,u9),3.6),this.group.add(t.createPool(`ice pool`,0xff9ad5,.4,13))}};function _C(e,t){return e instanceof ue?new lS(e,t):e instanceof ls?new _9(e,t):e instanceof Sn?new gS(e,t):e instanceof yn?new _S(e,t):e instanceof Cn?new vS(e,t):e instanceof vn?new SS(e,t):e instanceof pt?new eC(e,t):e instanceof cn?new TS(e,t):e instanceof tn?new fC(e,t):e instanceof hn?new pC(e,t):e instanceof xn?new mC(e,t):e instanceof ct?new hC(e,t):e instanceof rn?new gC(e,t):e instanceof dn?new t7(e,t):e instanceof bn?new n7(e,t):e instanceof an?new r7(e,t):e instanceof xt?new i7(e,t):e instanceof bi?new b9(e,t):e instanceof ne?new y9(e,t):e instanceof oc?new x9(e,t):e instanceof re?new S9(e,t):e instanceof Es?new rC(e,t):e instanceof nc?new iC(e,t):e instanceof ya?new dC(e,t):e instanceof ua?new sC(e,t):e instanceof va?new cC(e,t):e instanceof _a?new lC(e,t):e instanceof ot?new g7(e,t):e instanceof at?new m7(e,t):e instanceof mt?new h7(e,t):e instanceof Et?new f9(e,t):e instanceof Si?new p9(e,t):e instanceof ha?new m9(e,t):e instanceof ee?new h9(e,t):e instanceof yi?new g9(e,t):null}var vC=new Map([[pe,[v7]],[me,[y7]],[he,[function({containers:e,wood:t}){let n=new Z().box(1.4,1.2,1.4,0,.6,0,e[2],{pattern:X.planks});for(let e of[.66,-.66])for(let r of[.66,-.66])n.box(.18,1.26,.18,e,.63,r,t);for(let e of[.6,-.6])n.box(1.5,.12,.2,0,1.24,e,t);return n.build()}]],[ge,[function({stone:e,leaves:t,fire:n}){let r=new Z().box(1.7,.4,1.7,0,.2,0,e,{topScaleX:1.06,topScaleZ:1.06}).leaves(.85,-.2,.85,.1,t[1][0],t[1][1],2).leaves(.6,.45,.8,-.35,t[0][0],t[0][1],5);for(let e=0;e<5;e++){let t=Math.cos(e*2.4)*.55,i=Math.sin(e*2.4)*.5;r.box(.18,.18,.18,t,1.25+e%2*.15,i,n[e%3],{turn:e})}return r.build()}]],[ye,[b7]],[_e,[x7]],[ve,[0,1,2,3,4,5].map(e=>t=>S7(t,e))],[be,[C7]],[xe,[w7]]]),yC=260,bC=class{group=new eh;crowds=new Map;constructor(e){for(let[t,n]of vC){let r=n.map(t=>new xC(t(e.style.palette),e));this.crowds.set(t,r),this.group.add(...r.map(e=>e.group))}}update(e,{alpha:t},n,r){for(let e of this.crowds.values())for(let t of e)t.clear();for(let i of e.props){if(i.removed||i.distanceTo(n)>r)continue;let e=this.crowds.get(i.constructor);if(!e)throw Error(`PropField.ts has no shape for ${i.constructor.name}`);e[i.look%e.length].add(i,t)}for(let e of this.crowds.values())for(let t of e)t.show()}},xC=class{group=new eh;meshes;dummy=new Em;count=0;constructor(e,t){this.meshes=t.createCrowd(e,yC),this.dummy.rotation.order=`YXZ`,this.group.add(...this.meshes)}clear(){this.count=0}add(e,t){if(this.count===yC)return;let{x:n,y:r,z:i,angle:a,tilt:o,previousX:s,previousZ:c}=e;this.dummy.position.set(b(s,n,t),r,b(c,i,t)),this.dummy.rotation.set(0,-a,-o),this.dummy.updateMatrix(),this.meshes[0].setMatrixAt(this.count++,this.dummy.matrix)}show(){for(let e of this.meshes)e.count=this.count;this.meshes[0].instanceMatrix.needsUpdate=!0}},SC=(e,t)=>[16,8,0].reduce((n,r)=>n+(Math.min(255,Math.round((e>>r&255)*t))<<r),0);function CC(e,t,n,r,i,a=.035){let o=[];for(let i=0;i<9;i++){let s=i/9*Math.PI*2,c=r*(.7+e.random()*.45);o.push([t+Math.cos(s)*c*1.3,a,n+Math.sin(s)*c])}e.markings.face(o,i,[0,1,0])}function wC(e,t,n){let{random:r,palette:i,solid:a}=e,o=e=>(r()-.5)*e,s=r();if(s<.5){let r=e.pick([i.cream,i.fire[1],i.leaves[0][1]]);for(let i=0;i<4;i++)CC(e,t+o(2),n+o(2),.17,r,.06)}else if(s<.75)CC(e,t,n,1.4+r()*1.6,SC(i.grass,.9));else{let[e,o]=i.leaves[1];for(let i=0;i<3;i++)a.leaves(.26+r()*.14,t+i*.42,.12,n+i%2*.3,e,o,i)}}function TC(e,t,n){let{random:r,palette:i,solid:a,markings:o}=e,s=e=>(r()-.5)*e,c=r();if(c<.3){let a=r()*Math.PI,s=5+r()*8;for(let r of[-.85,.85])e.flat(o,t-Math.sin(a)*r,n+Math.cos(a)*r,s,.34,.035,SC(i.sand,.82),X.none,a)}else if(c<.55)CC(e,t,n,1.2+r()*2.2,SC(i.sand,c<.42?.9:1.08));else if(c<.8)for(let e=0;e<3;e++)a.box(.22+r()*.34,.2,.22+r()*.3,t+s(1.7),.1,n+s(1.7),i.stone,{turn:r()*3,topScaleX:.7,topScaleZ:.7});else for(let e=0;e<3;e++)a.box(.07,.62,.3,t+(e-1)*.2,.28,n+r()*.3,i.leaves[1][e%2],{turn:r()*3,topScaleZ:.1})}function EC(e,t,n,r){let{random:i,palette:a,markings:o}=e,s=e=>(i()-.5)*e,c=i();if(c<.2){if(![[-4,-2.4],[4,-2.4],[-4,2.4],[4,2.4]].every(([i,a])=>e.groundAt(t+i,n+a)===r&&e.isFree(t+i,n+a,2)))return;e.flat(o,t,n,2.5+i()*4.5,1.6+i()*2.4,.03,SC(a[r],.88))}else if(c<.42){let r=SC(a.road,.72);CC(e,t,n,.5+i()*.8,r),CC(e,t+1.2,n+.5,.25,r)}else if(c<.58)for(let r=0;r<5;r++)CC(e,t+s(3),n+s(3),.16,e.pick(a.leaves)[1],.06);else c<.66&&e.flat(o,t,n,.5,.36,.06,a.cream,X.none,i()*3)}function ew(e,t){t.kind===`planter`?tw(e,t):t.kind===`pumps`?nw(e,t):rw(e,t)}function tw(e,{x:t,z:n,width:r,depth:i}){let{solid:a,palette:o,lights:s}=e,[c,l]=o.leaves[1];a.box(r,.22,i,t,.11,n,o.kerb),a.box(r-.6,.12,i-.6,t,.22,n,o.wood);for(let e=0;e<9;e++)a.leaves(.26,t-3.6+e*.9,.34,n+(e%2?.5:-.45),c,l,e);e.raise({x:t,z:n,width:r,depth:i,height:.28}),s.push({x:t+1.2,z:n,color:0xffd08a,size:11})}function nw(e,{x:t,z:n,width:r,depth:i}){let{kerb:a,pavement:o}=e.palette;e.solid.box(r,.22,i,t,.11,n,a,{topColor:o}),e.raise({x:t,z:n,width:r,depth:i,height:.22})}function rw(e,{x:t,z:n,width:r}){let{solid:i,palette:a,lights:o}=e,s=r/2;e.pavement(t,n,r+7,r+7),i.cylinder(s,.42,16,t,.21,n,a.stone,{endColor:a.kerb}),i.cylinder(s-.6,.06,16,t,.44,n,a.water,{glow:.35}),e.raise({x:t,z:n,width:r*.86,depth:r*.86,height:.2,isWater:!0}),o.push({x:t,z:n,color:a.windows[1],size:22})}function iw(e,t){let{x:n,z:r,width:i,depth:a,height:o,wall:s,isShop:c,name:l,hasFront:u=!0}=t,{solid:d,palette:f}=e,p=f.trims[t.color%f.trims.length],m=f.roofs[t.color%f.roofs.length];d.box(i,o,a,n,o/2,r,s,{pattern:X.brick,topColor:m,topPattern:X.roof}),d.box(i+.24,.55,a+.24,n,.27,r,f.stone);for(let e of[1,-1])d.box(i+.3,.6,.45,n,o+.2,r+e*(a/2-.1),p),d.box(.45,.6,a-.5,n+e*(i/2-.1),o+.2,r,p);gw(e,t,p),aw(e,t),u&&c&&sw(e,t,p),u&&!c&&ow(e,t),l&&cw(e,t,l,p)}function aw(e,{x:t,z:n,width:r,depth:i,height:a}){let{solid:o,palette:s,random:c}=e;for(let l of[1,-1])for(let u=n-i/2+2;u<n+i/2-1;u+=3.4){let n=c()<.7?s.windowGlow:.1;o.box(.1,1.2,1.5,t+l*(r/2+.02),a*.62,u,e.pick(s.windows),{glow:n}),o.box(.24,.14,1.8,t+l*(r/2+.04),a*.62-.7,u,s.stone)}}function ow(e,{x:t,z:n,width:r,depth:i,height:a}){let{solid:o,palette:s,random:c}=e,l=n+i/2,u=Math.max(2,Math.floor(r/3.2)),d=(r-.8)/u;for(let n=0;n<u;n++){let i=t-r/2+.4+d*(n+.5),u=c()<.75?s.windowGlow:.1;o.box(1.5,1.4,.14,i,a*.6,l+.02,s.cream),o.box(1.2,1.1,.18,i,a*.6,l+.03,e.pick(s.windows),{glow:u}),o.box(1.7,.16,.4,i,a*.6-.75,l+.15,s.stone)}}function sw(e,{x:t,z:n,width:r,depth:i},a){let{solid:o,palette:s,random:c}=e,l=s.windowGlow,u=n+i/2,d=Math.max(2,Math.floor(r/3.2)),f=(r-.8)/d;for(let n=0;n<d;n++){let i=t-r/2+.4+f*(n+.5),p=e.pick(s.windows);if(n===Math.floor(d/2)){o.box(1.7,2.3,.16,i,1.35,u+.02,s.dark);for(let e of[-.38,.38])o.box(.68,1.9,.2,i+e,1.3,u+.03,p,{glow:l});e.flat(o,i,u+1.1,1.8,1,.16,a,X.planks)}else{o.box(f-.5,1.75,.16,i,1.5,u+.02,s.dark),o.box(f-.8,1.45,.2,i,1.5,u+.03,p,{glow:l}),o.box(.1,1.5,.26,i,1.5,u+.03,s.dark);for(let t of[-.2,.2])o.box(.5,.5+c()*.4,.05,i+t*f,1.1,u+.15,e.pick(s.containers))}}let p=Math.round((r-1)/.9),m=(r-1)/p;for(let e=0;e<p;e++){let n=t-(r-1)/2+e*m,i=n+m,c=e%2?s.cream:a,l=[[n,3,u],[i,3,u],[i,2.5,u+1.6],[n,2.5,u+1.6]],d=[[n,2.5,u+1.6],[i,2.5,u+1.6],[i,2.2,u+1.62],[n,2.2,u+1.62]];o.face(l,c,[0,1,.3]),o.face(d,c,[0,0,1])}o.box(r-1,.1,.1,t,2.98,u+.05,s.dark);for(let n of[-.32,0,.32])e.lights.push({x:t+r*n,z:u+2.4,color:e.pick(s.windows),size:9})}function cw(e,{x:t,z:n,width:r,depth:i,height:a},o,s){let{solid:c,palette:l}=e,u=n+i/2,d=Math.min(r*.62,2+o.length*1.25);for(let e of[1,-1])c.box(.16,1.8,.16,t+e*d*.36,a+1.1,u-1.3,l.dark);c.box(d+.4,2.45,.3,t,a+1.75,u-1.25,l.dark);let{board:f,letters:p}=e.style.signColors(s);e.signs.push({text:o,x:t,y:a+1.75,z:u-1.06,width:d,height:2.1,color:p,board:f})}var lw=({solid:e,palette:t},n,r,i)=>{e.box(2,1,1.5,n,r+.6,i,t.metal,{pattern:X.ribs,topColor:t.cream}),e.cylinder(.52,.12,8,n,r+1.16,i,t.dark),e.cylinder(.16,.16,6,n,r+1.2,i,t.metal),e.box(.16,.2,2.6,n+1.2,r+.2,i+.8,t.metal)},uw=(e,t,n,r)=>{let{solid:i,palette:a}=e;for(let e of[.8,-.8])for(let o of[.8,-.8])i.box(.16,1.3,.16,t+e,n+.65,r+o,a.dark);i.cylinder(1.25,1.7,9,t,n+2.1,r,e.pick(a.containers),{pattern:X.planks}),i.cylinder(1.4,.7,9,t,n+3.3,r,a.dark,{endRadius:.1})},dw=({solid:e,palette:t},n,r,i)=>{e.box(2.6,.5,1.7,n,r+.25,i,t.stone);for(let a of[-.62,.62])e.box(1.1,.1,1.4,n+a,r+.54,i,t.windows[0],{glow:t.windowGlow*.7})},fw=({solid:e,palette:t},n,r,i,a)=>{e.box(2.6,1.9,2.2,n,r+.95,i,t.stone,{topColor:a}),e.box(2.9,.18,2.5,n,r+1.95,i,a,{bottom:!0}),e.box(.9,1.4,.1,n-.3,r+.75,i+1.12,t.dark)},pw=({solid:e,palette:t},n,r,i)=>{e.box(.1,3.2,.1,n,r+1.6,i,t.dark);for(let a=0;a<3;a++)e.box(1.5-a*.4,.07,.07,n,r+2.1+a*.45,i,t.metal);e.box(.2,.2,.2,n,r+3.2,i,0xff3a3a,{glow:1})},mw=[lw,uw,dw,fw,pw,({solid:e,palette:t},n,r,i)=>{e.cylinder(.3,.9,7,n,r+.45,i,t.metal),e.cylinder(.48,.3,7,n,r+1,i,t.metal,{endRadius:.2}),e.cylinder(.22,.6,7,n+.9,r+.3,i+.3,t.metal)}],hw=[uw,fw,pw];function gw(e,{x:t,z:n,width:r,depth:i,height:a},o){let s=r-5,c=i-5;if(s<0||c<0)return;let l=[],u=new Set,d=Math.max(1,Math.round(r*i/40));for(let r=0;r<d*8&&l.length<d;r++){let r={x:t+(e.random()-.5)*s,z:n+(e.random()-.5)*c};if(l.some(e=>Math.hypot(e.x-r.x,e.z-r.z)<3.4))continue;let i=e.pick(mw);u.has(i)&&hw.includes(i)&&(i=lw),u.add(i),l.push(r),i(e,r.x,a,r.z,o)}}function _w(e,t){t instanceof is?function(e,t){let n=t.halfWidth*2,r=t.halfDepth*2,{walls:i}=e.palette;e.pavement(t.x,t.z+.6,n+4.4,r+5.4),iw(e,{x:t.x,z:t.z,width:n,depth:r,height:t.height,wall:i[t.color%i.length],color:t.color,isShop:!0,name:t.name}),t instanceof os&&xw(e,t)}(e,t):t instanceof as?vw(e,t):t instanceof cs?yw(e,t):t instanceof ss&&Sw(e,t)}function vw(e,{x:t,z:n,halfWidth:r,halfDepth:i,height:a,color:o}){let{houses:s}=e.palette,c=r*2,l=i*2;e.pavement(t,n+.4,c+2.4,l+3),iw(e,{x:t,z:n,width:c,depth:l,height:a,wall:s[o%s.length],color:o})}function yw(e,{x:t,z:n,halfWidth:r,halfDepth:i}){let{solid:a,markings:o,palette:s,random:c}=e,l=r*2,u=i*2;e.flat(o,t,n,l-1,u-1,.1,s.water);for(let r=0;r<22;r++){let r=1.5+c()*3,i=(c()-.5)*(l-r-3);e.flat(o,t+i,n+(c()-.5)*(u-3),r,.16,.14,s.cream)}for(let e of[1,-1])a.box(l,.7,1,t,.35,n+e*(i-.5),s.stone,{topColor:s.kerb}),a.box(1,.7,u-2,t+e*(r-.5),.35,n,s.stone,{topColor:s.kerb});let d=(e,r)=>a.box(.24,1.5,.24,t+e,.75,n+r,s.dark);for(let e of[1,-1]){for(let t=-r+.5;t<=r;t+=5)d(t,e*(i-.5));for(let t=-i+5;t<i-1;t+=4.5)d(e*(r-.5),t);for(let o of[1.05,1.5])a.box(l,.14,.14,t,o,n+e*(i-.5),s.paint),a.box(.14,.14,u,t+e*(r-.5),o,n,s.paint)}for(let[r,o]of[-15,0,15].entries())a.box(2.4,.2,7,t+o+5,.6,n-i+4.2,s.wood,{pattern:X.planks}),bw(e,t+o,n-i+4.6+r%2*1.5,r,r===1?1.35:1),r!==1&&bw(e,t+o*.8,n+6.5,r+1,1)}function bw({solid:e,palette:t},n,r,i,a){let o=(t,n,r,i,o,s,c={})=>e.box(t*a,n*a,r*a,i*a,o*a,0,s,c);e.at(n,r,i%2?.12:-.08),o(6.4,1,2.5,0,.6,t.containers[i%3],{topScaleX:1.08,topScaleZ:1.1,topColor:t.wood}),o(2.2,1.1,1.6,-.6,1.6,t.cream,{topScaleX:.85}),o(2.5,.14,1.9,-.6,2.2,t.trims[i%4]),o(.1,2.4,.1,1.2,2,t.dark),e.at()}function xw({solid:e,palette:t},{x:n,z:r,height:i,halfWidth:a}){for(let o of[1,-1]){let s=n+o*(a-6.5);e.cylinder(.5,1.2,8,s,i+.6,r,t.dark),n9(e,s,i+1.1,r,4.3,t)}}function Sw({solid:e,palette:t},n){let{containers:r,dark:i,cream:a}=t,{halfWidth:o,halfDepth:s,height:c}=n,l=o>s,u=Math.max(o,s)*2,d=Math.min(o,s)*2;e.at(n.x,n.z,n.angle+(l?0:Math.PI/2)),e.box(u,c-.15,d,0,c/2,0,r[n.color],{pattern:X.ribs});for(let t of[1,-1]){for(let n of[1,-1])e.box(.26,c,.26,n*(u/2-.1),c/2,t*(d/2-.1),i);e.box(u,.2,.2,0,c,t*(d/2-.1),i)}e.box(3,.05,d*.5,-u*.2,c-.03,0,a),n.color===1&&e.box(u*.55,1.6,d*.9,u*.16,c+.85,0,r[2],{pattern:X.planks}),e.at()}var Cw=class{style;block;obstacles;solid=new Z;ground=new Z;markings=new Z;signs=[];lights=[];raised=[];random;constructor(e,t,n){this.style=e,this.block=t,this.obstacles=t.obstacles,this.random=T(n),this.solid.longestEdge=8,this.markings.longestEdge=3.5,this.addGround(),function(e){let{markings:t,palette:n}=e,r=(r,i,a,o)=>e.flat(t,r,i,a,o,.05,n.paint);for(let e=-27;e<29;e+=7)r(e,38,3,.26),r(38,e,.26,3);for(let e=0;e<6;e++)r(34.4+e*1.45,27,.75,3.4),r(27,34.4+e*1.45,3.4,.75);let i=1;for(let a of e.block.islands.filter(e=>e.kind===`planter`))for(let o of[-1,1])for(let s=0;s<=5;s++){let c=a.x-7.6+s*3.04,l=a.z+o*4.4;r(c,l,.17,5.4),s!==5&&(i%6==0&&e.flat(t,c+1.5,l,2.6,4.9,.045,n.trims[3]),e.signs.push({text:String(i++),x:c+1.52,y:.08,z:a.z+o*6.1,width:1.5,height:1.1,color:n.paint}))}for(let[e,r]of[[34,-12],[9,41]])t.cylinder(.62,.03,10,e,.06,r,n.dark),t.cylinder(.46,.03,10,e,.07,r,n.metal)}(this),function(e){let{random:t}=e;for(let n=0;n<110;n++){let n=(t()-.5)*72,r=(t()-.5)*72;if(!e.isFree(n,r,3.5))continue;let i=e.groundAt(n,r);i===`grass`?wC(e,n,r):i===`sand`?TC(e,n,r):EC(e,n,r,i)}}(this);for(let e of t.islands)ew(this,e);for(let e of this.obstacles)_w(this,e)}get palette(){return this.style.palette}pick(e){return e[Math.floor(this.random()*e.length)]}flat(e,t,n,r,i,a,o,s=X.none,c=0){let l=Math.cos(c),u=Math.sin(c),d=(e,r)=>[t+e*l-r*u,a,n+e*u+r*l],f=r/2,p=i/2;e.face([d(-f,-p),d(f,-p),d(f,p),d(-f,p)],o,[0,1,0],{pattern:s})}raise(e){this.raised.push(e)}pavement(e,t,n,r){let{kerb:i,pavement:a}=this.palette;this.solid.box(n,.14,r,e,.07,t,i,{topColor:a,topPattern:X.paving}),this.raise({x:e,z:t,width:n,depth:r,height:.14})}groundAt(e,t){return Math.max(Math.abs(e),Math.abs(t))<27?this.block.ground:`road`}isFree(e,t,n){return!this.obstacles.some(r=>r.contactWith(e,t,n))&&!this.block.islands.some(r=>Math.abs(e-r.x)<r.width/2+n&&Math.abs(t-r.z)<r.depth/2+n)}addGround(){let{palette:e,block:t}=this;this.ground.longestEdge=6.4,this.flat(this.ground,0,0,76,76,0,e.road,X.asphalt),this.ground.longestEdge=3;let n={carPark:X.asphalt,grass:X.grass,sand:X.sand,pavement:X.paving};this.flat(this.ground,0,0,60,60,.02,e[t.ground],n[t.ground]);for(let t of[-1,1])for(let n of[-22,0,22])this.solid.box(13,.1,.5,n,.05,t*60/2,e.kerb),this.solid.box(.5,.1,13,t*60/2,.05,n,e.kerb)}},ww=class{group=new eh;raised;style;kit;constructor(e,t,n,r,i){this.style=e,this.kit=t;let a=new Cw(e,r,i);this.raised=a.raised;let o=a.solid.build(),s=new c1(a.ground.build(),n),c=new c1(a.markings.build(),t.surface);s.receiveShadow=c.receiveShadow=!0,this.group.add(s,c,t.createSolid(o));for(let e of a.signs)this.addSign(e);if(e.streetLight)for(let{x:t,z:n,color:r,size:i}of a.lights)this.addLight(t,n,r,e.streetLight,i,i);e.hasReflections&&this.addReflection(o)}addSign(e){let{style:t}=this,{text:n,color:r,board:i,width:a,height:o}=e,s=i===void 0,c=o5({text:n,color:r,board:i,width:a,height:o,font:t.font,pixelated:t.pixelSize>0,ink:s?void 0:t.letterInk}),l=new __({map:c,transparent:s,depthWrite:!s,opacity:s?.8:1}),u=new c1(new l0(a,o,Math.ceil(a/3),Math.ceil(o/3)),l);u.position.set(e.x,e.y,e.z),this.group.add(u),s?(u.rotation.x=-Math.PI/2,u.renderOrder=2):t.hasReflections&&this.addSignReflection(e,u,c)}addSignReflection(e,t,n){let r=new c1(t.geometry,new __({map:n,side:2}));r.scale.y=-1.5,r.position.set(e.x,-e.y*.8,e.z+2.6),this.group.add(r),this.addLight(e.x,e.z+6,e.color,.3,e.width*2.2,15)}addLight(e,t,n,r,i,a){let o=this.kit.createPool(`town light ${n} ${r}`,n,r,i,a);o.position.set(e,.17,t),this.group.add(o)}addReflection(e){let t=new c1(e,new __({vertexColors:!0,side:2,color:0x9aa0ff}));t.scale.y=-1,this.group.add(t)}},Tw=[...ws,...Cs],Ew=class{group=new eh;originals=new eh;built=new Map;raised=new Map;shown=new Map;ground;style;kit;constructor(e,t){this.style=e,this.kit=t,this.ground=e.createGround(),this.originals.visible=!1,this.group.add(this.originals)}raisedAt(e,t){for(let n of this.shown.keys()){let r=e-n.x,i=t-n.z;if(Math.max(Math.abs(r),Math.abs(i))>38)continue;let a=this.raised.get(this.keyOf(n.constructor,n.look))??[],o=null;for(let e of a)Math.abs(r-e.x)<e.width/2&&Math.abs(i-e.z)<e.depth/2&&(!o||e.height>o.height)&&(o=e);return o}return null}update({world:e},t,n){for(let[t,n]of this.shown)e.near.has(t)||(this.group.remove(n),this.shown.delete(t));for(let r of e.near){let i=fc(t,r)<n,a=this.shown.get(r);i&&!a&&(a=this.original(r.constructor,r.look,e.game).clone(),a.position.set(r.x,0,r.z),a.updateMatrix(),this.shown.set(r,a),this.group.add(a)),a&&(a.visible=i)}}buildOneNear({world:e},t,n){for(let r of e.near){let i=r.constructor;if(!(fc(t,r)>n||this.built.has(this.keyOf(i,r.look))))return this.original(i,r.look,e.game),!0}return!1}prepareNext(e){let{world:t,player:n}=e,r=[...[...t.near].sort((e,t)=>fc(n,e)-fc(n,t)).map(e=>({Kind:e.constructor,look:e.look})),...Tw.flatMap(e=>Array.from({length:2},(t,n)=>({Kind:e,look:n})))].find(({Kind:e,look:t})=>!this.built.has(this.keyOf(e,t)));return r&&this.original(r.Kind,r.look,e),r!==void 0}keyOf(e,t){return`${Tw.indexOf(e)} ${t}`}original(e,t,n){let r=this.keyOf(e,t),i=this.built.get(r);if(i)return i;let a=new e(n,0,0,t);a.layOut();let o=new ww(this.style,this.kit,this.ground,a,11+this.built.size);return(i=o.group).traverse(e=>{e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.updateMatrix()}),this.originals.add(i),this.built.set(r,i),this.raised.set(r,o.raised),i}},eT=85,tT=class{camera=new S8;gl;pixelRatio=Math.min(devicePixelRatio,2);slowTime=0;noise=0;isPixelated=!1;isWarm=!1;compiling=null;isStale=!0;scene=new ch;sun=new oy;kit;particles;rings;lightning;debris;props;town;effects=[];lens=null;models=new Map;constructor(e){J.project_vertex=`
    vec4 mvPosition = vec4(transformed, 1.);
    #ifdef USE_BATCHING
      mvPosition = batchingMatrix * mvPosition;
    #endif
    #ifdef USE_INSTANCING
      mvPosition = instanceMatrix * mvPosition;
    #endif
    vec4 onPlanet = modelMatrix * mvPosition;
    if (projectionMatrix[3][3] == 0.) {
      const float RADIUS = ${82 .toFixed(1)};
      vec2 top = cameraPosition.xz - vec2(0., cameraPosition.y * ${(1/Math.tan(v8)).toFixed(6)});
      vec2 way = onPlanet.xz - top;
      float far = max(length(way), .0001);
      float turn = min(far / RADIUS, 2.6);
      float height = RADIUS + onPlanet.y;
      onPlanet.xz = top + way * (sin(turn) * height / far);
      onPlanet.y = cos(turn) * height - RADIUS;
    }
    mvPosition = viewMatrix * onPlanet;
    gl_Position = projectionMatrix * mvPosition;`,J.colorspace_fragment=`gl_FragColor = sRGBTransferOETF(gl_FragColor);`,this.gl=new _8({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.gl.shadowMap.enabled=!0,this.gl.debug.checkShaderErrors=!1,addEventListener(`resize`,()=>this.resize())}setStyle(e){this.disposeScene(),this.scene=new ch,this.scene.background=new q().setHex(e.palette.sky,lf),this.addLights(e),this.particles=new lx(e),this.rings=new _x(e),this.lightning=new px;let t=new bx(e);this.kit=new s5(e,this.particles,t),this.debris=new ox(this.kit),this.effects=[this.particles,t,new gx(e),this.rings,this.lightning,this.debris,...e.createExtras()];for(let e of this.effects)this.scene.add(e.group);this.props=new bC(this.kit),this.scene.add(this.props.group),this.town=new Ew(e,this.kit),this.kit.raisedAt=(e,t)=>this.town.raisedAt(e,t),this.scene.add(this.town.group),this.lens=new Ex(e),this.gl.shadowMap.type=e.shadowType,this.gl.domElement.style.imageRendering=e.pixelSize>0?`pixelated`:``,this.isPixelated=e.pixelSize>0,this.scene.traverse(nT),this.resize(),this.gl.domElement.style.background=`#${e.palette.sky.toString(16).padStart(6,`0`)}`,this.isWarm=!1}startGame(e){for(let e of this.models.values())e&&this.scene.remove(e.group);this.models.clear();for(let e of this.effects)e.reset();this.camera.jumpTo(e.player.x,e.player.z)}draw(e,t){if(!this.warmUp(e,t))return;this.isStale=!1,this.updateModels(e,t);for(let n of this.effects)n.update(e,t);this.camera.update(e,t.dt),this.noise=Math.max(0,this.noise-t.dt*4);let{x:n,z:r}=this.camera.target;this.town.update(e,this.camera.target,eT),this.props.update(e,t,this.camera.target,eT),this.sun.target.position.set(n,0,r),this.sun.position.set(n-52,62,r+34),this.lens?.render(this.gl,this.scene,this.camera.camera)}warmUp(e,t){if(this.compiling)return!1;if(this.isWarm)return!0;if(this.town.buildOneNear(e,this.camera.target,eT))return!1;this.town.update(e,this.camera.target,eT),this.updateModels(e,t);let n=this.lens.compile(this.gl,this.scene,this.camera.camera).then(()=>{this.compiling===n&&(this.compiling=null)});return this.compiling=n,this.isWarm=!0,!1}prepare(e){this.isWarm&&!this.compiling&&this.town.prepareNext(e)}handle(e){let{x:t,z:n}=e,r={count:12,spread:9,size:.6,seconds:.6,rise:6,gravity:12};switch(e.type){case`wreck`:this.particles.explosion(t,n,e.isBoss?2.4:this.quieter()),e.isBoss&&this.camera.shake(.8),e.isBoss&&this.rings.start(t,n,26);break;case`blast`:this.particles.explosion(t,n,e.radius/9*this.quieter()),this.rings.start(t,n,e.radius);break;case`lightning`:this.lightning.strike(e.path);break;case`playerHit`:this.particles.puff(t,1,n,0xff5a4e,r),this.camera.shake(1);break;case`bump`:e.force>5&&this.particles.sparks(t,n,e.force);break;case`smashed`:this.debris.scatter(e.prop,e.velocityX,e.velocityZ,e.isGone?1:.6);break;case`shockwave`:this.rings.start(t,n,e.radius);break;case`money`:this.particles.puff(t,1.2,n,6280845,{...r,count:5});break;case`spill`:this.particles.puff(t,1.4,n,6280845,{...r,count:Math.min(16,5+e.notes)});break;case`delivered`:case`backAtShop`:this.particles.puff(t,1.4,n,1692798,{...r,count:22,spread:14,rise:10}),this.rings.start(t,n,14);break;case`secret`:this.particles.puff(t,1.4,n,0xb06bff,{...r,count:26,spread:16,rise:11}),this.rings.start(t,n,18);break;case`repair`:this.particles.puff(t,1.2,n,0xffffff,r)}}quieter(){return this.noise=Math.min(8,this.noise+1),Math.max(.35,1.1-this.noise*.2)}updateModels(e,t){for(let n of e.objects){if(!this.models.has(n)){let e=_C(n,this.kit);this.models.set(n,e),e?.group.traverse(nT)}let e=this.models.get(n);e&&(n.distanceTo(this.camera.target)>eT?this.scene.remove(e.group):(e.group.parent||this.scene.add(e.group),e.update(t)))}for(let[e,t]of this.models)e.removed&&(t&&this.scene.remove(t.group),this.models.delete(e))}addLights({palette:e}){let{sun:t,sunStrength:n,skyLight:r,groundLight:i,ambientStrength:a}=e;this.sun=new oy(t,n),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1536,1536),this.sun.shadow.bias=-.0016,this.sun.shadow.normalBias=.03,Object.assign(this.sun.shadow.camera,{left:-44,right:44,top:60,bottom:-60,near:1,far:220}),this.scene.add(this.sun,this.sun.target,new vv(r,i,a))}resize(){let e=this.isPixelated?1:this.pixelRatio;this.gl.setPixelRatio(e),this.gl.setSize(innerWidth,innerHeight,!1),this.lens?.resize(innerWidth*e,innerHeight*e),this.camera.resize(innerWidth,innerHeight),this.isStale=!0}watchSpeed(e){this.slowTime=e>.022?this.slowTime+e:Math.max(0,this.slowTime-e),this.slowTime<1.5||this.pixelRatio<=1||this.isPixelated||(this.pixelRatio=Math.max(1,this.pixelRatio-.35),this.slowTime=0,this.resize())}disposeScene(){this.models.clear(),this.lens?.dispose(),this.kit?.dispose(),this.scene.traverse(e=>{(e instanceof _v||e instanceof y1)&&e.dispose();let{geometry:t,material:n}=e;t?.dispose();for(let e of[n].flat()){if(!e)continue;let{map:t}=e;t&&!i5.has(t)&&t.dispose(),e.dispose()}})}};function nT(e){e.frustumCulled=!1}var rT=`
varying vec2 vSurface;
varying vec3 vPlace;
varying vec3 vFacing;

float randomAt(vec2 p) { return fract(sin(dot(floor(p), vec2(12.9898, 78.233))) * 43758.5453); }

float softNoise(vec2 p) {
  vec2 f = fract(p);
  f = f * f * (3. - 2. * f);
  float top = mix(randomAt(p), randomAt(p + vec2(1, 0)), f.x);
  float bottom = mix(randomAt(p + vec2(0, 1)), randomAt(p + vec2(1, 1)), f.x);
  return mix(top, bottom, f.y);
}

// where we are on the face we are drawing, in metres
vec2 placeOnFace() {
  vec3 a = abs(vFacing);
  return a.y > .6 ? vPlace.xz : a.x > a.z ? vPlace.zy : vPlace.xy;
}

// 1 where the pattern has a line, 0 between the lines. The numbers are PATTERN in ShapeBuilder.ts.
float lines(int pattern, vec2 p) {
  if (pattern == 1) {                                                           // brick
    float row = floor(p.y / .42);
    return max(step(fract(p.y / .42), .15), step(fract(p.x / 1.05 + .5 * mod(row, 2.)), .07));
  }
  if (pattern == 2) return step(fract(p.x / .62), .42);                         // ribs
  if (pattern == 3) return max(step(fract(p.x / 3.1), .035), step(fract(p.y / 3.1), .035));     // roof
  if (pattern == 4) return step(fract(p.y / .4), .12);                          // planks
  if (pattern == 5) return max(step(fract(p.x / 1.5), .05), step(fract(p.y / 1.5), .05));       // paving
  if (pattern == 6) {                                                           // asphalt: thin cracks
    vec2 q = p * .16;
    float crack = abs(softNoise(q + softNoise(q * 3.) * .9) - .5);
    return step(crack, .006) * step(.64, softNoise(p * .07));
  }
  if (pattern == 7) return step(.93, randomAt(p * vec2(3.2, 1.6))) * step(fract(p.x * 3.2), .3);  // grass
  if (pattern == 9) {                                                           // sand
    vec2 q = p * 1.7;
    return step(.84, randomAt(q)) * step(.5, softNoise(p * .23)) * step(length(fract(q) - .5), .22);
  }
  return 0.;
}`;function iT({key:e,pattern:t,light:n,transparent:r=!1,isGround:i=!1}){let a=new x0({vertexColors:!0,transparent:r});return a.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 surface;
varying vec2 vSurface;
varying vec3 vPlace;
varying vec3 vFacing;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSurface = surface;
vFacing = normal;
vPlace = ${i?`(modelMatrix * vec4(position, 1.)).xyz`:`position`};`),e.fragmentShader=`${rT}
${e.fragmentShader}`.replace(`#include <color_fragment>`,`#include <color_fragment>
        vec2 at = placeOnFace();
        int pattern = int(vSurface.y + .5);
        { ${t}
        }`).replace(`#include <opaque_fragment>`,`{
          float brightness = dot(reflectedLight.directDiffuse, vec3(1.)) / max(dot(diffuseColor.rgb, vec3(1.)), .01);
          ${n}
        }
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>i?`${e} ground`:e,a}var aT=class{shadowType=1;pixelSize=0;letterInk=void 0;streetLight=0;hasReflections=!1;ringColor=0xffffff;createSurface(){return iT({key:this.id,pattern:this.patternCode,light:this.lightCode})}createGround(){let{id:e,patternCode:t,lightCode:n}=this;return iT({key:e,pattern:t,light:n,isGround:!0})}createOutline(){return null}createGlow(e,t){return new __({color:e,opacity:t,map:t5,transparent:!0,depthWrite:!1,blending:2})}createHeadlight(){let e=this.createGlow(0xffe0a8,this.palette.headlights);return e.map=r5,e}createPuffShape(){return new c0(1,0)}createPuffMaterial(){return new __}signColors(e){return{board:e,letters:this.palette.cream}}createExtras(){return[]}},oT=1709092,sT=[new class extends aT{id=`comic`;title=`Comic ink`;font=`Bangers`;letterInk=oT;ringColor=oT;palette={sky:9426670,sun:0xffffff,sunStrength:3.9,skyLight:0xffffff,groundLight:0xffffff,ambientStrength:0,road:0xb9b4c9,carPark:0xa7a2bd,sand:0xe3c78f,grass:0xa6d466,water:3522528,pavement:0xf6ecd6,kerb:0xffffff,paint:0xfffdf4,walls:[0xffc933,2472102,0xff9db0,7113983],trims:[0xff5a36,0xff4f8b,8011728,0xffd84a],roofs:[0xf3dcae,0xd9f0e6,0xffdfe4,0xd5dcff],houses:[0xffb35c,8376772,0xffe08a,0xc9b2ff,0xff9f8a,0x9fd6ff],windows:[0xbff0ff,0xfff6c9],windowGlow:.25,leaves:[[4170573,8835162],[3116907,7326090],[0xf08a24,0xffc04a]],wood:9064244,containers:[0xff7a3c,3123158,0xffd23f],cream:0xfff2d8,metal:0xc9d2de,dark:3814224,stone:0xefe3cf,player:0xff2438,playerStripe:0xfff6e6,policeLight:0xffffff,policeDark:2761792,zip:8077284,zipTrim:0xc6ff3d,army:8359754,parkedCars:[3782601,0xffb12e,9399264,7324779],glass:4874124,headlights:0,smoke:0xffffff,fire:[0xff7a1f,0xffd23f,0xff3b30],soot:4866656,skidMarks:oT,skidStrength:.62};patternCode=`
    bool isWall = pattern == 1 || pattern == 3 || pattern == 5;
    float drawn = isWall ? step(.56, softNoise(at * .33)) : 1.;
    float strength = pattern == 2 ? .16 : pattern == 7 ? .3 : .5;
    diffuseColor.rgb *= 1. - lines(pattern, at) * drawn * strength * (1. - vSurface.x);
    if (pattern == 6) diffuseColor.rgb *= 1. - .07 * step(.62, softNoise(at * .11));
  `;lightCode=`
    float facingSun = max(0., dot(normal, directionalLights[0].direction)) * directionalLights[0].color.r * RECIPROCAL_PI;
    float inSun = smoothstep(.42, .58, brightness / max(facingSun, .001));
    float tone = clamp((facingSun - .1) / .52, 0., 1.);
    vec2 cell = fract(mat2(.7071, -.7071, .7071, .7071) * at * 2.6) - .5;
    float dotSize = (1. - tone) * .74;
    float edge = fwidth(length(cell)) + .02;
    float dots = facingSun < .1 ? 0. : tone >= 1. ? 1. : smoothstep(dotSize - edge, dotSize + edge, length(cell));
    vec3 base = diffuseColor.rgb;
    outgoingLight = mix(base * vec3(.42, .36, .66), base, max(dots * inSun, vSurface.x));
  `;createOutline(){return function(e,t){let n=new __({color:e,side:1});return n.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 outward;
${e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed += outward * ${t.toFixed(3)};`)}`},n.customProgramCacheKey=()=>`outline${t}`,n}(oT,.1)}createGlow(e,t){let n=super.createGlow(e,t);return n.map=n5,n.blending=1,n}createPuffShape(){return new c0(1,1)}}],cT={get best(){return Number(localStorage.getItem(`best-money`)??0)},set best(e){localStorage.setItem(`best-money`,String(e))},get bestLevel(){return Number(localStorage.getItem(`best-level`)??0)},set bestLevel(e){localStorage.setItem(`best-level`,String(e))},get secrets(){return JSON.parse(localStorage.getItem(`secrets`)??`[]`)},addSecret(e){localStorage.setItem(`secrets`,JSON.stringify([...new Set([...cT.secrets,e])]))},get extraLives(){return+!!localStorage.getItem(`installed`)},rememberInstalled(){localStorage.setItem(`installed`,`yes`)},get styleId(){return localStorage.getItem(`look`)??``},set styleId(e){localStorage.setItem(`look`,e)}};function Q(e){let t=document.getElementById(e);if(!t)throw Error(`index.html has no #${e}`);return t}function lT(e,t=``,...n){let r=document.createElement(e);return r.className=t,r.append(...n),r}function uT(e,t,...n){let r=lT(`button`,e,...n);return r.type=`button`,r.addEventListener(`click`,t),r}var dT=24,fT=380,pT=20,mT=class{element=Q(`next`);boxes=Q(`next-boxes`);marks=Q(`marks`);flying=0;coins=0;shown=``;reset(){this.flying=this.coins=0,this.element.classList.remove(`full`)}update(e,t){let{price:n,chosen:r}=e,i=Math.min(n,e.saved),a=e.offer?n:Math.max(0,i-this.flying),o=`${a}/${n}/${r.length}`;if(o===this.shown)return;this.shown=o,Q(`next-number`).textContent=String(r.length+1),Q(`next-left`).textContent=a<n?`$${(n-a)*t} to your first card`:`New card!`,this.element.classList.toggle(`in-words`,r.length===0);let s=Math.min(n,pT),c=Math.floor(a/n*s);for(;this.boxes.childElementCount>s;)this.boxes.lastElementChild.remove();for(;this.boxes.childElementCount<s;)this.boxes.append(lT(`i`));[...this.boxes.children].forEach((e,t)=>e.classList.toggle(`on`,t<c))}celebrate(){this.flying=0,this.element.classList.add(`full`)}calmDown(){this.element.classList.remove(`full`)}collect(e,t){let n=Math.min(t,6,dT-this.coins);for(let r=0;r<n;r++){let i=Math.floor(t/n)+ +(r<t%n);this.fly(e,i,r*45)}}fly(e,t,n){let r=(this.boxes.querySelector(`i:not(.on)`)??this.boxes).getBoundingClientRect(),i=lT(`div`,`coin`);this.marks.append(i),this.flying+=t,this.coins++;let a=(Math.random()-.5)*120,o=(e,t,n)=>({transform:`translate(${e}px, ${t}px) scale(${n})`}),s=i.animate([o(e.x,e.y,.6),{...o((e.x+r.x)/2+a,(e.y+r.y)/2,1.25),offset:.5},o(r.x+r.width/2,r.y+r.height/2,.7)],{duration:fT,delay:n,easing:`ease-in`,fill:`both`}),c=()=>{i.remove(),this.coins=Math.max(0,this.coins-1),this.flying=Math.max(0,this.flying-t),this.element.animate([{scale:`1 1.22`},{scale:`1 1`}],130)};s.finished.then(c,c)}},hT=class{element=Q(`level`);number=Q(`level-number`);rungs=[...this.element.querySelectorAll(`i`)];shownStep=0;update({step:e,rung:t,progress:n,isBoss:r,isBreather:i}){e!==this.shownStep&&(e>this.shownStep&&e>1&&this.number.animate([{scale:2},{scale:1}],450),this.shownStep=e,this.number.textContent=String(e)),this.element.classList.toggle(`is-boss`,r&&!i),this.rungs.forEach((e,r)=>{let i=r<t?1:r>t?0:n;e.style.setProperty(`--full`,`${Math.round(i*100)}%`)})}},gT=7,_T=class{element=Q(`news`);waiting=[];timeLeft=0;tell(e,t=!1){t?(this.waiting.unshift({...e,waited:0}),this.timeLeft=0):this.waiting.push({...e,waited:0})}clear(){this.waiting=[],this.timeLeft=0,this.element.hidden=!0}update(e,t){if(this.element.hidden=!t||this.timeLeft<=0,!t)return!1;this.timeLeft-=e;for(let t of this.waiting)t.waited+=e;return this.timeLeft<=0&&this.showNext(),this.element.hidden=this.timeLeft<=0,this.timeLeft>0}showNext(){this.waiting=this.waiting.filter(e=>e.waited<gT);let e=this.waiting.shift();e&&(this.timeLeft=e.seconds,this.element.className=e.kind??``,this.element.replaceChildren(lT(`b`,``,e.title),lT(`span`,``,e.text??``)),this.element.animate([{opacity:0,translate:`0 -8px`},{opacity:1}],160))}},vT=47,yT=84,bT=30,xT=class{tip=lT(`i`,`tip`);disc=lT(`div`,`disc`,lT(`i`));time=lT(`b`);element=lT(`div`,`pizza`,this.tip,this.disc,this.time);camera;heat=``;top=0;constructor(e){this.camera=e}update(e,t,n,r){t?(this.element.isConnected||(e.append(this.element),this.top=n),this.top+=(n-this.top)*C(9,r),this.showTimer(t),this.place(t)):this.element.remove()}showTimer({timer:{heat:e,left:t,share:n},kind:r}){let{style:i}=this.element;i.setProperty(`--share`,n.toFixed(3)),this.time.textContent=r===`address`?e===`cold`?`cold`:String(Math.ceil(t)):``,this.element.classList.toggle(`hurry`,e===`hot`&&t<3&&r===`address`),e!==this.heat&&(this.heat=e,i.setProperty(`--heat`,tC[e]),this.disc.animate([{scale:1.5},{scale:1}],350))}place({x:e,z:t}){let{camera:n,top:r}=this,i={x:vT,y:r+vT},a={x:n.width-vT,y:n.height-vT-14},o,s;if(n.canSee(e,t)){let r=n.toScreen(e,t);s={x:y(r.x,i.x,a.x),y:y(r.y-yT,i.y,a.y)},o=Math.atan2(r.y-s.y,r.x-s.x)}else o=n.directionTo(e,t),s=this.atEdge(o,i,a);this.element.style.transform=`translate(${s.x}px, ${s.y}px)`,this.tip.style.rotate=`${o}rad`,this.time.style.translate=`${-Math.cos(o)*bT}px ${-Math.sin(o)*bT}px`}atEdge(e,t,n){let r={x:this.camera.width/2,y:this.camera.height/2},i=Math.cos(e),a=Math.sin(e),o=((i<0?t.x:n.x)-r.x)/(i||.001),s=((a<0?t.y:n.y)-r.y)/(a||.001),c=Math.min(Math.abs(o),Math.abs(s));return{x:r.x+i*c,y:r.y+a*c}}},ST=16,CT=34,wT=class{element=Q(`prize`);strip=Q(`prize-strip`);shown=null;update({turning:e,prizes:t},n){if(this.element.hidden=!e||n,e||(this.shown=null),!e||n)return!1;e!==this.shown&&(this.shown=e,this.fill(e.prize,t));let r=1-e.timeLeft/m.turnsFor,i=1-(1-Math.min(1,r/.85))**3;return this.strip.style.transform=`translateY(${-i*15*CT}px)`,!0}fill(e,t){let n=Math.floor(Math.random()*t.length),r=Array.from({length:ST},(e,r)=>t[(n+r*3)%t.length]);r[15]=e,this.strip.replaceChildren(...r.map(({rarity:e,power:t})=>lT(`b`,e,t.name)))}},TT=12,ET=3.4,eE=84,tE=.9,nE=26,rE=54,iE=8,aE=2.5,oE=78,sE=class{element=Q(`hud`);marks=Q(`marks`);tip=Q(`tip`);gain=Q(`gain`);cardBar=new mT;levelSign=new hT;reel=new wT;news=new _T;pointer;camera;arrows=[];shownHits=``;shownDollars=0;gained=0;gainTime=0;best=null;constructor(e){this.camera=e,this.pointer=new xT(e)}start(e,t=0){this.element.hidden=!1,this.news.clear(),Q(`money`).classList.remove(`best`),this.tip.textContent=e,this.best=t||null,this.shownDollars=this.gained=this.gainTime=0,this.cardBar.reset(),this.clearMarks()}stop(){this.element.hidden=!0,this.clearMarks()}clearMarks(){this.marks.replaceChildren(),this.arrows=[]}update(e,t){let{player:n,wallet:r,garage:i}=e;this.showMoney(r.dollars,t),this.cardBar.update(i,d.dollarsPerNote),this.tip.hidden=e.hasStarted,this.showHits(n),this.levelSign.update(e.ladder);let a=i.offer!==null||e.over,o=this.reel.update(e.prizes,a),s=this.news.update(t,!a&&!o),c=this.showPower(e,!a&&!o&&!s);this.showBoss(e),this.updateArrows(e),this.showWay(e,o||s||c,t)}showMoney(e,t){this.shownDollars+=(e-this.shownDollars)*C(14,t),Math.abs(e-this.shownDollars)<5&&(this.shownDollars=e),Q(`money`).textContent=`$${(Math.round(this.shownDollars/10)*10).toLocaleString(`en`)}`,this.gainTime-=t,this.gainTime<0&&(this.gained=0),this.gain.style.opacity=String(y(this.gainTime*4,0,1)),this.best===null||e<=this.best||(this.best=null,Q(`money`).classList.add(`best`),Q(`money`).animate([{scale:1.6},{scale:1}],500))}collect(e,t,n,r){this.gained+=n*d.dollarsPerNote,this.gainTime=tE,this.gain.textContent=`+${this.gained}`,this.gain.animate([{scale:1.5},{scale:1}],140),r&&this.cardBar.collect(this.camera.toScreen(e,t),n)}celebrate(){this.clearMarks(),this.cardBar.celebrate()}calmDown(){this.cardBar.calmDown()}showHits({hits:e,maxHits:t,extraLives:n}){let r=`${e}/${t}/${n}`;r!==this.shownHits&&(this.shownHits=r,Q(`hits`).replaceChildren(...Array.from({length:t},(t,r)=>lT(`i`,`${r<e?``:`off`} ${r>=F.hits&&r<F.hits+n?`extra`:``}`))))}showPower({powers:{active:e}},t){return Q(`power`).hidden=!e||!t,!e||!t?!1:(Q(`power-name`).textContent=e.name,Q(`power-bar`).style.scale=`${y(e.timeLeft/e.seconds,0,1)} 1`,!0)}showBoss({ladder:{bosses:e,bossStrength:t,isBreather:n},garage:r}){let i=e.length>0&&!n;if(Q(`boss`).hidden=!i||r.offer!==null,!i)return;let a=[...new Set(e.map(({name:e})=>e.replace(/^the /,``)))].join(` + `);Q(`boss-name`).textContent=a[0].toUpperCase()+a.slice(1),Q(`boss-bar`).style.scale=`${t} 1`}say({who:e,text:t}){this.news.tell({title:e,text:t,kind:`radio`,seconds:ET})}tell(e,t=!1){this.news.tell(e,t)}pop(e,t,n,r=!1){this.marks.querySelectorAll(`.pop`).length>6&&this.marks.querySelector(`.pop`).remove();let i=lT(`div`,r?`pop big`:`pop`,n);this.marks.append(i);let a=this.camera.toScreen(e,t),o=i.offsetWidth/2+TT;i.style.left=`${Math.max(o,Math.min(innerWidth-o,a.x))}px`,i.style.top=`${Math.max(124,Math.min(innerHeight-60,a.y))}px`,setTimeout(()=>i.remove(),950)}showWay({shift:e,garage:t,over:n},r,i){let a=eE+(Q(`boss`).hidden?0:nE)+(r?rE:0);this.pointer.update(this.marks,n||t.offer?null:e.stop,a,i)}updateArrows({activeEnemies:e,player:t,over:n,garage:r,pickups:i}){let{camera:a}=this,o=e.map(({x:e,z:n,isBoss:r,isArmoured:i,age:a})=>{let o=Math.hypot(e-t.x,n-t.z),s=a<aE;return{x:e,z:n,kind:r?`boss`:i?`hunter`:s?`new`:`enemy`,rank:r?-2:i?-1:o,size:r||i?1:y(1.4-o/80,.55,1.2)+(s?.3:0)}}),s=null;for(let e of i)e instanceof oc&&e.distanceTo(t)<(s?.distanceTo(t)??oE)&&(s=e);s&&o.push({x:s.x,z:s.z,kind:`secret`,rank:-3,size:1});let c=n||r.offer?[]:o.filter(({x:e,z:t})=>!a.canSee(e,t));for(c.sort((e,t)=>e.rank-t.rank).splice(iE);this.arrows.length<c.length;){let e=lT(`div`,`arrow`);this.arrows.push(e),this.marks.append(e)}this.arrows.forEach((e,t)=>{if(e.hidden=t>=c.length,e.hidden)return;let{x:n,z:r,kind:i,size:o}=c[t];e.className=`arrow ${i}`,this.placeArrow(e,a.directionTo(n,r),20,o,i===`secret`)})}placeArrow(e,t,n,r,i){let a=this.camera.width/2,o=this.camera.height/2,s=Math.cos(t),c=Math.sin(t),l=eE+(Q(`boss`).hidden?0:nE),u=c<0?o-l-n:o-n-6,d=Math.min((a-n)/Math.abs(s||.001),u/Math.abs(c||.001));e.style.transform=`translate(${a+s*d}px, ${o+c*d}px) rotate(${i?0:t}rad) scale(${r})`}},$=(e,t,n)=>({cards:[e,t],isGood:!0,why:n}),cE=(e,t,n)=>({cards:[e,t],isGood:!1,why:n}),lE=[$(`Olive oil`,`Brick oven`,`They spin into walls and burn.`),$(`Leftovers`,`Brick oven`,`Wrecks are walls, so they set cars on fire.`),$(`Pizza splat`,`Brick oven`,`Blind drivers find every wall.`),$(`Close shave`,`Brick oven`,`They spin into walls and burn.`),$(`Leftovers`,`Matador`,`Hunters crash into wrecks too.`),$(`Olive oil`,`Extra cheese`,`They slide, you don't.`),$(`Close shave`,`Extra cheese`,`With grip you can pass this close.`),$(`Olive oil`,`Dough spin`,`Your own oil makes you slide, and that refills the nitro.`),$(`Dough spin`,`Shockwave`,`More slides, more nitro, more shockwaves.`),$(`Slow cooker`,`Fire trail`,`Longer nitro, longer fire.`),$(`Slow cooker`,`Ram bumper`,`You ram for twice as long.`),$(`Slow cooker`,`Olive oil`,`Longer nitro, more oil.`),$(`Dirty money`,`Gunpowder`,`Bigger money bombs.`),$(`Dirty money`,`Wanted poster`,`Twice the money is twice the bombs.`),$(`Dirty money`,`Hedge fund`,`Every hedge is a row of bombs.`),$(`Doughnut`,`Gunpowder`,`A bigger bang on every turn.`),$(`Food fight`,`Wrecking ball`,`The ball throws everything it hits.`),$(`Food fight`,`Deep dish`,`The bigger you are, the more you knock over.`),$(`Hedge fund`,`Deep dish`,`The bigger you are, the more you smash.`),$(`Hands free`,`Turret`,`Let go, and it shoots like mad.`),$(`Hands free`,`Tesla coil`,`Let go for more lightning.`),$(`Hands free`,`Pizza splat`,`Let go for more pizza.`),$(`Cash only`,`Free refill`,`Both pay for quick deliveries.`),$(`Cash only`,`Piping hot`,`Both pay for quick deliveries.`),$(`Pinball`,`Gunpowder`,`A bigger bang off every wall.`),$(`Pinball`,`Deep dish`,`Heavier and bigger: you find every wall, and it pays.`),$(`Cardboard Mama`,`Mines`,`They crowd round her, right on your mines.`),$(`Cardboard Mama`,`Olive oil`,`They race to her and spin into each other.`),$(`Little nephew`,`Magnet`,`He wrecks them, and the money still comes to you.`),$(`Little nephew`,`Wanted poster`,`More work for him, twice the money for you.`),$(`Boomerang pizza`,`Ammo belt`,`It is back sooner, and off again.`),$(`Boomerang pizza`,`Hands free`,`Let go for more pizza.`),$(`Thin crust`,`Armour`,`Armour buys the lost hit back.`),$(`Thin crust`,`Free refill`,`Deliveries make up for the lost hit.`),cE(`Pinball`,`Extra cheese`,`With that grip you hardly ever hit a wall.`),cE(`Cardboard Mama`,`Fire trail`,`Whoever chases her doesn't follow you through the fire.`),cE(`Little nephew`,`Close shave`,`He rams them before you can squeeze past.`),cE(`Boomerang pizza`,`Shockwave`,`You throw them away before the pizza is back.`),cE(`Dirty money`,`Magnet`,`The magnet takes the money before anybody drives over it.`),cE(`Dirty money`,`Cash only`,`Less money on the road, fewer bombs.`),cE(`Cash only`,`Wanted poster`,`Half of twice the money is what you had before.`),cE(`Extra cheese`,`Fire trail`,`No slides, no fire.`),cE(`Extra cheese`,`Wrecking ball`,`The ball only swings when you slide.`),cE(`Extra cheese`,`Dough spin`,`No slides, no refill.`),cE(`Hands free`,`Slow cooker`,`Letting go fires the nitro before it is cooked.`),cE(`Hands free`,`Dough spin`,`Without your thumb you don't slide.`),cE(`Hands free`,`Fire trail`,`Without your thumb you don't slide.`),cE(`Slow cooker`,`Shockwave`,`Saving nitro up means fewer shockwaves.`),cE(`Olive oil`,`Doughnut`,`You turn right round into your own oil.`),cE(`Pizza splat`,`Fire trail`,`Blind drivers don't follow you through the fire.`),cE(`Pizza splat`,`Mines`,`Blind drivers don't follow you over the mines.`),cE(`Food fight`,`Shockwave`,`The shockwave breaks what you could have thrown.`),cE(`Hedge fund`,`Shockwave`,`What the shockwave breaks pays nothing.`),cE(`Deep dish`,`Close shave`,`Too big to squeeze past.`),cE(`Thin crust`,`Matador`,`More Hunters, and one hit less.`),cE(`Matador`,`Wanted poster`,`Hunters from both sides.`)],uE=class{element;constructor(e){this.element=Q(e)}get isOpen(){return!this.element.hidden}open(){this.element.hidden=!1}close(){this.element.hidden=!0}},dE={weapon:`weapon`,part:`part`,driving:`trick`,pizzeria:`recipe`,deal:`deal`,combo:`combo`};function fE(e){let t=e instanceof hr;return lT(`li`,t?`combo`:``,t?e.name:`${e.name} ${e.level}`)}var pE=class extends uE{constructor(e){super(`menu`),Q(`play`).addEventListener(`click`,e)}show(e,t,n,r){Q(`found`).textContent=`Secret places found: ${n} of ${r}`;let i=t?`, level ${t}`:``;Q(`best`).textContent=e?`Your best: $${e.toLocaleString(`en`)}${i}`:``,this.open()}},mE=class extends uE{constructor(e){super(`pause`),Q(`resume`).addEventListener(`click`,e.onResume),Q(`quit`).addEventListener(`click`,e.onQuit)}show(e){let{owned:t}=e.garage,{step:n,round:r,rung:i,isBoss:a,isBreather:o}=e.ladder,s=2-i,c=o?`The boss is beaten. Go and see Mama.`:a?`Beat the boss! Every pizza you deliver hurts it.`:`${s} ${s===1?`level`:`levels`} to the boss.`;Q(`so-far`).textContent=`Level ${n}, ${Ee[r].name}. ${c}`,Q(`owned`).replaceChildren(...t.map(fE)),this.open()}},hE=class extends uE{constructor(){super(`upgrades`)}show(e,t){let n=performance.now(),r=e=>{performance.now()-n<350||(this.close(),t(e))};Q(`have`).replaceChildren(...e.owned.map(fE)),Q(`cards`).replaceChildren(...e.offer.map(t=>this.createCard(t,e,()=>r(t)))),this.open()}createCard(e,t,n){let r=e instanceof hr?`combo`:e.isRare?`deal`:``,i=e.kind===`combo`?`Combo ${t.combosOwned+1} of ${t.mostCombos}`:e.level===0?`New ${dE[e.kind]}`:`Level ${e.level+1}`,a=r===`deal`?`Deal`:i,o=lT(`b`,``,e.name,lT(`small`,``,a)),[s,c]=e.nextLine.split(`BUT`),l=lT(`span`,``,s,c?lT(`strong`,``,`BUT${c}`):``),u=uT(`card ${r}`,n,o,l),d=this.hintFor(e,t);return d&&u.append(lT(`em`,``,d)),u}hintFor(e,t){return e instanceof hr?`${e.parts.map(e=>e.name).join(` + `)}. It also repairs your scooter.`:e instanceof ti?`A pizza has only one crust: you won't get another.`:e.level===0?this.comboHint(e,t):``}comboHint(e,t){let n=t.combosWith(e).map(t=>{let n=t.parts.find(t=>t!==e);return{text:`${n.name} = ${t.name}`,isClose:n.level>0}});if(!n.length)return``;let r=n.filter(e=>e.isClose);return r.length?`With your ${r.map(e=>e.text).join(`, `)}`:`With ${n.map(e=>e.text).join(`, or with `)}`}},gE=class extends uE{constructor(e){super(`end`),Q(`again`).addEventListener(`click`,e.onAgain),Q(`to-menu`).addEventListener(`click`,e.onMenu)}show({score:e,ladder:t,wallet:n,time:r,garage:i,player:a,hasWon:o},s,c){let{dollars:l}=n;Q(`end-title`).textContent=o?`Day done`:`Wrecked`,Q(`end-why`).textContent=`Level ${t.step}${t.step>c&&c?`, further than ever`:``}. Wrecked by ${a.hitLog.at(-1)?.by}.`,Q(`end-money`).textContent=`$${l.toLocaleString(`en`)}`,Q(`end-best`).textContent=l>s?`Your best day yet`:`Your best day: $${s.toLocaleString(`en`)}`;let u=Math.floor(r/60),d=String(Math.floor(r%60)).padStart(2,`0`),f=[[String(e.deliveries),`delivered`],[String(e.wrecks),`wrecked`],[String(e.secrets.length),`secrets`],[`${u}:${d}`,`driven`]];Q(`facts`).replaceChildren(...f.map(([e,t])=>lT(`li`,``,lT(`b`,``,e),t))),Q(`pairs`).replaceChildren(...this.lessonsFrom(i)),Q(`end-owned`).replaceChildren(...i.owned.map(fE)),this.open()}lessonsFrom(e){let t=function(e){let t=new Set(e.map(e=>e.name));return lE.filter(e=>e.cards.every(e=>t.has(e))).sort((e,t)=>Number(t.isGood)-Number(e.isGood))}(e.owned);return[...t.filter(e=>e.isGood).slice(0,2),...t.filter(e=>!e.isGood)].slice(0,3).map(({cards:e,isGood:t,why:n})=>lT(`li`,t?`good`:`bad`,lT(`b`,``,e.join(t?` + `:` against `)),n))}},_E=class{rows=[];constructor(e,t,n){for(let r of document.querySelectorAll(e)){r.hidden=t.length<2;for(let e of t){let t=uT(``,()=>n(e),e.title);r.append(t),this.rows.push({button:t,choice:e})}}}mark(e){for(let{button:t,choice:n}of this.rows)t.setAttribute(`aria-pressed`,String(n===e))}},vE=new URLSearchParams(location.search).has(`widget`),yE=.45,bE=()=>Math.floor(Math.random()*1e9),xE=class{renderer=new tT(Q(`view`));thumb=new el(Q(`view`),Q(`stick`),e=>this.renderer.camera.toTown(e));diary=new dl;game=this.createDemo();hud=new sE(this.renderer.camera);menu=new pE(()=>this.play());pauseScreen=new mE({onResume:()=>this.resume(),onQuit:()=>this.quit()});upgradeScreen=new hE;endScreen=new gE({onAgain:()=>this.play(),onMenu:()=>this.showMenu()});stylePicker=new _E(`.styles`,sT,e=>this.setStyle(e));mode=`demo`;replayPicks=[];lastTime=0;backlog=0;freeze=0;endedFor=0;tempo=1;start(){{let e=e=>e.target.closest(`button`),t=null;document.addEventListener(`pointerdown`,n=>t=e(n),!0),document.addEventListener(`click`,n=>{n.detail!==0&&e(n)!==t&&n.stopImmediatePropagation()},!0)}let e=sT.find(e=>e.id===cT.styleId)??sT[0];this.showLook(e),Q(`pause-button`).addEventListener(`click`,()=>this.pause()),document.addEventListener(`visibilitychange`,()=>document.hidden&&this.putAway()),this.showMenu(this.game);let t=new URLSearchParams(location.search);t.has(`play`)&&this.driveNow();let n=t.get(`replay`);n&&this.diary.isOn&&this.showReplay(n),requestAnimationFrame(()=>setTimeout(()=>{this.renderer.setStyle(e),requestAnimationFrame(e=>this.tick(e))}))}showMenu(e=this.createDemo()){this.closeScreens(),this.hud.stop(),this.begin(e,`demo`),this.menu.show(cT.best,cT.bestLevel,cT.secrets.length,Ts.length)}play(){this.goFullScreen(),this.closeScreens();let e=bE(),{styleId:t,extraLives:n}=cT,r=this.diary.open(this.thumb,e,t,n);this.begin(new gc(e,r,n),`playing`),this.hud.start(`Hold and point to drive off`,cT.best)}driveNow(){history.replaceState(null,``,vE?`?widget`:location.pathname),this.mode===`paused`?this.resume():(this.mode===`demo`||this.mode===`ended`)&&this.play()}async showReplay(e){let t=await this.diary.find(e);t&&(this.replayPicks=t.upgrades.map(e=>e.name),this.closeScreens(),this.begin(new gc(t.seed,new cl(t.steering),t.extraLives),`replay`),this.hud.start(`From the play diary`))}quit(){this.diary.close(this.game,`quit`),this.showMenu()}putAway(){this.pause(),(this.mode===`playing`||this.mode===`paused`)&&this.diary.putAway(this.game)}pause(){this.mode!==`playing`||this.game.garage.offer||this.game.over||(this.setMode(`paused`),this.thumb.release(),this.pauseScreen.show(this.game))}resume(){this.closeScreens(),this.setMode(`playing`),this.tempo=.25}showEnd(){this.setMode(`ended`),this.thumb.release(),this.hud.stop(),this.endScreen.show(this.game,cT.best,cT.bestLevel),cT.best=Math.max(cT.best,this.game.wallet.dollars),cT.bestLevel=Math.max(cT.bestLevel,this.game.ladder.step)}offerUpgrades(e){let{garage:t}=this.game;if(this.mode===`demo`||this.mode===`replay`){let n=this.replayPicks[t.chosen.length];t.choose(e.choices.find(e=>e.name===n)??e.choices[0])}else this.thumb.release(),this.hud.celebrate(),setTimeout(()=>{this.hud.calmDown(),t===this.game.garage&&t.offer===e.choices&&this.upgradeScreen.show(t,e=>{this.tempo=.25,t.choose(e)})},yE*1e3)}closeScreens(){for(let e of[this.menu,this.pauseScreen,this.upgradeScreen,this.endScreen])e.close()}setMode(e){this.mode=e,document.body.dataset.mode=e}setStyle(e){this.showLook(e),this.renderer.setStyle(e)}showLook(e){cT.styleId=e.id,document.body.dataset.look=e.id,this.stylePicker.mark(e)}goFullScreen(){vE||!matchMedia(`(pointer: coarse)`).matches||document.fullscreenElement||document.documentElement.requestFullscreen?.({navigationUI:`hide`}).catch(()=>{})}createDemo(){return new gc(bE(),new wc)}begin(e,t){this.game=e,this.backlog=this.freeze=this.endedFor=0,this.tempo=1,this.thumb.release(),this.setMode(t),this.renderer.startGame(e)}tick(e){requestAnimationFrame(e=>this.tick(e));let t=e/1e3,n=Math.min(.05,t-this.lastTime);if(this.lastTime=t,this.mode===`paused`){this.renderer.isStale&&this.renderer.draw(this.game,{alpha:1,dt:0,now:t});return}this.advance(n),this.handleEvents();let r=this.game.hasStarted&&!this.game.garage.offer;this.mode===`playing`&&r?this.renderer.watchSpeed(n):this.renderer.prepare(this.game),this.renderer.draw(this.game,{alpha:this.backlog/pc,dt:this.game.garage.offer?0:n,now:t}),this.mode===`playing`&&this.game.hasStarted&&this.diary.count(n,r),(this.mode===`playing`||this.mode===`replay`)&&this.hud.update(this.game,n);let i=this.mode===`playing`&&this.game.player.isNitroOn&&!this.game.garage.offer;document.body.classList.toggle(`fast`,i),this.game.over&&this.waitForEnd(n)}advance(e){if(this.freeze>0)this.freeze-=e;else for(this.tempo=Math.min(1,this.tempo+e*1.2),this.backlog+=e*this.tempo;this.backlog>=pc;)this.backlog-=pc,this.game.step()}waitForEnd(e){this.endedFor+=e,this.endedFor<1.3||(this.mode===`demo`?this.begin(this.createDemo(),`demo`):this.mode!==`ended`&&this.showEnd())}handleEvents(){let{events:e}=this.game;this.game.events=[];for(let t of e)this.renderer.handle(t),t.type===`upgradeOffered`&&this.offerUpgrades(t),(this.mode===`playing`||this.mode===`replay`)&&this.tellPlayer(t),t.type===`gameOver`&&this.mode===`playing`&&this.diary.close(this.game,t.hasWon?`won`:`wrecked`)}tellPlayer(e){let{hud:t}=this,{x:n,z:r}=e,i=e=>navigator.vibrate?.(e);switch(e.type){case`wreck`:if((e.combo===3||e.combo%5==0)&&t.pop(n,r,`Pile-up x${e.combo}`,e.combo>3),!e.isBoss)break;this.freeze=.25,i(200);break;case`playerHit`:this.freeze=.09,i(70);break;case`nitro`:i(10);break;case`money`:t.collect(n,r,e.notes,e.isNew);break;case`spill`:t.pop(n,r-7,`-$${e.notes*d.dollarsPerNote}`);break;case`delivered`:{let a=e.untilBox===m.every,o=e.isQuick?a?` hot! Box!`:` hot ${m.every-e.untilBox}/${m.every}`:``;t.pop(n,r-7,`+$${e.notes*d.dollarsPerNote}${o}`,!0),t.collect(n,r,e.notes,!0),i(40);break}case`prize`:t.tell({title:e.name,text:e.text,kind:e.rarity,seconds:2},!0),i(e.rarity===`legendary`?160:50);break;case`secret`:t.tell({title:e.name,text:e.text,kind:`secret`,seconds:2.4},!0),cT.addSecret(e.place),i(60);break;case`repair`:t.pop(n,r,`Repaired`,!0);break;case`level`:if(e.step%3==0)break;t.tell({title:`Level ${e.step}`,text:e.name,kind:`round`,seconds:1.8},!0),i(30);break;case`bossComes`:t.tell({title:e.name.replace(/^the /,`The `),text:`Every pizza you deliver hurts it. A hot one twice as much.`,kind:`boss`,seconds:2.6},!0),i(120);break;case`radio`:t.say(e.line)}}},SE=document.querySelector(`meta[name="version"]`)?.content??``;async function CE(){try{return(await(await fetch(`./sw.js`,{cache:`no-cache`})).text()).match(/const VERSION = "(\w+)"/)?.[1]??``}catch{return``}}var wE=80,TE=class{buttons=[...document.querySelectorAll(`.install`)];offer=null;constructor(){addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),this.offer=e,this.show(`ready`)}),addEventListener(`appinstalled`,()=>this.reward());for(let e of this.buttons)e.addEventListener(`click`,()=>this.install(e));navigator.standalone===!0||vE||matchMedia(`(display-mode: standalone), (display-mode: fullscreen)`).matches?(cT.rememberInstalled(),this.hide()):EE()?this.show(`ready`):`onbeforeinstallprompt`in window&&isSecureContext&&(this.show(`locked`),setTimeout(()=>!this.offer&&this.show(`by-hand`),wE*1e3))}async install(e){if(!isSecureContext){location.protocol=`https:`;return}let{offer:t}=this;if(t){this.offer=null;let{outcome:e}=await t.prompt();e===`accepted`?this.reward():this.show(`by-hand`)}else EE()?await navigator.install().then(()=>this.reward(),t=>t.name!==`AbortError`&&this.explain(e)):e.dataset.state===`locked`?e.animate([{translate:`-5px`},{translate:`5px`},{translate:`0`}],160):this.explain(e)}show(e){for(let t of this.buttons)t.dataset.state=e}explain(e){var t;let n=document.querySelector(`.install-help`);n?.remove(),n||e.after(lT(`p`,`install-help`,(t=navigator.userAgent,/iPhone|iPad/.test(t)?`Tap Share in your browser, then “Add to Home Screen”. Your extra life is in the app.`:/Android/.test(t)?`Open the menu of your browser (⋮), then tap “Install app” or “Add to Home screen”.`:`Look for “Install” in the address bar or the menu of your browser.`)))}reward(){let e=cT.extraLives>0;if(cT.rememberInstalled(),this.hide(),!e)for(let e of this.buttons)e.after(lT(`p`,`install-help done`,`Installed! One extra life in every run.`))}hide(){for(let e of document.querySelectorAll(`.install-help`))e.remove();for(let e of this.buttons)e.hidden=!0}},EE=()=>`install`in navigator&&isSecureContext,eD=`com.shippedonfriday.rougedrift`,tD=class{button=document.querySelector(`#menu .widget`);constructor(){this.button.addEventListener(`click`,()=>location.href=`intent://widget#Intent;scheme=rougedrift;package=${eD};S.browser_fallback_url=${encodeURIComponent(new URL(`./widget/`,location.href).href)};end`),addEventListener(`appinstalled`,()=>this.showIfUseful()),this.showIfUseful()}showIfUseful(){this.button.hidden=vE||!/Android/.test(navigator.userAgent)||cT.extraLives===0}};new TE,new tD;var nD=new xE,rD=sT.map(e=>document.fonts.load(`20px "${e.font}"`));Promise.allSettled(rD).then(()=>nD.start()),function(e){let t=/\/v\/\d+\//.test(location.pathname);SE&&!t&&`serviceWorker`in navigator&&(addEventListener(`load`,()=>navigator.serviceWorker.register(`./sw.js`).catch(()=>{})),document.addEventListener(`visibilitychange`,async()=>{if(document.hidden||!e())return;let t=await CE();t&&t!==SE&&e()&&location.reload()}))}(()=>document.body.dataset.mode===`demo`),Object.assign(window,{app:Object.assign(nD,{bots:xc})});