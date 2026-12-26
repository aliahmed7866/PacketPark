"""Exercise bundled UI with a synthetic learner. No live account or network."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
import io, json, shutil, wave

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
        body=Path('dist',name).read_text().replace('/*PROFILE*/','window.parkMember='+json.dumps(member))
        return route.fulfill(body=body,content_type='text/html; charset=utf-8')
    if name.endswith('.mp3'):
        return route.fulfill(body=clip.getvalue(),content_type='audio/wav')
    path=Path('dist',name)
    if path.is_file():return route.fulfill(path=path)
    route.abort()

def run(browser,w,h):
    page=browser.new_page(viewport={'width':w,'height':h},reduced_motion='reduce',service_workers='block')
    page.route('**/*',serve)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(4500)
    def shot(name):
        page.screenshot(path=out/f'{w}-{name}.png')
        if page.evaluate('document.documentElement.scrollWidth>innerWidth+1'):
            errors.append(f'{w} overflow on {name}')
    page.goto('https://lesson.test/#course/network/n3')
    page.wait_for_selector('.lessonPoster')
    shot('tcp')
    page.get_by_role('button',name='Reset',exact=True).click()
    assert 'refused' in page.locator('.trySetting output').inner_text()
    assert page.locator('[data-choice=w0-1]').count()==1
    page.locator('.reading.tools select').select_option('2')
    assert page.locator('.lessonIntro .m2').is_visible()
    page.locator('.reading.tools select').select_option('0')
    page.locator('.walkTabs button').last.click()
    assert not page.locator('.trySetting').count()
    page.locator('.walkTabs button').first.click()
    page.evaluate('state.cinema.muted=true')
    page.locator('button.lessonPoster').click()
    page.locator('#filmPlay').click()
    page.locator('#filmSeek').fill('530')
    assert page.locator('#filmSeek').input_value()=='530'
    shot('player')
    page.locator('#filmRead').click()
    assert page.locator('#filmText button').count()==3
    page.locator('#filmText button').nth(1).click()
    assert 'Scene 2' in page.locator('#filmCount').inner_text()
    page.locator('.filmX').click()
    page.goto('https://lesson.test/#course/security/p17')
    page.locator('[data-watch=w14]').wait_for()
    shot('passkey')
    page.locator('.walkTabs button').last.click()
    assert page.url.endswith('p17/overview')
    page.locator('.walkTabs button').first.click()
    assert page.url.endswith('p17/w14')
    page.locator('.spChoice').first.click()
    assert page.locator('.spFeedback').is_visible()
    assert page.locator('[data-watch=w14]').count()==1
    page.get_by_role('button',name='Courses',exact=True).click()
    page.locator('.finder input').fill('negative dns')
    page.locator('#matches .found').first.click()
    page.locator('[data-watch=w6]').wait_for()
    assert page.url.endswith('n15/w6')
    page.get_by_role('button',name='12:02:00',exact=True).click()
    assert 'expired' in page.locator('.trySetting output').inner_text()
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
      return bad
    }''')
    if bad:errors.append(f'{w} sizing {bad}')
    if w in (390,320):
        page.evaluate("Study.start('network','n0')")
        shot('first')
        page.locator('.trySetting button').nth(1).click()
        assert 'Layer 4' in page.locator('.trySetting output').inner_text()
        page.evaluate("Study.start('security','p0')")
        shot('control')
        page.locator('.trySetting button').nth(2).click()
        assert 'Detect and prevent' in page.locator('.trySetting output').inner_text()
        page.evaluate("Study.start('network','n9')")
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
        page.wait_for_function('Number(document.querySelector("#filmSeek").value)>400')
        page.locator('.filmX').click()
        page.evaluate("state.cinema.muted=false")
        page.locator('.lessonPoster').click()
        page.wait_for_function("Number(document.querySelector('#filmSeek').value)>10")
        page.locator('#filmPlay').click()
        page.locator('#filmSeek').fill('500')
        page.locator('#filmAudio').click()
        assert page.locator('#filmSeek').input_value()=='500'
        page.locator('#filmAudio').click()
        assert 'Resume' in page.locator('#filmPlay').inner_text()
        page.locator('#filmPlay').click()
        page.wait_for_function("Number(document.querySelector('#filmSeek').value)>530")
        page.locator('.filmX').click()
    page.close()
    print('Passed',w,h,flush=True)

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('google-chrome'),headless=True)
    for w,h in [(390,844),(1366,940),(320,640),(812,375),(768,1024)]:
        run(browser,w,h)
    browser.close()
assert not errors, errors
