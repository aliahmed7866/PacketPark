// Fully local. No requests or configuration changes leave these simulations.
function recoveryMetrics([point,route,verify]){
 return {lost:[15,3,1][point],elapsed:route<0||verify<0?undefined:[35,12][route]+4*verify}
}
const plusLabs=[
 {title:'Ship a safer rule',unit:1,goal:'Rehearse an updated edge rule without affecting live traffic. Block the flagged test, keep normal checkout working and prepare to reverse the change.',
  labels:['Activation target','Rule action','Recovery plan'],
  choices:[['Staging','Production'],['Observe flagged requests','Deny flagged requests','Deny every request'],['Investigate later','Approved previous version + trigger']],
  assess:([site,rule,backout])=>[
   [site===0,site?'Live traffic affected':'Staging only','The ticket authorises a rehearsal. Keep the change on staging.'],
   [rule!==2,'Normal checkout · '+(rule===2?'403 blocked':'200 allowed'),'A blanket deny also blocks genuine customers. Narrow the match.'],
   [rule!==0,'Flagged request · '+(rule?'403 blocked':'200 logged'),'An observation records a match but still forwards the request.'],
   [backout===1,backout?'Rollback ready':'No rollback trigger','Agree a trigger and the known good version before rollout.']],
  explain:'A positive test checks the intended block. A negative control checks that ordinary traffic still works. A staging pass needs a separate production decision.'},
 {title:'Triage the AI ticket',unit:8,goal:'An assistant summarises supplier invoices. An attachment tells it to approve a refund. Keep useful summaries and prevent unauthorised payments.',
  labels:['Classify the instruction','Data sent to the assistant','Payment authority'],
  choices:[['Training data poisoning','Indirect prompt injection','Service outage'],['Full customer archive','Selected redacted fields','No invoice information'],['Bot can approve','Bot gets a warning','Separate authorised reviewer']],
  assess:([kind,data,auth])=>[
   [kind===1,kind===1?'Untrusted content identified':'Wrong source of risk','The document is read at run time. There is no evidence of changed training data.'],
   [data===1,['Excess private data','Useful fields only','Summary impossible'][data],'Preserve the useful invoice fields and minimise sensitive data.'],
   [auth===2,auth===2?'Payment needs approval':'Bot retains payment rights','Instructions alone cannot restrict an integration. Remove its payment authority.']],
  explain:'A model may misunderstand a document. The separate permission check still stops that misunderstanding turning into a payment.'},
 {title:'Recover the order book',unit:12,goal:'An outage begins at 12.00. Lose at most 5 minutes of orders and restore within 20 minutes. Only verified copies may go live.',
  labels:['Restore point','Recovery route','Integrity check'],
  choices:[['11.45 · full','11.57 · snapshot','11.59 · damaged'],['Cold site · 35 min','Warm site · 12 min'],['Skip checks','Verify · 4 min']],
  assess:([point,route,verify])=>{
   const {lost,elapsed}=recoveryMetrics([point,route,verify])
   return [[lost<=5,'Data gap · '+lost+' min / 5 min','Count back from noon to the recovery point. This is the RPO test.'],
    [elapsed<=20,'Downtime · '+elapsed+' min / 20 min','Add the site startup and verification times. This is the RTO test.'],
    [!!verify&&point!==2,!verify?'Copy unverified':point===2?'Integrity check failed':'Integrity check passed','A recent but damaged copy is unusable. Choose a healthy copy and verify it.']]
  },explain:'The 11.57 snapshot loses three minutes of writes. Twelve minutes to recover plus four to verify gives sixteen minutes of downtime. Both targets hold.'},
 {title:'Trace a failed checkout',unit:20,goal:'The buyer reports request R41. Attribute its 403, identify the action and choose a safe response. The records below are fictional.',
  evidence:['10.02.01 · R41 · edge 403 · sent upstream 0','10.02.01 · R42 · origin 403 · sent upstream 1','10.02.02 · R41 · rule P7 · deny'],
  labels:['Matching records','Where was R41 stopped?','Follow-up'],
  choices:[['First and second','First and third','Second and third'],['Origin','DNS resolver','Edge rule P7'],['Disable all rules','Review P7 and retest on staging','Replace the browser certificate']],
  assess:([records,place,next])=>[
   [records===1,records===1?'One request ID':'Mixed request IDs','Join on R41. Two customers can arrive in the same second.'],
   [place===2,place===2?'Decision matches trace':'Decision conflicts with trace','R41 was denied before forwarding. R42 is a different transaction.'],
   [next===1,next===1?'Narrow verification planned':'Unrelated or excessive change','Inspect the matched condition. Rehearse permitted and denied requests before changing production.']],
  explain:'The browser received HTTP, so first-leg TLS worked. A status code alone cannot identify the source. The matching action and forwarding count can.'},
 {title:'Choose a risk treatment',unit:22,goal:'A failure costs £10,000 and occurs about twice in five years. Choose a control costing £1,200 per year that cuts expected frequency in half. Complete the decision record.',
  labels:['Annual loss before control','Annual cost after control, including the control','Record the decision'],
  choices:[['£20,000','£4,000','£2,000'],['£3,200','£2,000','£5,200'],['Close as risk-free','Assign residual risk and review date','Delete the previous estimate']],
  assess:([before,after,record])=>[
   [before===1,before===1?'Annual rate · 0.4':'Check annual frequency','Two incidents in five years is 0.4 per year. Multiply by £10,000.'],
   [after===0,after===0?'Expected saving · £800':'Check total cost','Halve the original annual loss then add the £1,200 annual control cost.'],
   [record===1,record===1?'Remaining risk owned':'Missing accountability','The loss can still happen. Name an owner and a review date.']],
  explain:'Expected loss falls from £4,000 to £2,000. Including the control brings expected cost to £3,200. An average cannot predict the next bill.'}
]
