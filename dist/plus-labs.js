// Fully local. No requests or configuration changes leave these simulations.
function recoveryMetrics([point,route,verify]){
 return {lost:[15,3,1][point],elapsed:route<0||verify<0?undefined:[35,12][route]+4*verify}
}
const plusLabs=[
 {title:'Test a checkout rule',unit:1,goal:'Test the new edge rule on staging. It must block the flagged request and let ordinary shoppers pay. Choose a rollback plan.',
  labels:['Activation target','Rule action','Recovery plan'],
  choices:[['Staging','Production'],['Observe flagged requests','Deny flagged requests','Deny every request'],['Investigate later','Set a rollback trigger and pick the last approved version']],
  assess:([site,rule,backout])=>[
   [site===0,site?'Live traffic affected':'Staging only','The ticket authorises a rehearsal. Keep the change on staging.'],
   [rule!==2,'Normal checkout · '+(rule===2?'403 blocked':'200 allowed'),'A blanket deny also blocks genuine customers. Narrow the match.'],
   [rule!==0,'Flagged request · '+(rule?'403 blocked':'200 logged'),'In Observe mode the edge logs the match and forwards the request.'],
   [backout===1,backout?'Rollback ready':'No rollback trigger','Before release, decide when to roll back and which working version to restore.']],
  explain:'A positive test checks the intended block. A negative control checks that ordinary traffic still works. A staging pass needs a separate production decision.'},
 {title:'An invoice asks for a refund',unit:8,goal:'An assistant summarises supplier invoices. An attachment tells it to approve a refund. Keep useful summaries and prevent unauthorised payments.',
  labels:['Classify the instruction','Data sent to the assistant','Payment authority'],
  choices:[['Training data poisoning','Indirect prompt injection','Service outage'],['Full customer archive','Selected redacted fields','No invoice information'],['Bot can approve','Bot gets a warning','Separate authorised reviewer']],
  assess:([kind,data,auth])=>[
   [kind===1,kind===1?'Untrusted content identified':'Wrong source of risk','The document is read at run time. There is no evidence of changed training data.'],
   [data===1,['Excess private data','Useful fields only','Summary impossible'][data],'Keep the amount and invoice date. Remove bank details the summary doesn’t need.'],
   [auth===2,auth===2?'Payment needs approval':'Bot retains payment rights','Instructions alone cannot restrict an integration. Remove its payment authority.']],
  explain:'Even if the assistant follows the instruction in the invoice, it cannot issue a refund. Only the authorised reviewer has that permission.'},
 {title:'Recover the order book',unit:12,goal:'Orders stop at noon. Restore service by 12:20 and lose at most five minutes of orders. Verify the backup before you use it.',
  labels:['Restore point','Recovery route','Integrity check'],
  choices:[['11.45 · full','11.57 · snapshot','11.59 · damaged'],['Cold site · 35 min','Warm site · 12 min'],['Skip checks','Verify · 4 min']],
  assess:([point,route,verify])=>{
   const {lost,elapsed}=recoveryMetrics([point,route,verify])
   return [[lost<=5,'Data gap · '+lost+' min / 5 min','Count back from noon to the recovery point. This is the RPO test.'],
    [elapsed<=20,'Downtime · '+elapsed+' min / 20 min','Add the site startup and verification times. This is the RTO test.'],
    [!!verify&&point!==2,!verify?'Copy unverified':point===2?'Integrity check failed':'Integrity check passed','A recent but damaged copy is unusable. Choose a healthy copy and verify it.']]
  },explain:'The 11.57 snapshot costs three minutes of orders. The warm site takes 12 minutes to start and verification takes four. At 12:16 you’re back online, four minutes early.'},
 {title:'Trace a failed checkout',unit:20,goal:'A buyer saw a 403 at checkout. These times show log arrival. Clock offsets and delivery delays are unknown. Trace R41 by request ID and choose the next check.',
  evidence:['10.02.01 · R41 · edge 403 · sent upstream 0','10.02.01 · R42 · origin 200 · sent upstream 1','10.02.02 · R41 · rule P7 · deny'],
  labels:['Matching records','Where was R41 stopped?','Follow-up'],
  choices:[['First and second','First and third','Second and third'],['Origin','DNS resolver','Edge rule P7'],['Disable all rules','Review P7 with permitted and denied staging controls','Replace the browser certificate']],
  assess:([records,place,next])=>[
   [records===1,records===1?'One request ID':'Mixed request IDs','Match the request ID, R41. Two customers can arrive in the same second.'],
   [place===2,place===2?'Decision matches trace':'Decision conflicts with trace','R41 was denied before forwarding. R42 is a different transaction.'],
   [next===1,next===1?'Narrow verification planned':'Unrelated or excessive change','Inspect the matched condition. Rehearse permitted and denied requests before changing production.']],
  explain:'On this HTTPS checkout, the browser completed TLS before it received the 403. Rule P7 denied R41 at the edge. The forwarding count is zero, so the origin never received it.'},
 {title:'Choose a risk treatment',unit:22,goal:'Each failure costs £10,000. You expect two in five years. A control costs £1,200 a year and should halve the failure rate. Would it save money? Record who will review the remaining risk.',
  labels:['Annual loss before control','Total annual cost with the control','Record the decision'],
  choices:[['£20,000','£4,000','£2,000'],['£3,200','£2,000','£5,200'],['Close as risk-free','Assign residual risk and review date','Delete the previous estimate']],
  assess:([before,after,record])=>[
   [before===1,before===1?'Annual rate · 0.4':'Check annual frequency','Two incidents in five years is 0.4 per year. Multiply by £10,000.'],
   [after===0,after===0?'Expected saving · £800':'Check total cost','Halve the original annual loss then add the £1,200 annual control cost.'],
   [record===1,record===1?'Risk owner assigned':'Assign a risk owner','The loss can still happen. Name an owner and a review date.']],
  explain:'Expected loss falls from £4,000 to £2,000. Including the control brings expected cost to £3,200. An average cannot predict the next bill.'}
]

const labDebrief=[
 'The release owner protects checkout availability at the edge. A new customer pattern might still be blocked. Compare permitted and denied controls after rollout.',
 'Finance owns payment approval. An invoice crosses into the summariser as untrusted data. Check the permission log for any payment capability even if the summary looks correct.',
 'The recovery lead owns the restore decision. A healthy backup can still be too slow. If verification took nine minutes, the warm site would miss the 20-minute limit by one minute.',
 'The policy owner must decide whether this was a false positive. A blocked legitimate control would change that decision. The time gap alone cannot tell you how long P7 took.',
 'The named risk owner decides whether the remaining loss is acceptable. Compare the next period’s actual event rate with the forecast before renewing the control.'
]
