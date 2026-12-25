/* OMR chat: ready-written answers, email signup and booking for omrretention.com.
   Product answers come from this site and the live app. Retention answers name the study or company behind each figure.
   If a page, a price or the app changes, change its answer here too.
   Nothing a visitor types leaves their browser, except an email address they choose to give. */
(function () {
'use strict';
if (window.__omrChat) return; window.__omrChat = 1;

var BOOK = 'https://cal.com/omrretention/30min';
var MAIL = 'aj@omrretention.com';
var PREVIEW = !!window.OMR_CHAT_PREVIEW;
/* The email list. Set on:false to hide it everywhere in the chat. */
var LIST = {
  on: true,
  url: 'https://qzowvpmeasuracstdgmf.supabase.co/rest/v1/rpc/join_email_list',
  key: 'sb_publishable_Yt3JYXcr2rxfdBTVKTwKhQ_m_DZivna', /* public by design, same one the app uses */
  consent: 'By joining, you agree to get member retention tips and OMR news by email. Every email has an unsubscribe link. Your address is used only for this.'
};

/* ---------- Answers ----------
   q: the question on the button. a: the answer. l: link to the page it comes from.
   n: next questions. m: [pattern, points] pairs that match typed questions. */
var A = {
what: { q: 'What does OMR do?', a: '<p>OMR spots the members who are drifting away from your gym or studio, and helps your coaches bring them back before they cancel.</p><p>Every morning, each coach gets a short list of members to reach out to, with a text ready to send.</p>', l: ['How it works', 'how-it-works.html'], n: ['price', 'setup', 'consult'],
  m: [[/\bwhat (is|does|do|are|can) (omr|this|it|you|you guys|(your|the) (company|software|platform|product|app|service))( all)?( do| about| for| offer| help with)?( exactly)?$/, 5], [/\bhow (does|do) (omr|this|it|the (platform|software|app)) work\b/, 5], [/\bhow it works\b/, 5], [/\btell me (more )?about (omr|this|it)\b/, 5], [/\bexplain\b/, 2], [/\bwhat (is|exactly is|this is) (this|omr|that|the) ?(company|site|website|thing|business|service|about)?$|\bwhat (exactly )?(is|does) (this|omr)\b|\bwhat omr (is|does)\b/, 4], [/\bhow (does|do|will|would) (omr|this|it)( \w+)? work\b/, 5], [/\bretention\b/, 1], [/\bone more rep\b/, 4]] },
setup: { q: 'How do I get set up?', a: '<p>It takes three steps:</p><ol><li><b>Connect your gym software.</b> PushPress connects directly. Wodify and other software work from a member export you upload as a CSV or Excel file.</li><li><b>Approve your messages.</b> Read the automatic emails once and approve the ones you want.</li><li><b>Coaches get their list.</b> Each morning, every coach sees who to reach and the words to send.</li></ol>', l: ['How it works', 'how-it-works.html'], n: ['software', 'consult', 'ok'],
  m: [[/\b(set ?up|setting up|onboard\w*|implement\w*|install\w*)\b/, 4], [/\bget(ting)? started\b|\bstart using\b|\bhow do i (start|begin)\b/, 5], [/\bsteps\b/, 4], [/\bsign up\b|\bsetting (it|this|that|omr) up\b|\bjoin omr\b/, 4], [/\bset (it|this|that|omr|us|me|everything) up\b|\bget (going|up and running)\b|\bup and running\b|\bhow (soon|quick\w*|fast) (can|could|will|do) (i|we) (start|begin|get|use|be|go)\b/, 5]] },
gyms: { q: 'What kinds of gyms is this for?', a: '<p>Independent gyms, CrossFit boxes, and pilates and yoga studios.</p><p>If your members book or check in through gym software, it works for you.</p>', l: ['FAQ', 'faq.html'], n: ['software', 'price', 'consult'],
  m: [[/\bcross ?fit\b|\bpilates\b|\byoga\b|\bstudios?\b|\bbox(es)?\b|\bbarre\b|\bmartial\b|\bbjj\b|\bboxing\b|\bstrength gym\b/, 3], [/\b(kinds?|types?|sorts?) of (gyms?|business\w*|studios?)\b/, 5], [/\bwho (is|s) (this|it|omr) for\b/, 5], [/\b(work|right|good|fit|made|built|suit\w*) (for|with) (my|a|an|our|small|independent)\b/, 2], [/\bmy (gym|studio|box)\b/, 1]] },
multi: { q: 'Can I use OMR for more than one location?', a: '<p>OMR can help owners with more than one location.</p><p>The right setup depends on your gyms, so start with a free 30 Minute Retention Consultation. Tell Aaron how many locations you have and what software each one runs, and you\'ll go through the setup and the cost together.</p>', n: ['consult', 'software', 'gyms'], book: 1,
  m: [[/\b(multi|multiple|many|several|both|all|two|three|four|five|six|seven|eight|nine|ten|dozen|couple|few|more|additional|different|separate|second|2nd|third|3rd|other|another|new|extra|each|every|per|\d+)( (of|my|our|the|more|other|different|separate|new|gym|fitness|yoga|pilates|crossfit|cross fit)){0,3} (locations?|sites?|branch(es)?|facilit(y|ies))\b(?! (gone|quit))/, 12], [/\b(multiple|several|both|all|two|three|four|five|six|seven|eight|nine|ten|couple|few|second|2nd|third|3rd|another|[2-9]|1\d)( (of|my|our|the|more|other|different|separate|yoga|pilates|crossfit|cross fit)){0,3} (gyms?|studios?|box(es)?|clubs?)\b(?! (use|using|have|has))/, 12], [/\bmore than (one|1|a single) (of |yoga |pilates |crossfit |fitness )?(gym|studio|box|location|club|place|site|facility|business)\b|\b(own|run|have|manage|operate) more than (one|1)$|\bmulti ?(location|site|gym|studio|unit)s?\b/, 12], [/\b(my|our) (locations|gyms|studios|boxes)\b|\b(own|run|manage|operate)( \w+)? (locations|gyms|studios|boxes)\b/, 12], [/\bfranchis\w*\b|\b(gym|studio|small|regional) chains?\b|\blocation\b.*\blocations?\b|\bchain of\b|\b(a|own|run) chain\b/, 12]] },
software: { q: 'Do I need to change my gym software?', a: '<p>No. PushPress connects to OMR directly.</p><p>Wodify and any other gym software work from a member export, which you upload as a CSV or Excel file.</p>', l: ['How it works', 'how-it-works.html'], n: ['update', 'send', 'setup'],
  m: [[/\bpush ?press\b|\bwodify\b|\bmind ?body\b|\bzen ?planner\b|\bgymdesk\b|\bglofox\b|\bteam ?up\b|\bmomence\b|\bmariana\b|\btriib\b|\babc\b|\bmomoyoga\b|\bvagaro\b|\bwalla\b/, 5], [/\b(change|switch|replace|leave|keep) (my |our |from )?(current |gym )*(software|system|crm|platform)\b/, 5], [/\bintegrat\w*|\bconnects?\b|\bconnection\b|\bcompatible\b|\bsync\w*\b/, 4], [/\bcsv\b|\bexcel\b|\bspreadsheet\b/, 3], [/\bgym (management )?software\b/, 3], [/\b(work|works|integration|integrate|connect\w*|compatible) with (my |our )?(?!me\b|you\b|aaron\b|us\b|gyms?\b|big\b|small\b|a\b|one\b|cross)\w+/, 3], [/\b(booking|billing|check ?in|existing|current) (system|software|app)\b/, 6], [/\bas (a )?(csv|excel)\b/, 3], [/\bsync\w*\b/, 0]] },
update: { q: 'How often does my data update?', a: '<p>With PushPress, every night.</p><p>With a CSV or Excel upload, each time you upload. Once a week is enough, and the Today page tells you when it\'s due.</p>', l: ['FAQ', 'faq.html'], n: ['software', 'when'],
  m: [[/\bhow often\b|\btimes a (day|week)\b/, 6], [/\bdata (live|fresh|real)\b/, 5], [/\b(updates?|updated|refresh\w*|re ?upload)\b/, 3], [/\bfresh\b|\bup to date\b|\bcurrent is\b|\breal ?time\b|\bnightly\b|\bevery (day|night|week)\b/, 3], [/\bupload (it |my \w+ |a (file|list) )?(every|each|again)\b/, 3]] },
when: { q: 'When does a member show up on the list?', a: '<p>New members show up if they haven\'t come in by day 7.</p><p>Anyone else shows up after 7 days without a visit, and is marked at risk at 10. Members who usually come once a week get a little longer: 11 days, then 14.</p>', l: ['FAQ', 'faq.html'], n: ['texts', 'kids', 'reports'],
  m: [[/\bat risk\b|\bwatch list\b|\bwatchlist\b/, 4], [/\b(when|how) (does|do|is|are|will) (a |the |my )?(new )?members? (show|get|appear|flagged|marked|on)\b/, 5], [/\bhow (do|does|will) (you|it|omr|the \w+) (know|tell|decide|spot|flag|detect|predict|find)\b/, 5], [/\bhow many days\b/, 4], [/\bwarns?\b|\bslipping\b|\bworry about\b|\b(is|are|s) drifting\b/, 7], [/\bflag\w*\b|\bdrifting\b|\bearly warning\b|\binactive\b|\b(about|going) to (leave|quit|cancel)\b/, 4]] },
texts: { q: 'Who sends the texts to members?', a: '<p>Your coaches, in their own name. OMR writes the text, and the coach sends it.</p><p>Automatic texts to members aren\'t available yet. They\'re being built now.</p>', l: ['Roadmap', 'roadmap.html'], n: ['ok', 'today', 'kids'],
  m: [[/\btexts?\b|\btexting\b|\bsms\b/, 4], [/\bwho (sends?|texts?|messages?|contacts?)\b/, 4], [/\b(contact|message|text|reach out to) (my |our |the )?(members?|people)\b/, 5], [/\bmessag\w* (my |our |the )?members?\b/, 3], [/\bautomat\w* (text|sms|message)\w*/, 3]] },
ok: { q: 'Does anything go out without my OK?', a: '<p>No. Automatic emails wait until you approve them, and coaches read every text before they send it.</p>', l: ['How it works', 'how-it-works.html'], n: ['texts', 'kids', 'today'],
  m: [[/\bwithout (my|me|our|asking|approval|permission)\b/, 5], [/\bapprov\w*\b|\bpermission\b|\bcontrol\b|\bemail people\b|\bbefore (they|it|emails|texts) (go|goes|send|get)\b/, 5], [/\b(control|edit|change|write|customi[sz]e) (the |my |our |what )?(messages?|emails?|texts?|wording|goes|gets|templates?)\b/, 4], [/\bautomat\w* emails?\b/, 4], [/\bspam (my|our) members\b/, 5], [/\bemails? (to )?(my|our) members\b/, 3]] },
today: { q: 'What can I use today?', a: '<p>These all work today:</p><ul><li>Early warning</li><li>New member check-ins</li><li>Automatic emails</li><li>Reports</li><li>First 90 days milestones</li></ul><p>Win-backs and automatic texts to members are being built now.</p>', l: ['Roadmap', 'roadmap.html'], n: ['reports', 'price', 'consult'],
  m: [[/\bfeatures?\b|\bavailable\b|\binclude[sd]?\b/, 3], [/\bwin ?backs?\b/, 5], [/\b(cancell?ed|former|past|old|ex|lost) members?\b/, 3], [/\bbring (back|them back)\b|\binvite \w+ back\b/, 3], [/\broad ?map\b|\bcoming soon\b|\bcoming next\b|\bwhat s next\b|\bbeing built\b|\bbuilding\b/, 5], [/\b(working|coming|building) (on )?next\b|\bin the works\b|\blive yet\b|\bmain features\b/, 4], [/\bmilestones?\b|\bfirst 90 days\b/, 4], [/\bwhat (can|could) (i|it|omr|we) (use|do)\b/, 3]] },
reports: { q: 'What reports do I get?', a: '<p>A weekly email and a live Reports page. They show who is still visiting, how new members are settling in and which check-ins brought people back.</p><p>You also get a one-page report on your gym from the free 30 Minute Retention Consultation.</p>', l: ['See a sample report', 'sample-report.html'], n: ['consult', 'today', 'price'],
  m: [[/\breport(s|ing)?\b/, 4], [/\bweekly (email|report|summary)\b/, 5], [/\bsample\b|\bexample\b|\bdemo\b|\bscreenshots?\b/, 3], [/\bdash ?boards?\b|\banalytics\b|\bmetrics\b|\bstats\b/, 3]] },
price: { q: 'How much does it cost?', a: '<p>There are three plans, month to month:</p><ul><li><b>Solo, $149 a month:</b> software only.</li><li><b>Spotter, $349 a month:</b> software with support.</li><li><b>Coach, $500 a month:</b> software with a consulting partner.</li></ul><p>Your gym software stays billed to you directly.</p>', l: ['Pricing', 'pricing.html'], n: ['plans', 'contract', 'worth'],
  m: [[/\bpric(e|es|ing|ey)\b|\bcosts?\b|\bfees?\b|\brates?\b/, 4], [/\bhow much\b/, 4], [/\b(per|a) month\b|\bmonthly\b/, 2], [/\bexpensive\b|\bdamage\b|\bcheap\w*\b|\bafford\w*\b|\bbudget\b/, 3], [/\bpay\b/, 2], [/\bcharge\w*\b|\brun me\b|\bset me back\b/, 3], [/\bplans?\b|\btiers?\b|\bpackages?\b|\bsubscription\b/, 3]] },
plans: { q: 'What\'s the difference between the plans?', a: '<ul><li><b>Solo, $149:</b> the morning check-in list with ready-to-send texts, automatic emails you approve once, a weekly report, a live Reports page and email support.</li><li><b>Spotter, $349:</b> everything in Solo, plus 1 success hour a month with Aaron and a 30-minute review of your numbers every month.</li><li><b>Coach, $500:</b> everything in Spotter, with 2 success hours a month, a weekly check-in with you and coaching for your staff.</li></ul><p>Automatic texts to members are coming soon to Spotter and Coach.</p>', l: ['Pricing', 'pricing.html'], n: ['hour', 'worth', 'consult'],
  m: [[/\bsolo\b|\bspotter\b|\bcoach plan\b|\bcoach tier\b/, 6], [/\b(difference|compare|comparison|versus|vs)\b/, 4], [/\bpopular\b|\b(upgrade|downgrade|switch) (my )?plans?\b|\bwhich (plan|one|tier|package)\b|\b(best|right) (plan|one|tier)\b/, 6], [/\bplans? (include|come|have|offer)\w*\b|\b(each|every|all the|the) plans?\b|\bincluded? (in|with)\b/, 5], [/\bwhat (do|does|will|would) (i|you|we|each plan|the \w+ plan) (get|include)\b/, 4], [/\bsupport\b|\bconsult(ing|ant) partner\b/, 3]] },
hour: { q: 'What\'s a success hour?', a: '<p>Time with Aaron, spent where it helps most: setting up your gym, training your coaches, writing your messages or going through your numbers.</p><p>Spotter has 1 a month and Coach has 2. Extra success hours are $125 each, and unused hours don\'t roll over.</p>', l: ['Pricing', 'pricing.html'], n: ['plans', 'price', 'aaron'],
  m: [[/\bsuccess hours?\b/, 7], [/\broll ?over\b|\bcarry over\b|\bunused\b|\bextra (hours?|time|help)\b/, 5], [/\btrain(ing)? (my |our |the )?(coach|staff|team)\w*\b/, 4]] },
contract: { q: 'Is there a contract?', a: '<p>No long-term contract. Plans are month to month, and you can cancel any time in the app, under Settings, or by email.</p><p>There\'s no call to make and no cancellation fee. You can keep using OMR for 30 days after you cancel, and change your mind in that time.</p>', l: ['FAQ', 'faq.html'], n: ['leave', 'price', 'consult'],
  m: [[/\bcontracts?\b|\bcommit(ments?|ted|ting)?\b|\bminimum term\b|\blocked in\b|\block in\b|\bmonth to month\b|\bsign (anything|something|a|an)\b|\bannual\w*\b|\byearly\b|\blong term\b/, 5], [/\b(can|could|do|how|to) (i |we |you )?(cancel|quit|stop|end)\b(?! (them|members|people))/, 5], [/\bhow long am i\b/, 3], [/\bcancel (any ?time|my (plan|subscription|account))\b|\bcancellation (policy|fee|terms)\b/, 6]] },
worth: { q: 'Will it pay for itself?', a: '<p>It depends on what your members pay and how many you keep.</p><p>For example, keeping 2 members a month at $200 each is $400 in dues. That\'s more than Solo ($149) or Spotter ($349), and 80% of Coach ($500). It\'s an estimate, not a promise.</p><p>The Pricing page has sliders you can set to match your gym.</p>', l: ['Try the sliders', 'pricing.html#calc'], n: ['price', 'consult', 'lose'],
  m: [[/\bmake (me|us) money\b|\bpay off\b|\bmembers? .*\bneed to (save|keep)\b|\bworth (it|the)\b|\bpays? for itself\b|\broi\b|\breturn on\b|\bbreak even\b/, 6], [/\bcalculator\b|\bhow much (will|would|could|can|do) (i|we|it) (save|make|earn|keep|gain|lose)\b/, 6]] },
consult: { q: 'What happens on the free consultation?', a: '<p>It\'s a 30 Minute Retention Consultation with Aaron, and there\'s no commitment.</p><ol><li><b>Book a time</b> on Aaron\'s calendar.</li><li><b>Upload your export.</b> Create your private OMR account and add your member list and visit history.</li><li><b>Talk it through.</b> Aaron turns it into a one-page report, and you go over it together.</li></ol>', l: ['About the consultation', 'free-check.html'], n: ['free', 'send', 'after'], book: 1,
  m: [[/\bconsult(ation)?s?\b/, 4], [/\bwhat happens\b/, 3], [/\bafter i book\b|\bon the call\b/, 4], [/\bhow long\b|\b30 ?min\w*\b/, 4], [/\bfree (check|call|report)\b/, 4], [/\bdemo\b/, 3]] },
free: { q: 'Is the consultation really free?', a: '<p>Yes. No card is needed and there\'s no commitment, and you keep your report whether or not you sign up.</p>', l: ['About the consultation', 'free-check.html'], n: ['send', 'after', 'price'], book: 1,
  m: [[/\bfree\b/, 4], [/\b(consult\w*|call) (cost|free)\b|\b(cost|pay|charge|much)\w* .*\b(consult\w*|call)\b/, 9], [/\b(no )?(credit )?card\b/, 3], [/\bcatch\b|\bobligat\w*\b|\bstrings\b/, 4]] },
send: { q: 'What do I need to send?', a: '<p>Your member list and visit history from your gym software. You upload them to your private OMR account, so please don\'t email them.</p><p>If you\'re not sure how to get them, tell Aaron which software you use and he\'ll walk you through it.</p>', l: ['About the consultation', 'free-check.html'], n: ['after', 'see', 'consult'],
  m: [[/\bwhat (do|should|will|would) (i|we|you) (need|have|send|bring|prepare)\b/, 5], [/\bexport\w*\b|\bvisit history\b|\bmember list\b/, 4], [/\bneed from (me|us)\b|\bwhat (data|info\w*|files?) (do|will|would) (you|i|we)\b.*\bneed\b|\b(send|email) (you |aaron )?(it|my|our|the) (list|member\w*|data|export|file\w*|csv)\b|\bemail you (my|our)\b/, 7], [/\bprepare\b|\bbring to\b|\bneed to (send|upload|provide|bring)\b|\bupload\b/, 4]] },
after: { q: 'What happens to my data after the consultation?', a: '<p>Your export goes into your own OMR account. You and Aaron can see it, and Aaron uses it only for your report.</p><p>If you don\'t sign up, it\'s deleted 30 days after you first upload it. You can also erase all of it yourself, any time, with the Delete my account button in Settings. Any backup copies are gone within about a week after that.</p>', l: ['FAQ', 'faq.html'], n: ['see', 'sell', 'leave'],
  m: [[/\bafter (the |my |our )?(consultation|call|report)\b/, 5], [/\bdon t (sign up|join|buy)\b/, 5], [/\bhow long (do|will|does|is|are) .*\b(keep|kept|stored?|hold|held|saved?)\b/, 7], [/\b(delete|erase|remove|wipe)\b/, 4], [/\bbackups?\b/, 4], [/\bdata\b/, 3]] },
see: { q: 'Who can see my member data?', a: '<p>You and the coaches you invite. Aaron can also see it, so he can help with setup and your reviews.</p><p>Every gym\'s data is kept separate.</p>', l: ['FAQ', 'faq.html'], n: ['sell', 'after', 'kids'],
  m: [[/\bwho (can|will|gets|has|could) (see|access|view|look|to)\b|\bwho sees\b/, 5], [/\b(you|aaron) (see|look at|read|view)\b/, 4], [/\baccess\b/, 2], [/\b(other|another|staff|coach\w*)( gyms?| studios?| owners?| people| coach\w*)? (can |could )?(see|view|access|look)\b/, 6], [/\bprivate\b|\bprivacy\b|\bsafe\b|\bsecur\w*\b|\bconfidential\b|\bprotect\w*\b/, 4], [/\bdata\b/, 3], [/\bmembers? (info\w*|details|names|records)\b/, 3]] },
sell: { q: 'Do you sell or share my data?', a: '<p>No, it\'s never sold. A few companies handle it only to run OMR: Supabase stores it, Cloudflare hosts the app and Resend sends the emails.</p><p>The FAQ lists every company involved and what each one handles.</p>', l: ['FAQ', 'faq.html'], n: ['see', 'leave', 'after'],
  m: [[/\b(sell|sold|selling) (my|our|the|your|any|this|that|it|data|info\w*|members?|email\w*)\b/, 6], [/\bdata\b.* sold\b/, 5], [/\bshar(e|ed|ing)\b/, 4], [/\bthird part(y|ies)\b|\bsupabase\b|\bresend\b|\bcloudflare\b/, 5], [/\bwhere (is|do you) .*\b(stored?|hosted|kept|keep)\b/, 6], [/\b(which|what|other) compan(y|ies)\b.*\b(data|handle|see|use)\w*\b/, 6], [/\bdata\b/, 3]] },
leave: { q: 'What happens to my data if I leave?', a: '<p>You can download your reports any time.</p><p>If you cancel, your gym\'s data is deleted within 30 days, or right away if you press Delete my account in Settings. Any backup copies are gone within about a week after that.</p>', l: ['FAQ', 'faq.html'], n: ['contract', 'see', 'sell'],
  m: [[/\bif (i|we) (leave|cancel|quit|stop)\b|\b(when|after) (i|we) (leave|cancel|quit|stop)\b/, 7], [/\bdownload\b/, 3], [/\bdata\b/, 1], [/\b(delete|erase) (my |our )?(account|gym)\b/, 4]] },
kids: { q: 'Are kids or teens ever messaged?', a: '<p>No. OMR never writes to anyone your records show as under 18, and it leaves them out when your member list comes in.</p><p>If a plan sounds like it\'s for kids or teens and a member on it has no birth date, OMR holds back until you say who the plan is for. Keep birth dates and youth plans in your gym software up to date so it can tell.</p>', l: ['FAQ', 'faq.html'], n: ['ok', 'see', 'texts'],
  m: [[/\bkids?\b|\bteens?\b|\bteenagers?\b|\bchild(ren)?\b|\bminors?\b|\byouth\b|\bunder 18s?\b|\bjuniors?\b/, 6]] },
aaron: { q: 'Who will I work with?', a: '<p>Aaron Speck. He answers his own email, and he\'s the one on your calls.</p><p>In more than 8 years of customer success and onboarding at MNTN and Recast Labs, he managed marketing campaigns for NFL and NHL teams and national energy drink and supplement brands.</p>', l: ['About', 'about.html'], n: ['consult', 'hour', 'what'],
  m: [[/\baaron\b|\bspeck\b|\baj\b/, 4], [/\bjust you\b|\bone (man|person) (company|show|band|business)\b/, 6], [/\bfounder\b|\bowner of omr\b|\bwho( is| s)? (behind|runs|owns|made|built|started|created|founded)\b/, 6], [/\bwho (will|would|do|am) i (be )?(work|talk|deal|speak|meet)\w*\b/, 9], [/\bexperience\b|\bbackground\b|\babout you\b|\bqualif\w*\b/, 3], [/\bwho are you\b/, 3]] },
lose: { q: 'How many members do gyms lose?', a: '<p>About a third every year. The Health & Fitness Association\'s 2025 Benchmarking Report put average member retention at 66.4% in 2024, across more than 17,000 facilities.</p><p>Most don\'t say they\'re leaving. They miss a week, then two, and the cancellation is the first sign.</p>', l: ['See it on the homepage', 'index.html'], n: ['goodrate', 'whyleave', 'when'],
  m: [[/\b(average|normal|typical|good) (gym |member )*(retention|churn|attrition|cancell?ation)\b/, 7], [/\bchurn\b|\battrition\b/, 4], [/\bwhy do (members|people) (leave|quit|cancel)\b/, 6], [/\bhow many (members|people)( \w+)* (lose|leave|quit|cancel)\b/, 6], [/\bgyms? lose\b/, 5], [/\bpercent\w*\b/, 3], [/\bmembers? (leave|quit|cancel|lost)\b/, 3]] },
trainers: { q: 'Is there a version for personal trainers?', a: '<p>Not yet. A dashboard for trainers who run their own clients is planned, with no date set.</p>', l: ['Roadmap', 'roadmap.html'], n: ['gyms', 'today', 'human'],
  m: [[/\bpersonal train\w*\b|\btrainers?\b|\bpt\b/, 5]] },
signin: { q: 'Where do I sign in?', a: '<p>Sign in at <a href="https://app.omrretention.com/">app.omrretention.com</a>.</p><p>Forgot your password? Use the <b>Forgot your password</b> link there. Coaches sign in with the email address you invited.</p><p>If you still can\'t get in, email Aaron at <a href="mailto:' + MAIL + '">' + MAIL + '</a>.</p>', n: ['human', 'today'],
  m: [[/\b(sign|log|logging|signing) ?in(to)?\b|\blogin\b/, 6], [/\b(already|have) .*\baccount\b|\b(get|getting) (in ?to|on) (the|my) (app|account)\b/, 6], [/\bpassword\b|\blocked out\b|\breset\b/, 6], [/\bmy account\b/, 2]] },
where: { q: 'Where is OMR based?', a: '<p>Denver, Colorado. The 30 Minute Retention Consultation is booked online.</p>', n: ['aaron', 'consult'],
  m: [[/\bwhere (are|is) (you|omr|aaron|your (office|company|locations?))\b|\byour locations?\b/, 6], [/\b(what|which) (city|state|country)\b|\boperate from\b|\bbased\b|\blocated\b|\blocation\b|\bdenver\b|\bcolorado\b/, 4]] },
bot: { q: 'Am I talking to a real person?', a: '<p>No, this is an automated helper. The answers were written ahead of time.</p><p>Aaron isn\'t on this chat. To reach him, email <a href="mailto:' + MAIL + '">' + MAIL + '</a> or book a free consultation.</p>', n: ['consult', 'what'], book: 1,
  m: [[/\b(are|r) (you|u) (a |an )?(real|human|bot|robot|person|ai|live|machine|chatgpt|automated)\b/, 9], [/\bis (this|there|it) (a |an )?(real(?! time)|human|bot|robot|person|ai|live(?! yet)|automated)\b/, 9], [/\bam i (talking|speaking|chatting)\b/, 9], [/\b(robot|chat ?bot)\b/, 4], [/\b(anyone|anybody|someone|somebody) (there|here)\b|\bis (this|it) (an? )?(live )?(automated|chat)\b|\b(person|human|someone|somebody|bot|ai) (typing|writing|answering|replying)\b/, 9]] },
human: { q: 'How do I reach Aaron?', a: '<p>Email <a href="mailto:' + MAIL + '">' + MAIL + '</a>. Aaron answers his own email.</p><p>To talk it through, book a free 30 Minute Retention Consultation.</p>', n: ['consult', 'price'], book: 1,
  m: [[/\bask (you|aaron|someone)\b|\bquestion for (you|aaron)\b|\bget me (a|an|someone)\b/, 6], [/\b(talk|speak|chat) (to|with) (a |an |some)?(human|person|someone|somebody|one|real|aaron|you|sales|rep\w*|agent|body)\b/, 8], [/\ban? email\b/, 4], [/\bcontact\b(?! (my|our|the|a) )|\breach (you|aaron|out|someone)\b|\bget in touch\b|\bcall me\b/, 6], [/\b(human|agent|representative|real person)\b/, 5], [/\bemail (address|you|aaron)\b|\byour email\b/, 6]] }
};
var ACT = {
book: { q: 'Book my free consultation', m: [[/\bbook\w*\b|\bschedul\w*\b|\bappointments?\b|\bset up a (call|time|meeting)\b|\bcalendar\b|\bmeeting\b/, 5], [/\bfind (me )?a time\b|\bdemo call\b|\bavailable (slot|time)s?\b|\b(you|aaron) (free|available)\b|\bavailable to (meet|talk)\b|\bavailability\b|\btime ?slots?\b/, 6], [/\bbook (a|my|the) (free )?(call|consult\w*|time|demo|slot|meeting)\b/, 5]] },
list: { q: 'Get retention tips by email', m: [[/\b(on|to) the list\b|\bmailing list\b|\bemail list\b|\bnews ?letter\b|\btips\b|\bsubscribe\b/, 7], [/\b(send|email) me (updates?|news|tips|info\w*|emails?|more)\b|\b(get|receive) (your|the|omr) (emails?|updates|tips|news)\b|\bsign me up\b|\bsign up for (emails?|updates|news|the list)\b|\badd me\b|\bkeep me (posted|updated)\b/, 7]] }
};
/* ---------- More answers ----------
   t: the answer as plain text. A blank line starts a new paragraph, "- " a bullet, "1. " a step, **bold**.
   s: other ways people ask it, split by |. Product answers were checked against the live app and this site.
   Every retention figure names the study or company it comes from. */
var MORE = {
/* Buying questions, answered the way Aaron approved on Dec 25 */
trial: { q: 'Is there a free trial?', own: 1, n: ['sample', 'account', 'consult'], book: 1, t: `Open an account and look around with sample members for free.

Your own numbers are free too, in a 30 Minute Retention Consultation.`,
  m: [[/^(?!.*\b(members?|win|them|friends?|people|at (my|our) gym)\b).*(?:\bfree trials?\b|\btrial\b|\btry (it|omr|this) (for free|out for free|free)\b|\bfree (month|weeks?|days?|period|version)\b|\b(use|have|get|run) (it|omr|this) (for )?free\b|\bfree for (a|the|one|two|\d+)\b|\b(try|test|see|use)\w* .*\bbefore (i )?(pay|buy)(ing)?\b)/, 12]],
  s: 'free trial|trial period|try it free for 30 days|is there a trial|try before i buy|test it before paying|free version|do you have a free plan|first month free|free for two weeks|use it free for a while|free trail|do i get a free month' },
setupfee: { q: 'Is there a setup fee?', own: 1, n: ['howpay', 'extra', 'price'], t: `There isn't one. You pay the monthly price.`,
  m: [[/\b(set ?up|setup|onboarding|activation|start ?up|implementation) (fees?|costs?|charges?)\b|\bone ?time (fees?|costs?|charges?)\b|\bup ?front (fees?|costs?|payment)\b|\b(charge|pay|cost)\w* .*\bset (us|me|my gym|it) ?up\b|\bset (us|me) up fee\b/, 12]],
  s: 'setup fee|one time cost to start|onboarding fee|is there a fee to get started|one time costs|do i pay to get set up|cost to get started|upfront fees|charge to set us up|do you charge for setup|cost to set my gym up' },
howpay: { q: 'How do I pay for OMR?', own: 1, n: ['price', 'setupfee', 'contract'], t: `By card, once a month.`,
  m: [[/^(?!.*\bmy (coach\w*|staff|members?|gym)\b).*(?:\bpayment (methods?|options?)\b|\bamex\b|\bvisa\b|\bmastercard\b|\bapple pay\b|\bach\b|\bpay (you )?(with|by) (a )?(card|check|bank|credit|debit|paypal)\b|\bpaypal\b|\b(when|how) (do|will|would) i (pay|be (billed|charged))\b|\bhow does (the )?billing work\b)/, 12]],
  s: 'how does billing work|how will i be charged|when do i pay|how do i pay for omr|payment methods accepted|do you take credit cards|pay by bank transfer|when will i be billed|which day am i charged|pay by card|do you take cards|how do i pay you|monthly billing|is it billed monthly|what cards do you accept' },
discounts: { q: 'Do you offer discounts?', own: 1, n: ['whichplan', 'contract', 'worth'], l: ['Pricing', 'pricing.html'], t: `The prices are the ones on the Pricing page, month to month.`,
  m: [[/^(?!.*\b(members?|win|them|people|leav\w+|cancel\w*)\b).*(?:\bdiscounts?\b(?! (to|for) (come|coming|former|members?|stay))|\bpercent off\b|\bcoupons?\b|\bpromo ?codes?\b|\bany deals?\b|\bnon ?profit\b|\bnegotia\w*\b|\b(annual|yearly) (plan|price|pricing|billing|discount)\b|\bpay(ing)? (yearly|annually|for a year|up ?front)\b|\bmoney off\b|\bcheaper for\b|\b(give|do) me a (deal|better)\b|\b(veterans?|military|student) (discount|price|rate)s?\b)/, 12]],
  s: 'black friday deals|can i get a deal|can you do a better price|do you give discounts|cheaper if i pay yearly|annual pricing|promo code|non profit discount|military discount|price match|can you lower the price|money off|cheaper for nonprofits|veteran discount' },
limits: { q: 'Is there a limit on members or coaches?', own: 1, n: ['price', 'small', 'coachcount'], t: `No limit on either, on any plan.`,
  m: [[/\b(minimum|maximum|limit|cap)\b.*\b(members|coaches)\b(?! (get|receive))|\bhow many members (can|does|do) (i|it|omr|the|each)\b|\bunlimited (members|coaches)\b|\b(have|add|handle|hold|support|fit) \d{3,6} members\b|\b\d{3,6} members (in|on)\b|\b(max|maximum) (members|coaches)\b/, 12]],
  s: 'maximum number of members|is there a cap on members|do you have a member limit|does the price change with 500 members|minimum number of members to join|unlimited members|how many members can i add|member cap|is it limited to a number of members|can it handle 1000 members|does it work with 3000 members|max members' },
connect: { q: 'Does it connect to other software?', own: 1, n: ['software', 'pushpress', 'exports'], t: `PushPress connects directly. Everything else comes in as a CSV or Excel file.`,
  m: [[/\bapi\b(?! key)|\bzapier\b|\bwebhooks?\b|\bconnects? (to|with) (other|another|my|our)\b/, 12]],
  s: 'open api|zapier|webhooks|developer access|build our own integration|what integrations do you have|connect other software|connect to my other tools|which apps does it connect to|does it connect to other software|integrations list' },
phone: { q: 'Is there a phone number I can call?', own: 1, n: ['human', 'consult', 'support'], book: 1, t: `Email Aaron at <a href="mailto:${MAIL}">${MAIL}</a>, or book a time and he'll talk it through with you.`,
  m: [[/^(?!.*\b(my|our|their|members?) .*number\b|\bmembers?\b).*(?:\b(your|a|the|aaron s) (phone )?number\b|\bphone number\b|\bcan i call you\b|\bcall you\b|\bwhats ?app\b|\bnumber (do|can|should) i (call|ring|dial|text)\b|\b(can|could|may) i (call|text|ring|phone) (you|aaron|someone)\b|\bphone line\b)/, 12]],
  s: 'what is your phone number|number to call you on|can i call you|text you directly|is there a phone number|can i text aaron|call you on the phone|whatsapp|which number should i ring|do you have a phone line|text you a question' },
reviews: { q: 'Do you have customer reviews?', own: 1, n: ['proof', 'samplerep', 'consult'], book: 1, t: `There aren't reviews on this site. The free consultation shows what OMR finds in your own gym.`,
  m: [[/^(?!.*\b(get|ask|collect|leave|more|our|my) .*reviews?\b).*(?:\btestimonials?\b|\bcase stud\w*\b|\breferences\b|\breviews? (of|from|about)\b|\b(any|have|customer|google) reviews?\b|\b(other|any) gyms (gotten|get|got|had|seen)\b|\bsuccess stor\w*\b|\bother (gyms|customers|clients) (use|using|say)\b|\bhow many (gyms|customers|clients) (use|do you|are|have)\b|\bwho else uses?\b|\b(which|what|any) (other )?gyms (already )?(use|are using)\b|\byour (other )?(customers|clients)\b|\breal (customers|gyms|clients)\b)/, 12]],
  s: 'customer reviews|testimonials|case studies|results from other gyms|who else uses omr|how many gyms do you have|average results your customers get|what do your clients say|biggest complaint customers have|can i talk to a current customer' },
/* What OMR does */
compare: { q: 'I already have gym software. Why add OMR?', n: ['nobill', 'coachview', 'worth'], t: `Your gym software runs bookings and billing. OMR does one job: helping you keep members.

It turns your visit history into a short daily list for each coach, with a text ready to send, and then shows who came back. It works beside the software you have.

If yours already flags quiet members, bring that to a free consultation and compare the two on your own numbers.`, book: 1,
  s: 'difference between you and wodify retain|how are you different from pushpress|pushpress already shows at risk members|why not just use my gym software|why do i need this if i have wodify|omr or gymdesk|my software already does this|what makes omr different|why omr|omr vs other retention software|competitors|alternatives to omr|how is this better than a spreadsheet|difference between omr and mindbody|why should i pick you|how is omr different from my gym software|what makes you different|my software already does this|how do you compare to other retention tools|omr versus my crm|why not just use what i have|doesnt my gym software already have retention features|alternatives to omr|competitors|what does omr do that mindbody does not|better than what wodify gives me|why would i pay for another tool' },
nobill: { q: 'What doesn\'t OMR do?', n: ['compare', 'software', 'today'], t: `OMR doesn't handle billing, failed payments, class booking, waivers, door access, workout programming or your website.

Your gym software keeps doing all of that. OMR reads who came in and helps you act on it.`,
  s: 'do you bill my members|billing system|take member payments|process payments for my gym|collect dues|manage everything in one place|all in one gym software|member changes their membership plan|do you handle memberships|class booking and billing|does omr do billing|waivers and contracts for members|point of sale|manage memberships in omr|can members pay through omr|does omr process payments from members|can members book classes through it|do you handle memberships and billing|class scheduling|point of sale|waivers|door access|does it collect dues|is this a full gym management system|all in one|replace my gym management software completely|failed payments|declined cards|member billing|payroll|website builder|booking system|can it take payments from my members|family billing|change a members plan or billing' },
leads: { q: 'Does OMR bring in new members?', n: ['referomr', 'whyret', 'what'], t: `OMR doesn't run ads or find leads. It works with the members you already have.

It does help with referrals. OMR points out the good moments to ask, like a new personal record or a 50th visit, so your coaches can ask in person.`,
  s: 'how do i get more members|marketing for my gym|new leads|lead generation|does omr bring in new members|ads for my gym|follow up with leads|trial members|people who did not join|do you do marketing|can you get me more members|do you run ads|lead generation|marketing agency|help me grow my gym|new member acquisition|do you do facebook ads|get new clients|find leads for my gym|sales funnel|social media marketing' },
device: { q: 'Does OMR work on my phone?', n: ['coachview', 'memberapp', 'signin'], t: `Yes. OMR runs in a web browser on a phone, tablet or computer, so there's nothing to install from an app store.

On a phone, coaches open their list, tap a member and the text opens in their own messages app, ready to edit and send.`,
  s: 'can i use this on any device|use it on my phone|works on a tablet|works on ipad|mac or windows|do i need to install software|browser based|cloud based|is there an iphone app|app store|use it on a laptop|does it run in the browser|front desk computer|does it work on mobile|is there an app|iphone or android|mobile app for coaches|do i need to download anything|does it work on ipad|use it on my phone|web based or installed|browser based|works on a tablet|is it cloud based software|app store|play store|does it run on mac or windows|can coaches use it from their phones' },
memberapp: { q: 'Do my members need an app or a login?', n: ['prs', 'device', 'texts'], t: `No. Members never sign in to OMR. They get texts from their coach and, if you turn them on, emails from your gym.

If you use the optional weekly PR check-in, members log a personal record from a link in the email, with no account.`,
  s: 'can members track their progress in the app|do members use the app|can members log workouts|mobile app for members|app for my members|is there an app my members download|member portal|can members log in|what do members see|do members get an account|member facing app|do members have to download anything|do members have to download something|member login|does my member see omr|what do members see|will members know we use omr|member facing app|app for my clients|do clients need an account|is there anything for members to install|member portal' },
solo1: { q: 'I coach everyone myself. Does it still work?', n: ['coachtime', 'mytime', 'plans'], t: `Yes. During setup, choose the option that says you coach on your own.

You get the list yourself, with a text ready for each member, plus the owner pages: Today, Reports, Members and Settings.`,
  s: 'i have no coaches|just me at the gym|i run it alone|owner operator|one person gym|no staff|i am the only coach|i have no staff|im the only coach|owner operator|its just me at my gym|one person gym|i dont have any coaches|i run the gym alone|do i need a team to use this|solo owner no employees' },
small: { q: 'Is OMR worth it for a small gym?', n: ['worth', 'plans', 'calc'], t: `Every member is a bigger share of a small gym. At 60 members, losing 2 a month is already more than 3% a month.

Plans are a flat monthly price, starting at $149. If a member pays you $150, one member kept covers Solo for that month. The sliders on the Pricing page let you try your own numbers.`, l: ['Try the sliders', 'pricing.html#calc'],
  s: 'is it worth it for 60 members|is it worth it for a small gym|i only have 40 members|my gym is small|tiny studio|under 100 members|just opened my gym|brand new gym|big gym with 1000 members|too few members|do i need this if i know everyone|i only have 50 members|we are a tiny studio|small gym with 80 members|does a small gym need this|just opened my gym|new gym with few members|is it overkill for a small box|we have under 100 members|my gym is small' },
idea: { q: 'What\'s being built next?', n: ['today', 'trainers', 'human'], t: `**Being built now:** automatic texts to members that your coaches approve, and win-back emails for members who cancelled.

**Planned, with no date yet:** a dashboard for personal trainers.

Gym owners help set the order. If something would help you keep members, email Aaron and it goes on the ideas list.`, l: ['Roadmap', 'roadmap.html'],
  s: 'suggest a feature|request a feature|i have an idea|can you add a feature|feature request|can you build something for me|what are you working on next|upcoming features|new features coming|will you add texting|can i request a feature|do you take suggestions|feature request|new features|whats on the roadmap|upcoming features|do you listen to customer feedback|how often do you add features|what are you working on|future plans for omr|i have an idea for the product|what is coming soon' },

/* Getting started */
account: { q: 'How do I create an account?', n: ['checklist', 'sample', 'signin'], t: `Go to <a href="https://app.omrretention.com/">app.omrretention.com</a> and sign up with your email and a password of at least 8 characters.

Then open the "Confirm your email" message and press the button. If it isn't in your inbox, check spam, or ask for a new one from the sign-in page.

Coaches should use the same email address you invited.`,
  s: 'create an account|how do i sign up|register my gym|make an account|open an account|do i need a card to sign up|sign up myself|can i sign up without a call|where do i register|create an account|make an account|open an account|how do i register my gym|did not get the confirmation email|confirm my email|confirmation link not working|no verification email|new account' },
checklist: { q: 'What are the setup steps in the app?', n: ['setuptime', 'import', 'addcoach'], t: `Your Today page has a checklist that ticks itself off:

1. Create your gym
2. Bring in your members
3. Mark any kids and teen plans
4. Invite your coaches
5. Give each member a coach
6. Send your first reach-out

You can hide the list and come back to it. If it's a fit after your consultation, Aaron sets up your gym with you.`,
  s: 'what is included in onboarding|walk me through onboarding|what does setup involve|what do i need to do to get going|order of setup steps|first thing to do in the app|how do i set up my gym in the app|walk me through setup|setup checklist|what do i do first after i sign up|step by step setup|what do i have to configure|whats involved in getting going|onboarding process|implementation steps|what happens once i join|first things to do in the app' },
setuptime: { q: 'How long does setup take?', n: ['checklist', 'import', 'sample'], t: `The app puts creating your gym at about a minute, bringing in members at about five, and your first reach-out at about a minute.

You'll also want to invite your coaches and give each member a coach. You can assign several members at once.`,
  s: 'how quickly can we get started|how long until i am up and running|how fast is onboarding|when can i start using it|same day setup|can i start today|how long to get going|how soon can i be live|time to get set up|is it a big job to switch on|how much work is setup|how long until im up and running|how fast can i be live|time to set up|is setup hard|is it complicated to set up|can i start today|how many hours to implement|how soon can my coaches use it|is it quick to install|setup difficulty' },
sample: { q: 'Can I look around before adding my members?', n: ['account', 'consult', 'samplerep'], t: `Yes. During setup you can load 40 made-up members and see every page working.

They're never messaged, and one button removes them when you're ready to bring in your own.`,
  s: 'try it with fake data|demo data|sample members|play around before adding my members|see it working first|look around the app before uploading|test account|dummy data|can i explore the app first|can i test it with fake data|demo data|sample members|dummy members|see it in action first|play around with it|is there a demo account|test drive|explore the app before uploading|practice data|try it out with made up people' },
samplerep: { q: 'Can I see an example report?', n: ['consult', 'reports', 'free'], t: `Yes. There's a full sample of the one-page consultation report on this site, made with example data.

It shows members lost in the last 90 days, how new members are starting, and who to reach out to this week, by name.`, l: ['See the sample report', 'sample-report.html'],
  s: 'sample report|example report|see what the report looks like|preview the consultation report|show me what i would get|report example|sample report|example of the report|what does the report look like|show me a report|screenshots|can i see what i get|preview of the report|example dashboard|demo report' },
learn: { q: 'Is it hard for coaches to learn?', n: ['coachview', 'coachtime', 'hour'], t: `There's one page to learn. A coach opens the list, reads why each member is on it, edits the text if they like, sends it from their own phone and marks it sent.

If you'd like help, a success hour with Aaron can be used to train your coaches.`,
  s: 'do i need to be technical|how technical do i need to be|not tech savvy|do i need computer skills|is it easy to use|is there training|how do i learn the app|user guide|tutorials|help videos|i am not good with computers|training for my staff|is it hard to learn|how do i train my coaches on it|is it user friendly|training for my staff|how much training do coaches need|learning curve|is it easy to use|user friendly|my coaches are not tech savvy|do you train my team|training videos|tutorials|staff onboarding to the software|will my staff actually use it' },
support: { q: 'What support do I get?', n: ['hour', 'human', 'plans'], t: `Aaron answers his own email on every plan.

- **Solo:** email support.
- **Spotter:** adds a success hour and a review of your numbers every month.
- **Coach:** adds a second success hour and a weekly check-in.

The site doesn't list weekend hours or a support phone line. If you need either, ask Aaron before you sign up.`, l: ['Pricing', 'pricing.html'],
  s: 'contact support|support hours|how do i get support|what support do you offer|customer service|how fast do you reply|is there live support|help desk|who helps me if i get stuck|do i get support on solo|ways to contact support|something is broken|technical help|weekend support|customer support|help desk|technical support|who helps me if something breaks|support hours|weekend support|do you have live chat support|account manager|dedicated rep|how fast do you respond|24 7 support|what if i get stuck|something is not working|phone support|in house support team' },

/* Bringing in members */
import: { q: 'How do I bring in my members?', n: ['pushpress', 'exports', 'farback'], t: `Two ways:

- **PushPress:** connect it once and OMR updates every night.
- **Any other software:** export your member list and your visits, then upload them as CSV or Excel files. After that, once a week is enough.

OMR matches the columns for you and shows its work, so you can check before anything is imported. It remembers the match for next time.`,
  s: 'can i import billing info|do you import payment details|what gets imported|get my members into omr|add my members|how do i load my data|upload my members|member data upload|move my members over|data migration|do i type members in by hand|import attendance|how does the upload work|upload my member list as csv|upload a csv|import from excel|can i use a spreadsheet|import my existing members|upload members|migrate my data|get my data into omr|move my member data over|do i have to type in every member|manual entry|data transfer|load my client list|how does the import work|add members|bulk upload|bring my members across' },
pushpress: { q: 'How do I connect PushPress?', n: ['import', 'update', 'secure'], t: `1. In PushPress, open **Settings**, then **Security & Access**.
2. Choose **Add API Key** and copy the key.
3. In OMR, open **Settings** and paste it into the Connect PushPress card.

The key is stored encrypted. OMR brings in the last 4 months of visits first, then updates every night. You can disconnect any time, which deletes the key.`,
  s: 'connect pushpress|pushpress api key|where is my pushpress key|pushpress sync|does it pull from pushpress|pushpress integration how|set up pushpress connection|pushpress api key|connect my pushpress account|pushpress integration setup|link pushpress|where is the api key in pushpress|disconnect pushpress|is the pushpress sync automatic|pushpress steps|hook up pushpress' },
exports: { q: 'How do I export from my gym software?', n: ['zen', 'mindbody', 'wodify', 'momence', 'columns'], t: `Pick your software below for the steps. PushPress doesn't need an export because it connects directly.

For anything else, look for a member list and an attendance or check-in report, and save each one as CSV or Excel. Stuck? Tell Aaron which software you use and he'll walk you through it.`,
  s: 'how do i export from my software|download attendance from my software|get a csv out of my gym software|how to export members and visits|which report do i download|where is the export|export from gymdesk|export from glofox|export from teamup|how do i get my member list out|export my members|download attendance report|export attendance|export clients to csv|get a csv from my software|where do i find the export button|export from gymdesk|export from glofox|export from teamup|how to pull my member data' },
zen: { q: 'Export steps for Zen Planner', n: ['farback', 'columns', 'update'], t: `**Members:** open **Reports**, choose **New Report**, then **All Students**. Press Export and save the file.

**Visits:** open **Reports**, choose **New Report**, then **Attendance**. Set the dates, export and save.

Then upload both files in OMR. Menu names can differ a little by account.`,
  s: 'export from zen planner|zen planner export|zenplanner report|zen planner csv|zen planner export|export students from zen planner|zenplanner attendance report|we use zen planner how do i get my data' },
mindbody: { q: 'Export steps for Mindbody', n: ['farback', 'columns', 'update'], t: `**Members:** open **Reports**, then **Mailing Lists**. Press Export and pick CSV.

**Visits:** open **Reports**, then **Attendance**, then **Attendance with Revenue**. Set the dates and export as CSV.

Then upload both files in OMR. Menu names can differ a little by account.`,
  s: 'export from mindbody|mindbody export|mindbody client list|mindbody csv|mindbody export|export client list from mindbody|mindbody attendance report|we are on mindbody how do i get the files' },
wodify: { q: 'Export steps for Wodify', n: ['columns', 'update', 'import'], t: `1. In Wodify, open **People**, then **Clients**.
2. Tick the box at the top to select every client.
3. Press the three dots, then **Export**.

Upload that Excel file in OMR. It has each client's last visit in it, so one file is enough.`,
  s: 'export from wodify|wodify export|wodify attendance file|wodify csv|wodify export|export client list from wodify|wodify excel file|we are on wodify how do i get the file' },
momence: { q: 'Export steps for Momence', n: ['farback', 'columns', 'update'], t: `**Members:** open your customer list and export it as a CSV.

**Visits:** open your attendance or check-in report, set the dates and export it as a CSV.

Then upload both files in OMR.`,
  s: 'export from momence|momence export|momence csv|momence export|export customers from momence|momence attendance csv|we use momence for our studio' },
columns: { q: 'What should my file include?', n: ['farback', 'exports', 'wrongfile'], t: `**Member list:** name, email and join date matter most. Phone, birth date, plan, status and last visit help too.

**Visits:** who came in and the date.

Dates can look like 12/25/2026 (month first) or 2026-12-25. Birth dates matter because OMR uses them to leave out anyone under 18.`,
  s: 'what does the file need|which columns|what should be in the spreadsheet|file format|csv format|do i need phone numbers in the file|required fields|what information do you need about members|what columns do i need|file format|csv format|spreadsheet template|what fields are required|date format|does the file need phone numbers|what information should be in the export|is there a template|how should i format the spreadsheet' },
farback: { q: 'How much visit history do I need?', n: ['columns', 'update', 'exports'], t: `Four months is the least that works. The last 2 years is best, because you can compare with last year straight away.

After the first upload, the last 7 to 14 days is enough each week. OMR keeps 2 years of visits.`,
  s: 'how far back should the data go|how many months of visits|how much history do i need|how much attendance history|a year of visits|do you need old visits|we only have 3 months of data|how far back should my data go|how many months of attendance|how much history|date range for the export|do you need all my old visits|years of data|how much past data|what dates should i pick for visits' },
samefile: { q: 'What if I upload the same days twice?', n: ['wrongfile', 'update', 'import'], t: `Nothing is counted twice. You can upload overlapping weeks, or the same file again, and OMR keeps one copy of each visit.`,
  s: 'upload the same file twice|duplicate visits|will it double count|overlap in dates|duplicates in the upload|re upload last weeks file|same days twice|duplicate visits|will it double count|uploaded the same file again|overlapping dates|duplicates in my data|accidentally uploaded twice|does it create duplicate members' },
wrongfile: { q: 'I uploaded the wrong file. Can I undo it?', n: ['samefile', 'import', 'human'], t: `Yes. In **Settings**, under Data, use **Remove all members**. It clears every member with their visits, reach-outs and notes, so you can start again with the right file.

Your coaches, plan prices, settings and email templates stay. Your gym software isn't touched.`,
  s: 'uploaded the wrong file|undo an upload|made a mistake uploading|start over with my data|remove all members and start again|delete the import|clear my member list|undo an upload|start over with my data|remove all members|clear my data and reupload|i imported the wrong list|delete an import|mistake in my upload|bad import' },
paused: { q: 'What about members on hold or cancelled?', n: ['away', 'winback', 'when'], t: `Members your software shows as paused, frozen or on hold are never messaged, and neither are members who cancelled.

They still count in your reports, so you can see who left and when. Win-back emails for cancelled members are being built.`,
  s: 'members on hold in omr|what about paused members|frozen memberships in omr|does it flag frozen members|cancelled members in my file|will it text someone who already cancelled|members who are on freeze|frozen members|members on hold|paused memberships|does it message cancelled members|inactive members in my list|what happens to people who already quit|will it text someone who froze|expired memberships' },

/* Who is at risk */
howknow: { q: 'How does OMR know who\'s at risk?', n: ['when', 'health', 'signs'], t: `It goes by visits, checked every night:

- How many days since they last came in.
- Whether their last two weeks dropped below half their usual pace.
- Whether a new member has gone a week without coming in.

Every member on the list has the reason beside their name, so your coach knows what to say.`,
  s: 'predict which members will leave|predict churn before it happens|predict cancellations from attendance data|early warning for members about to cancel|spot members before they cancel|find members who stopped coming|how do you calculate risk|what makes a member at risk|does it predict who will quit|attendance data predict cancellation|how does it work out who is slipping|how does omr decide who is at risk|how does it know who is slipping|which members might leave|predict who will cancel|identify at risk members|show me members at risk|spot members before they quit|churn prediction|does it use machine learning|what signals do you look at|see who is slipping|how accurate is the at risk list|find out who is about to cancel|risk alerts|notify me when a member stops coming' },
health: { q: 'What\'s the member health score?', n: ['howknow', 'mempage', 'when'], t: `A number from 0 to 100 for each active member, based on how recently they came in and how their last two weeks compare with their usual pace.

- **71 to 100:** on track.
- **31 to 70:** watch.
- **0 to 30:** at risk.

It always agrees with the status beside it.`,
  s: 'what is the health score|health score meaning|what does the score mean|how is the score calculated|score out of 100|member score|good health score|green yellow red|health score|member score|what does the number next to a member mean|0 to 100|engagement score|how is the score worked out|risk score|what is a good health score' },
mempage: { q: 'What can I see about each member?', n: ['health', 'prs', 'coachview'], t: `Their weekly visits for the last 26 weeks, usual days and times, longest gaps, milestones, progress in their first 90 days, personal records, and a timeline of visits, messages and notes.

Coaches can add notes. Owners also see monthly dues.`,
  s: 'what can i see about each member|member profile|notes on a member|see a members visits|look up a member|search for a member|add a note|member history|member profile|look up one member|member details page|visit history for a member|can i add notes on a member|see a members attendance|usual class times|member record|individual member view|notes about members' },
weekly1: { q: 'What about members who only come once a week?', n: ['when', 'howknow', 'attend'], t: `They get more time, so your coaches don't chase someone who is right on schedule. A once-a-week member goes on the watch list after 11 days without a visit and is marked at risk at 14.

Everyone else is 7 days, then 10.`,
  s: 'members who only come once a week|someone who comes once a week|does it know each members routine|different members different schedules|weekend only members|twice a week members|irregular schedule|will it flag people who train less|once a week members|member comes every saturday only|people who dont come often|low frequency members|will it flag someone who normally comes once weekly|infrequent members|different schedules for different members' },
away: { q: 'What if a member is on vacation or injured?', n: ['paused', 'dont', 'freeze'], t: `The coach decides. On any draft they can press **Later** to move it to tomorrow, **Skip** so no new draft is written for 7 days, or **Don't text** to stop texts to that member.

If your gym software shows them on hold, OMR leaves them alone.`,
  s: 'member is on vacation|will it flag someone on holiday|member is travelling|member is injured|someone told me they are away|mark a member as away|pregnant member|snooze a member|member is out for surgery|stop flagging someone for now|member is traveling|on holiday|injured member|sick member|member told me they are away|will it bother someone on vacation|skip a member|snooze a member|pregnant member taking a break|remove someone from the list for now' },
dues: { q: 'Does OMR show the money at risk?', n: ['whyret', 'ltv', 'worth'], t: `Yes. Add your plan prices in Settings and the Today page shows the monthly dues of members who are at risk, plus the dues you kept this month.

Only owners see it. Discounts aren't counted, so treat it as a guide.`,
  s: 'how much money am i losing|dues at risk|revenue at risk|how much revenue is at risk this month|money at risk|dollar value of at risk members|how much could i lose this month|see the dollars|dues at risk|revenue at risk|how much money is at risk|does it show revenue|how much income could i lose|monthly dues kept|financial view|see how much revenue we saved|money tracking' },

/* Texts and emails */
example: { q: 'What does a text look like?', n: ['whattext', 'ok', 'coachtime'], t: `Short and personal. For someone who's been away a while:

"Hi Dana, it's Sam from Iron Box. Haven't seen you in a bit and wanted to check in. How are things going? If a day this week works, let me know and I'll look out for you in class."

Your coach can change any word before sending.`,
  s: 'show me an example text|what will the text say|sample message|what do the drafts look like|preview a text|can i read one of the messages|what does omr write for me|show me an example message|sample text message|what do the texts say|example of a check in text|what will my members receive|message examples|see a text before i buy|what do the messages sound like' },
ai: { q: 'Does OMR use AI?', n: ['example', 'secure', 'sell'], t: `Not for your members' texts. Each draft starts from wording written ahead of time, filled in with the member's name, the coach and the reason they're on the list. The coach makes it their own.

OMR doesn't send your member data to an AI company. This chat isn't AI either. Its answers were written ahead of time.`,
  s: 'does omr use ai|is it ai powered|are the messages written by ai|does ai text my members|do you use chatgpt|will ai see my member data|artificial intelligence|is it automated ai|is this ai|are the messages ai generated|artificial intelligence|do you use chatgpt|is my members data used to train a model|ai written texts|does a robot write the texts|machine learning on my data|is ai involved' },
mails: { q: 'Which automatic emails can members get?', n: ['editmail', 'mailtime', 'consent'], t: `You choose which to turn on:

- **We've missed you**, when visits stop.
- **New member, first class.**
- **Visit milestones:** 10, 25, 50, 100, 250, 500 and 1,000.
- **Time as a member:** 3 months, 6 months and each year.
- **Weekly PR check-in**, optional.

None go out until you approve the wording.`,
  s: 'what emails do members get|which emails are automatic|automatic emails to members|what does it send members|email campaigns|email marketing to members|drip emails|welcome email|types of emails|list of automated emails|what emails do you send members|email campaigns|email templates|milestone emails|welcome email|birthday emails|automated messages|email automation|anniversary email|which messages are automated' },
editmail: { q: 'Can I change the wording of emails?', n: ['mails', 'mailfrom', 'ok'], t: `Yes. Every email template can be rewritten in your own words, and you can preview it and send yourself a test.

If you change one, it switches off until you approve the new version, so nothing goes out by accident.`,
  s: 'can this be customized|customize for my gym|customise to my brand|add my logo|change the email templates|make it sound like my gym|personalise the messages|use our own wording|rewrite the emails|can i add my own branding|how customizable is it|customize the emails|edit templates|write my own messages|change the email text|use my own words|personalize the emails|can i send a test email|preview emails|our own branding and voice in emails|make the messages sound like us' },
mailfrom: { q: 'Who do the emails come from?', n: ['editmail', 'unsub', 'mailtime'], t: `They come in your gym's name, and replies go to the email address you choose.

Texts are different. They come from your coach's own phone number, because the coach sends them.`,
  s: 'are texts sent from my number|will the text come from my phone|who do the emails come from|sender name on the emails|will it come from my email address|do emails say omr|does it come from my gym name|where do replies go|can members reply to the emails|will members know it is omr|sender name on emails|what email address do members see|do replies come to me|reply to address|will it say omr on the email|emails from my gym name|from address|whose number do texts come from|will members reply to me or you' },
mailtime: { q: 'When do emails go out?', n: ['mails', 'toomany', 'morning'], t: `Emails to members go out between 9 and 11 in the morning, your gym's time.

Your coaches' own morning email arrives at 6 AM, and your weekly report comes on the day and hour you pick.`,
  s: 'what time do emails go out|when are emails sent|emails at night|time of day for emails|can i choose when emails send|will it wake people up|what time are emails sent|time of day for messages|schedule for emails|will it email people at night|email sending times|morning or evening emails|does it use my time zone|sending window' },
toomany: { q: 'Will members get too many messages?', n: ['unsub', 'dont', 'mailtime'], t: `No. Nobody gets a second check-in text or more than one follow-up email within 7 days.

If a member has more than one email due, OMR picks one. Every other email goes ahead of the optional PR check-in.`,
  s: 'too many emails|will my members get spammed|how many emails will members get|limit on messages|email overload|annoy my members|how often will it contact a member|is it going to annoy my members|spam my members|how many messages will they get|message limits|too many emails|frequency of messages|will it bother people|over messaging|message fatigue' },
unsub: { q: 'Can members opt out?', n: ['dont', 'consent', 'toomany'], t: `Yes. Every automatic email has an unsubscribe link. One press stops them, and nothing about their membership changes.

For texts, a coach can mark a member **Don't text**, and OMR stops writing texts for them.`,
  s: 'can members unsubscribe|opt out of emails|stop getting emails|unsubscribe link|member does not want emails|unsubscribe link|opt out of emails|stop emails for a member|member does not want messages|how does a member stop getting emails|do not contact list|remove a member from emails' },
dont: { q: 'Can I stop texts to one member?', n: ['away', 'unsub', 'kids'], t: `Yes. Open the member's draft and press **Don't text**. OMR won't write any more texts for them, and your coaches can still check in with them in person.`,
  s: 'stop texting a member|do not text one person|exclude a member|leave someone off the list|member asked not to be contacted|block one member|dont text this member|block a member from texts|member asked not to be texted|exclude someone from messages|turn off texting for one person|leave a specific member out' },
consent: { q: 'Do members have to agree to emails?', n: ['unsub', 'mailfrom', 'mails'], t: `Yes. Before automatic emails can go out, OMR asks you to confirm that your members agreed to get email from your gym, for example on their sign-up form.

You also add a reply-to address and your gym's mailing address, because US law asks for one in every marketing email.`,
  s: 'do i need permission to text|is texting members legal|consent for texts|opt in for messages|texting laws|do members have to agree|permission to email members|email consent|can spam|is it legal to email my members|opt in|do i need permission to text members|marketing consent|why do you need my mailing address|email rules' },

/* Coaches */
coachview: { q: 'What do my coaches see?', n: ['addcoach', 'coachtime', 'followomr'], t: `Their own members and their own list for the day, most urgent first, with the reason and a text ready for each one.

They don't see other coaches' members or your members' dues. Owners see everything.`,
  s: 'what does a coach see|coach view when they log in|can coaches see how much members pay|do coaches see prices|can coaches see dues|what can my staff see|coach permissions|staff permissions|hide money from coaches|limit coach access|do coaches see everyone or just theirs|coach login|what can coaches access|staff permissions|coach permissions|limit what staff can see|can coaches see revenue|do coaches see all members|coach dashboard|roles and access levels|what does the coach page show|restrict access for employees|coach side of the app' },
addcoach: { q: 'How do I add my coaches?', n: ['coachview', 'coachcount', 'rmcoach'], t: `On the **Coaches** page, enter their name and email. OMR emails them an invite to create their own login with that same address. You can resend it.

Then give each member a coach. You can pick several members and assign them at once.`,
  s: 'add a coach|invite my coaches|add staff|give coaches access|how do coaches join|add a front desk login|add another owner|invite did not arrive|coach cannot get in|add my business partner|invite a coach|add staff|add instructors|give my coach a login|coach did not get the invite|assign members to a coach|resend coach invite|set up my team|how do coaches join|add a trainer to my gym|assign clients to staff' },
rmcoach: { q: 'What if a coach leaves?', n: ['addcoach', 'coachview', 'human'], t: `Move their members to another coach on the Members page. You can select several and assign them together.

There isn't a button in the app yet to remove a coach's login, so email Aaron at <a href="mailto:aj@omrretention.com">aj@omrretention.com</a> to have their access taken away.`,
  s: 'a coach left|remove a coach|coach quit|take away access|revoke a login|fired a trainer|reassign members to another coach|what happens to their members when a coach leaves|move members between coaches|remove a coach|coach quit|delete a staff login|fired a coach|take away access|revoke access|change a members coach|reassign members|staff turnover|coach no longer works here|swap coaches' },
coachcount: { q: 'How many coaches can I add?', n: ['addcoach', 'price', 'coachview'], t: `As many as you need. There's no limit on coaches or members, on any plan, and each plan is a flat monthly price for your gym.`,
  s: 'how many coaches can i add|do i pay per coach|cost per staff login|unlimited staff|extra users|number of logins|seats|can i add all my trainers|user limit|number of users|price per user|per seat pricing|how many staff accounts|user limit|do i pay per coach|unlimited coaches|how many logins|team size|extra staff cost|charge per coach' },
coachtime: { q: 'How long does it take coaches each day?', n: ['morning', 'mytime', 'learn'], t: `About a minute per text, and only on days someone needs one. The draft is already written, so the coach reads it, changes what they like and sends it.

If there's nobody to reach that day, there's nothing to do.`,
  s: 'how much time does it take my coaches|coach workload|minutes a day for coaches|will my coaches have to do more work|my coaches are busy|time commitment for coaches|is it a lot of work for my staff|how many texts a day|daily workload|my coaches are busy|extra work for coaches|minutes a day|will my coaches have time for this|how much work is it' },
mytime: { q: 'How much of my own time does it take?', n: ['todaypg', 'update', 'coachtime'], t: `With PushPress connected, your members update by themselves. With any other software, you upload two files about once a week.

Beyond that, there's a weekly email with your main numbers and the 3 members to reach first, and a short to-do list on the Today page.`,
  s: 'how much time will this take me|hours a week for me|how much work for the owner|time commitment for owners|i do not have time for this|how long will i spend on it each week|is it a lot of work|will this add to my workload|how long does it take each day|time commitment for owners|how much work for me as the owner|hours a week|i dont have time for another tool|im too busy|how hands on is it|what do i have to do each week|weekly tasks|does it run itself|low maintenance' },
morning: { q: 'What\'s in the morning email?', n: ['coachview', 'coachtime', 'reports'], t: `Each coach gets an email at 6 AM, your gym's time, with the members to reach that day and the texts ready to send.

It only comes on days when texts are waiting. Coaches can turn it off in their settings.`,
  s: 'what time is the coach email|daily email to coaches|morning email|what do coaches get each day|do coaches get reminders|notifications for coaches|morning email|daily email to coaches|coach notifications|how do coaches get notified|alerts for coaches|daily digest|do coaches get a reminder|daily list email|coach reminders in the morning' },
followomr: { q: 'Can I see if coaches are following up?', n: ['results', 'coachfollow', 'coachview'], t: `Yes. The Coaches page shows each coach's members, texts sent, how many went out on time (within 2 days), who came back this month and referrals.

It also gives you one thing to bring up with each coach, including a thank-you when it's going well. You can send a reminder from the Today page.`,
  s: 'can i see if coaches are sending the texts|did my coach follow up|check my coaches are reaching out|track coach follow ups|which coach is doing the most|coach accountability|see who has been contacted|are my coaches doing it|know if a member was texted|log of messages sent|track coach activity|are my coaches doing the check ins|coach performance|hold coaches accountable|coach accountability|which coach is best at keeping members|staff performance|coach scorecard|did my staff send their messages|remind a coach|monitor my coaches|compare coaches' },

/* Today and Reports */
todaypg: { q: 'What\'s on the Today page?', n: ['reports', 'dues', 'milestones'], t: `Three things:

- **Gym health:** members, visits per member, regulars, who joined, how long people stay and how new members are settling in, compared with last month or last year.
- **Right now:** monthly dues at risk, members kept and reach-outs sent.
- **To do today:** who to reach out to, who to ask for a referral, and which coaches need a nudge.`,
  s: 'what is the today page|today screen|what do i see when i log in|home screen of the app|daily list|to do list|who do i text today|what does the app look like|first page|owner dashboard|home screen|what do i see when i log in|today page|main dashboard|gym health|what does the owner see|overview of my gym|key numbers at a glance|trend lines|compare this year to last year' },
filters: { q: 'Can I break reports down by plan or coach?', n: ['reports', 'exportout', 'results'], t: `Yes. Filter by coach, plan or member status, and look at 30 days, 3 months, 12 months or your own dates.

You can also press a number to see the members behind it.`,
  s: 'filter the reports|report date range|see one coach only|report by coach|last 30 days|compare to last month|filter by month|choose dates on reports|year to date|filter reports|report by membership type|retention by program|retention by plan|custom date range|segment my members|breakdown by coach|custom reports|report by class type|retention for each membership|drill down' },
results: { q: 'How do I know the check-ins are working?', n: ['followomr', 'timeto', 'proof'], t: `OMR counts a member as back when they visit within 14 days of a reach-out. Reports shows who came back, which reasons for reaching out work best and the latest comebacks by name.

A visit after a text doesn't prove the text caused it, but over a few months you'll see what tends to work at your gym.`,
  s: 'did my texts work|did people come back after a text|who came back|how do i know it is working|measure results in omr|came back after reach out|success rate of texts|proof that the texts work|track results|did the text work|who came back after a message|comeback rate|measure success|response rate to texts|which messages work best|how do you measure a save|members recovered|what counts as a comeback|success of outreach' },
f90rep: { q: 'Does OMR track new members?', n: ['first90', 'month1', 'milestones'], t: `Yes. The first 90 days report shows every new member and whether they're on pace for 4 visits in their first 4 weeks.

Anyone who hasn't come in by day 7 goes on their coach's list, and there are milestones to celebrate along the way.`,
  s: 'report on new members|first 90 days report|track new members in omr|see how new members are doing|new member drop off report|track new member progress|first 90 days report|new member onboarding tracking|see which new joiners are behind|new member report|onboarding dashboard|does it help with new members|monitor new signups' },
exportout: { q: 'Can I export my data and reports?', n: ['reports', 'leave', 'filters'], t: `Yes. The Members page and the lists in Reports each have a CSV download, so you can open them in Excel or Google Sheets.

If you ever cancel, you can download your member list first.`,
  s: 'export my client data|can i export if i switch providers|get my data back out|take my data with me|download my member list|download my data|export reports to excel|export to csv|move my data to another system|do i own my data|print the reports|download my reports|export to excel|get my data out|take my data with me|csv download of reports|export members from omr|is my data portable|print reports|save a report|own my data' },
ltv: { q: 'Can I see what a member is worth?', n: ['dues', 'length', 'whyret'], t: `OMR shows how long members stay and the monthly dues at risk. It doesn't calculate a lifetime value for you.

A rough version is easy: monthly dues divided by the share of members you lose each month. PushPress gives this example at $150 a month: about $2,500 if you lose 6% a month, and about $7,500 if you lose 2%.`,
  s: 'lifetime value|average member value|ltv report|how much is a member worth|length of engagement|average length of membership in omr|lifetime value|ltv|average member value|length of engagement|member lifetime revenue|how much is each member worth|customer lifetime value calculation|average revenue per member' },
milestones: { q: 'Does OMR celebrate milestones?', n: ['prs', 'referomr', 'mails'], t: `Yes. Members can get an email at their 10th, 25th, 50th, 100th, 250th, 500th and 1,000th visit, at 3 and 6 months, and every year.

The Today page also shows recent milestones, so your coaches can say something in person.`,
  s: 'how do milestones work|email when they hit 100 visits|celebrate 100 classes|100th class|member anniversaries|birthday emails|celebrate a one year anniversary|visit milestones|50 visits|shout out members|congratulate members|visit milestones|100th class|celebrate members|recognize members|member anniversaries|badges and achievements|class count shout outs|rewards for attendance|committed club|recognition for loyal members' },
prs: { q: 'Can members log personal records?', n: ['milestones', 'referomr', 'memberapp'], t: `Yes. You can turn on a weekly PR check-in email. Members log a lift and its weight, or a workout and its score, from the link. They don't need an account.

Coaches can add PRs too, and a new PR shows up as a good moment to ask for a referral.`,
  s: 'personal records|track prs|member hit a pr|log a pr|celebrate prs|new max|pr tracking|personal records|log a lift|personal best|track workouts and lifts|benchmark scores|prs for members|record a new max' },
referomr: { q: 'Does OMR help with referrals?', n: ['refer', 'milestones', 'followomr'], t: `Yes. The Today page lists good moments to ask, like a new personal record, a visit milestone or a membership anniversary. Your coach asks in person, then marks how it went.

You can see each coach's referrals for the last 90 days on the Coaches page.`,
  s: 'referrals in omr|track referrals|referral email|who referred who|does omr ask for referrals|bring a friend feature|referral program feature|referral tracking|does it ask for referrals|refer a friend tool|track referrals|who should i ask for a referral|referral feature in omr|bring a friend tracking' },

/* Pricing */
whichplan: { q: 'Which plan should I choose?', n: ['plans', 'hour', 'switch'], book: 1, t: `- **Solo, $149:** you and your coaches will run it yourselves.
- **Spotter, $349:** you'd like a second set of eyes on your numbers every month.
- **Coach, $500:** you want Aaron working with you and your coaches every week.

If you're not sure, do the free consultation first. You pick the plan together after you've seen your numbers.`, l: ['Pricing', 'pricing.html'],
  s: 'which plan is right for me|which plan should i get|best plan for a small gym|do i need spotter or solo|what plan do most gyms pick|help me pick a plan|what plan do i need|recommend a plan|which one is best for me|best plan for my gym|do i need the expensive one|is solo enough|should i get spotter or coach|help me pick a plan|most popular plan' },
switch: { q: 'Can I change plans later?', n: ['plans', 'contract', 'human'], t: `Plans are month to month, so you aren't tied to the one you start with. Email Aaron at <a href="mailto:aj@omrretention.com">aj@omrretention.com</a> when you'd like to change.`,
  s: 'change my plan|upgrade later|downgrade|move from solo to spotter|can i change plans later|switch to a cheaper plan|upgrade my plan|downgrade|move from solo to spotter|switch between plans|start small and upgrade|change my subscription level|go up a tier|add support later' },
extra: { q: 'Are there any extra costs?', n: ['price', 'hour', 'coachcount'], t: `Two things sit outside the monthly price:

- Extra success hours, $125 each, only if you want them.
- Your gym software, which stays billed to you directly.

There's no setup fee.`, l: ['Pricing', 'pricing.html'],
  s: 'hidden fees|extra charges|any other costs|what else do i pay for|do texts cost extra|email fees|is everything included in the price|cost per message|add ons|is there an extra charge for more members|what costs extra|add ons|additional charges|anything not included in the price|hidden charges|total cost of ownership|do texts cost extra|do emails cost extra|full price with everything|per member charge|surprise charges|does the price go up with more members' },

/* Data */
secure: { q: 'How is my data kept safe?', n: ['see', 'sell', 'after'], t: `Every gym's data is kept separate, and coaches only see their own members. Everyone signs in with their own confirmed email and password. A PushPress key is stored encrypted, and disconnecting deletes it.

Supabase stores the data, Cloudflare hosts the app and Resend sends the emails. The site doesn't list security certifications, so ask Aaron if you need one.`, l: ['FAQ', 'faq.html'],
  s: 'data privacy procedures|security and encryption|is my data encrypted|how do you protect data|how secure is omr|data security|security measures|is the platform secure|two factor login|do you back up my data|where is data hosted and is it safe|how do you keep member data safe|password protection|data security|is my member data secure|how do you protect data|is it safe to upload my members|privacy practices|where is the data stored|encryption|cyber security|secure servers|data protection|who hosts my data|passwords and access security' },

/* Retention: the numbers */
goodrate: { q: 'What\'s a good retention rate?', n: ['calc', 'length', 'whencancel'], t: `The average gym keeps about two thirds of its members in a year: 66.4%, in the Health & Fitness Association's 2025 benchmarking report.

By the month, PushPress calls losing under 3% elite for a boutique gym and under 5% good. Two-Brain Business, which mentors gym owners, warns that more than 5% a month is serious trouble.`,
  s: 'what is a good retention rate|normal churn rate|average gym churn|good cancellation rate|industry average retention|what percent of members leave each month|is 5 percent churn bad|crossfit retention rate|yoga studio retention|average retention for gyms|is my churn too high|benchmark for gyms|normal churn|average churn rate|average cancellation rate|what percent of members should i lose|healthy churn|retention benchmark|is 5 percent churn bad|industry average retention|how many cancellations is normal|good churn rate for crossfit|whats a bad retention rate|am i losing too many members' },
calc: { q: 'How do I work out my cancellation rate?', n: ['goodrate', 'metric', 'consult'], t: `Divide the members who cancelled this month by the members you had on day one, then multiply by 100.

For example, 6 cancellations from 150 members is 4%.

Gymdesk suggests one extra step: work it out separately for members under and over 90 days, because new members leave much faster and can hide what's happening with the rest.`,
  s: 'how do you calculate member retention|what is churn|define churn|what does churn mean|what is retention rate|how do i calculate churn|calculate retention rate|churn formula|work out my cancellation rate|retention formula|how to measure retention|calculate churn|churn formula|retention formula|how to measure retention|work out my retention rate|math for churn|how do i figure out my monthly attrition|formula for member retention|calculate attrition rate' },
length: { q: 'How long do members usually stay?', n: ['whencancel', 'attend', 'goodrate'], t: `The Health & Fitness Association's 2026 Global Retention Report followed 12.4 million memberships. After 3 months 78% were still members, after 6 months 66%, after a year 54% and after two years 36%.

Half of members at independent clubs stayed at least 17 months. For studios it was 12 months, and for low-price gyms 8.`,
  s: 'do studios keep members longer than big gyms|boutique versus big gym retention|how long do members stay|average length of membership|average member lifespan|how long does a typical member last|does gym type change retention|studios versus big gyms|average membership length|how long does the average member stay|typical member lifespan|average length of stay|do members stay longer at studios|retention by type of gym|studio versus big box retention|boutique retention compared with budget gyms|how many months does a member stay' },
whencancel: { q: 'When are members most likely to cancel?', n: ['first90', 'season', 'signs'], t: `Early, and again around the one-year mark.

In the Health & Fitness Association's 2026 report, 9.6% of members who got past their first month cancelled in the second. Another 8.6% of those who reached 12 months cancelled before month 13.

Gymdesk's 2026 numbers from 4,594 gyms agree on the start: nearly 1 in 5 new members left within 90 days.`,
  s: 'when do most members cancel|which month do people quit|when are members most likely to leave|danger months|do people quit in the first months|how soon do new members quit|when do people cancel|which month do members leave|riskiest time for cancellations|cancel after how many months|timing of cancellations|do people quit after a year|renewal time cancellations|danger period|at what point do members drop off' },
whyleave: { q: 'Why do members leave?', n: ['cancel', 'tooexp', 'signs'], t: `When YouGov asked Americans in 2024 why they ended a gym membership, the top reasons were:

- Too expensive: 41%
- A change in circumstances: 25%
- No time: 23%
- Moved: 19%
- Could reach their goals alone: 19%

"Too expensive" often means "I'm not using it", so visits are the best place to start.`,
  s: 'why do members leave|why do people cancel gym memberships|top reasons for cancelling|reasons members quit|main cause of cancellations|why are my members leaving|what makes people stop coming|reasons members cancel|why do people quit|why are my members leaving|top reasons for cancelling|what makes people leave a gym|causes of churn|why did they cancel|biggest reason people stop going to the gym|what drives cancellations|why cant i keep members' },
attend: { q: 'Do frequent visitors stay longer?', n: ['habit', 'classes', 'signs'], t: `Yes, by a lot. In the Health & Fitness Association's 2026 report, members who averaged at least 2 visits a week in their first 12 weeks stayed about 22 months. Under 0.8 a week, it was about 11.

Wodify found that 99% of members with 11 or more visits a month renewed.

Frequent visits and staying go together, though that alone doesn't prove one causes the other.`,
  s: 'can attendance tell me who will cancel|is falling attendance a sign|how often should members come in|how many visits a week keeps a member|how many times a month should members visit|does coming more often mean they stay|visits per week and retention|minimum visits to stay a member|ideal number of workouts a week for members|link between attendance and cancelling|low attendance|members barely come|does attendance affect retention|how many visits a week|visits per month that keep members|how often should a member train to stay|attendance and churn|visit frequency|ideal number of visits|link between check ins and cancelling|members who come more stay|is attendance a good predictor' },
signs: { q: 'What are the signs someone will quit?', n: ['reach', 'howknow', 'whattext'], t: `The visits change before the cancellation comes:

- **They come less than usual.** Compare them with their own normal, not the gym average.
- **They go quiet.** Member Solutions found 25% of members who cancelled did so within 30 days of their last visit, and 45% within 90.
- **They start slowly.** In the first month, Wodify found members were 20% less likely to return for every 5 days away.`,
  s: 'signs a member will cancel|warning signs|how can i tell someone is about to quit|red flags|behaviour before cancelling|what to look for before someone cancels|clues a member is losing interest|warning signs|red flags before a member cancels|how can i tell a member is about to quit|signs of losing interest|disengaged members|early signals|member behavior before cancelling|how to spot unhappy members|clues someone is going to leave' },
metric: { q: 'Which numbers should I track?', n: ['calc', 'f90rep', 'attend'], t: `Three will tell you most of it:

1. **Visits per member.** It moves before cancellations do.
2. **New members reaching 4 visits in 4 weeks.** Retention researcher Dr Paul Bedford links that start to better retention.
3. **Monthly cancellations,** split at day 90, as Gymdesk recommends.

OMR shows visits and new member progress for you, along with who left.`,
  s: 'what metrics should i track|which metrics matter for retention|what should a gym owner measure|most important number to track|what should i measure|which numbers matter|one number to watch|key numbers for a gym owner|retention metrics|leading indicator|most important metric|kpis for a gym|what should i measure|gym metrics that matter|key numbers for retention|which stats matter|what to track each month|leading indicator|one number to watch' },
whyret: { q: 'What is keeping one more member worth?', n: ['worth', 'ltv', 'calc'], t: `More than one month of dues, because the money repeats. At $150 a month, a member who stays 10 more months pays you $1,500.

PushPress shows it across a gym at the same price: losing 6% a month makes a member worth about $2,500 in total. Losing 2% makes it about $7,500.

You also don't have to pay to find that member again.`, l: ['Try the sliders', 'pricing.html#calc'],
  s: 'how much money do cancellations cost me|money lost when people leave|why does retention matter|why should i care about retention|what is a retention improvement worth|how much is a small retention improvement worth|5 percent better retention|is retention cheaper than new members|cost of losing members|money lost to cancellations|losing money when members cancel|value of keeping members longer|retention versus getting new members|how much does churn cost me|is it better to keep members or find new ones|value of retention|why does retention matter|cost of losing a member|retention versus acquisition|is it cheaper to keep a member than find a new one|how much does churn cost me|money lost to cancellations|impact of better retention on revenue|why focus on keeping members|benefits of improving retention|revenue from retention' },
timeto: { q: 'How long until I see a difference?', n: ['results', 'proof', 'metric'], t: `You can see the first comebacks within days, because OMR counts visits within 14 days of a reach-out.

Your cancellation rate takes longer. In a well-known study of 7,978 gym members, people on monthly plans waited more than two months on average between their last visit and cancelling (DellaVigna & Malmendier, 2006). The work you do now shows up in that number later.`,
  s: 'how soon will i see a positive roi|how long before i see results|how long until retention improves|when will i see an improvement|how soon does it pay off|how soon is a return seen|how many months to see a difference|when does churn start going down|how fast does this work|how long to lower cancellations|see retention improvements|how soon will it work|when will i see results|how many months before retention improves|timeline for results|how quickly does it pay off|when should i expect fewer cancellations|how long before it makes a difference|when will i see a return' },
proof: { q: 'Does reaching out really work?', n: ['whattext', 'results', 'what2do'], t: `The research points that way. In a study led by Dr Melvyn Hillsdon, when a staff conversation led to another visit within 7 days, that member's risk of cancelling the next month was 86% lower.

And in a 2026 Zenoti survey of US members, nearly half of people who had left said their gym never contacted them.

That's research on gyms in general, so treat it as a reason to try, not a promise about your numbers.`,
  s: 'does software actually reduce churn|does gym software reduce cancellations|does reaching out work|is there evidence|does contacting members work|proof that check ins help|research on retention|studies on gym retention|does a text really stop someone cancelling|show me the science|is this proven|is there proof|evidence that this works|does it actually reduce churn|does texting members work|is there research behind this|do check ins make a difference|does software really help retention|studies on member outreach|will this actually stop people cancelling|is this proven|does contacting members help or make them cancel' },

/* Retention: what to do */
what2do: { q: 'What works best to keep members?', n: ['first90', 'reach', 'classes', 'community'], t: `Five things with evidence behind them:

1. **A strong first month.** Aim for 4 visits in 4 weeks.
2. **Reach out when visits drop,** before they cancel.
3. **Get them into classes.**
4. **Help them make a friend at the gym.**
5. **Sit down and review their goals** before day 90.

Pick any of these below for the numbers and the how.`,
  s: 'how do i keep members|how to improve retention|reduce cancellations|lower my churn|retention strategies|best ways to keep members|tips to keep members|what should i do first to improve retention|how do i stop people leaving|retention ideas|i keep losing members|members keep cancelling|increase retention|ways to boost retention|how do i improve retention|ways to reduce churn|retention strategies|best retention ideas|tips to keep members|how to stop members leaving|proven retention methods|how can i keep more members|retention tactics|where should i start with retention|lower my cancellation rate|first thing to fix|keep people from quitting' },
first90: { q: 'How do I keep new members past 90 days?', n: ['month1', 'goals', 'f90rep'], t: `Nearly 1 in 5 new members leave within 90 days, in Gymdesk's 2026 benchmark. To beat that:

1. **Get the first visit within two weeks.** Members who wait longer face a much higher risk of quitting (Bedford and Hillsdon, Health Club Management).
2. **Aim for 4 visits in 4 weeks.**
3. **Introduce them to at least three other members** (Two-Brain Business).
4. **Review their goals before day 90.**`,
  s: 'does onboarding affect retention|new member onboarding|onboard new members|how do i keep new members|what should happen in the first three months|new member journey|new members keep quitting|how to welcome a new member|beginners drop off|intro program for new members|how do i stop new people quitting early|new members keep quitting|first 90 days|onboarding new members|new member retention|how to onboard a member|people quit after a month or two|new joiners drop out|beginner members leaving|onboarding plan|why the first three months matter|on ramp program|integrate new members' },
month1: { q: 'What should the first month look like?', n: ['first90', 'goals', 'habit'], t: `- **Day 1:** book their first class before they leave, and name the coach who'll look after them.
- **After the third class:** call or text to ask how it's going. Wodify suggests this one.
- **Any no-show:** a quick text from a real coach the same day. PushPress says within minutes.
- **By week 4:** 4 visits, and a few people in class who know their name.`,
  s: 'first month plan for new members|first week with a new member|when should i check in with a new member|what do i do when someone joins|new member checklist|welcome sequence|first week for a new member|new member checklist|welcome plan|what to do when someone joins|first month plan|new client journey|welcome sequence|after someone signs up what should my coach do|new member follow up schedule' },
reach: { q: 'How soon should I reach out?', n: ['whattext', 'when', 'coachfollow'], t: `Sooner than feels natural. OMR flags most members at 7 days without a visit.

Member Solutions works in steps: check in at 14 days, offer a freeze at 21 and have a real conversation at 30.

In a 2026 Zenoti survey, 46% of US members said they'd feel more loyal if their gym noticed a two-week absence and reached out.`,
  s: 'how long should a member be absent before we reach out|absent members when to contact|how do i prioritize at risk members|who do i contact first|when should i reach out to a missing member|how long before i contact a quiet member|how many days before i check in|how soon should i text someone who stopped coming|when to call a member who disappeared|is a phone call better than a text|call or text|best way to contact inactive members|how many times should i follow up|when should i contact an absent member|how many missed classes before i call|how long to wait before texting|when to follow up|how soon to check in with someone|right time to reach out|after how many days should a coach text|no show follow up' },
whattext: { q: 'What do I say to a member who\'s gone quiet?', n: ['example', 'reach', 'busy'], t: `Keep it short, warm and from a person they know. Try:

"Hi Dana, it's Sam from Iron Box. Haven't seen you in a bit and wanted to check in. How are things going?"

Member Solutions' advice: no guilt, one clear next step, and offer a class time by name. Skip the generic "we miss you". If they reply, listen before you suggest anything.`,
  s: 'member stopped coming what should i say|someone stopped showing up what do i text|what do i text someone who has not been in|text for someone who stopped coming|what should i say to a member who went quiet|message for a missing member|check in text template|text script for inactive members|we miss you text|how do i word a check in text|what to write to a member who disappeared|good message to send a quiet member|member has not come for 2 weeks what do i say|message for an absent member|what to text a member who stopped coming|script for calling members|check in message ideas|how do i word it|text template for missing members|what should my coach write|someone has not shown up in weeks|reach out to a ghosting member|how to bring up that they have been gone|phone script|nice way to ask where they have been' },
winback: { q: 'How do I win back cancelled members?', n: ['wbtext', 'cancel', 'idea'], t: `Stay in touch on a schedule. Gymdesk suggests a thank-you in the first week, a personal check-in at 30 to 45 days, news of what's changed at 60 to 90 days, then once a quarter. Avoid deep discounts.

It can add up. One gym owner on Two-Brain's podcast brought back 36 former members in a year with an exit goal review, a postcard and a text at 90 days.`,
  s: 'win back cancelled members|how long after cancelling should i reach out|when to contact former members|get old members back|bring back lost members|win back campaign|do win backs work|people who cancelled last year|re engage ex members|former members coming back|how do i get people to rejoin|get former members back|win back campaign|re engage old members|how to bring back lost members|contact ex members|people who cancelled last year|reactivate members|when to contact someone who quit|former member offer|should i give a discount to come back' },
wbtext: { q: 'What do I text someone who already left?', n: ['winback', 'cancel', 'refer'], t: `Mention something specific you remember, ask how training is going, and don't pitch. That's Two-Brain Business's advice, and they suggest each coach text 2 to 4 former members they knew.

For example: "Hi Dana, Sam here from Iron Box. We ran the 5K you trained for last weekend and I thought of you. How's the running going?"`,
  s: 'text for a former member|what do i say to someone who cancelled|win back message|win back text example|email to old members|come back message|message to a former member|text to someone who cancelled|what to say to ex members|win back text example|win back email wording|script for old members|write to a past client' },
cancel: { q: 'What do I say when someone wants to cancel?', n: ['freeze', 'tooexp', 'winback'], t: `Two-Brain Business suggests four steps:

1. Say you're sorry to see them go, and name one real thing they've achieved.
2. Remind them what they'd be giving up, like their coach and their class.
3. Ask when they might be back, and offer to book a goal session for then.
4. Leave the door open, and stay in touch.

Make it easy to go. Clubworx points out that a difficult exit tends to make it permanent.`,
  s: 'what do i say to someone who wants to cancel|should i try to save every cancellation|let them go gracefully|when to let a member go|someone wants to cancel what do i say|how to handle a cancellation|member asked to cancel|cancellation conversation|save a cancelling member|exit interview|exit survey|should i make cancelling hard|talk a member out of cancelling|cancellation request|what to ask when someone leaves|respond to a cancellation email|member asked to cancel|handle a cancellation request|how to save a cancellation|cancellation conversation|exit interview|member wants to quit|what to ask a member who is leaving|stop someone from cancelling|cancel script|talk a member out of leaving|member gave notice|find out why they are cancelling' },
freeze: { q: 'Should I offer a freeze?', n: ['cancel', 'away', 'season'], t: `Yes, before they ask to cancel. In AltaDX figures published with the 2026 Global Retention Report, three quarters of members were still members 90 days after their freeze ended.

Give it an end date. Member Solutions says 30 to 90 days is common, with a check-in halfway and another just before they're due back.`,
  s: 'should i offer a freeze|let members pause|membership hold policy|offer a pause instead of cancelling|do freezes help|how long should a freeze be|member wants to freeze|membership freeze|pause a membership|hold instead of cancel|does pausing help retention|freeze policy|how long should a freeze be|let members suspend|injury freeze|put membership on hold|is a pause better than losing them' },
refer: { q: 'How do I get more referrals?', n: ['referomr', 'goals', 'milestones'], t: `Ask right after a win, and ask about someone specific.

Two-Brain Business does it in the goal review: measure their progress, celebrate it, then ask about one person, like the spouse or coworker they've mentioned. PushPress adds two tips: keep the ask under a minute, and keep any reward small and not cash.`,
  s: 'get more referrals|ask members for referrals|referral program|do friends keep members longer|bring a friend day|members with friends|referral rewards|referral ideas|ask members for referrals|member get member|bring a friend day|referral rewards|how to get members to refer friends|word of mouth|when to ask for a referral|increase referrals|referral script|incentive for referrals' },
january: { q: 'How do I keep my January joiners?', n: ['first90', 'month1', 'habit'], t: `About 14% of January joiners are gone by the end of February, in 2019 IHRSA figures quoted by Two-Brain Business. Its advice for the new year:

1. Start with a conversation about goals instead of a free trial.
2. Put beginners through an on-ramp.
3. Book a goal review within 90 days.

Then watch the first month closely. A new member who hasn't come in for a week needs a text.`,
  s: 'new year rush|january joiners quit|keep january members|new years resolution members|january sign ups|resolutioners|new years resolution members|january rush|resolutioners quit|keep new year signups|people who join in january leave by march|new year members|february drop off|january promotion retention' },
season: { q: 'What about the summer slowdown?', n: ['freeze', 'reach', 'whencancel'], t: `It's real. Member Solutions saw check-ins fall 17% between April and August 2025, and Wodify's busiest months for losing clients are July and August.

Member Solutions suggests a weekly look at who's been away 14, 21 and 30 days, a freeze offered before they ask to cancel, and a thank-you with a guest pass for the regulars.`,
  s: 'summer slump|slow summer|attendance drops in summer|members leave in summer|how to keep people coming in summer|summer cancellations|december is slow|holiday slump|busiest months for gyms|slow season|seasonal dips|when are gyms slowest|summer slump|slow season|attendance drops in summer|members leave in summer|holiday season drop|seasonal churn|december is quiet|july and august cancellations|how to survive the slow months|school holidays attendance' },
raise: { q: 'How do I raise prices without losing members?', n: ['tooexp', 'goodrate', 'attend'], t: `Do the math first. Gymdesk's formula: members × increase ÷ new price. With 100 members going from $150 to $165, you could lose 9 and still earn the same.

Then tell people directly, give at least 30 days' notice, and explain what the money pays for. Check in with members who are already slipping before the news goes out.`,
  s: 'raise my prices|price increase|raise prices without losing members|how do i tell members prices are going up|increase membership fees|will members leave if i raise prices|when to raise rates|grandfather old members|price increase|raise my rates|increase membership fees|will members leave if i charge more|how to announce a price increase|putting prices up|how much notice for a rate increase|grandfather old members|charge more without cancellations' },
classes: { q: 'Do group classes help people stay?', n: ['community', 'attend', 'habit'], t: `They seem to. In 2014 research by Dr Melvyn Hillsdon, members who did group exercise were 26% less likely to cancel than members who only used the gym floor.

If someone trains alone and their visits are dropping, inviting them to one class with a coach they know is a good next step.`,
  s: 'do classes help retention|group classes and retention|class members stay longer|should i add classes|personal training and retention|semi private training|group training retention|group fitness|class members versus open gym members|should i push classes|do classes keep members longer|get members into classes|open gym members leave more|small group training' },
community: { q: 'How do I build community?', n: ['classes', 'milestones', 'first90'], t: `Start with introductions. Members who had made a friend at the gym in the past three months were 40% less likely to cancel (Bedford and Hillsdon, Health Club Management).

Two-Brain Business has coaches introduce every new client to at least three members. Do it by name, in class, in the first few visits.`,
  s: 'build community|make members feel like they belong|gym community ideas|events for members|social events|members making friends|gym culture|make members feel welcome|gym culture|friendships at the gym|social events|members making friends|sense of belonging|community events|get members to know each other|does community matter for retention|building relationships with members' },
coachfollow: { q: 'How do I get coaches to follow up?', n: ['followomr', 'coachtime', 'reach'], t: `Make it small, and give every member one coach.

- PushPress suggests a named coach for each new member's first 30 days.
- Two-Brain Business does it together: everyone sends a few texts during the staff meeting.
- Member Solutions runs the absent list on the same day every week.

A short list with the words already written removes most of the excuses. That's what OMR gives each coach.`,
  s: 'get coaches to follow up|coaches do not reach out|how do i get my coaches to care about retention|who should reach out coach or owner|train coaches on retention|make coaches responsible|coach bonus for retention|my coaches dont reach out|coaches forget to text members|get staff to call members|motivate coaches to follow up|coach buy in|staff wont do check ins|build a follow up habit with my team|make coaches responsible for retention|assign coaches to members' },
habit: { q: 'How long until the gym is a habit?', n: ['busy', 'attend', 'month1'], t: `Longer than most people expect. A study of 111 new gym members found it took at least 4 workouts a week for 6 weeks (Kaushal & Rhodes, 2015). A University College London study of everyday habits put the average at 66 days.

It also found that missing one day didn't matter. That's worth telling a member who feels they've blown it.`,
  s: 'how long to build a gym habit|help members build a habit|make the gym a habit|consistency|66 days|21 days to form a habit|same time each day|form a habit|exercise habit|how many weeks to build a routine|make members consistent|consistency|how to help members stick with it|gym routine|motivation fades|21 days habit' },
rewards: { q: 'Do challenges and rewards work?', n: ['milestones', 'reminders', 'habit'], t: `Small ones can. A 2021 study in Nature tested 53 programs with more than 60,000 gym members. The best one gave a small reward for coming back after a missed workout, and visits went up 27%.

So reward the return, not just the perfect streak. The study measured visits, not whether people kept their membership.`,
  s: 'do challenges work|rewards for attendance|points and prizes|gamification|incentives to come|attendance challenge|loyalty program|should i pay people to come|t shirt for 100 visits|attendance challenge|member rewards|loyalty program|gamification|prizes for attendance|incentives for members|six week challenge|points for check ins|do streaks work|give gifts to members' },
reminders: { q: 'Do reminder emails work?', n: ['rewards', 'proof', 'mails'], t: `For visits, yes. When a Swedish study emailed gym members a weekly reminder, visits rose 13% (Habla & Muller, 2020). It didn't change how many renewed.

Use reminders to get people through the door, and a real person for the conversations that decide whether they stay.`,
  s: 'do reminders help|remind members to come|send workout reminders|push notifications|reminder texts|plan their workouts|reminder emails|class reminders|do emails increase attendance|weekly newsletter to members|does email help retention|email versus text|automated reminders to come in|are emails enough' },
tooexp: { q: 'What if they say it\'s too expensive?', n: ['cancel', 'freeze', 'goals'], t: `Find out what's behind it first. Glofox notes that "too expensive" often means the member isn't seeing enough value.

- **Not using it:** help them pick two times a week and get back in.
- **Money is tight:** offer a freeze, a smaller plan or a payment plan for a while.

Clubworx adds that a free month handed to everyone rarely works. Match the offer to the reason.`,
  s: 'should gyms offer discounts to stop cancellations|offer a discount so they do not cancel|member says it is too expensive|too much money|can not afford it|price objection|member wants a cheaper plan|cancel because of cost|should i offer a discount to stay|discount to keep a member|member says they cant afford it|price objection|cancelling because of money|member lost their job|cost of membership complaint|cheaper gym down the road|leaving for a cheaper gym|budget gym competition|members complain about price|should i offer a discount to stay' },
busy: { q: 'What if they say they\'re too busy?', n: ['habit', 'freeze', 'goals'], t: `Help them pick one regular slot. Members who come on the same day at the same time each week stay about six months longer than people who drop in (Bedford and Hillsdon, Health Club Management).

So ask, "Which day is easiest for you right now?" and book it with them. One visit a week that happens beats three that don't.`,
  s: 'member says they are too busy|no time to come|not using it enough|not coming enough to justify it|schedule changed|member lost motivation|member says no time|cancelling because of schedule|too busy to come|work got crazy|new baby no time|schedule conflict|cant make classes anymore|class times dont work for them|members with busy lives|time objection' },
goals: { q: 'What\'s a goal review?', n: ['refer', 'first90', 'cancel'], t: `A short sit-down between a coach and a member. You look at where they started, measure what's changed, celebrate it and agree on what's next.

Two-Brain Business recommends the first within 90 days. It's also where they suggest asking for a referral, because the member has just seen that it's working.`,
  s: 'goal setting with members|goal review|check in meetings|progress sessions|quarterly reviews|help members see progress|track member progress|members not seeing results|goal setting session|progress review|quarterly check in with members|how to run a goal review|member not seeing results|members feel stuck|show members their progress|one on one with members|body composition check|prove progress to members' }
};
/* Ways people ask the first set of answers */
var SAY = {
what: 'how does omr help me improve retention|what do you actually do for gyms|can software help reduce cancellations|what is retention software|tell me about omr|what does your company do|what is this company|what does omr stand for|what does omr do|what is omr|what is this|explain omr to me|how does the platform work|what is gym retention software|member retention software for gyms|how do you help gyms keep members|what problem do you solve|give me the short version',
setup: 'how do i get my gym on this|can you help me set it up|how do i get started|how do i set up omr|how do i start using this|get set up|getting going with omr',
gyms: 'who is this for|is it for boxes|who is omr built for|small gyms or big gyms|what kind of businesses do you work with|does it work for crossfit|do you work with yoga studios|pilates studio|is it right for my gym|boxing gym|martial arts school|bjj academy|karate dojo|open gym with no classes|24 hour gym|big box gym|what types of gyms|dance studio|barre studio|climbing gym|spin studio|swim school|strength and conditioning facility|does it work for studios',
multi: 'how does it work if i own 3 gyms|switch between locations|my other gym uses different software|can one login see both gyms|add another gym to my account|second location|more than one location|two gyms|multiple locations|several studios|franchise|second location|manage all my gyms in one place|chain of gyms',
software: 'i track members in excel|i use a spreadsheet|we use a paper sign in sheet|we use pushpress already is that ok|do i have to change my gym software|keep my current software|does it integrate with|works with my software|switch software|replace my current system|will i lose data if i switch|which software do you work with|downtime when switching|compatible with gymdesk|does it connect to teamup',
update: 'how often does it update|how often do i upload|is the data live|real time data|nightly sync|when does the data refresh',
when: 'when does someone go on the list|how many days before a member is flagged|when is a member at risk|watch list rules|days without a visit|what counts as at risk',
texts: 'who texts my members|does omr text people for me|do coaches send the texts|automatic texts|sms to members|how do you contact my members|text or email or both|what channels do you message members on|do i have to text from my own phone',
ok: 'can i approve the emails|who approves the emails|approve emails before they go|do i approve messages first|will anything send without my permission|control what goes out|does it send automatically|turn off automatic emails|approve before sending',
today: 'what features are live|what works right now|what do i get today|current features|list of features|is win back available|what is included|everything omr can do',
reports: 'how do you track retention|track member retention and churn|measure retention for me|does it show my churn rate|see my cancellation rate|reporting features|what can i track|show me my numbers|analytics and reporting|what metrics do you track|what numbers do i see|what reports are there|reporting and analytics|do i get a weekly report|retention report|track churn over time|see members gained and lost|attendance report|what data will i see|insights|track retention without a spreadsheet|what can the reports tell me|pull a report whenever i want|month by month numbers|how do you track cancellations',
price: 'is it cheap|cheap option|is this affordable|what does this run me|what am i looking at per month|cost for 200 members|how much is it|what does omr cost|monthly price|pricing|how much per month|is it expensive|price list|what are your rates|cost for my gym',
plans: 'difference between plans|compare solo spotter coach|what is in each plan|what does each tier include|what do i get for 349',
hour: 'success hour|what is a success hour|do hours roll over|buy more hours|extra time with aaron|consulting hours',
contract: 'cancelation process|if i dont like it can i leave|can i leave after one month|how do i cancel|how much notice do i give to cancel|do i have to commit to a year|do i have to sign anything|what if i want to stop using omr|do i sign a contract|is there a contract|am i locked in|cancel any time|how do i cancel my omr plan|month to month|cancellation terms|minimum commitment|auto renew|notice period to cancel|stop my subscription|how do i close my account|is there a cancellation fee',
worth: 'how much will i save|how much could omr save me|good investment for my gym|will omr make up for what it costs|does it make me money|will it pay for itself|return on investment|is omr worth the money|roi of omr|how many members do i need to save|help me make more revenue|is it worth 149 a month|calculate my roi|increase my revenue',
consult: 'what is the free consultation|what happens on the call|30 minute retention consultation|talk to someone before buying|speak with aaron first|sales call|demo call|what will we talk about on the call|how does the consultation work',
free: 'consultation price|how much is the consultation|is the consultation a sales pitch|cost of the call|any strings attached|is there any obligation|do i need a credit card|is the consultation free|does the call cost anything|do i need a card for the consultation|whats the catch|will i get a sales pitch',
send: 'should i email you my list|how do i get my list to you|where do i send my list|what do i need for the consultation|what do i send you|what should i bring to the call|prepare for the consultation|which files do you need',
after: 'what if i dont sign up|what do you do with my list afterwards|do you keep my list if i say no|after the consultation what happens to my file|what happens to my data after the call|how long do you keep my data|delete my data|erase everything|delete my account|remove my gyms information|how do i wipe my data',
see: 'are my members details protected|who can look at my members|who can see my data|can other gyms see my members|does aaron see my members|who has access to my data|do my coaches see everything|is my list private',
sell: 'do you pass my data on|do you pass my list on|do you sell my data|do you share my data|third parties|which companies handle my data|give my list to anyone|data sold to marketers',
leave: 'what happens to my data if i cancel|do i keep my data when i leave|data after cancelling|lose my data if i stop paying|get my data back when i leave',
kids: 'kids program|youth members|teen members|under 18|do you message minors|children on my list|teenagers in classes|parents and kids',
aaron: 'tell me about aaron|who would i be talking to|how much experience do you have|are you a one man company|is it just you|how many people work at omr|what experience does aaron have|do you have experience with gyms|who is aaron|who runs omr|who will i work with|about the founder|how big is your team|what is your background|who started this|have you worked in a gym|how long have you been doing this',
lose: 'how many members does a gym lose|members lost per year|percent of members who quit each year|how many people cancel a year',
trainers: 'personal trainer version|im a personal trainer|online coaching clients|independent trainer|for pts with their own clients|trainer dashboard',
signin: 'customer login|owner login|how do i get into the app|get back into my account|where do i log in|forgot my password|cant sign in|reset password|login page|locked out of my account|sign in link',
where: 'are you in denver|are you local to me|where are you located|what city are you in|are you a us company|where is the company based|what time zone are you in',
bot: 'are you a real person|is this a bot|am i chatting with a human|is anyone there|are you a robot',
human: 'can someone call me|can i email you|phone or email|what is your email|contact aaron|email address|how do i reach you|talk to a person|get in touch|i have a question for aaron|speak to a human',
book: 'can we set up a call|next available slot|book a time with aaron|book a call|schedule a consultation|set up a meeting|pick a time|make an appointment|i want to talk to aaron|book now|sign me up for a consultation',
list: 'can i get your emails|join the email list|newsletter|send me tips|mailing list|subscribe|get emails from omr|keep me posted|retention tips by email'
};
for (var mk in MORE) A[mk] = MORE[mk];
for (mk in SAY) (A[mk] || ACT[mk]).s = SAY[mk];
/* Plain text to HTML for the answers above */
function html(t) {
  return t.split('\n\n').map(function (p) {
    var out = '', list = '';
    p.split('\n').forEach(function (l) {
      var k = /^- /.test(l) ? 'ul' : /^\d+\. /.test(l) ? 'ol' : 'p', x = l.replace(/^(- |\d+\. )/, '').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      if (list && list !== k) { out += '</' + list + '>'; list = ''; }
      if (k === 'p') out += '<p>' + x + '</p>'; else { if (!list) { out += '<' + k + '>'; list = k; } out += '<li>' + x + '</li>'; }
    });
    return out + (list ? '</' + list + '>' : '');
  }).join('');
}
/* Things the site doesn't settle yet. The chat says so instead of guessing.
   r: pattern. x: the topic, as said in the reply. s: ways people ask. n: answers that may still help. */
var GAP = {
grefund: { x: 'refunds', n: ['contract', 'free'], r: /\brefunds?\b|\bmoney back\b/, s: 'refund policy|get my money back|money back if it does not work' },
gguar: { x: 'a guarantee', n: ['proof', 'worth'], r: /\bguarant\w*\b|\b(do|can|will) you promise\b/, s: 'do you guarantee results|do you promise results|promise i will keep more members|guaranteed to keep members' },
gpay: { x: 'sales tax or invoices', n: ['howpay', 'price'], r: /\b(sales )?tax(es)?\b|\binvoic\w*\b/, s: 'sales tax|do you charge tax|invoice for my accountant|send me an invoice|tax receipt' },
gcert: { x: 'security certifications', n: ['secure', 'see'], r: /\bhipaa\b|\bgdpr\b|\bsoc ?2\b|\biso ?27001\b|\bpci\b|\bcertifi(ed|cations?)\b|\bcompliance\b|\bcompliant\b/, s: 'security certification|soc 2 report|gdpr compliant|hipaa compliant|penetration test|security audit' },
gbreach: { x: 'past security incidents', n: ['secure', 'sell'], r: /\bbreach(es|ed)?\b|\bhacked\b|\bincident (response|plan)\b|\bleak(ed|s)?\b/, s: 'ever been hacked|data breach history|what is your plan if there is a breach' },
gapi: { x: 'white labeling or single sign-on', n: ['connect', 'signin'], r: /\bwhite ?label\w*\b|\bsso\b|\bsingle sign ?on\b/, s: 'white label|put my own logo on it|single sign on|sso login' },
gcountry: { x: 'other countries or languages', n: ['where', 'consult'], r: /\b(canada|canadian|uk|england|europe\w*|australia|new zealand|outside (of )?the (us|usa|states|united states)|international\w*|spanish|french|german|other languages?|currency|currencies)\b/, s: 'is it available in australia|gyms outside the united states|do you support other languages|spanish version|gym in canada|overseas gyms|prices in euros' },
gsla: { x: 'uptime or outages', n: ['support', 'device'], r: /\buptime\b|\bsla\b|\bgo(es)? down\b|\boutages?\b/, s: 'what happens if omr goes down|uptime guarantee|server outage|how reliable is the software' },
gjobs: { x: 'jobs, partnerships or investing', n: ['human', 'aaron'], r: /\b(hiring|jobs? (at|with|open\w*)|careers?|investors?|invest in|affiliate|reseller)\b/, s: 'are you hiring|work for omr|affiliate program|partner with you|invest in omr' },
gmember: { x: 'memberships at a gym you go to. Your gym can help with that', n: ['what', 'gyms'], r: /\b(my|a) gym membership\b|\b(join|find|sign up (for|at)) a gym\b/, s: 'can i get a membership|how much is a membership at the gym|cancel my gym membership|i want to join a gym|find a gym near me' },
gother: { x: 'gym equipment, websites, ads or merchandise', n: ['what', 'leads'], r: /\b(gym )?equipment\b|\b(build|make|do|design) (me )?(a )?(gym )?websites?\b|\bmerch\w*\b|\b(facebook|instagram|google) ads\b/, s: 'sell gym equipment|do you build websites|run my social media|marketing agency|run ads for me|t shirts and merch|can you make me a logo' },
gtrain: { x: 'training or nutrition advice', n: ['what', 'gyms'], r: /\bbarbells?\b|\binvented\b|\b(give|write|need|send|best|do|make) (me )?(a |an )?(\w+ )?(workouts?|exercises?|programming|program for beginners)\b|\bnutrition\b|\bprotein\b|\beat(ing)?\b|\blose weight\b|\bdiet\b|\bsupplements?\b|\bcreatine\b|\bdeadlifts?\b|\bsquats?\b|\bbench press\b/, s: 'what should i train today|is creatine safe|how do i lose weight|workout plan for me|how much protein should i eat|training program for beginners' }
};

/* ---------- Matching typed questions ----------
   Two signals added together: the patterns (m) above, and how closely the words match
   any of the phrasings (q and s). Rare words count for more than common ones. */
var STOP = ' a an the is are was be been am do does did to of in on at for and or it its this that i we my our me us you your so if with from by as can could will would should have has had get got just any some there here s t m re ll ve d please hey hi also really actually about into them they their out up omr one ';
var SAME = { instructor: 'coach', instructors: 'coach', trainers: 'trainer', employee: 'coach', staff: 'coach', team: 'coach', cost: 'price', costs: 'price', pricing: 'price', pric: 'price', fee: 'price', client: 'member', customer: 'member', athlete: 'member', student: 'member', people: 'member', person: 'member', folks: 'member', quit: 'leave', quitting: 'leave', leaving: 'leave', cancelling: 'cancel', canceling: 'cancel', cancell: 'cancel', cancellation: 'cancel', cancelation: 'cancel', cancelled: 'cancel', canceled: 'cancel', churn: 'churn', attrition: 'churn', visit: 'visit', attendance: 'visit', checkin: 'visit', sms: 'text', message: 'text', messaging: 'text', msg: 'text', studio: 'gym', box: 'gym', club: 'gym', facility: 'gym', delete: 'remove', erase: 'remove', wipe: 'remove', begin: 'start', pause: 'freeze', suspend: 'freeze', hold: 'freeze', froze: 'freeze', frozen: 'freeze', cell: 'phone', mobile: 'phone', smartphone: 'phone', iphone: 'phone', android: 'phone', earn: 'revenue', income: 'revenue', dashboard: 'report', analytic: 'report', stat: 'report', metric: 'number', kpi: 'number', newbie: 'new', joiner: 'new', signup: 'new', software: 'software', system: 'software', platform: 'software', tool: 'software', crm: 'software', holiday: 'vacation', away: 'vacation', travel: 'vacation', absent: 'missing', upload: 'upload', import: 'import', migrate: 'import', migration: 'import', transfer: 'import', secure: 'security', safe: 'security', encrypt: 'security', encrypted: 'security', encryption: 'security', approve: 'approve', permission: 'approve', record: 'pr', prs: 'pr', referral: 'refer', refer: 'refer', instal: 'install', app: 'app', log: 'log', login: 'login', signin: 'login', password: 'password', routine: 'habit', stay: 'keep', retain: 'keep', keeping: 'keep', retention: 'retention', month: 'month', monthly: 'month', yearly: 'year', annual: 'year', weekly: 'week', daily: 'day', average: 'average', typical: 'average', normal: 'average', benchmark: 'average', expensive: 'expensive', discount: 'discount', schedule: 'schedule', cheaper: 'expensive', called: 'call', texted: 'text', assist: 'help', support: 'support' };
function stem(w) {
  if (SAME[w]) return SAME[w];
  var b = w.length > 4 ? w.replace(/ies$/, 'y').replace(/(ss)es$/, '$1').replace(/([^su])s$/, '$1') : w.replace(/([^su])s$/, '$1');
  if (SAME[b]) return SAME[b];
  if (b.length > 5) b = b.replace(/ing$/, '').replace(/ed$/, '').replace(/([^aeiouls])\1$/, '$1');
  b = b.length > 4 ? b.replace(/e$/, '') : b;
  return SAME[b] || SAME[b + 'e'] || b;
}
function words(t) {
  t = t.replace(/ check (in|ins)\b/g, ' checkin').replace(/^check ins?\b/, 'checkin').replace(/ (sign|log) in(to)?\b/g, ' login').replace(/ sign ups?\b/g, ' signup').replace(/ too expensive/g, ' expensive').replace(/ set up\b/g, ' setup').replace(/ win back/g, ' winback').replace(/ on hold\b/g, ' freeze').replace(/ at risk\b/g, ' atrisk').replace(/ health score\b/g, ' healthscore');
  return t.split(' ').filter(Boolean).map(function (w) { return STOP.indexOf(' ' + w + ' ') < 0 ? stem(w) : '~' + w; });
}
function grams(w) { var o = {}, i; for (i = 0; i < w.length; i++) { o[w[i]] = w[i][0] === '~' ? .12 : 1; if (i) o[w[i - 1] + ' ' + w[i]] = w[i][0] === '~' && w[i - 1][0] === '~' ? .15 : w[i][0] === '~' || w[i - 1][0] === '~' ? .3 : .6; } return o; }
var BODY = {}, BANK = null, IDF = {}, NQ = 1;
function bank() {
  if (BANK) return BANK;
  BANK = [];
  function put(id, q, s) { [q].concat(s ? s.split('|') : []).forEach(function (p) { if (p) { var g = grams(words(plain(p))), k; for (k in g) IDF[k] = (IDF[k] || 0) + 1; BANK.push([id, g]); } }); }
  var k;
  for (k in A) put(k, A[k].q, A[k].s);
  for (k in ACT) if (k !== 'list' || LIST.on) put(k, ACT[k].q, ACT[k].s);
  for (k in GAP) put(k, '', GAP[k].s);
  for (k in A) { BODY[k] = {}; words(plain((A[k].a || A[k].t).replace(/<[^>]+>/g, ' '))).forEach(function (w) { if (w[0] !== '~') BODY[k][w] = 1; }); }
  NQ = BANK.length;
  return BANK;
}
function idf(k) { return Math.log(1 + NQ / (IDF[k] || .5)); }
function like(t) { /* best phrasing score per answer, 0 to 1 */
  var b = bank(), g = grams(words(t)), qn = 0, cn = 0, out = {}, k, i;
  for (k in g) if (k.indexOf(' ') < 0 || IDF[k]) { qn += g[k] * idf(k); if (g[k] === 1) cn += idf(k); }
  if (!qn) return out;
  for (i = 0; i < b.length; i++) {
    var p = b[i][1], hit = 0, pn = 0, ch = 0;
    for (k in p) { pn += p[k] * idf(k); if (g[k]) { hit += Math.min(p[k], g[k]) * idf(k); if (g[k] === 1) ch += idf(k); } }
    if (hit) { var v = hit / (.55 * qn + .45 * pn) * (cn ? .55 + .45 * ch / cn : 1), o = out[b[i][0]] || (out[b[i][0]] = [0, 0]); if (v > o[0]) { o[1] = o[0]; o[0] = v; } else if (v > o[1]) o[1] = v; }
  }
  for (k in out) out[k] = Math.min(1, out[k][0]) + .25 * Math.min(1, out[k][1]);
  if (cn) for (k in BODY) { i = 0; for (var w in g) if (g[w] === 1 && BODY[k][w]) i += idf(w); if (i) out[k] = (out[k] || 0) + CUT.body * i / cn; } /* words in the answer itself count a little */
  return out;
}
var VOCAB = ('pricing price prices cost costs plans difference consultation consultations calendar appointment appointments schedule software pushpress wodify mindbody momence planner integrate integration connect contract cancel cancelling commitment member members retention privacy private secure security delete update updates report reports sample email emails texts coaches coach crossfit pilates studio newsletter mailing subscribe unsubscribe password login support features spotter success experience founder trainer trainers reviews discount discounts refund refunds guarantee trial contact available automatic approve locations location multiple franchise teenagers children average churn attendance referral referrals milestones revenue upload export freeze vacation january summer onboarding dashboard certification').split(' ');
function near(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  var p = [], i, j, c, d2 = [];
  for (j = 0; j <= b.length; j++) p[j] = j;
  for (i = 1; i <= a.length; i++) {
    c = [i];
    for (j = 1; j <= b.length; j++) {
      c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], d2[j - 2] + 1);
    }
    d2 = p; p = c;
  }
  return p[b.length] <= max;
}
function plain(s) {
  s = ' ' + String(s).toLowerCase().replace(/[\u2018\u2019']/g, ' ').replace(/[^a-z0-9$ ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  s = s.replace(/ whats /g, ' what s ').replace(/ what s /g, ' what is ').replace(/ dont /g, ' don t ').replace(/ hows /g, ' how is ').replace(/ u /g, ' you ').replace(/ ur /g, ' your ');
  return s.trim();
}
var KNOWN = null;
function norm(s) {
  if (!KNOWN) { KNOWN = {}; for (var k in A) (A[k].q + ' ' + (A[k].s || '')).toLowerCase().split(/[^a-z0-9]+/).forEach(function (w) { KNOWN[w] = 1; }); }
  return plain(s).split(' ').map(function (w) {
    if (w.length < 5 || KNOWN[w] || VOCAB.indexOf(w) > -1) return w;
    for (var k = 0; k < VOCAB.length; k++) if (VOCAB[k].length > 4 && VOCAB[k][0] === w[0] && w !== VOCAB[k] + 's' && w + 's' !== VOCAB[k] && near(w, VOCAB[k], w.length > 8 ? 2 : 1)) return VOCAB[k];
    return w;
  }).join(' ');
}
function score(t, m) { return m.reduce(function (n, r) { return n + (r[0].test(t) ? r[1] : 0); }, 0); }
/* Returns {id}, {pick:[ids]}, {gap:'topic'}, {hi}, {bye} or {none} */
var CUT = { yes: 5.8, maybe: 2.6, clear: .9, body: .2 };
function rank(t) {
  var sim = like(t), all = [], k;
  for (k in A) all.push([k, 10 * (sim[k] || 0) + (A[k].m ? .4 * Math.min(12, score(t, A[k].m)) : 0)]);
  for (k in ACT) if (k !== 'list' || LIST.on) all.push([k, 10 * (sim[k] || 0) + .4 * Math.min(12, score(t, ACT[k].m))]);
  for (k in GAP) all.push([k, 10 * (sim[k] || 0) + (GAP[k].r.test(t) ? 5 : 0)]);
  return all.sort(function (a, b) { return b[1] - a[1]; });
}
function match(raw) {
  var t = norm(raw), k, all, top, old;
  if (!t) return { none: 1 };
  if (/^(hi|hello|hey|yo|howdy|good (morning|afternoon|evening))( there| omr| aaron)?$/.test(t)) return { hi: 1 };
  if (/^(ok |okay |great |cool |perfect |awesome )?(thanks|thank you|thx|ty|cheers|got it|that s all|bye|goodbye|no thanks|no)( so much| a lot| very much)?$/.test(t)) return { bye: 1 };
  for (k in A) if (norm(A[k].q) === t) return { id: k };
  all = rank(t); top = all[0];
  if (top[1] >= CUT.yes || (top[1] >= CUT.maybe && top[1] - all[1][1] >= 1.5 && top[1] >= 4.6)) {
    if (GAP[top[0]]) return { gap: top[0] };
    if (top[1] - all[1][1] >= CUT.clear || GAP[all[1][0]]) return { id: top[0], also: A[top[0]] && A[top[0]].own ? [] : all.slice(1, 4).filter(function (r) { return A[r[0]] && r[1] >= 4; }).slice(0, 2).map(function (r) { return r[0]; }) };
    return { pick: all.filter(function (r) { return !GAP[r[0]] && top[1] - r[1] < 1.3; }).slice(0, 3).map(function (r) { return r[0]; }) };
  }
  old = Object.keys(A).concat(Object.keys(ACT)).filter(function (i) { return (A[i] || ACT[i]).m; }).map(function (i) { return [i, score(t, (A[i] || ACT[i]).m)]; }).sort(function (a, b) { return b[1] - a[1]; });
  if (GAP[top[0]] && GAP[top[0]].r.test(t)) return { gap: top[0] };
  if (old[0][1] >= 4 && old[0][1] - old[1][1] >= 2 && (top[1] < 3 || top[0] === old[0][0])) return { id: old[0][0] };
  if (old[0][1] >= 4 && all.indexOf(old[0]) < 0) all.sort(function (a, b) { return (b[0] === old[0][0]) - (a[0] === old[0][0]) || b[1] - a[1]; });
  k = all.filter(function (r) { return !GAP[r[0]] && r[1] >= CUT.maybe - .6; }).slice(0, 3).map(function (r) { return r[0]; });
  return top[1] >= CUT.maybe && k.length ? { pick: k, unsure: 1 } : { none: 1 };
}
window.OMRChat = { match: match, rank: function (s) { return rank(norm(s)).slice(0, 5); }, answers: A, gaps: GAP, open: function () { open(true); } };

/* Browse by topic: [name, questions] */
var MENU = [
['What OMR does', ['what', 'today', 'compare', 'nobill', 'gyms', 'small', 'solo1', 'multi', 'device', 'memberapp', 'leads', 'idea', 'trainers']],
['Pricing and plans', ['price', 'plans', 'whichplan', 'worth', 'trial', 'setupfee', 'howpay', 'discounts', 'extra', 'hour', 'support', 'contract', 'switch', 'limits', 'coachcount']],
['The free consultation', ['consult', 'free', 'send', 'samplerep', 'after']],
['Getting set up', ['setup', 'account', 'checklist', 'setuptime', 'sample', 'addcoach', 'learn', 'signin']],
['Bringing in your members', ['software', 'connect', 'import', 'pushpress', 'exports', 'columns', 'farback', 'update', 'samefile', 'wrongfile']],
['Spotting who might leave', ['when', 'howknow', 'health', 'mempage', 'weekly1', 'away', 'paused', 'dues']],
['Texts and emails to members', ['texts', 'example', 'ok', 'ai', 'mails', 'editmail', 'mailfrom', 'mailtime', 'toomany', 'unsub', 'dont', 'consent', 'kids']],
['Your coaches', ['coachview', 'coachtime', 'morning', 'followomr', 'rmcoach', 'mytime']],
['Today page and reports', ['todaypg', 'reports', 'filters', 'results', 'f90rep', 'milestones', 'prs', 'referomr', 'ltv', 'exportout']],
['Your data', ['secure', 'see', 'sell', 'leave']],
['Aaron and this chat', ['aaron', 'human', 'phone', 'reviews', 'where', 'bot']],
['The numbers', ['goodrate', 'lose', 'calc', 'length', 'whencancel', 'whyleave', 'attend', 'signs', 'metric', 'whyret', 'proof', 'timeto']],
['New members and what works', ['what2do', 'first90', 'month1', 'goals', 'habit', 'january', 'rewards', 'reminders']],
['Reaching out and winning back', ['reach', 'whattext', 'coachfollow', 'winback', 'wbtext']],
['Cancellations, freezes and prices', ['cancel', 'freeze', 'tooexp', 'busy', 'season', 'raise']],
['Classes, community and referrals', ['classes', 'community', 'refer']]
];
var HEAD = { 0: 'About OMR', 11: 'Keeping your members' };

/* ---------- Look ---------- */
var CSS = ':host{all:initial}*{box-sizing:border-box;min-width:0}' +
'.l,.p{font:16px/1.5 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#15171C}' +
'.l{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;gap:11px;min-height:64px;padding:0 26px 0 22px;font-size:19px;border:2px solid #15171C;border-radius:999px;background:#F2C230;font-weight:700;cursor:pointer;box-shadow:0 0 0 2px #F4F4F1,0 8px 22px rgba(21,23,28,.28);transition:opacity .15s,transform .15s}' +
'.l.away:not(:focus-visible){opacity:0;transform:translateY(12px);pointer-events:none}' +
'.l.mini{padding:0 16px}.l.mini span{display:none}.l[hidden],.p[hidden],.w[hidden]{display:none}' +
'.w{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:calc(max(16px,env(safe-area-inset-bottom)) + 78px);z-index:60;width:320px;max-width:calc(100vw - 32px);font:16px/1.5 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#15171C;background:#F4F4F1;border:2px solid #15171C;border-radius:16px;box-shadow:0 0 0 2px #F4F4F1,0 14px 36px rgba(21,23,28,.3);transition:opacity .25s,transform .25s}' +
'.w.away:not(:focus-within){opacity:0;pointer-events:none}.w.out{opacity:0;transform:translateY(10px)}.w:after{content:"";position:absolute;right:46px;bottom:-9px;width:14px;height:14px;background:#fff;border:solid #15171C;border-width:0 2px 2px 0;transform:rotate(45deg)}' +
'.w .h{padding:2px 2px 2px 14px;border-radius:13px 13px 0 0}.w .h b{flex:1;font:700 16px/1.2 Archivo,Inter,sans-serif}.w .h>svg{width:26px;height:26px}' +
'.wm{display:block;width:100%;padding:13px 16px 15px;border:0;border-radius:0 0 13px 13px;background:#fff;color:#15171C;font:inherit;text-align:left;cursor:pointer}.wm b{display:block;font:700 18px/1.3 Archivo,Inter,sans-serif;margin-bottom:3px}' +
'.p{position:fixed;right:20px;bottom:20px;z-index:61;width:392px;height:min(640px,calc(100vh - 40px));display:flex;flex-direction:column;background:#F4F4F1;border:2px solid #15171C;border-radius:16px;overflow:hidden;box-shadow:0 20px 50px rgba(21,23,28,.35)}' +
'.h{display:flex;align-items:center;gap:11px;padding:11px 8px 11px 16px;background:#15171C;color:#F4F4F1}' +
'.h div{flex:1}.h h2{margin:0;font:700 18px/1.2 Archivo,Inter,sans-serif}.h span{font-size:14px;color:#C9CBC6}' +
'.x{width:44px;height:44px;border:0;border-radius:8px;background:none;color:#F4F4F1;cursor:pointer;display:grid;place-items:center}.x:hover{background:#262A31}' +
'.g{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:16px;display:flex;flex-direction:column;gap:12px}' +
'.b,.u{max-width:92%;padding:12px 14px;border-radius:12px;overflow-wrap:anywhere;flex:none}' +
'.b{align-self:flex-start;background:#fff;border:1px solid #D4D5CF;border-bottom-left-radius:3px}.b:focus{outline:none}' +
'.u{align-self:flex-end;background:#1F4FA8;color:#fff;border-bottom-right-radius:3px}' +
'.b p{margin:0 0 8px}.b ul,.b ol{margin:0 0 8px;padding-left:20px}.b li{margin:0 0 5px}.b>:last-child{margin-bottom:0}.b h3{margin:12px 0 6px;font:700 16px/1.3 Archivo,Inter,sans-serif}.b h3:first-of-type{margin-top:4px}' +
'.b a{color:#1F4FA8;font-weight:600}.b .src{display:inline-block;padding:6px 0 2px}' +
'.c{display:flex;flex-wrap:wrap;gap:8px;flex:none}' +
'.k{min-height:44px;padding:8px 14px;border:1.5px solid #1F4FA8;border-radius:10px;background:#fff;color:#1F4FA8;font:600 15px/1.3 Inter,system-ui,sans-serif;text-align:left;text-decoration:none;cursor:pointer;display:inline-flex;align-items:center}.k:hover{background:#E9EEF8}' +
'.k.y{background:#F2C230;border-color:#15171C;color:#15171C;font-weight:700}.k.y:hover{background:#E5B422}.b .k.y{color:#15171C}' +
'.b .m{display:block;width:100%;min-height:44px;padding:8px 0;border:0;border-top:1px solid #E5E6E1;background:none;color:#1F4FA8;font:600 15px/1.35 Inter,system-ui,sans-serif;text-align:left;cursor:pointer}.b .m:hover{text-decoration:underline}.b .g1{display:flex;align-items:center;justify-content:space-between;gap:12px}.g1 small{font:500 14px/1 Inter,system-ui,sans-serif;color:#52555C}' +
'form{margin:0}label{display:block;font-weight:600;margin:0 0 6px}' +
'input{width:100%;min-height:46px;padding:10px 12px;border:1.5px solid #6B6E75;border-radius:10px;background:#fff;color:#15171C;font:16px/1.3 Inter,system-ui,sans-serif}input::placeholder{color:#5F626A;opacity:1}' +
'.t{display:none}.f .k{margin-top:10px;width:100%;justify-content:center}.f small,.n{font-size:13.5px;line-height:1.45;color:#52555C}.f small{display:block;margin-top:10px}.er{color:#B00D25;font-weight:600;margin:8px 0 0!important}.er:empty{display:none}' +
'.q{border-top:1px solid #D4D5CF;background:#fff;padding:10px 12px 11px}.q form{display:flex;gap:8px}.q input{flex:1}.n{margin:8px 2px 0}' +
'.s{width:48px;flex:none;border:0;border-radius:10px;background:#1F4FA8;color:#fff;cursor:pointer;display:grid;place-items:center}.s:hover{background:#183F87}' +
'.v{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}' +
'button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #1F4FA8;outline-offset:2px}.l:focus-visible{outline-offset:4px}.x:focus-visible{outline-color:#F2C230}.b:focus-visible{outline:2px solid #1F4FA8;outline-offset:2px}' +
'@media(max-width:600px){.l{min-height:58px;padding:0 22px 0 18px;font-size:18px}.l.mini{padding:0 15px}.w{bottom:calc(max(16px,env(safe-area-inset-bottom)) + 71px);width:300px}.w:after{right:42px}.p{inset:0 auto auto 0;width:100%;height:100vh;height:100dvh;border:0;border-radius:0}.h{padding-top:max(11px,env(safe-area-inset-top))}.q{padding-bottom:max(11px,env(safe-area-inset-bottom))}.b,.u{max-width:96%}}' +
'@media(prefers-reduced-motion:reduce){.l,.w{transition:none}}@media print{.l,.p,.w{display:none}}';
var RING = '<svg width="34" height="34" viewBox="7.2 7.2 85.6 85.6" aria-hidden="true" fill="none" stroke-width="14"><path d="M53.76 14.2A36 36 0 0 1 85.8 46.24" stroke="#F4F4F1"/><path d="M85.8 53.76A36 36 0 0 1 53.76 85.8" stroke="#F2C230"/><path d="M46.24 85.8A36 36 0 0 1 14.2 53.76" stroke="#F4F4F1"/><path d="M14.2 46.24A36 36 0 0 1 46.24 14.2" stroke="#F2C230"/></svg>';

var host = document.createElement('div'); host.id = 'omr-chat';
var root = host.attachShadow({ mode: 'open' });
root.innerHTML = '<style>' + CSS + '</style>' +
'<button class="l" type="button" aria-haspopup="dialog" aria-expanded="false" aria-label="Chat with the automated helper"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H11l-5 4v-4H4z"/></svg><span>Chat</span></button>' +
'<section class="p" role="dialog" aria-labelledby="t" hidden><div class="h">' + RING + '<div><h2 id="t">OMR chat</h2><span>Automated helper, not a live person</span></div><button class="x" type="button" aria-label="Close chat"><svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16"/></svg></button></div>' +
'<div class="g" role="group" aria-label="Conversation" tabindex="0"></div><div class="v" aria-live="polite"></div>' +
'<div class="q"><form><label class="v" for="i">Type a question</label><input id="i" type="text" maxlength="300" placeholder="Type a question" autocomplete="off" enterkeyhint="send"><button class="s" type="submit" aria-label="Send question"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 16V4M5 9l5-5 5 5"/></svg></button></form>' +
'<p class="n">What you type stays in your browser' + (LIST.on ? ', unless you join the email list' : '') + '.</p></div></section>' +
'<div class="w out" role="group" aria-label="Welcome" hidden><div class="h">' + RING + '<b>OMR chat</b><button class="x" type="button" aria-label="Close welcome message"><svg width="16" height="16" viewBox="0 0 18 18" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16"/></svg></button></div><button class="wm" type="button"><b>Welcome to OMR!</b><span></span></button></div><div class="v ws" aria-live="polite"></div>';
document.body.appendChild(host);
var $ = function (s) { return root.querySelector(s); };
var L = $('.l'), P = $('.p'), G = $('.g'), I = $('#i'), say = $('.v[aria-live]');

/* ---------- Conversation ---------- */
var log = [], KEY = 'omr-chat';
function save() { try { sessionStorage.setItem(KEY, JSON.stringify({ log: log.slice(-40), open: !P.hidden })); } catch (e) {} }
function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
function chip(id, cls) {
  var e;
  if (id === 'book') { e = el('a', 'k y'); e.href = BOOK; e.target = '_blank'; e.rel = 'noopener'; e.innerHTML = 'Book my free consultation<span class="v"> (opens in a new tab)</span>'; return e; }
  e = el('button', cls || 'k'); e.type = 'button';
  e.textContent = id === 'menu' ? 'Browse topics' : (A[id] || ACT[id]).q;
  e.onclick = function () { ask(id, e.textContent, true); };
  return e;
}
function topic(i) {
  var e = el('button', 'm g1'); e.type = 'button';
  e.innerHTML = '<span>' + MENU[i][0] + '</span><small>' + MENU[i][1].length + '<span class="v"> questions</span></small>';
  e.onclick = function () { add({ u: MENU[i][0], o: 1 }); add({ id: 'menu', g: i }, true); };
  return e;
}
function chips(ids) { var c = el('div', 'c'); ids.forEach(function (id) { if (id !== 'list' || LIST.on) c.appendChild(chip(id)); }); return c; }
function mailBtn(q) { var a = el('a', 'k'); a.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Question from the OMR website') + (q ? '&body=' + encodeURIComponent(q) : ''); a.textContent = 'Email Aaron'; return a; }
function draw(e) { /* one log entry to elements: [bubble, chips] */
  var b, c, a;
  if (e.u) { b = el('div', 'u'); b.appendChild(el('span', 'v', e.o ? 'You picked: ' : 'You asked: ')); b.appendChild(document.createTextNode(e.u)); return [b]; }
  b = el('div', 'b'); b.tabIndex = -1;
  if (e.id === 'hi') {
    b.innerHTML = '<p>Hi! I\'m OMR\'s automated helper. I can answer questions about OMR and about keeping members' + (LIST.on ? ', add you to the email list' : '') + ' or take you to Aaron\'s booking page.</p><p>What would you like to know?</p>';
    c = chips(['menu', 'what', 'price', 'what2do', 'list', 'book']);
  } else if (e.id === 'menu') {
    if (e.g === undefined || !MENU[e.g]) {
      b.innerHTML = '<p>Pick a topic, or type your own question below.</p>';
      MENU.forEach(function (g, i) { if (HEAD[i]) b.appendChild(el('h3', '', HEAD[i])); b.appendChild(topic(i)); });
      c = chips(['list', 'book']);
    } else {
      b.innerHTML = '<h3>' + MENU[e.g][0] + '</h3>';
      MENU[e.g][1].forEach(function (id) { b.appendChild(chip(id, 'm')); });
      c = chips(['menu', 'book']);
    }
  } else if (e.id === 'book') {
    b.innerHTML = '<p>It\'s a free 30 Minute Retention Consultation with Aaron, with no commitment and no card needed.</p><p>Pick a time on Aaron\'s calendar:</p>';
    b.appendChild(chip('book')); c = chips(['consult', 'send', 'menu']);
  } else if (e.id === 'list') { b.appendChild(form(e)); c = chips(['consult', 'menu', 'book']);
  } else if (e.id === 'bye') { b.innerHTML = '<p>You\'re welcome. I\'m here if another question comes up.</p>'; c = chips(['list', 'menu', 'book']);
  } else if (e.id === 'gap' || e.id === 'none') {
    b.innerHTML = e.id === 'gap' ? '<p>I won\'t guess on that one. This site doesn\'t cover ' + (GAP[e.x] ? GAP[e.x].x : 'that') + '.</p>' : '<p>I don\'t have a ready answer for that, and I won\'t guess.</p>';
    b.appendChild(el('p', '', 'Aaron can tell you. Email <a href="mailto:' + MAIL + '">' + MAIL + '</a>, or ask on a free consultation.'));
    c = chips((e.id === 'gap' && GAP[e.x] ? GAP[e.x].n : []).concat(['menu', 'book'])); c.insertBefore(mailBtn(e.q), c.firstChild);
  } else if (e.id === 'pick') { b.innerHTML = e.w ? '<p>I don\'t have a ready answer for that exact question, and I won\'t guess. These come closest, or you can ask Aaron at <a href="mailto:' + MAIL + '">' + MAIL + '</a>.</p>' : '<p>Did you mean one of these?</p>'; c = chips(e.x.concat(['menu'])); if (e.x.indexOf('book') < 0) c.appendChild(mailBtn(e.q));
  } else {
    a = A[e.id]; if (!a) return [];
    b.innerHTML = (e.t ? '<h3>' + a.q + '</h3>' : '') + (a.a || html(a.t)); if (a.l) b.appendChild(el('a', 'src', a.l[0])).href = a.l[1];
    c = chips((e.t && !a.book ? (e.s || []).concat(a.n.filter(function (i) { return (e.s || []).indexOf(i) < 0; })).slice(0, 2).concat(a.n.indexOf('human') < 0 && e.id !== 'human' ? ['human'] : []) : a.n).concat(a.book ? ['menu', 'book'] : ['menu']));
  }
  return [b, c];
}
function form(e) {
  var f = el('form', 'f'); f.noValidate = true;
  if (e.done) { f = el('div', '', '<p><b>You\'re on the list.</b></p><p>Aaron will email you there. Every email has an unsubscribe link.</p>' + (PREVIEW ? '<p class="n">Preview only: nothing was saved or sent.</p>' : '')); return f; }
  f.innerHTML = '<p>Get member retention tips for gym owners by email.</p><label for="em">Your email</label><input id="em" type="email" name="email" autocomplete="email" inputmode="email" maxlength="254" aria-describedby="er co"><div class="t" aria-hidden="true"><input type="text" name="website" tabindex="-1" autocomplete="off"></div><p class="er" id="er" role="alert"></p><button class="k y" type="submit">Join the list</button><small id="co">' + LIST.consent + '</small>';
  f.onsubmit = function (ev) {
    ev.preventDefault();
    var i = f.querySelector('#em'), er = f.querySelector('.er'), bt = f.querySelector('button'), v = i.value.trim();
    er.textContent = ''; i.removeAttribute('aria-invalid');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(v)) { er.textContent = 'Enter a full email address, like name@yourgym.com.'; i.setAttribute('aria-invalid', 'true'); i.focus(); return; }
    bt.disabled = true; bt.textContent = 'Joining...';
    join(v, f.elements.website.value).then(function () {
      e.done = 1; save(); var d = form(e), box = f.parentNode; f.replaceWith(d); box.focus();
    }, function () { bt.disabled = false; bt.textContent = 'Join the list'; er.textContent = 'That didn\'t go through. Try again, or email ' + MAIL + ' and Aaron will add you.'; });
  };
  return f;
}
function join(email, trap) {
  if (PREVIEW) return new Promise(function (r) { setTimeout(r, 500); });
  return fetch(LIST.url, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: LIST.key }, body: JSON.stringify({ p_email: email, p_page: location.pathname.slice(0, 80), p_consent: LIST.consent, p_website: trap }) }).then(function (r) { if (!r.ok) throw r.status; });
}
function add(e, focus) {
  var old = G.querySelectorAll(':scope>.c'), d, u; old.forEach(function (n) { n.remove(); });
  if (log[log.length - 1] !== e) log.push(e);
  d = draw(e); d.forEach(function (n) { if (n) G.appendChild(n); });
  if (!e.u) { u = d[0].previousElementSibling; u = u && u.className === 'u' ? u : d[0]; G.scrollTop = log.length === 1 ? 0 : u.offsetTop - G.offsetTop - 12; if (focus) d[0].focus({ preventScroll: true }); else say.textContent = d[0].innerText || d[0].textContent; }
  save();
}
function ask(id, text, focus) { add({ u: text }); add({ id: id }, focus); }
function typed(v, focus) {
  var r = match(v); add({ u: v });
  add(r.id ? { id: r.id, t: 1, s: r.also } : r.pick ? { id: 'pick', x: r.pick, w: r.unsure, q: v } : r.gap ? { id: 'gap', x: r.gap, q: v } : r.hi ? { id: 'hi' } : r.bye ? { id: 'bye' } : { id: 'none', q: v }, focus);
}
$('.q form').onsubmit = function (ev) { ev.preventDefault(); var v = I.value.trim(); if (!v) return; I.value = ''; typed(v, phone.matches); /* on phones, moving to the answer puts the keyboard away */ };

/* ---------- Open and close ---------- */
/* ---------- Homepage welcome ----------
   Shows once per visit, on the homepage only. Goes away after STAY unless the visitor
   points at it, taps it or tabs into it. It never takes the keyboard. */
var STAY = 5000;
var HOME = (PREVIEW ? /\/(index\.html)?$/ : /^\/(index(\.html)?)?$/).test(location.pathname);
var W = $('.w'), held = false, timer = 0;
function greeted() { try { return sessionStorage.getItem('omr-chat-hi'); } catch (e) { return ''; } }
function wait() { clearTimeout(timer); if (!W.hidden && !held && !document.hidden) timer = setTimeout(bye, STAY); }
function hold() { held = true; clearTimeout(timer); }
function bye(now) {
  if (W.hidden) return;
  clearTimeout(timer); W.classList.add('out');
  var end = function () { if (held && now !== true) { W.classList.remove('out'); return; } W.hidden = true; place(); };
  if (now === true) end(); else setTimeout(end, 260);
}
function hello() {
  if (!HOME || greeted() || log.length || !P.hidden) return;
  if (document.hidden) { document.addEventListener('visibilitychange', hello, { once: true }); return; }
  try { sessionStorage.setItem('omr-chat-hi', '1'); } catch (e) {}
  $('.wm span').textContent = 'If you have any questions, ' + (matchMedia('(hover:none)').matches ? 'tap' : 'click') + ' the Chat button below.';
  held = false; W.hidden = false; place(); W.offsetWidth; W.classList.remove('out');
  $('.ws').textContent = 'Welcome to OMR! If you have any questions, use the Chat button.';
  wait();
}
W.addEventListener('pointerenter', hold); W.addEventListener('pointerdown', hold); W.addEventListener('focusin', hold);
L.addEventListener('pointerenter', hold); L.addEventListener('focus', hold);
document.addEventListener('visibilitychange', wait);
$('.wm').onclick = function () { open(true); };
$('.w .x').onclick = function () { var f = root.activeElement === this; bye(true); if (f) L.focus({ preventScroll: true }); };
W.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); bye(true); L.focus({ preventScroll: true }); } });

var phone = matchMedia('(max-width:600px)'), page = document.getElementById('view'), started = false;
function fit() { /* keep the text box above the phone keyboard */
  var v = window.visualViewport; if (!v || P.hidden || !phone.matches) { P.style.height = P.style.top = ''; return; }
  P.style.height = v.height + 'px'; P.style.top = v.offsetTop + 'px';
}
function modal(on) { if (page) page.inert = on; document.documentElement.style.overflow = on ? 'hidden' : ''; if (on) P.setAttribute('aria-modal', 'true'); else P.removeAttribute('aria-modal'); }
function open(focus) {
  bye(true);
  P.hidden = false; L.hidden = true; L.setAttribute('aria-expanded', 'true');
  if (!started) { started = true; var kept = log; if (kept.length) { kept.forEach(function (e, i) { draw(e).forEach(function (n, j) { if (n && (j === 0 || i === kept.length - 1)) G.appendChild(n); }); }); G.scrollTop = G.scrollHeight; } else add({ id: 'hi' }); }
  modal(phone.matches); fit(); save();
  if (focus) { var last = G.querySelectorAll('.b'); last = last[last.length - 1]; if (last) last.focus({ preventScroll: true }); }
}
function close() { P.hidden = true; L.hidden = false; L.setAttribute('aria-expanded', 'false'); modal(false); fit(); save(); place(); L.focus({ preventScroll: true }); }
L.onclick = function () { open(true); };
$('.p .x').onclick = close;
P.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { e.stopPropagation(); close(); }
  if (e.key === 'Tab' && phone.matches) { /* full screen on phones: keep Tab inside */
    var f = [].filter.call(P.querySelectorAll('a[href],button,input,[tabindex="0"]'), function (n) { return n.offsetParent && n.tabIndex >= 0 && !n.disabled; }), a = root.activeElement;
    if (e.shiftKey && a === f[0]) { f[f.length - 1].focus(); e.preventDefault(); } else if (!e.shiftKey && a === f[f.length - 1]) { f[0].focus(); e.preventDefault(); }
  }
});
phone.addEventListener('change', function () { if (!P.hidden) { modal(phone.matches); fit(); } });
if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); }

/* ---------- Step aside when a page button is underneath ---------- */
var pad = el('style'); pad.textContent = '@media(max-width:1430px){footer.site{padding-bottom:78px}}'; document.head.appendChild(pad);
var tick = 0, lastY = scrollY;
function place() {
  tick = 0; if (!P.hidden) return;
    /* on phones, shrink to the icon while the visitor reads down the page */
  if (Math.abs(scrollY - lastY) > 4 || scrollY < 80) { L.classList.toggle('mini', W.hidden && phone.matches && scrollY >= 80 && scrollY > lastY); lastY = scrollY; }
  var w = innerWidth, h = innerHeight, r = { l: w - 20 - L.offsetWidth, t: h - 20 - L.offsetHeight, r: w - 12, b: h - 12 };
  var hit = [].some.call(document.querySelectorAll('#view a,#view button,#view input,#view select,footer.site span,.mm[open]>div'), function (n) { var q = n.getBoundingClientRect(); return q.width && q.left < r.r && q.right > r.l && q.top < r.b && q.bottom > r.t; });
  if (!W.hidden && scrollY < 80) hit = false; /* the welcome points at the button */
  L.classList.toggle('away', hit); W.classList.toggle('away', hit);
}
function later() { if (!tick) tick = requestAnimationFrame(place); }
addEventListener('scroll', later, { passive: true }); addEventListener('resize', later); document.addEventListener('click', later); place();

/* Bring the conversation back when the visitor moves to another page */
try { var s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s && Array.isArray(s.log)) { log = s.log.filter(function (e) { return e && (e.u || e.id); }); if (s.open && !phone.matches) open(false); } } catch (e) { log = []; }
setTimeout(hello, 600);
})();
