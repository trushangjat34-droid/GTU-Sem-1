// Subject names/codes were supplied by the student. Not yet checked against the GTU website by this build.
const SUBJECTS=[
{id:"ob",n:"Essentials of Organisational Behaviour",c:"MB01000011"},
{id:"iks",n:"Indian Knowledge Systems",c:"MB01000021"},
{id:"ma",n:"Management Accounting",c:"MB01092011"},
{id:"eco",n:"Economics for Managers",c:"MB01092021"},
{id:"isa",n:"Information Systems and Analytics for Management Decision Making",c:"MB01092031"},
{id:"bs",n:"Business Statistics",c:"MB01092041"}];
// Faculty-provided plan (as supplied by the student)
const MA_STEPS=[
"Journal Entries + 2 Theory Questions","Vertical Final Accounts + 1 Theory Question","Marginal Costing + Stock Register","Three Theory Questions",
"Cash Flow Statement + Ratio Analysis","Cost Sheet","Common Size Statement + Comparative Statement + 2 Theory Questions","Trial Balance + Process Costing + Terminology Theory"];
const MA_PRIORITY=[1,2,3,5,7],MA_BACKUP=[6,8];
// General study questions written for practice. Not taken from any GTU paper.
const MA_THEORY=["Define management accounting and state its objectives.","Distinguish financial accounting from management accounting.","Explain marginal costing and state its uses and limitations.","State the limitations of ratio analysis.","What is a cash flow statement? List its three activities.","Explain the components of a cost sheet.","What is process costing? Where is it used?","Explain common size and comparative statements."];
const FORMULAS=[["Accounting equation","Assets = Liabilities + Capital"],["Current ratio","Current assets / Current liabilities"],["Quick ratio","(Current assets - Stock - Prepaid) / Current liabilities"],["Gross profit ratio","Gross profit / Net sales x 100"],["Contribution","Sales - Variable cost"],["P/V ratio","Contribution / Sales x 100"],["Break-even sales","Fixed cost / P/V ratio"],["Prime cost","Direct material + Direct labour + Direct expenses"]];
const QUIZ=[
{q:"Which is the accounting equation?",o:["Assets = Liabilities + Capital","Assets = Capital - Liabilities","Capital = Assets + Liabilities"],a:0},
{q:"Contribution equals:",o:["Sales - Fixed cost","Sales - Variable cost","Profit + Variable cost"],a:1},
{q:"Break-even point is where:",o:["Profit is maximum","Total cost equals total revenue","Fixed cost is zero"],a:1},
{q:"Current ratio compares:",o:["Current assets with current liabilities","Fixed assets with capital","Sales with stock"],a:0},
{q:"Cash flow statement has operating, investing and:",o:["Marketing activities","Financing activities","Trading activities"],a:1}];
