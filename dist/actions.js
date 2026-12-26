// The markup contains action names, scalar arguments and a few control values.
// No evaluation, global lookup, object traversal or arbitrary method dispatch.
const ParkActions=(()=>{
 const handlers=new Map()
 function register(prefix,obj,names){
  for(const key of names.split(' ')){
   if(typeof obj[key]!=='function')throw Error('Missing action '+prefix+key)
   handlers.set(prefix+key,obj[key])
  }
 }
 const actions={
  home,practice,lesson,showDomain,list,quizFor,question,answer,lab,packet,packetTransfer,packetLocal,hop,
  run:()=>run(),probe:i=>window.probe(i),retryLab:()=>lab(mode,source),retryQuiz:()=>quiz(wrong,origin),
  mixedQuiz:()=>quiz(shuffle(bank).slice(0,10)),missedQuiz:()=>quiz(shuffle(state.miss.map(k=>bank[k]))),
  domainQuiz:i=>quiz(shuffle(group(i).flatMap(l=>l.qs))),continueStudy:()=>{home();Trail.go()},
  allMatches:()=>Layout.find($('.finder input').value,true),topicExam:i=>{Trail.leave();beginExam(20,i)},
  resumeQuick,chooseDepth,showWords,wordList,sceneTap,updateBlocks,closeWords:()=>$('#dictionary').close(),
  examHub,resultsExam,renderExam,beginExam,chooseAnswer,choosePart,flagExam,submitExam,
  edge,inspectTLS,tlsLab,renderCache,simulate,decide,
  tripChange:i=>{trip=i;at=0;shopJourney()},tripStep:i=>{at=i;shopJourney()},tripView:i=>{viewMode=i;shopJourney()},
  previousHop:()=>{at--;shopJourney()},nextHop:()=>{at++;shopJourney()},
  nextTrip:()=>{trip=(trip+1)%9;at=0;shopJourney();scrollTo(0,0)},
  changeName:i=>{dn=i;dnsLab()},updateDNS:i=>{dchoice=i;dclock=0;dnsRead()},
  advanceDNS:()=>{dclock+=30;dnsRead()},expireDNS:()=>{dclock=120;dnsRead()},
  resetDNS:()=>{dclock=dchoice=0;dnsLab()},resetCache:()=>{sim=freshSim();cacheLab()},
  deskTicket:i=>{caseIndex=i;openLogs.clear();supportDesk()},viewLog:i=>{openLogs.add(i);supportDesk()},
  nextTicket:()=>{caseIndex=(caseIndex+1)%3;openLogs.clear();supportDesk();scrollTo(0,0)},
  filterDesk:a=>{deskHub(a);$('.deskTabs').scrollIntoView({block:'center'})},
  deskGo,openCase,gradeCase,hintCase,advanceCase,downloadNote,checkBrief,pinRecord,logBench,clearLog,checkLog,filterLog,
  studio,workshop,walkthrough:i=>walkthrough(i),tfAnswer,tfStart,tfLearn,tfQuestion,tfResumeRound,tfTerminal,
  setFiveMinutes,runTfCommand,typedCommand:()=>runTfCommand(val('cmd')),evaluateMap,changeDrift,
  trialBegin,trialReview,trialPick,trialDraw,trialFlag,trialSubmit,
  mixedTerraform:i=>{workshop(7);tfStart(i)},
  missedTerraform:()=>{testSet=shuffle(tfErrors);tfErrors=[];tfPos=tfHit=0;tfQuestion()},
  releaseDM,restartDM,dmType,dmSet,dmParse,dmExecute,dmHelp,dmChoose,dmStudy,dmMap,dmPlan,dmApi,
  cancelDM:()=>{dmFields();dmConsole()},playCDN,planCDN,applyCDN,deployCDN,verifyCDN,
  draftCDN:i=>{cdn.draft=[60,300,3600][i];cdn.plan=null;drawCDN()},
  chooseCDN:i=>{cdn.chosen=i;cdn.plan=null;drawCDN()},targetCDN:i=>{cdn.target=i+1;drawCDN()},
  timeCDN:i=>{cdn.time=i;drawCDN()},selectReplay:i=>{httpSelection=i;burpDraw()},
  checkGraph,drawHcl,sendMock,ruleTrace,traceDev,loadReplay,playMock,explainReplay,clearSuite,resetSuite,runSuite,judgeAI,
  nextClaim:()=>{aiIndex++;drawAI()},restorePayload:()=>{$('#payload').value=JSON.stringify(samplePayload,null,2)},
  'window.editParkPin':()=>window.editParkPin()
 }
 register('',actions,Object.keys(actions).join(' '))
 register('window.parkSync.',window.parkSync,'restore download')
 register('Layout.',Layout,'go find')
 register('Study.',Study,'open start indexPage clear')
 register('Trail.',Trail,'go show map launch')
 register('Walks.',Walks,'change choose predict commit explore probe')
 register('Cinema.',Cinema,'open list collection close seek scene skip toggle paper mute transcript jump settings applySettings search guess reveal answer')
 register('Decisions.',Decisions,'choose next')
 register('Feedback.',Feedback,'transfer')
 register('Review.',Review,'open hub start skip next pick check flag')
 register('Cards.',Cards,'open play flip choose next grade resume start size pin togglePin wear')
 register('Plus.',Plus,'to lesson check advance change runLab resetLab start test flag pick submit')
 register('Islands.',Islands,'map start advance hint toggle wear move')
 register('Express.',Express,'select reset pick')
 register('Rescue.',Rescue,'start open leave verify choose probe')
 register('Clues.',Clues,'start pickAnswer next swap')
 register('Coach.',Coach,'adjust move answer')
 register('Checkpoint.',Checkpoint,'open start report draw submit visit pick flag')
 register('Clocks.',Clocks,'open mode next retry predict reset move toggle step')
 register('Sims.',Sims,'open hub retry copy next mode predict replay reset change step')
 register('StampBook.',StampBook,'open start advance study answer tip')
 function argument(v,el){
  switch(v){
   case 'this':return el
   case 'this.value':return el.value
   case '+this.value':return +el.value
   case 'this.selectedIndex':return el.selectedIndex
   case 'true':return true
   case 'false':return false
  }
  if(/^-?\d+$/.test(v))return Number(v)
  if(/^(['"])[\w .+\/=:-]*\1$/.test(v))return v.slice(1,-1)
  throw Error('Unknown control argument')
 }
 function resolve(text,el){
  const m=/^([\w.]+)\(([^()]*)\)$/.exec(text)
  const handler=m&&handlers.get(m[1])
  if(!handler)throw Error('Unknown study action '+(m?.[1]||''))
  const args=m[2]?m[2].split(',').map(v=>argument(v.trim(),el)):[]
  return ()=>handler(...args)
 }
 for(const kind of ['click','input','change','keydown','submit']){
  document.addEventListener(kind,event=>{
   if(kind==='keydown'&&(event.key!=='Enter'||event.isComposing))return
   const attr='data-'+kind,el=event.target.closest?.('['+attr+']')
   if(!el||el.disabled)return
   const command=el.getAttribute(attr)
   if(!command)return
   if(kind==='submit'||kind==='keydown')event.preventDefault()
   resolve(command,el)()
  })
 }
 return {resolve}
})()
