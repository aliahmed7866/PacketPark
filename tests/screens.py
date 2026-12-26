"""Exercise bundled UI with a synthetic learner. No live account or network."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
import os, time, io, json, shutil, wave

dist=Path(os.environ.get('PARK_DIST','dist'))
out=Path('screen-checks')
out.mkdir(exist_ok=True)
member={'role':'guest','id':'lesson-preview','name':'Alex','badge':1,'dailyGoal':{'mode':1},
        'now':1,'deadline':1800001,'state':'open'}
errors=[]
# A silent local clip exercises the browser media clock and seeking without
# publishing private lesson recordings as test fixtures.
clip=io.BytesIO()
with wave.open(clip,'wb') as stream:
    stream.setparams((1,2,8000,0,'NONE','NONE'))
    stream.writeframes(bytes(8*8000*2))
def serve(route):
    url=urlsplit(route.request.url)
    if url.hostname!='lesson.test':
        return route.abort()
    if url.path.startswith('/api/'):
        return route.fulfill(json=member)
    name=Path(url.path).name or 'park.html'
    if name=='park.html':
        body=(dist/name).read_text().replace('/*PROFILE*/',json.dumps(member))
        policy="default-src 'self'; script-src 'self'; script-src-attr 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self' blob:; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'self'"
        return route.fulfill(body=body,content_type='text/html; charset=utf-8',headers={'Content-Security-Policy':policy})
    if name.endswith('.mp3'):
        return route.fulfill(body=clip.getvalue(),content_type='audio/wav')
    path=(dist/name)
    if path.is_file():return route.fulfill(path=path)
    route.abort()

def run(browser,w,h):
    page=browser.new_page(viewport={'width':w,'height':h},reduced_motion='reduce',service_workers='block')
    page.route('**/*',serve)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(4500)
    def seek_over(value):
        # Playwright's string wait predicate requires unsafe-eval. Read the control directly.
        deadline=time.monotonic()+5
        while time.monotonic()<deadline:
            if int(page.locator('#filmSeek').input_value())>value:return
            page.wait_for_timeout(60)
        raise AssertionError(f'Playback did not advance past {value}')
    def shot(name):
        page.screenshot(path=out/f'{w}-{name}.png')
        if page.evaluate('document.documentElement.scrollWidth>innerWidth+1'):
            errors.append(f'{w} overflow on {name}')
    page.goto('https://lesson.test/#course/network/n3')
    page.wait_for_selector('.lessonPoster')
    shot('tcp')
    assert not page.locator('#installer').is_visible()
    assert not page.locator('.reading.tools select').is_visible()
    assert not page.locator('.trySetting').is_visible()
    page.locator('.miniExperiment>summary').click()
    page.get_by_role('button',name='Reset',exact=True).click()
    assert 'refused' in page.locator('.trySetting output').inner_text()
    assert page.locator('[data-choice=w0-1]').count()==1
    # A click can scroll the page on a short screen. Compare within the header.
    def tools_position():
        return page.locator('.studyTools>summary').evaluate('''el=>{
            const a=el.getBoundingClientRect(),b=el.closest('header').getBoundingClientRect()
            return {x:a.x-b.x,y:a.y-b.y}
        }''')
    initial=tools_position()
    page.locator('.studyTools>summary').click()
    opened=tools_position()
    assert all(abs(initial[k]-opened[k])<2 for k in ['x','y'])
    page.locator('.reading.tools select').select_option('2')
    assert page.locator('.lessonIntro .m2').is_visible()
    page.locator('.reading.tools select').select_option('0')
    page.locator('.studyTools>summary').click()
    page.locator('.walkTabs button').last.click()
    assert not page.locator('.trySetting').count()
    page.locator('.walkTabs button').first.click()
    page.evaluate('state.cinema.muted=true')
    page.locator('button.lessonPoster').click()
    page.locator('#filmPlay').click()
    page.locator('#filmSeek').fill('530')
    assert page.locator('#filmSeek').input_value()=='530'
    shot('player')
    assert not page.locator('#filmSteps,.filmPrev').count()
    assert page.locator('.filmTransport button:visible').count()==5
    page.locator('#filmRead').click()
    assert page.locator('#filmText>button:not(.scriptTest)').count()==4
    assert 'starting number' in page.locator('#filmText .filmTakeaway').text_content()
    assert not page.locator('#filmSeek').is_visible()
    page.locator('#filmText>button').nth(1).click()
    assert 'Scene 2' in page.locator('#filmCount').inner_text()
    page.locator('#filmMore').click()
    assert not page.locator('.filmTransport').is_visible()
    page.locator('#filmPaper').check()
    page.locator('#filmSettings .filmDone').click()
    assert not page.locator('.storyHead').count()
    page.locator('#filmMore').click()
    page.locator('#filmPaper').uncheck()
    page.locator('#filmSettings .filmDone').click()
    page.locator('#filmRead').click()
    page.locator('#filmText>button').nth(3).click()
    page.locator('#filmPlay').click()
    assert 'Worked example' in page.locator('#filmCount').inner_text()
    assert 'ack 101' in page.locator('.caseArt').text_content()
    shot('worked')
    page.locator('.filmNext').click()
    assert page.locator('.casePrompt').is_visible()
    assert not page.locator('.filmRail').is_visible()
    assert not page.locator('#filmMore').is_visible()
    assert page.locator('#filmAudio').is_visible() and not page.locator('#filmPlay').is_visible()
    shot('apply')
    page.locator('#filmAudio').click()
    assert page.locator('#filmPlay').is_visible()
    page.locator('#filmAudio').click()
    assert not page.locator('#filmPlay').is_visible()
    page.locator('#filmChoices button').filter(has_text='250').click()
    assert '251' in page.locator('.filmResult').inner_text()
    page.locator('button.revisit').click()
    assert page.locator('.caseArt').is_visible()
    page.locator('.filmNext').click()
    page.get_by_role('button',name='251',exact=True).click()
    assert 'starting number' in page.locator('.filmResult .filmTakeaway').text_content()
    shot('takeaway')
    page.locator('.filmX').click()
    page.goto('https://lesson.test/#course/security/p17')
    page.locator('[data-watch=w14]').wait_for()
    shot('passkey')
    page.locator('.walkTabs button').last.click()
    assert page.url.endswith('p17/overview')
    page.locator('.walkTabs button').first.click()
    assert page.url.endswith('p17/w14')
    page.locator('.spChoice').first.focus()
    page.keyboard.press('Enter')
    assert page.locator('.spFeedback').evaluate('el=>el===document.activeElement')
    assert page.locator('.spFeedback').is_visible()
    assert page.locator('[data-watch=w14]').count()==1
    page.get_by_role('button',name='Courses',exact=True).click()
    page.locator('.finder input').fill('negative dns')
    page.locator('#matches .found').first.click()
    page.locator('[data-watch=w6]').wait_for()
    assert page.url.endswith('n15/w6')
    page.locator('.miniExperiment>summary').click()
    page.get_by_role('button',name='12:02:00',exact=True).click()
    assert 'expired' in page.locator('.trySetting output').inner_text()
    assert page.locator('[data-choice=w6-2]').count()==1
    page.evaluate('home();Trail.go()')
    assert page.url.endswith('n15/w6')
    assert page.locator('[data-choice=w6-2]').count()==1
    page.locator('.walkTabs button').first.click()
    assert page.url.endswith('n15/w5')
    page.locator('.walkTabs button').nth(1).click()
    page.reload()
    page.locator('[data-watch=w6]').wait_for()
    page.evaluate('window.scrollTo(0,0)')
    shot('dns')
    page.goto('https://lesson.test/#course/network')
    page.locator('.courseBlock').first.wait_for(state='attached')
    shot('outline')
    page.goto('https://lesson.test/#chapters')
    page.locator('.studyTabs').wait_for()
    shot('courses')
    page.goto('https://lesson.test/')
    page.locator('#todayPath').wait_for()
    shot('home')
    bad=page.evaluate('''() => {
      const bad=[]
      for(const course of Study.courses.slice(0,2)){
       for(const key of course.list.filter(k=>/^n|^p/.test(k))){
        Study.start(course.id,key)
        if(document.documentElement.scrollWidth>innerWidth+1)bad.push(key)
       }
      }
      for(const w of Walks.entries){
       Cinema.open(w.key)
       for(let n=0;n<3;n++){
        Cinema.scene(n,false)
        const svg=document.querySelector('#filmRoom svg.filmArt')
        if(!svg||!svg.querySelector('text'))bad.push(w.key+' '+n)
        if(document.querySelector('#filmRoom').scrollWidth>document.querySelector('#filmRoom').clientWidth+1)bad.push(w.key+' wide')
       }
       Cinema.close()
      }
      for(const f of Cinema.films){
       Cinema.open(f.key,true)
       Cinema.scene(f.scenes.length-1,false)
       const room=document.querySelector('#filmRoom'),diagram=room.querySelector('.caseArt')
       if(!diagram||room.scrollWidth>room.clientWidth+1)bad.push(f.key+' worked example')
       for(const label of diagram.querySelectorAll('text')){
        const b=label.getBBox(),view=diagram.viewBox.baseVal
        if(b.x<0||b.x+b.width>view.width||b.y<0||b.y+b.height>view.height)bad.push(f.key+' '+label.textContent)
       }
       Cinema.close()
      }
      return bad
    }''')
    if bad:errors.append(f'{w} sizing {bad}')
    if w in (390,320):
        page.evaluate("Study.start('network','n0')")
        shot('first')
        page.locator('.miniExperiment>summary').click()
        page.locator('.trySetting button').nth(1).click()
        assert 'Layer 4' in page.locator('.trySetting output').inner_text()
        page.evaluate("Study.start('security','p0')")
        shot('control')
        page.locator('.miniExperiment>summary').click()
        page.locator('.trySetting button').nth(2).click()
        assert 'Detect and prevent' in page.locator('.trySetting output').inner_text()
        page.evaluate("Study.start('network','n9')")
        page.locator('.miniExperiment>summary').click()
        page.locator('.trySetting button').nth(1).click()
        page.evaluate("window.scrollTo(0,0)")
        shot('stp')
    if w==390:
        page.emulate_media(reduced_motion="no-preference")
        for key,n in [('w0',2),('w3',2),('w4',1),('w5',2),('w7',1),('w6',1),('w8',1),('w10',1),('w14',2),('w16',2),('w17',2),('n0',1)]:
            page.evaluate('''([key,i])=>{Cinema.open(key);Cinema.scene(i);Cinema.toggle();Cinema.seek(930)}''',[key,n])
            shot(key)
            page.locator('.filmX').click()
        page.evaluate('''()=>{Cinema.open('w0');Cinema.toggle();Cinema.seek(350);Cinema.toggle()}''')
        seek_over(400)
        page.locator('.filmX').click()
        page.evaluate("state.cinema.muted=false")
        page.locator('.lessonPoster').click()
        seek_over(10)
        page.locator('#filmPlay').click()
        page.locator('#filmSeek').fill('500')
        page.locator('#filmAudio').click()
        assert page.locator('#filmSeek').input_value()=='500'
        page.locator('#filmAudio').click()
        assert 'Resume' in page.locator('#filmPlay').inner_text()
        page.locator('#filmPlay').click()
        seek_over(530)
        page.locator('.filmX').click()
        page.evaluate("Study.start('network',Walks.get('w8').anchor,'w8')")
        page.locator('.miniExperiment>summary').click()
        page.get_by_role('button',name='Predict an outcome').click()
        assert 'spare' not in page.locator('.walkBody').inner_text()
        assert not page.locator('.walkBody .walkThumb').count()
        page.get_by_role('button',name='At the tunnel router').click()
        assert '100 B too large' in page.locator('.walkBody output').inner_text()
        page.get_by_role('button',name='Explore this change').click()
        page.get_by_role('button',name='Lose feedback').click()
        assert 'retries' in page.locator('.ptb [role=status]').inner_text()
        page.evaluate('deskGo()')
        tab=page.locator('.deskTabs button').nth(1)
        tab.focus()
        page.keyboard.press('Enter')
        assert 'active' in tab.get_attribute('class')
        errors.extend(page.evaluate("""()=>{
 let issues=new Set()
 function inspect(){
 for(const el of document.querySelectorAll('[data-click],[data-change],[data-input],[data-submit],[data-keydown]')){
 for(const k of ['click','change','input','keydown','submit']){
 const v=el.dataset[k]
 if(v)try{ParkActions.resolve(v,el)}catch(e){issues.add(v+' '+String(e))}
 }
 }
 }
 for(const course of Study.all){
 Study.open(course.id);inspect()
 for(const key of course.list){
 if(key.startsWith('r'))state.rescue.run=null
 Study.start(course.id,key);inspect()
 }}
 for(let i=0;i<5;i++){Trail.show(i);inspect()}
 for(let i=0;i<6;i++){edge(i);inspect()}
 for(let i=0;i<10;i++){lab(i);inspect()}
 for(let i=1;i<17;i++){workshop(i);inspect()}
 for(const f of [studio,playCDN,examHub,deskGo,logBench,showWords,()=>Cinema.open('w2'),()=>Cinema.close(),()=>Study.start('security','p2'),()=>Plus.check(0),()=>Study.start('security','p8'),()=>Plus.check(0),()=>Plus.advance(),()=>quizFor(0),()=>{workshop(0);tfStart(0)},()=>Cards.hub(),()=>Cards.start('mix'),()=>Clocks.open(),()=>Sims.hub(),()=>Review.open()]){
 try{f();inspect()}catch(e){issues.add(String(e.stack).slice(0,270))}
 }
 return [...issues]
 }"""))
    page.close()
    print('Passed',w,h,flush=True)

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'),headless=True)
    for w,h in [(390,844),(1366,940),(320,640),(812,375),(768,1024)]:
        run(browser,w,h)
    browser.close()
assert not errors, errors
